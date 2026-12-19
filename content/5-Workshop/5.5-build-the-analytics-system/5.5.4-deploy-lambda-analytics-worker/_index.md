---
title: "5.5.4. Deploy the Lambda Analytics Worker"
weight: 4
translationKey: "spotify-5-5-4"
---

{{< workshopstyle >}}

## Overview

The AWS Lambda Analytics Worker automates Spotify data analysis. When it receives a message from the SQS Analytics Queue, it runs Amazon Athena queries, aggregates the results, writes a JSON report to S3 Reports, and updates the analytics status in DynamoDB.

## 1. Create an IAM role for the Analytics Worker

1. Open **IAM → Roles → Create role**.
2. Choose **AWS service → Lambda**.
3. Attach the `AWSLambdaBasicExecutionRole` policy.
4. Add the required permissions:
   - **Amazon SQS:** `ReceiveMessage`, `DeleteMessage`, `GetQueueAttributes`
   - **Amazon Athena:** `StartQueryExecution`, `GetQueryExecution`, `GetQueryResults`
   - **AWS Glue:** `GetDatabase`, `GetTable`, and `GetPartitions` if needed
   - **Amazon S3 Curated:** `GetObject`
   - **Amazon S3 Reports:** `PutObject` and the permissions needed to read/write Athena results
5. Name the role `spotify-analytics-worker-role` and choose **Create role**.

{{< workshopimage src="images/5-Workshop/image57.png" >}}

{{< workshopimage src="images/5-Workshop/image58.png" >}}

## 2. Create the Lambda Analytics Worker

1. Open **AWS Lambda → Functions → Create function**.
2. Choose **Author from scratch**.
3. Configure the function:
   - **Function name:** `spotify-lambda-analytics-worker`
   - **Runtime:** Python 3.13
   - **Architecture:** x86_64
   - **Execution role:** Use an existing role
   - **Existing role:** `spotify-analytics-worker-role`
4. Choose **Create function**.

{{< workshopimage src="images/5-Workshop/image59.png" >}}

## 3. Configure the Lambda function

Open **Configuration → General configuration → Edit** and set **Memory** to 512 MB, **Timeout** to 5 minutes, and **Ephemeral storage** to 512 MB. Choose **Save**.

{{< workshopimage src="images/5-Workshop/image60.png" >}}

## 4. Configure environment variables

Open **Configuration → Environment variables → Edit** and set the values used by the worker:

- **ATHENA_DATABASE:** `spotify_analytics`
- **ATHENA_OUTPUT:** `s3://spotify-analytics-reports/athena-results/`
- **ATHENA_WORKGROUP:** `primary`
- **REPORTS_BUCKET:** `spotify-analytics-reports`
- **STATUS_TABLE:** `spotify-dataset-status`

{{< workshopimage src="images/5-Workshop/image61.png" >}}

## 5. Deploy the Analytics Worker code

Open the Lambda function's **Code** tab, deploy the project's Analytics Worker source, verify the Lambda handler, and choose **Deploy**.

{{< workshopimage src="images/5-Workshop/image62.png" >}}

## 6. Connect the SQS Analytics Queue

1. In the Lambda Analytics Worker, choose **Add trigger** and select **SQS**.
2. Configure the trigger:
   - **SQS queue:** `spotify-analytics-queue`
   - **Batch size:** 1
   - **Batch window:** None
   - **Activate trigger:** Enabled
3. Choose **Add**.

{{< workshopimage src="images/5-Workshop/image63.png" >}}

## 7. Verify analytics execution

Send an analytics request through the batch workflow configured in section 5.4, or test with a message that matches the expected schema. Then open **Lambda → `spotify-lambda-analytics-worker` → Monitor → View CloudWatch logs** and check that the worker:

- Receives the analytics message.
- Starts and monitors the Athena query.
- Aggregates the KPI results.
- Writes a report to S3 Reports.
- Updates the analytics status.

{{< workshopimage src="images/5-Workshop/image64.png" >}}

## 8. Verify the report in S3 Reports

Open Amazon S3, choose `spotify-analytics-reports`, and check for the JSON file created after a successful analysis.

{{< workshopimage src="images/5-Workshop/image65.png" >}}

## Result

The system can receive analytics requests from SQS, run Athena queries, and save JSON reports to S3 Reports. The backend API provides these reports to the Spotify Analytics dashboard in later sections.

## Next step

Continue to **[5.6. Build the Serverless Backend]({{< relref "/5-Workshop/5.6-build-the-serverless-backend" >}})**.
