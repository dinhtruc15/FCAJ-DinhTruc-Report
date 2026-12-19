---
title: "5.4.1. Set Up Amazon SQS and DynamoDB"
weight: 1
translationKey: "spotify-5-4-1"
---

{{< workshopstyle >}}

## Overview

Amazon SQS decouples data uploads, ETL processing, and analytics so that system components can work asynchronously. Amazon DynamoDB stores batch information and the processing status of each Spotify dataset, helping the system determine when analysis can begin.

## 1. Create the dead-letter queues

Create dead-letter queues (DLQs) first to hold messages that cannot be processed successfully after retries.

1. Open **Amazon Simple Queue Service (SQS)** in the AWS Management Console and choose **Create queue**.
2. Configure the Ingestion DLQ:
   - **Type:** Standard
   - **Name:** `spotify-ingestion-dlq`
   - **Message retention period:** 14 days
   - **Encryption:** SSE-SQS
3. Repeat the process to create the Analytics DLQ, `spotify-analytics-dlq`.

{{< workshopimage src="images/5-Workshop/image18.png" >}}

{{< workshopimage src="images/5-Workshop/image19.png" >}}

## 2. Create the Ingestion Queue

The Ingestion Queue receives S3 Raw object-created events and provides messages for Lambda ETL.

1. In the Amazon SQS console, choose **Create queue**.
2. Configure the queue:
   - **Type:** Standard
   - **Name:** `spotify-ingestion-queue`
   - **Visibility timeout:** 30 minutes
   - **Message retention period:** 4 days
   - **Delivery delay:** 0 seconds
   - **Receive message wait time:** 20 seconds
   - **Encryption:** SSE-SQS
3. Under **Dead-letter queue**, enable the option, select the ARN for `spotify-ingestion-dlq`, and set **Maximum receives** to 5.
4. Choose **Create queue**.

Set the visibility timeout to suit Lambda ETL's execution time. AWS recommends at least six times the Lambda timeout, plus any batching window.

{{< workshopimage src="images/5-Workshop/image20.png" >}}

{{< workshopimage src="images/5-Workshop/image21.png" >}}

## 3. Configure the Ingestion Queue access policy

Allow Amazon S3 to send messages to the Ingestion Queue with the `sqs:SendMessage` action.

1. Select `spotify-ingestion-queue`.
2. Choose **Edit → Access policy → Advanced**.
3. Add an S3 notification statement to the existing policy. Restrict it to the project account and the `spotify-analytics-raw` bucket. For example:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "OwnerAccess",
      "Effect": "Allow",
      "Principal": { "AWS": "arn:aws:iam::206465505278:root" },
      "Action": "SQS:*",
      "Resource": "arn:aws:sqs:ap-southeast-2:206465505278:spotify-ingestion-queue"
    },
    {
      "Sid": "AllowS3EventNotifications",
      "Effect": "Allow",
      "Principal": { "Service": "s3.amazonaws.com" },
      "Action": "sqs:SendMessage",
      "Resource": "arn:aws:sqs:ap-southeast-2:206465505278:spotify-ingestion-queue",
      "Condition": {
        "StringEquals": { "aws:SourceAccount": "206465505278" },
        "ArnEquals": { "aws:SourceArn": "arn:aws:s3:::spotify-analytics-raw" }
      }
    }
  ]
}
```

4. Choose **Save**.

{{< workshopimage src="images/5-Workshop/image22.png" >}}

## 4. Create the Analytics Queue

The Analytics Queue receives analysis requests from Lambda ETL after all three datasets in a batch have been processed successfully.

1. In Amazon SQS, choose **Create queue**.
2. Configure a Standard queue named `spotify-analytics-queue` with a **30-minute visibility timeout**, **4-day message retention**, **20-second receive message wait time**, and **SSE-SQS** encryption.
3. Set the dead-letter queue to `spotify-analytics-dlq` and **Maximum receives** to 3.
4. Choose **Create queue**.

{{< workshopimage src="images/5-Workshop/image23.png" >}}

## 5. Create the DynamoDB table

The table stores batch information, each dataset's processing state, and the analytics status.

1. In the AWS Management Console, open **DynamoDB → Tables → Create table**.
2. Configure:
   - **Table name:** `spotify-dataset-status`
   - **Partition key:** `batchId` (String)
   - **Capacity mode:** On-demand
   - **Encryption:** AWS owned key
3. Choose **Create table** and wait for the status to become **Active**.

{{< workshopimage src="images/5-Workshop/image24.png" >}}

## 6. Batch status data structure

Each batch tracks the processing state of the three Spotify datasets. A logical example is:

```json
{
  "batchId": "spotify-batch-001",
  "status": "PROCESSING",
  "datasets": {
    "artists": "READY",
    "tracks": "PROCESSING",
    "albums": "PENDING"
  },
  "analyticsStatus": "PENDING"
}
```

The example states mean **PENDING** (waiting), **PROCESSING** (in progress), **READY** (processed successfully), and **FAILED** (processing failed). This is an illustrative structure; align attribute names and statuses with the actual application code.

## Result

The SQS queues, DLQs, and DynamoDB table are ready to support Spotify data ingestion and processing.

## Next step

Continue to **[5.4.2. Deploy Lambda ETL]({{< relref "/5-Workshop/5.4-data-ingestion-and-processing/5.4.2-deploy-lambda-etl" >}})**.
