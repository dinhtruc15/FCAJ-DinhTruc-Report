---
title: "Published Blog Post"
date: 2024-01-01
weight: 3
chapter: false
pre: " <b> 3. </b> "
---

<h2><a href="3.1-blog/"><strong>Blog – AWS GLUE DATA QUALITY | THE DATA IS ON S3, BUT IS IT CLEAN ENOUGH TO USE?</strong></a></h2>

<p>This blog introduces AWS Glue Data Quality for checking data quality using DQDL rules, combined with AWS Step Functions, Amazon EventBridge, AWS Lambda, and Amazon SNS for automated orchestration and alerts. It also analyzes how to build a Quality Gate and the limitations of validation rules in ensuring that data is reliable enough before it is used for analysis.</p>

<h2><a href="3.2-blog/"><strong>Blog - AWS Glue Job Bookmarks: When new data arrives, is it necessary to reprocess the entire Data Lake?</strong></a></h2>
<p>This article introduces the <strong>AWS Glue Job Bookmarks</strong> mechanism,
  which tracks data processing states and facilitates the creation of
  <strong>incremental ETL pipelines</strong>.
  Instead of reading and reprocessing the entire dataset during every run,
  the system can identify and process only the new or modified data,
  thereby reducing the processing workload and optimizing compute resources.</p>

<h2><a href="3.3-blog/"><strong>AWS STORAGE BLOG | IS STORING EVERYTHING ON AMAZON S3 ACTUALLY CHEAP?</strong></a></h2>

<p>When building a data pipeline or data lake, Amazon S3 is often a popular choice for data storage due to its scalability, high durability, and seamless integration with a wide range of AWS services. However, as the volume of data grows—particularly with logs, backups, and historical data—storage costs can also increase significantly over time.</p>