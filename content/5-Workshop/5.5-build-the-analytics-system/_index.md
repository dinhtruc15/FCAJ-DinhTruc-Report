---
title: "5.5. Analyze Data with Athena"
weight: 5
translationKey: "spotify-5-5"
---

{{< workshopstyle >}}

**Overview**

This section builds the Spotify analytics system with **AWS Glue Data Catalog, Amazon Athena, and the AWS Lambda Analytics Worker** using a serverless architecture.

After Lambda ETL validates and normalizes the Artists, Tracks, and Albums datasets and stores them as Parquet in Amazon S3 Curated, AWS Glue Data Catalog manages their metadata and Amazon Athena runs SQL queries against them.

When the Lambda Analytics Worker receives a request from the SQS Analytics Queue, it queries the data with Athena, aggregates analytics, and writes JSON reports to Amazon S3 Reports. The backend API serves these reports to the Spotify Analytics dashboard.

**Main components**

- **AWS Glue Data Catalog:** Manages the database, tables, and schemas for Spotify data.
- **Amazon Athena:** Queries Parquet data in S3 Curated using SQL.
- **AWS Lambda Analytics Worker:** Receives analytics requests, runs queries, and aggregates reports.
- **Amazon SQS Analytics Queue:** Delivers analytics requests asynchronously.
- **Amazon S3 Reports:** Stores JSON reports for the dashboard.
- **Amazon DynamoDB:** Tracks each batch's analytics status.
- **Amazon CloudWatch:** Monitors execution and analytics errors.

**Contents**

- [5.5.1. Set Up the AWS Glue Data Catalog]({{< relref "/5-Workshop/5.5-build-the-analytics-system/5.5.1-set-up-aws-glue-data-catalog" >}})
- [5.5.2. Configure Amazon Athena]({{< relref "/5-Workshop/5.5-build-the-analytics-system/5.5.2-configure-amazon-athena" >}})
- [5.5.3. Build SQL Queries and KPIs]({{< relref "/5-Workshop/5.5-build-the-analytics-system/5.5.3-build-sql-queries-and-kpis" >}})
- [5.5.4. Deploy the Lambda Analytics Worker]({{< relref "/5-Workshop/5.5-build-the-analytics-system/5.5.4-deploy-lambda-analytics-worker" >}})

**Next step**

Continue to **[5.5.1. Set Up the AWS Glue Data Catalog]({{< relref "/5-Workshop/5.5-build-the-analytics-system/5.5.1-set-up-aws-glue-data-catalog" >}})**.
