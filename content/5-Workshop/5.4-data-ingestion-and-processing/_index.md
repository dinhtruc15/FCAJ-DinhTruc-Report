---
title: "5.4. Build the Data Processing Pipeline"
weight: 4
translationKey: "spotify-5-4"
---

{{< workshopstyle >}}

## Overview

This section builds an event-driven, serverless pipeline for ingesting and processing Spotify data with Amazon SQS, Amazon DynamoDB, and AWS Lambda.

When CSV files are uploaded to Amazon S3 Raw, an object-created event is sent to the SQS Ingestion Queue. Lambda ETL receives the message, validates and normalizes the data, converts it to Parquet, and stores it in S3 Curated.

Amazon DynamoDB tracks each batch and dataset's processing status. When the Artists, Tracks, and Albums datasets for a batch are all ready, Lambda ETL sends an analytics request to the SQS Analytics Queue.

{{< workshopimage src="images/5-Workshop/image17.png" >}}

## Main components

- **Amazon SQS:** Receives messages and enables asynchronous processing.
- **Dead-letter queue (DLQ):** Stores messages that fail after the configured retry attempts.
- **AWS Lambda ETL:** Validates, normalizes, and converts CSV data to Parquet.
- **Amazon DynamoDB:** Tracks batches and each dataset's processing status.
- **Amazon S3 Curated:** Stores normalized data for analysis.

## Contents

- [5.4.1. Set Up Amazon SQS and DynamoDB]({{< relref "/5-Workshop/5.4-data-ingestion-and-processing/5.4.1-configure-amazon-sqs-and-dynamodb" >}})
- [5.4.2. Deploy Lambda ETL]({{< relref "/5-Workshop/5.4-data-ingestion-and-processing/5.4.2-deploy-lambda-etl" >}})
- [5.4.3. Check Status and Trigger Analytics]({{< relref "/5-Workshop/5.4-data-ingestion-and-processing/5.4.3-check-status-and-trigger-analytics" >}})

## Next step

Continue to **[5.4.1. Set Up Amazon SQS and DynamoDB]({{< relref "/5-Workshop/5.4-data-ingestion-and-processing/5.4.1-configure-amazon-sqs-and-dynamodb" >}})**.
