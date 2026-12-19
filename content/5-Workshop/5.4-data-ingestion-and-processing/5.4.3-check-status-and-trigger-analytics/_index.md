---
title: "5.4.3. Check Status and Trigger Analytics"
weight: 3
translationKey: "spotify-5-4-3"
---

{{< workshopstyle >}}

## Overview

This section connects Amazon S3 to the SQS Ingestion Queue, checks data processing, and verifies the condition that triggers analytics once all three Spotify datasets are ready.

## 1. Configure S3 Event Notifications

Amazon S3 Event Notifications send a message to SQS when a new data file is uploaded to S3 Raw.

1. Open the Amazon S3 console and select the S3 Raw bucket created in section 5.3.
2. Choose the **Properties** tab.
3. Find **Event notifications** and choose **Create event notification**.
4. Configure:
   - **Event name:** `spotify-raw-upload-event`
   - **Prefix:** Match the actual upload path structure
   - **Suffix:** `.csv`
   - **Event types:** All object create events
   - **Destination:** SQS queue
   - **SQS queue:** `spotify-ingestion-queue`
5. Choose **Save changes**.

{{< workshopimage src="images/5-Workshop/image35.png" >}}

## 2. Prepare a test data batch

Before uploading to S3 Raw, initialize a test batch with the structure expected by Lambda ETL. The Backend API is deployed in section 5.6; at this stage, you can create a test batch directly in DynamoDB if the application code supports it.

1. Open **DynamoDB → Tables** and select the batch status table.
2. Choose **Explore table items → Create item**.
3. Create a test item with a Batch ID and attributes that match the project schema.

{{< workshopimage src="images/5-Workshop/image36.png" >}}

## 3. Upload Spotify data to S3 Raw

1. Open the S3 Raw bucket.
2. Prepare the storage location for the initialized Batch ID.
3. Choose **Upload → Add files** and select the Spotify data files.
4. Choose **Upload**.

{{< workshopimage src="images/5-Workshop/image37.png" >}}

After the upload succeeds, Amazon S3 sends an event to the SQS Ingestion Queue and Lambda ETL begins processing.

## 4. Check Lambda ETL execution

1. Open the AWS Lambda console and select `spotify-lambda-etl`.
2. Choose **Monitor → View CloudWatch logs**.
3. Open the Log Stream for the latest invocation.
4. Review the Batch ID, dataset name, CSV read, Parquet conversion, and processing status in the logs.

{{< workshopimage src="images/5-Workshop/image38.png" >}}

## 5. Check data in S3 Curated

Open Amazon S3, select `spotify-analytics-curated`, and verify that Parquet data was created by ETL. The actual folder and partition structure must match the ETL code and the schema in AWS Glue Data Catalog.

{{< workshopimage src="images/5-Workshop/image39.png" >}}

## 6. Check processing status in DynamoDB

Open the batch status table in DynamoDB, choose **Explore table items**, find the corresponding Batch ID, and review the status of all three datasets.

{{< workshopimage src="images/5-Workshop/image40.png" >}}

## 7. Check the Analytics Queue

1. Open **Amazon SQS** and select `spotify-analytics-queue`.
2. On the **Monitoring** tab, review:
   - **NumberOfMessagesSent:** Messages sent to the queue.
   - **ApproximateNumberOfMessagesVisible:** Messages waiting to be processed.
   - **NumberOfMessagesReceived:** Messages received from the queue.

If the Analytics Worker has not yet been deployed, analytics messages may remain in the queue.

{{< workshopimage src="images/5-Workshop/image41.png" >}}

{{< workshopimage src="images/5-Workshop/image42.png" >}}

## Result

The workflow can automatically receive an S3 Raw CSV upload event, send a message to SQS, invoke Lambda ETL to validate and normalize the data, convert CSV to Parquet in S3 Curated, and update DynamoDB. When the batch meets the configured conditions, it sends an analytics request to the SQS Analytics Queue.

## Next step

Continue to **[5.5. Analyze Data with Athena]({{< relref "/5-Workshop/5.5-build-the-analytics-system" >}})**.
