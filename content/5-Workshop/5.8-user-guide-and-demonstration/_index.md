---
title: "5.8. User Guide and Demonstration"
weight: 8
translationKey: "spotify-5-8"
---

{{< workshopstyle >}}

## Overview

After deployment, use and demonstrate the **Spotify Event-Driven Serverless Data Analytics & Insights on AWS** website. Users can sign in, upload Spotify data, track processing, look up information, and view analytics on the dashboard.

## 1. Open the website and sign in

1. Open the Spotify Analytics website deployed on AWS Amplify in a browser.
2. Enter an account created in Amazon Cognito and choose **Login**.
3. After signing in, confirm that the website displays features for the user's role:
   - **Admin:** Manages data, uploads CSV files, and views analytics reports.
   - **Analyst:** Looks up data and views reports for the active batch.

{{< workshopimage src="images/5-Workshop/image106.png" >}}

{{< workshopimage src="images/5-Workshop/image107.png" >}}

{{< workshopimage src="images/5-Workshop/image108.png" >}}

## 2. Upload Spotify data

Sign in as an Admin to upload the CSV files for analysis.

1. Choose **Upload** on the website.
2. Select the CSV files for Artists, Tracks, and Albums.
3. Choose **Upload**.
4. Check the upload result and the associated Batch ID.

The files are uploaded directly to Amazon S3 Raw using a presigned URL from Lambda API. The system then receives and processes the data automatically.

{{< workshopimage src="images/5-Workshop/image109.png" >}}

## 3. Track data processing

1. Open the batch status area on the website.
2. Find the Batch ID for the uploaded data.
3. Follow the processing status as the system updates it.
4. When analysis is complete, confirm the completed status before viewing results.

During processing, Lambda ETL normalizes the CSV data into Parquet. The Analytics Worker then uses Amazon Athena to create a report and saves it to S3 Reports.

{{< workshopimage src="images/5-Workshop/image110.png" >}}

{{< workshopimage src="images/5-Workshop/image111.png" >}}

## 4. Look up Spotify data

1. After signing in, choose **Analytics Explorer**.
2. Enter a search term or choose a supported search condition.
3. Choose **Search Data**.
4. Review the returned results.

{{< workshopimage src="images/5-Workshop/image112.png" >}}

{{< workshopimage src="images/5-Workshop/image113.png" >}}

{{< workshopimage src="images/5-Workshop/image114.png" >}}

## 5. View analytics on the dashboard

1. Choose **Dashboard** on the website.
2. Select a data batch allowed by the user's role.
3. Review the displayed KPIs.
4. Explore the analytics charts and Top Artists list.

{{< workshopimage src="images/5-Workshop/image115.png" >}}

{{< workshopimage src="images/5-Workshop/image116.png" >}}

## 6. Sign out

Sign out when you have finished using the system.

{{< workshopimage src="images/5-Workshop/image117.png" >}}

{{< workshopimage src="images/5-Workshop/image118.png" >}}

## Result

The demonstration covers the main Spotify Analytics website tasks: signing in, uploading CSV files, tracking processing, looking up information, and viewing analytics reports. The React dashboard works with AWS serverless services and applies Admin and Analyst access controls.

## Next step

Continue to **[5.9. Test and Monitor the System]({{< relref "/5-Workshop/5.9-testing-and-validation" >}})**.
