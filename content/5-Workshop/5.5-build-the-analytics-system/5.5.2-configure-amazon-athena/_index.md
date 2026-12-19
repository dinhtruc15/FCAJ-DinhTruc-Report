---
title: "5.5.2. Configure Amazon Athena"
weight: 2
translationKey: "spotify-5-5-2"
---

{{< workshopstyle >}}

## Overview

Amazon Athena is a serverless query service that uses SQL to analyze data in Amazon S3 without deploying or managing database servers. In this project, Athena queries Spotify tables through AWS Glue Data Catalog and reads Parquet data from S3 Curated.

## 1. Open Amazon Athena

1. In the AWS Management Console, search for **Athena**.
2. Choose **Query editor**.
3. Verify the AWS Region and select the following:
   - **Data source:** `AwsDataCatalog`
   - **Database:** `spotify_analytics`
   - **Workgroup:** The workgroup used by the project, such as `primary`

{{< workshopimage src="images/5-Workshop/image45.png" >}}

## 2. Configure the query result location

Athena needs an Amazon S3 location for query results unless the workgroup uses managed query results.

1. In Query Editor, choose **Query settings**.
2. Under **Query result encryption**, choose **Manage**.
3. Select the S3 bucket `spotify-analytics-reports` and enter this result location:

   `s3://spotify-analytics-reports/athena-results/`

4. Choose **Save**. The console should report **Settings successfully updated**.

{{< workshopimage src="images/5-Workshop/image46.png" >}}

## 3. Test a Spotify data query

Return to **Query Editor** and select the `spotify_analytics` database. Spotify data is organized by batch using the `batch_id` partition column. Because the table uses Partition Projection, specify the exact Batch ID so Athena can locate the data.

Run this query to inspect the Artists table:

```sql
SELECT *
FROM spotify_analytics.artists
WHERE batch_id = 'cd48facf-b98d-4490-9a42-32aa2f9fb60f'
LIMIT 10;
```

After the query succeeds, review the matching rows under **Query results**.

{{< workshopimage src="images/5-Workshop/image47.png" >}}

## Next step

Continue to **[5.5.3. Build SQL Queries and KPIs]({{< relref "/5-Workshop/5.5-build-the-analytics-system/5.5.3-build-sql-queries-and-kpis" >}})**.
