---
title: "5.4.2. Deploy Lambda ETL"
weight: 2
translationKey: "spotify-5-4-2"
---

{{< workshopstyle >}}

## Overview

AWS Lambda ETL is the main data processing component. It receives messages from the SQS Ingestion Queue, reads CSV data from S3 Raw, validates and normalizes the data, converts it to Parquet, and stores it in S3 Curated. After a successful write, it updates the corresponding status in DynamoDB.

## 1. Create an IAM role for Lambda ETL

1. In the AWS Management Console, open **IAM → Roles → Create role**.
2. Choose **AWS service**, select the **Lambda** use case, and choose **Next**.
3. Attach `AWSLambdaBasicExecutionRole` so Lambda can write to Amazon CloudWatch Logs.
4. Add the permissions Lambda ETL requires:

<div class="workshop-table-scroll" tabindex="0">

| Service | Required permissions | Purpose |
| --- | --- | --- |
| Amazon S3 Raw | `s3:GetObject` | Read CSV data |
| Amazon S3 Curated | `s3:PutObject` | Store Parquet data |
| Amazon SQS Ingestion | `sqs:ReceiveMessage`, `sqs:DeleteMessage`, `sqs:GetQueueAttributes` | Receive messages |
| Amazon SQS Analytics | `sqs:SendMessage` | Send analytics requests |
| Amazon DynamoDB | `dynamodb:GetItem`, `dynamodb:UpdateItem` | Read and update batch status |
| Amazon CloudWatch Logs | Log write permissions | Monitor processing |

</div>

5. Name the role `spotify-lambda-etl-role` and choose **Create role**.

{{< workshopimage src="images/5-Workshop/image25.png" >}}

## 2. Create the Lambda ETL function

1. Open **AWS Lambda → Functions → Create function**.
2. Choose **Author from scratch** and configure:
   - **Function name:** `spotify-lambda-etl`
   - **Runtime:** Python 3.13
   - **Architecture:** x86_64
   - **Execution role:** Use an existing role
   - **Existing role:** `spotify-lambda-etl-role`
3. Choose **Create function**.

{{< workshopimage src="images/5-Workshop/image26.png" >}}

{{< workshopimage src="images/5-Workshop/image27.png" >}}

## 3. Configure Lambda resources

Open the new function and choose **Configuration → General configuration → Edit**. Set **Memory** to 512 MB, **Timeout** to 5 minutes, and **Ephemeral storage** to 2048 MB. Choose **Save**.

{{< workshopimage src="images/5-Workshop/image28.png" >}}

## 4. Configure data processing libraries

Lambda ETL uses these libraries to read CSV files, normalize data, and write Parquet:

- **boto3:** Interacts with AWS services.
- **pandas:** Reads and processes tabular data.
- **pyarrow:** Converts and writes Parquet data.

For pandas and pyarrow, use a compatible Lambda Layer or package the libraries with the source code.

1. In the Lambda function, find **Layers** and choose **Add a layer**.
2. Select a layer containing the required libraries that matches the Python runtime and architecture.
3. Choose **Add**.

{{< workshopimage src="images/5-Workshop/image29.png" >}}

{{< workshopimage src="images/5-Workshop/image30.png" >}}

{{< workshopimage src="images/5-Workshop/image31.png" >}}

## 5. Set environment variables

Open **Configuration → Environment variables → Edit** and add the variables required by the ETL source code. Choose **Save**.

{{< workshopimage src="images/5-Workshop/image32.png" >}}

## 6. Deploy Lambda ETL source code

1. Open the function's **Code** tab and open the Lambda handler source.
2. Deploy the project's ETL code. Processing includes:
   - **Validation:** Check CSV format, dataset name, required columns, and data structure.
   - **Normalization:** Apply the schema for Artists, Tracks, and Albums and handle invalid types or values according to project rules.
   - **Parquet conversion:** Convert normalized data to Parquet to improve storage efficiency and reduce Athena scan size.
   - **Status update:** After writing Parquet data to S3 Curated, update the corresponding DynamoDB status.

If an error occurs, Lambda writes details to CloudWatch Logs and SQS applies its configured retry behavior.

3. Choose **Deploy**.

{{< workshopimage src="images/5-Workshop/image33.png" >}}

## 7. Connect Lambda ETL to the SQS Ingestion Queue

1. In the Lambda ETL function, choose **Add trigger** and select **SQS**.
2. Configure:
   - **SQS queue:** `spotify-ingestion-queue`
   - **Activate trigger:** Enabled
   - **Batch size:** 1
   - **Batch window:** None
3. Choose **Add** and verify that the trigger is **Enabled**.

{{< workshopimage src="images/5-Workshop/image34.png" >}}

## Result

Lambda ETL is deployed and connected to the SQS Ingestion Queue, ready to receive messages and process Spotify data.

## Next step

Continue to **[5.4.3. Check Status and Trigger Analytics]({{< relref "/5-Workshop/5.4-data-ingestion-and-processing/5.4.3-check-status-and-trigger-analytics" >}})**.
