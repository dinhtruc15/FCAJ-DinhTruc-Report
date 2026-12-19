---
title: "5.3. Configure Amazon S3"
weight: 3
translationKey: "spotify-5-3"
---

{{< workshopstyle >}}

## Overview

This section configures Amazon S3 storage for **Spotify Event-Driven Serverless Data Analytics & Insights on AWS**. The project organizes its data in three buckets:

- **`spotify-analytics-raw`:** Stores the input CSV files: artists.csv, track.csv, and albums.csv.
- **`spotify-analytics-curated`:** Stores Parquet data validated and normalized by Lambda ETL.
- **`spotify-analytics-reports`:** Stores JSON reports created by the Lambda Analytics Worker for the dashboard.

{{< workshopimage src="images/5-Workshop/image11.png" >}}

## 1. Create the S3 Raw bucket

1. Sign in to the [AWS S3 Management Console](https://s3.console.aws.amazon.com/s3/home) and open Amazon S3.
2. Choose **General purpose buckets → Create bucket**.
3. Configure the bucket:
   - **Bucket type:** General purpose
   - **Bucket name:** `spotify-analytics-raw`
   - **AWS Region:** Asia Pacific (Sydney), `ap-southeast-2`
   - **Object Ownership:** ACLs disabled — Bucket owner enforced
   - **Block Public Access:** Keep **Block all public access** enabled
   - **Default encryption:** Server-side encryption with Amazon S3 managed keys (**SSE-S3**)
4. Review the settings and choose **Create bucket**.

{{< workshopimage src="images/5-Workshop/image12.png" >}}

{{< workshopimage src="images/5-Workshop/image13.png" >}}

## 2. Create the S3 Curated and S3 Reports buckets

Repeat the bucket creation steps for the other two storage areas:

<div class="workshop-table-scroll" tabindex="0">

| Bucket | Name | Intended data |
| --- | --- | --- |
| **S3 Curated** | `spotify-analytics-curated` | Artists, tracks, and albums in Parquet format |
| **S3 Reports** | `spotify-analytics-reports` | JSON analytics reports |

</div>

Apply the same **Block all public access**, **ACLs disabled**, and **SSE-S3** settings as for S3 Raw. Return to the bucket list and verify each name and Region. Curated and Reports may be empty at this point: Lambda ETL writes to Curated, and the Analytics Worker writes reports later in the workshop.

{{< workshopimage src="images/5-Workshop/image14.png" >}}

## 3. Configure CORS for S3 Raw

The React application uploads data directly to S3 Raw using a **presigned URL**. Configure CORS so browsers can make requests from the website's origin to S3. CORS does not replace IAM permissions or the permissions granted by the presigned URL.

1. Open the **S3 Raw → Permissions** tab.
2. Find **Cross-origin resource sharing (CORS)** and choose **Edit**.
3. Enter a configuration appropriate for the website.
4. Choose **Save changes**.

{{< workshopimage src="images/5-Workshop/image15.png" >}}

## 4. Upload Spotify data to verify storage

This step verifies storage through the AWS Console. Dashboard uploads are integrated after the backend and frontend are ready.

1. Open **S3 Raw → Objects**, choose the test destination, and select **Upload**.
2. Choose **Add files** and select artists.csv, track.csv, and albums.csv.
3. Verify the file list and destination, then choose **Upload**.
4. Confirm the upload succeeded and check that the files appear on the **Objects** tab.

{{< workshopimage src="images/5-Workshop/image16.png" >}}

## Next step

Continue to **[5.4. Build the Data Processing Pipeline]({{< relref "/5-Workshop/5.4-data-ingestion-and-processing" >}})**.
