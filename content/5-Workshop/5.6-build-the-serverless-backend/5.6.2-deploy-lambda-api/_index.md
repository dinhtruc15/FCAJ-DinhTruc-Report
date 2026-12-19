---
title: "5.6.2. Deploy the Lambda APIs"
weight: 2
translationKey: "spotify-5-6-2"
---

{{< workshopstyle >}}

## Overview

This section deploys the AWS Lambda functions for the Spotify Analytics serverless backend. `spotify-lambda-api` handles uploads and batch management, `spotify-lambda-reports-api` serves JSON reports from Amazon S3 Reports, and `spotify-lambda-query-api` handles data lookup requests. The functions integrate with API Gateway and use Amazon Cognito identity information to control access.

## 1. Review the IAM role for the Lambda API

1. Open **AWS IAM → Roles** and select `spotify-lambda-api-role`.
2. On the **Permissions** tab, verify the attached policies:
   - **AWSLambdaBasicExecutionRole:** Allows Lambda to write execution logs to CloudWatch Logs.
   - **SpotifyBatchStatusPolicy:** Grants DynamoDB access to manage batch information.
   - **SpotifyRawUploadPolicy:** Grants access to S3 Raw for upload and presigned URL operations.
3. Confirm the role has the permissions required for uploads and batch management.

{{< workshopimage src="images/5-Workshop/image74.png" >}}

## 2. Create the Lambda API function

1. Open **AWS Lambda → Functions → Create function** and choose **Author from scratch**.
2. Configure the function:
   - **Function name:** `spotify-lambda-api`
   - **Runtime:** Python 3.13
   - **Architecture:** Use the architecture selected for the deployment
   - **Execution role:** Use an existing role
   - **Existing role:** `spotify-lambda-api-role`
3. Choose **Create function**.

{{< workshopimage src="images/5-Workshop/image75.png" >}}

Repeat the process for `spotify-lambda-reports-api` and `spotify-lambda-query-api`. Each function needs the execution role, environment variables, and code appropriate to its task.

## 3. Configure the Lambda function

Open **Configuration → General configuration → Edit**, set **Memory** to 128 MB and **Timeout** to 3 seconds, and choose **Save**. Athena queries run asynchronously, so the Lambda API does not need to wait for the full ETL or analytics job to finish.

{{< workshopimage src="images/5-Workshop/image76.png" >}}

## 4. Set environment variables

Open **Configuration → Environment variables → Edit**. The Lambda API may need these values:

- **RAW_BUCKET:** `spotify-analytics-raw`
- **STATUS_TABLE:** `spotify-dataset-status`

{{< workshopimage src="images/5-Workshop/image77.png" >}}

## 5. Deploy the backend code

Open `spotify-lambda-api`, review the source and Lambda handler on the **Code** tab, and repeat for `spotify-lambda-reports-api` and `spotify-lambda-query-api`. Choose **Deploy** for each function when the source is ready.

<div class="workshop-table-scroll" tabindex="0">

| Lambda function | Functionality | Description |
| --- | --- | --- |
| `spotify-lambda-api` | Upload API | Checks Admin access and creates presigned URLs for CSV uploads to S3 Raw. |
| `spotify-lambda-api` | Batch management | Registers and manages batch information in DynamoDB. |
| `spotify-lambda-reports-api` | Reports API | Reads JSON reports from S3 Reports and returns them to the dashboard. |
| `spotify-lambda-reports-api` | Authorization | Checks Admin/Analyst access and limits Analysts to the active batch. |
| `spotify-lambda-query-api` | Query API | Handles Spotify data lookup requests. |

</div>

{{< workshopimage src="images/5-Workshop/image78.png" >}}

## 6. Create a presigned URL for an upload

The Lambda API uses an **Amazon S3 presigned URL** so an Admin can upload Spotify data directly to S3 Raw without giving AWS credentials to the React application.

1. React sends API Gateway a request for a presigned URL with a JWT.
2. API Gateway validates the JWT, then Lambda API checks for the **Admin** role.
3. Lambda API determines the `batch_id` and filename, then registers the upload in DynamoDB with `register_upload_once()`.
4. Lambda API calls `generate_presigned_url()` to create a URL for a PUT request that expires after **300 seconds (5 minutes)**.
5. API Gateway returns the URL and upload details to React.
6. The browser uses the URL to upload the CSV to S3 Raw at `raw/{batch_id}/{filename}`.

{{< workshopimage src="images/5-Workshop/image79.png" >}}

The presigned URL grants access only to the signed operation and object for its configured lifetime. Check Admin access before issuing a URL, and do not expose the URL or credentials in reports.

## 7. Read analytics reports from S3 Reports

After the Lambda Analytics Worker completes its analysis, it stores a JSON report in Amazon S3 Reports. The **AWS Lambda Reports API (`spotify-lambda-reports-api`)** serves the report to the React dashboard.

1. React sends `GET /reports/{batchId}` to Amazon API Gateway.
2. API Gateway validates the JWT and forwards the request to Lambda Reports API.
3. Lambda Reports API checks access to the requested batch.
4. Lambda Reports API reads the JSON report from S3 Reports.
5. The API returns the result to React for display in the dashboard.

{{< workshopimage src="images/5-Workshop/image80.png" >}}

To test the Reports API, use a test event simulating an authorized Admin. The recorded result was HTTP 200 with status `SUCCESS` and an Amazon Athena report. The reported KPIs were **37,012 artists**, **438,938 tracks**, and **78,172 albums**. The report also includes Top Artists and other statistics for dashboard visualizations.

{{< workshopimage src="images/5-Workshop/image81.png" >}}

## 8. Verify Lambda API authorization

The system uses Amazon Cognito and AWS Lambda to enforce access for the **Admin** and **Analyst** groups. Admins can access reports for batches; Analysts can view only the active batch.

1. Open **AWS Lambda → Functions → `spotify-lambda-reports-api`**.
2. On the **Code** tab, inspect `check_report_access()` and confirm the group checks:
   - **Admin:** May access batch reports.
   - **Analyst:** May access only the active batch.
   - **Other users:** Access is denied.

{{< workshopimage src="images/5-Workshop/image82.png" >}}

The Reports API was tested to return HTTP 200 for an authorized report request and HTTP 403 when an Analyst attempted to access a batch they were not allowed to view.

## Result

The Lambda backend functions provide batch management and uploads, JSON report retrieval, and data lookup. They integrate with Amazon API Gateway to serve the React dashboard.

## Next step

Continue to **[5.6.3. Configure API Gateway]({{< relref "/5-Workshop/5.6-build-the-serverless-backend/5.6.3-configure-api-gateway" >}})**.
