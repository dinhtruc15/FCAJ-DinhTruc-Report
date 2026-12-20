---
title: "5.10. Clean Up AWS Resources"
weight: 10
translationKey: "spotify-5-10"
---

{{< workshopstyle >}}

**Overview**

After completing the **Spotify Event-Driven Serverless Data Analytics & Insights on AWS** workshop, review and clean up project resources that are no longer needed. This helps reduce further charges and keeps the AWS environment organized. Before deleting anything, retain the data, source code, logs, and screenshots needed for the report or a future demonstration.

**1. Clean Up Amazon API Gateway and AWS Lambda**

**1.1. Amazon API Gateway**

1. Open **AWS Management Console → Amazon API Gateway → APIs** and select `spotify-http-api`.
2. Check its Routes and Integrations to confirm that the API belongs to Spotify Analytics.
3. Select the API, choose **Delete**, and confirm the action.
4. Check the API list to confirm it has been removed.

![]({{< siteurl "images/workshop/image128.png" >}})

![]({{< siteurl "images/workshop/image129.png" >}})

![]({{< siteurl "images/workshop/image130.png" >}})

**1.2. AWS Lambda**

1. Open **AWS Lambda → Functions**.
2. Review the project functions:
   - `spotify-lambda-api`
   - `spotify-lambda-reports-api`
   - `spotify-lambda-query-api`
   - `spotify-lambda-etl`
   - `spotify-lambda-analytics-worker`
3. Check each function's name, configuration, and connected services to avoid deleting functions used by another system.
4. Select a project function, choose **Actions → Delete**, and confirm.
5. Check the Functions list after deletion.

![]({{< siteurl "images/workshop/image131.png" >}})

![]({{< siteurl "images/workshop/image132.png" >}})

![]({{< siteurl "images/workshop/image133.png" >}})

**2. Clean Up Amazon SQS and Amazon DynamoDB**

**2.1. Amazon SQS**

1. Open **Amazon SQS → Queues**.
2. Review the queues used by the system:
   - Ingestion Queue and its Dead-Letter Queue.
   - Analytics Queue and its Dead-Letter Queue.
3. Select each project queue, choose **Delete**, and confirm.
4. Check the queue list after deletion.

![]({{< siteurl "images/workshop/image134.png" >}})

![]({{< siteurl "images/workshop/image135.png" >}})

![]({{< siteurl "images/workshop/image136.png" >}})

**2.2. Amazon DynamoDB**

1. Open **Amazon DynamoDB → Tables**.
2. Find `spotify-dataset-status`.
3. Select the table, choose **Delete**, and follow the confirmation steps in the AWS Console.
4. Check the Tables list to confirm the table has been removed.

![]({{< siteurl "images/workshop/image137.png" >}})

![]({{< siteurl "images/workshop/image138.png" >}})

![]({{< siteurl "images/workshop/image139.png" >}})

**3. Clean Up AWS Glue Data Catalog and Amazon Athena**

**3.1. AWS Glue Data Catalog**

1. Open **AWS Glue → Data Catalog → Databases**.
2. Find the `spotify_analytics` database.
3. Check the Artists, Tracks, and Albums tables created for the project.
4. Delete tables that are no longer needed, then delete the `spotify_analytics` database.
5. Check the Databases and Tables lists.

![]({{< siteurl "images/workshop/image140.png" >}})

![]({{< siteurl "images/workshop/image141.png" >}})

![]({{< siteurl "images/workshop/image142.png" >}})

**3.2. Review Amazon Athena**

1. Open **Amazon Athena → Workgroups**.
2. Review the workgroups and confirm that only the default `primary` workgroup is present.
3. Keep `primary`; the project does not have a separate workgroup to delete.
4. Open **Query editor → Query settings** and review the query result location.
5. Check the Amazon S3 buckets used for project data and analytics results.

![]({{< siteurl "images/workshop/image143.png" >}})

**4. Clean Up Amazon S3**

1. Open **Amazon S3 → Buckets** and review the project buckets:
   - `spotify-analytics-raw`
   - `spotify-analytics-curated`
   - `spotify-analytics-reports`
2. Back up any data that must be retained.
3. For each project bucket, choose **Empty** and confirm to remove its objects.
4. After the bucket is empty, choose **Delete** and confirm.
5. Check the Buckets list to confirm the project buckets have been removed.

![]({{< siteurl "images/workshop/image144.png" >}})

![]({{< siteurl "images/workshop/image145.png" >}})

![]({{< siteurl "images/workshop/image146.png" >}})

![]({{< siteurl "images/workshop/image147.png" >}})

**5. Review Amazon CloudWatch**

1. Open **Amazon CloudWatch → Logs → Log groups**.
2. Find the log groups for the Spotify Analytics Lambda functions.
3. Save any logs needed as evidence of system operation or troubleshooting.
4. Select log groups that are no longer needed, choose **Actions → Delete log group(s)**, and confirm.
5. Check the Log groups list after deletion.

![]({{< siteurl "images/workshop/image148.png" >}})

![]({{< siteurl "images/workshop/image149.png" >}})

![]({{< siteurl "images/workshop/image150.png" >}})

**6. Clean Up Amazon Cognito and AWS Amplify**

Only do this after the website demonstration is complete and the Spotify Analytics website is no longer needed.

**6.1. Amazon Cognito**

1. Open **Amazon Cognito → User pools**.
2. Select the User Pool used to authenticate Admin and Analyst accounts.
3. Confirm that no application still depends on this User Pool.
4. Choose **Delete user pool** and confirm.
5. Check the User Pools list after deletion.

![]({{< siteurl "images/workshop/image151.png" >}})

![]({{< siteurl "images/workshop/image152.png" >}})

![]({{< siteurl "images/workshop/image153.png" >}})

![]({{< siteurl "images/workshop/image154.png" >}})

![]({{< siteurl "images/workshop/image155.png" >}})

**6.2. AWS Amplify**

1. Open **AWS Amplify → All apps**.
2. Select the Spotify Analytics app connected to GitHub.
3. Open the app's **Settings**, find **Delete app**, and follow the AWS Console confirmation steps.
4. Check the app list after deletion.

![]({{< siteurl "images/workshop/image156.png" >}})

![]({{< siteurl "images/workshop/image157.png" >}})

![]({{< siteurl "images/workshop/image158.png" >}})

**7. Review AWS Costs After Cleanup**

1. Open **AWS Billing and Cost Management**.
2. Open **Cost Explorer** to review charges by AWS service.
3. Open **Budgets** and find `spotify-project-budget`.
4. Review the budget amount and configured cost alerts. Compare costs with the project's expected practice budget of USD 200.
5. Check for project resources that are still active in the services used.
6. Continue monitoring costs over the following days in case a remaining resource or delayed charge appears.

![]({{< siteurl "images/workshop/image159.png" >}})

**Result**

After completing the cleanup, project resources that are no longer needed have been reviewed and removed to reduce further charges. The cleanup covers Amazon API Gateway, AWS Lambda, Amazon SQS, DynamoDB, AWS Glue Data Catalog, Amazon S3, CloudWatch, Amazon Cognito, and AWS Amplify. The default Amazon Athena `primary` workgroup is kept.

Finally, review AWS Billing and Cost Management to monitor charges and check for any remaining project resources.


