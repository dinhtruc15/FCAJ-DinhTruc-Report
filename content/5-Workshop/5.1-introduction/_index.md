---
title: "5.1. Introduction"
weight: 1
translationKey: "spotify-5-1"
---

{{< workshopstyle >}}

The **Spotify Event-Driven Serverless Data Analytics & Insights on AWS** workshop guides you through building a serverless, event-driven system on AWS to process and analyze Spotify data. The system accepts CSV uploads, processes them automatically, supports data lookup, and displays results on a website.

## Main components

- **Frontend:** React and Chart.js, hosted on AWS Amplify.
- **Authentication:** Amazon Cognito authenticates users and supports Admin/Analyst roles.
- **Backend:** Amazon API Gateway and AWS Lambda provide the APIs.
- **Data storage:** Amazon S3 stores Raw, Curated, and Reports data.
- **Data processing:** Amazon SQS, Lambda ETL, and DynamoDB process data and track batch status.
- **Analytics:** AWS Glue Data Catalog and Amazon Athena analyze the data.
- **Monitoring:** Amazon CloudWatch, Amazon SNS, and AWS Budgets support monitoring, alerts, and cost tracking.

## Architecture

The system uses a serverless, event-driven architecture. Data is uploaded to Amazon S3, processed automatically through SQS and Lambda, analyzed with Athena, and displayed on a React dashboard.

{{< workshopimage src="images/5-Workshop/image1.png" >}}

## Workshop flow

1. **Prerequisites:** Prepare an AWS account, the data, and a development environment.
2. **Configure Amazon S3:** Create the storage buckets.
3. **Build the data processing pipeline:** Configure SQS, DynamoDB, and Lambda ETL.
4. **Build the analytics system:** Set up Glue Data Catalog, Athena, and the Analytics Worker.
5. **Build the serverless backend:** Configure Cognito, Lambda APIs, and API Gateway.
6. **Build and deploy the website:** Develop the React dashboard and host it on AWS Amplify.
7. **Use the system:** Sign in, upload data, look it up, and view reports.
8. **Test and monitor:** Review logs, metrics, alerts, and access controls.
9. **Clean up AWS resources:** Review and remove resources that are no longer needed.

## What you will learn

- Design a serverless, event-driven architecture on AWS.
- Build a data processing pipeline with Amazon S3, SQS, Lambda, and DynamoDB.
- Analyze data with AWS Glue Data Catalog and Amazon Athena.
- Develop backend APIs with API Gateway, Lambda, and Amazon Cognito.
- Build a Spotify Analytics dashboard with React and Chart.js.
- Deploy a website through GitHub and AWS Amplify.
- Test, monitor, and track costs with CloudWatch and AWS Budgets.

## Estimated deployment cost

The project is designed for a hands-on environment with a target budget of **USD 200**. Amazon S3, AWS Lambda, API Gateway, Amazon Athena, AWS Glue, Amazon Cognito, AWS Amplify, and Amazon CloudWatch may incur charges.

To help control costs:

- Use serverless services to avoid maintaining always-on servers.
- Optimize Athena queries and configure Lambda resources appropriately.
- Set a retention period for CloudWatch Logs.
- Monitor spending with AWS Budgets.
- Remove resources after completing the workshop.

**Note:** The AWS Budget is set to USD 200 per month. It is a monitoring and alert threshold, not an automatic spending limit.

## Key features

- Upload Spotify CSV data to Amazon S3.
- Validate, normalize, and process data automatically.
- Analyze artists, tracks, and albums with Amazon Athena.
- Display KPIs, charts, and top artists on the dashboard.
- Sign in and apply Admin/Analyst access controls.
- Look up data through serverless APIs.
- Monitor system activity and processing status.

{{< workshopimage src="images/5-Workshop/image2.png" >}}

## Next step

Continue to **[5.2. Prerequisites]({{< relref "/5-Workshop/5.2-prerequisites" >}})**.
