---
title: "5.10. Clean Up AWS Resources"
weight: 10
translationKey: "spotify-5-10"
---

{{< workshopstyle >}}

After completing the **Spotify Event-Driven Serverless Data Analytics & Insights on AWS** workshop, review and clean up AWS resources that are no longer needed to help limit further charges.

Before deleting resources, back up any source code, data, and analytics results needed for the report or a future demonstration.

## 1. Back up data and source code

1. Check the GitHub repository containing the Spotify Analytics React source.
2. Back up any CSV, Parquet, and JSON report files that should be retained from Amazon S3.
3. Save workshop evidence, test results, and configuration details that are needed.
4. Confirm important data is saved before deleting resources.

## 2. Clean up AWS Amplify and Amazon Cognito

1. Open **AWS Amplify → All apps** and select `spotify-analytics-aw`.
2. If the website is no longer needed, delete the app and confirm.
3. Open **Amazon Cognito → User pools** and delete the workshop User Pool if no other application depends on it.

Only do this after the website demonstration is complete.

## 3. Clean up Amazon API Gateway and AWS Lambda

1. Open **Amazon API Gateway → APIs**, select `spotify-http-api`, and delete it if it is no longer needed.
2. Open **AWS Lambda → Functions** and review these functions:
   - `spotify-lambda-api`
   - `spotify-lambda-reports-api`
   - `spotify-lambda-query-api`
   - `spotify-lambda-etl`
   - `spotify-lambda-analytics-worker`
3. Delete functions that are no longer required.

## 4. Clean up Amazon SQS and DynamoDB

1. Open **Amazon SQS → Queues** and review the Ingestion and Analytics queues and their corresponding DLQs.
2. Confirm no messages still need processing, then delete queues that are no longer used.
3. Open **Amazon DynamoDB → Tables** and delete `spotify-dataset-status` if batch status no longer needs to be retained.

## 5. Clean up Amazon S3 and AWS Glue Data Catalog

1. Open **Amazon S3 → Buckets** and review the project buckets:
   - **`spotify-analytics-raw`:** Input CSV data.
   - **`spotify-analytics-curated`:** Parquet data after ETL.
   - **`spotify-analytics-reports`:** JSON reports and Athena query results.
2. Back up data to keep and review the objects in each bucket.
3. Delete objects that are no longer needed. If versioning is enabled, check for object versions and delete markers as well.
4. Delete the buckets after confirming that no data needs to be retained.
5. Open **AWS Glue → Data Catalog → Databases**, select `spotify_analytics`, and remove tables and metadata that are no longer needed.

## 6. Review CloudWatch and IAM

1. Open **Amazon CloudWatch → Logs → Log groups** and review the Lambda log groups.
2. Delete log groups that do not need to be retained.
3. Open **AWS IAM → Roles** and review the workshop roles and policies.
4. Delete only roles and policies that are no longer needed by other resources.

## 7. Review AWS costs

1. Open **AWS Billing and Cost Management**.
2. Use **Cost Explorer** to review costs by service.
3. Check in **AWS Budgets** that `spotify-project-budget` is set to USD 200 per month.
4. Review any remaining active resources and monitor costs after cleanup.

Deleting resources does not remove charges already incurred. AWS Budgets provides cost tracking and alerts; it does not automatically cap spending.

## Result

After reviewing these steps, identify and remove AWS resources that are no longer needed. Keep the data, source code, and evidence needed for the report and workshop demonstration. Delete resources only when the project no longer needs to run or be demonstrated.
