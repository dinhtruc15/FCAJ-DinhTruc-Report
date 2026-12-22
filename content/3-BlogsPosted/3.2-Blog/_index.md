---
title: "Blog"
date: 2024-01-01
weight: 1
chapter: false
pre: " <b> 3.2. </b> "
---

<h1>AWS GLUE JOB BOOKMARKS | When new data arrives, is it necessary to reprocess the entire Data Lake?</h1>

<p>Hello everyone,</p>

<p>Suppose we are building a data pipeline to process daily transaction data. Over time, the system has accumulated 100 GB of historical data, while only about 1 GB of new data is added each day.</p>

<p>If every ETL job run requires reading and processing the entire dataset, we not only waste computational resources but also increase processing time and operational costs.</p>

<p>So, is there a way for the pipeline to track which data has already been processed and identify what needs to be handled next?</p>

<p>I recently came across an article titled “Process data with varying data ingestion frequencies using AWS Glue job bookmarks” on the AWS Big Data Blog. It explains how to use AWS Glue Job Bookmarks to monitor data processing status and build an Incremental ETL Pipeline.</p>

<p>Drawing from the insights in that article, I’ve explored a common real-world challenge in Data Engineering: how can we process data incrementally and efficiently while ensuring system consistency?</p>

<h2>1. What is the difference between Full Processing and Incremental Processing?  </h2>

<p>In Data Engineering, two common methods for data processing are Full Processing and Incremental Processing.</p>

<p><strong>Full Processing:</strong> Involves reading and re-processing the entire dataset each time a pipeline is executed.</p>

<p>While this approach is relatively simple, as the volume of data grows, the processing time and required resources may also increase.</p>

<p><strong>Incremental Processing:</strong> Involves processing only the data that is new or has changed since the previous processing run.</p>

<p>For example, suppose a Data Lake receives an additional 10 GB of data every day:</p>

<table>
<thead>
<tr>
<th>Day</th>
<th>New Data</th>
<th>Full Processing</th>
<th>Incremental Processing</th>
</tr>
</thead>
<tbody>
<tr><td>Day 1</td><td>10 GB</td><td>10 GB</td><td>10 GB</td></tr>
<tr><td>Day 2</td><td>10 GB</td><td>20 GB</td><td>10 GB</td></tr>
<tr><td>Day 3</td><td>10 GB</td><td>30 GB</td><td>10 GB</td></tr>
<tr><td>Day 4</td><td>10 GB</td><td>40 GB</td><td>10 GB</td></tr>
<tr><td>Day 5</td><td>10 GB</td><td>50 GB</td><td>10 GB</td></tr>
<tr>
<td><strong>Total</strong></td>
<td><strong>50 GB</strong></td>
<td><strong>150 GB</strong></td>
<td><strong>50 GB</strong></td>
</tr>
</tbody>
</table>
<p>In this simple example, Incremental Processing helps reduce the volume of input data that needs to be processed by approximately 66.7% compared to Full Processing.</p>

<p>However, this figure is merely an illustration of data volume; it does not necessarily mean that actual costs will decrease by the same proportion.</p>

<p>To implement Incremental Processing, a pipeline requires a mechanism to track its processing progress. This is precisely the challenge that AWS Glue Job Bookmarks aims to address.</p>


<div style="text-align: center; margin: 24px 0;">
<p><img src="{{< siteurl "images/report/01_full_vs_incremental_processing.png" >}}" alt="" style="max-width: 100%; height: auto;"></p>
<p><em>Figure 1. Comparison of data processing volume between Full Processing and Incremental Processing across multiple ETL job executions.</em></p>
</div>

<h2>2. How do AWS Glue Job Bookmarks work?</h2>

<p>AWS Glue is a serverless data integration service on AWS that supports the creation and execution of ETL (Extract, Transform, Load) processes for data analytics.</p>

<p>One of the notable features of AWS Glue is Job Bookmarks.</p>

<p>Job Bookmarks allow AWS Glue to store processing state information from previous runs, which helps determine which data needs to be processed in the next run.</p>

<p>For example, an incremental data pipeline might function as follows:</p>

<ul>
<li>Amazon S3 receives raw data files.</li>
<li>An AWS Glue ETL job reads the Job Bookmark state.</li>
<li>AWS Glue identifies the input data that requires processing.</li>
<li>Apache Spark performs data cleaning and transformation.</li>
<li>The processed data is written to Amazon S3 or an Apache Iceberg table.</li>
<li>The Job Bookmark state is saved when the job executes <code>job.commit()</code>.</li>
<li>Amazon Athena queries the data for analytical purposes.</li>
</ul>

<p>For supported Amazon S3 data sources, AWS Glue uses the object's "last modified" timestamp to help determine which files need to be processed.</p>

<p>This means that an existing file that has been updated on S3 can still be re-processed during the next run.</p>

<p>For JDBC data sources, AWS Glue can use one or more columns as a "Bookmark Key" to identify the data that needs to be read.</p>

<p>Depending on the characteristics of the data source, developers should choose the appropriate progress-tracking mechanism.</p>


<div style="text-align: center; margin: 24px 0;">
<p><img src="{{< siteurl "images/report/02_aws_glue_incremental_pipeline.png" >}}" alt="" style="max-width: 100%; height: auto;"></p> 
<p><em>Figure 2. Illustration of Incremental ETL Pipeline architecture using Amazon S3, AWS Glue Job Bookmarks, Apache Iceberg, and Amazon Athena.</em></p>
</div>
<h2>3. Should all data sources be processed incrementally? </h2>

<p>This is an interesting point I came across in an AWS article.</p>

<p>In a real-world data pipeline, not all data sources share the same update frequency or processing requirements.</p>

<p>For instance, consider a sales transaction analytics system that draws from two data sources:</p>

<ul>
<li>Transaction Data: New transaction records arrive daily.</li>
<li>Product Reference Data: Product catalog information, which is updated infrequently.</li>
</ul>

<p>Each time the pipeline runs, we may only need to ingest new transactions, yet we still require the entire product catalog to perform a JOIN operation.</p>

<p>If "Job Bookmarks" are applied indiscriminately to both sources, the reference data necessary for the JOIN might not be fully loaded.</p>

<p>AWS Glue provides the <code>transformation_ctx</code> parameter, which allows for the identification and state management of individual processing components within an ETL job.</p>

<p>In this scenario, a developer could configure the pipeline as follows:</p>

<ul>
<li>Transaction Data: Utilize Job Bookmarks via <code>transformation_ctx</code> to enable incremental processing.</li>
<li>Product Reference Data: Load the complete dataset during every run by omitting the <code>transformation_ctx</code> parameter for this source.</li>
</ul>

<p>This approach allows the pipeline to combine incremental processing with full-dataset processing within a single ETL job.</p>

<p>However, if changes to the product catalog affect historical transactions that have already been processed, an additional mechanism—such as an update process or a "backfill" strategy—must be implemented.</p>

<p>This highlights that building an incremental pipeline is not merely a matter of technology; it also depends on... ...depends on the characteristics of and the relationships between the data sources.</p>

<h2>4. But do Job Bookmarks guarantee that data will not be duplicated?</h2>

<p>Suppose AWS Glue has read a file containing 10,000 records and successfully written the data to a target table.</p>

<p>However, the ETL job fails before the Job Bookmark state is saved via <code>job.commit()</code>.</p>

<p>During the next run, the pipeline might re-read and re-process that same file because the previous state was never updated.</p>

<p>If the system uses only INSERT or APPEND operations, those 10,000 records could be written a second time.</p>

<p>This highlights the distinction between tracking data processing progress and ensuring the consistency of the output data.</p>

<p>While Job Bookmarks help identify which input data needs to be processed, they do not automatically guarantee "exactly-once" processing for the entire pipeline.</p>

<p>To mitigate this issue, Data Engineers can implement additional mechanisms, such as:</p>

<ul>
<li>Using unique keys to identify individual records.</li>
<li>Performing deduplication to remove redundant data.</li>
<li>Using UPSERT or MERGE INTO operations instead of always appending data.</li>
<li>Utilizing table formats that support transactions, such as Apache Iceberg, Delta Lake, or Apache Hudi.</li>
<li>Managing batch states and implementing data validation checks after the write process.</li>
<li>Handling scenarios involving partial data writes or concurrent job executions.</li>
</ul>
<p>For example, when combining AWS Glue with Apache Iceberg, a pipeline can use Job Bookmarks to select new files, and subsequently employ the <code>MERGE INTO</code> command to either insert new records or update existing ones based on a business key.</p>

<p>However, the <code>MERGE INTO</code> operation must be designed with care—particularly in scenarios where the input data contains multiple records with the same key, or when updates arrive out of sequence.</p>

<p>While Job Bookmarks and the transactional nature of data tables are complementary mechanisms, they do not automatically constitute a single, unified transaction for the entire pipeline.</p>

<h2>5. What if you need to reprocess historical data? </h2>

<p>In practice, there are times when you need to process not only new data but also existing (historical) data.</p>

<p>For example:</p>

<ul>
<li>There is an error in the data transformation logic.</li>
<li>Business calculation formulas have changed.</li>
<li>Certain historical data files need to be updated.</li>
<li>The system requires a "backfill" for a specific time period.</li>
</ul>

<p>AWS Glue offers three Job Bookmark modes:</p>

<p><strong>Enable:</strong> Tracks and saves the state to support incremental processing.</p>

<p><strong>Disable:</strong> Does not use bookmarks to limit input data based on the progress of previous runs.</p>

<p><strong>Pause:</strong> Allows data processing based on a bookmark or a specified job run range, without updating the bookmark state.</p>

<p>Additionally, AWS Glue supports:</p>

<ul>
<li><strong>Rewind:</strong> Reverts the Job Bookmark to the state of a previous run, allowing data to be reprocessed from that point forward.</li>
<li><strong>Reset:</strong> Clears the job's bookmark state, enabling the data source to be reprocessed without regard for previous progress.</li>
</ul>

<p>However, it is important to note that rewinding or resetting Job Bookmarks does not automatically delete data that has already been written to the target system.</p>

<p>If a backfill is performed without an appropriate strategy for managing output data, the pipeline may generate duplicate records or inconsistent results.</p>

<p>Therefore, before reprocessing historical data, developers must clearly define the scope of the data, the writing method, and the procedure for verifying the results after the backfill.</p>

<h2>6.  Should Incremental Processing be used for every data pipeline?</h2>

<p>In my view, incremental processing is well-suited for systems that have:</p>

<ul>
<li>A large and continuously growing volume of historical data.</li>
<li>New data arriving on an hourly, daily, or weekly basis.</li>
<li>A need to reduce processing time and computational resources.</li>
<li>A requirement for periodic data updates to a data lake or data warehouse.</li>
<li>A need to track progress and recover processing tasks.</li>
</ul>
<p>However, incremental processing also increases complexity in areas such as state management, handling late-arriving data, managing duplicate data, and ensuring recovery in the event of a job failure.</p>

<p>For smaller datasets, reference data, or systems that require a full recalculation of all data with every update, full processing may sometimes be a simpler and more appropriate choice.</p>

<p>Furthermore, when using AWS Glue Job Bookmarks, developers must verify that the data source is supported, confirm how data is read, and ensure the stability of the <code>transformation_ctx</code> parameter when making changes to an ETL job.</p>

<p>Therefore, the decision between full processing and incremental processing should be based on data characteristics, business requirements, and operational costs, rather than solely on the volume of data.</p>

<h2>Conclusion</h2>

<p>My key takeaway from exploring AWS Glue Job Bookmarks is as follows:</p>

<p><strong>An efficient data pipeline does not necessarily need to process all data during every execution; rather, it must be able to identify exactly which data requires processing.</strong></p>

<p>While Job Bookmarks help a pipeline track its progress, developers must still design mechanisms to handle duplicate data, manage late-arriving data, and ensure system consistency in the event of a failure.</p>

<p>For data engineers, building an incremental pipeline is not just about reducing processing time and costs—it is also a challenge of managing state, ensuring data quality, and maintaining system resilience.</p>

<p>What methods do you typically use to track processed data within your data pipelines—Job Bookmarks, watermarks, checkpoints, or perhaps a custom-built state management table for your batches?</p>

<p>Thanks for reading!</p>

<h2>References</h2> refer</h2>

<ol> 
<li> 
<a href="https://aws.amazon.com/blogs/big-data/process-data-with-varying-data-ingestion-frequencies-using-aws-glue-job-bookmarks/"> 
AWS Big Data Blog – Process data with varying data ingestion frequencies using AWS Glue job bookmarks 
</a> 
</li> 
<li> 
<a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-continuations.html"> 
AWS Documentation – Tracking processed data using job bookmarks 
</a> 
</li> 
<li> 
<a href="https://docs.aws.amazon.com/glue/latest/dg/programming-etl-connect-bookmarks.html"> 
AWS Documentation – Using job bookmarks 
</a> 
</li> 
<li> 
<a href="https://aws.amazon.com/blogs/big-data/implement-a-cdc-based-upsert-in-a-data-lake-using-apache-iceberg-and-aws-glue/"> 
AWS Big Data Blog – Implement a CDC-based UPSERT in a data lake using Apache Iceberg and AWS Glue 
</a> 
</li> 
<li> 
<a href="https://aws.amazon.com/blogs/big-data/load-data-incrementally-and-optimized-parquet-writer-with-aws-glue/"> 
AWS Big Data Blog – Load data incrementally and optimized Parquet writer with AWS Glue 
</a> 
</li>
</ol>

<p>#AWS #AWSGlue #JobBookmarks #DataEngineering #IncrementalProcessing #DataPipeline #DataLake #ApacheSpark #ApacheIceberg #Serverless #ETL</p>
<p> 
<strong>Article link:</strong> 
<a href="https://web.facebook.com/groups/awsstudygroupfcj/permalink/2371162653648693/?rdid=c0VWZr9fvxUgPJxe#" target="_blank" rel="noopener noreferrer">
View the article on AWS Glue Job Bookmarks on the AWS Study Group
</a>
</p>
<div style="text-align: center; margin: 24px 0;">
<p><img src="{{< siteurl "images/report/blog1-aws-study-group.png" >}}" alt="" style="max-width: 100%; height: auto;"></p>
<p><em>Figure 3.1. The article on AWS Glue Job Bookmarks shared within the AWS Study Group community.</em></p>
</div>