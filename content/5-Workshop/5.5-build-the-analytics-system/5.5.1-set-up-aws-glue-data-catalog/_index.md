---
title: "5.5.1. Set Up the AWS Glue Data Catalog"
weight: 1
translationKey: "spotify-5-5-1"
---

{{< workshopstyle >}}

## Overview

AWS Glue Data Catalog manages metadata for Spotify data processed and stored in Amazon S3 Curated. Athena uses the catalog's table definitions and schemas to query Parquet data with SQL.

## 1. Create a database in AWS Glue

1. Sign in to the AWS Management Console and open **AWS Glue**.
2. In the left navigation, choose **Data Catalog → Databases**.
3. Choose **Add database**.
4. Enter the database details:
   - **Database name:** `spotify_analytics`
   - **Description:** Spotify Analytics Data Catalog
5. Choose **Create database**.

{{< workshopimage src="images/5-Workshop/image43.png" >}}

## 2. Verify the Data Catalog

1. Open the AWS Glue Data Catalog.
2. Confirm that the `spotify_analytics` database exists.
3. Check for the three tables: `artists`, `track`, and `albums`.
4. Review each table's schema and S3 storage location.
5. Confirm the catalog is ready for Amazon Athena queries.

{{< workshopimage src="images/5-Workshop/image44.png" >}}

## Result

The AWS Glue Data Catalog is configured to manage metadata for the Spotify datasets and is ready to support queries with Amazon Athena.

## Next step

Continue to **[5.5.2. Configure Amazon Athena]({{< relref "/5-Workshop/5.5-build-the-analytics-system/5.5.2-configure-amazon-athena" >}})**.
