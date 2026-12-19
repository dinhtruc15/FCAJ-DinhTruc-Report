---
title: "Blog"
date: 2024-01-01
weight: 1
chapter: false
pre: " <b> 3.1. </b> "
---


<h1><strong>AWS BIG DATA BLOG | The Data Is on S3, but Is It Clean Enough to Use?</strong></h1>

<p>Hi everyone,</p>

<p>Many of you may have encountered a situation where a data pipeline runs successfully and stores data in Amazon S3, but analysis later reveals missing values, incorrectly formatted dates, or duplicate records.</p>

<p>This shows that a successful pipeline run does not necessarily mean the data is of good quality.</p>

<p>I recently read the article “Set up alerts and orchestrate data quality rules with AWS Glue Data Quality” on the AWS Big Data Blog. The article explains how to automate data quality evaluations, orchestrate checks, and send notifications about evaluation results.</p>

<ol start="1"><li><strong>How does AWS </strong><strong>Glue</strong><strong> </strong><strong>Data</strong><strong> </strong><strong>Quality</strong><strong> check data?</strong></li></ol>

<p>AWS Glue Data Quality allows you to define validation rules using Data Quality Definition Language (DQDL).</p>

<p>Some common rules include:</p>

<ul><li><strong>Completeness</strong><strong>:</strong> Check the proportion of values that are not NULL.</li></ul>

<ul><li><strong>Uniqueness</strong><strong>:</strong> Check data uniqueness.</li></ul>

<ul><li><strong>ColumnDataType</strong><strong>:</strong> Check whether values in a column can be converted to the desired data type.</li></ul>

<ul><li><strong>ColumnValues</strong><strong>:</strong> Check whether values fall within an allowed range.</li></ul>

<ul><li><strong>RowCount</strong><strong>:</strong> Check the number of records.</li></ul>

<p>For example, for transaction data, we can require order_id to be neither missing nor duplicated, amount to be non-negative, and transaction_date to be convertible to a date type.</p>

<p>After evaluation, AWS Glue Data Quality provides a Data Quality Score based on the proportion of rules that pass.</p>

<ol start="2"><li><strong>Automated Data Quality Checks and Alerts</strong></li></ol>

<p><em><img src="{{< siteurl "images/report/image3.png" >}}" alt="" style="max-width: 100%; height: auto;"></em></p>

<p style="text-align: center;"><em>Figure 1 – AWS Glue Data Quality Architecture</em></p>

<p>In the architecture introduced by AWS:</p>

<ul><li><strong>AWS </strong><strong>Step</strong><strong> </strong><strong>Functions</strong><strong>:</strong> Orchestrates the evaluation process.</li></ul>

<ul><li><strong>AWS </strong><strong>Glue</strong><strong> </strong><strong>Data</strong><strong> </strong><strong>Quality</strong><strong>:</strong> Checks data registered in AWS Glue Data Catalog.</li></ul>

<ul><li><strong>Amazon</strong><strong> </strong><strong>EventBridge</strong><strong>:</strong> Receives result events and triggers Lambda.</li></ul>

<ul><li><strong>AWS </strong><strong>Lambda</strong><strong>:</strong> Processes evaluation results.</li></ul>

<ul><li><strong>Amazon</strong><strong> S3:</strong> Stores results for monitoring and analysis.</li></ul>

<ul><li><strong>Amazon</strong><strong> SNS:</strong> Sends email notifications to the person responsible.</li></ul>

<p>This approach helps administrators identify issues proactively rather than waiting for unusual results to appear in a dashboard or report.</p>

<ol start="3"><li><strong>What Happens If the Data Does Not Meet the Requirements?</strong></li></ol>

<p>Building on this idea, we can extend the pipeline by adding a Quality Gate before the data is used for analysis.</p>

<p><img src="{{< siteurl "images/report/image4.png" >}}" alt="" style="max-width: 100%; height: auto;"></p>

<p style="text-align: center;"><em>FIGURE 2 – Data Pipeline with a Quality Gate</em></p>

<ul><li><strong>PASS:</strong> The data meets the quality requirements and proceeds to transformation or analytics.</li></ul>

<ul><li><strong>FAIL:</strong> The data is held for inspection, error logging, or alerts.</li></ul>

<p>However, using AWS Glue Data Quality alone does not automatically block invalid data. Developers need to configure how the workflow responds to the check results.</p>

<ol start="4"><li><strong>Are Data</strong><strong> </strong><strong>Quality</strong><strong> </strong><strong>Rules</strong><strong> sufficient to ensure data accuracy?</strong></li></ol>

<p>This is a point worth considering.</p>

<p>For example, the rainfall_mm column contains no NULL values, has the correct numeric type, and all values are greater than or equal to 0. However, if a sensor is faulty or the source records the wrong unit of measurement, these rules may not detect the issue.</p>

<p>Therefore, in addition to basic rules, the system needs business rules, data plausibility checks, and monitoring appropriate to each use case.</p>

<p>Applying too many rules can also increase processing time and cost. Instead of checking everything, I think rules should be prioritized based on the data's characteristics and the impact of potential errors.</p>

<ol start="5"><li><strong>Lessons Learned</strong></li></ol>

<p>Data Quality is not just about detecting invalid data; it also provides a mechanism to limit unreliable data entering an analytics system.</p>

<p>A good data pipeline must not only deliver data to the right place, but also ensure that its quality is sufficient for use.</p>

<p>Do you usually check Data Quality during ingestion, after transformation, or before the data enters analytics?</p>

<p>Thank you for reading!</p>

<p><strong>References:</strong></p>

<p>[1] AWS Big Data Blog – Set up alerts and orchestrate data quality rules with AWS Glue Data Quality</p>

<p><a href="https://aws.amazon.com/blogs/big-data/set-up-alerts-and-orchestrate-data-quality-rules-with-aws-glue-data-quality/">https://aws.amazon.com/blogs/big-data/set-up-alerts-and-orchestrate-data-quality-rules-with-aws-glue-data-quality/</a></p>

<p>[2] AWS Glue Documentation – AWS Glue Data Quality</p>

<p><a href="https://docs.aws.amazon.com/glue/latest/dg/glue-data-quality.html">https://docs.aws.amazon.com/glue/latest/dg/glue-data-quality.html</a></p>

<p>[3] AWS Glue Documentation – Data Quality Definition Language (DQDL)</p>

<p><a href="https://docs.aws.amazon.com/glue/latest/dg/dqdl.html">https://docs.aws.amazon.com/glue/latest/dg/dqdl.html</a></p>

<p><strong style="font-size: 20px;">Post Link:</strong> <a href="https://www.facebook.com/groups/awsstudygroupFCAJ/posts/2365986600832965?notif_id=1796882908691286&amp;notif_t=group_post_approved&amp;ref=notif">https://www.facebook.com/groups/awsstudygroupFCAJ/posts/2365986600832965?notif_id=1796882908691286&amp;notif_t=group_post_approved&amp;ref=notif</a></p>

<p><strong style="font-size: 20px;">Images:</strong></p>

<p><img src="{{< siteurl "images/report/image5.png" >}}" alt="" style="max-width: 100%; height: auto;"></p>