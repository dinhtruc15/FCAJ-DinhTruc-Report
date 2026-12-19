---
title: "5.9. Test and Monitor the System"
weight: 9
translationKey: "spotify-5-9"
---

{{< workshopstyle >}}

## Overview

After deploying and demonstrating **Spotify Event-Driven Serverless Data Analytics & Insights on AWS**, test and monitor the AWS services to assess data processing, reliability, and access control. This section reviews Amazon CloudWatch Logs and Metrics, Amazon SQS and its dead-letter queues (DLQs), API Gateway, AWS Lambda, and AWS Budgets.

## 1. Inspect AWS Lambda with CloudWatch Logs

CloudWatch Logs records Lambda executions and errors.

1. Open **AWS Management Console → Amazon CloudWatch → Logs → Log groups**.
2. Find the log groups for the project functions:
   - `/aws/lambda/spotify-lambda-api`
   - `/aws/lambda/spotify-lambda-reports-api`
   - `/aws/lambda/spotify-lambda-query-api`
   - `/aws/lambda/spotify-lambda-etl`
   - `/aws/lambda/spotify-lambda-analytics-worker`
3. Open a log group and select the Log Stream for the invocation.
4. Review **START RequestId**, **END RequestId**, **REPORT RequestId**, **Duration**, **Max Memory Used**, and any error messages.

{{< workshopimage src="images/5-Workshop/image119.png" >}}

## 2. Monitor CloudWatch Metrics

1. Open **AWS Lambda → Functions** and select `spotify-lambda-analytics-worker`.
2. Choose **Monitor → Metrics**.
3. Review these metrics:
   - **Invocations:** Number of Lambda invocations.
   - **Duration:** Processing time.
   - **Errors:** Number of failed executions.
   - **Throttles:** Number of throttled requests.
   - **Concurrent Executions:** Number of concurrent executions.

{{< workshopimage src="images/5-Workshop/image120.png" >}}

## 3. Monitor Amazon SQS and dead-letter queues

1. Open **Amazon SQS → Queues** and select `spotify-ingestion-queue` or `spotify-analytics-queue`.
2. On the **Monitoring** tab, review:
   - **NumberOfMessagesSent:** Messages sent to the queue.
   - **NumberOfMessagesReceived:** Messages received from the queue.
   - **NumberOfMessagesDeleted:** Messages deleted after processing.
   - **ApproximateNumberOfMessagesVisible:** Messages waiting to be processed.
   - **ApproximateAgeOfOldestMessage:** How long the oldest message has been waiting.
3. Check the DLQs `spotify-ingestion-dlq` and `spotify-analytics-dlq` for messages that failed after the configured retry attempts.

{{< workshopimage src="images/5-Workshop/image121.png" >}}

{{< workshopimage src="images/5-Workshop/image122.png" >}}

## 4. Check CloudWatch Alarms and Amazon SNS

CloudWatch Alarms monitor operational metrics and alert when configured thresholds are exceeded. Amazon SNS can send notifications to an administrator.

1. Open **Amazon CloudWatch → Alarms → `spotify-lambda-api-errors`**.
2. Review alert thresholds for Lambda errors, SQS DLQs, or other configured metrics.
3. Check the alarm state:
   - **OK:** The metric is within the configured normal range.
   - **ALARM:** The configured alarm condition has been reached.
   - **INSUFFICIENT_DATA:** There is not enough data to evaluate the alarm.
4. Open **Amazon SNS → Topics → Subscriptions** and verify the topic and email subscription used for notifications.

{{< workshopimage src="images/5-Workshop/image123.png" >}}

{{< workshopimage src="images/5-Workshop/image124.png" >}}

## 5. Test the API and user permissions

The system uses Amazon Cognito, API Gateway, and Lambda to authenticate users and control access by role.

1. Open **AWS Lambda → Functions → `spotify-lambda-reports-api`**.
2. On the **Test** tab, run a Test Event that simulates an Admin requesting an authorized report.
3. The recorded result was HTTP `200`, status `SUCCESS`, source Amazon Athena, with **37,012 artists**, **438,938 tracks**, and **78,172 albums**.
4. Run a Test Event that simulates an Analyst requesting a batch they are not allowed to access. The recorded result was HTTP `403 Forbidden`:

```json
{
  "statusCode": 403,
  "headers": {
    "Content-Type": "application/json",
    "Cache-Control": "no-store"
  },
  "body": "{\"status\":\"FORBIDDEN\",\"message\":\"Authenticated user required\"}"
}
```

{{< workshopimage src="images/5-Workshop/image125.png" >}}

{{< workshopimage src="images/5-Workshop/image126.png" >}}

## 6. Check AWS Budgets and costs

1. Open **AWS Billing and Cost Management → Budgets**.
2. Select `spotify-project-budget` and review its configuration:
   - **Budget type:** Cost budget
   - **Budget amount:** USD 200
   - **Period:** Monthly
   - **Budget alerts:** 3
3. Compare actual costs with the configured budget and check that the alert email has been verified.

{{< workshopimage src="images/5-Workshop/image127.png" >}}

AWS Budgets tracks costs and sends alerts; it does not automatically prevent spending above the budget.

## Result

Testing recorded HTTP `200` from Lambda Reports API for an authorized report request and HTTP `403` when an Analyst accessed a disallowed batch. CloudWatch, SQS, and AWS Budgets provide tools to monitor activity, detect errors, and track costs.

## Next step

Continue to **[5.10. Clean Up AWS Resources]({{< relref "/5-Workshop/5.10-clean-up-aws-resources" >}})**.
