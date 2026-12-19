---
title: "5. Workshop"
weight: 5
translationKey: "spotify-workshop"
---

{{< workshopstyle >}}

## SPOTIFY EVENT-DRIVEN SERVERLESS DATA ANALYTICS & INSIGHTS ON AWS

### Overview

This workshop walks through building an AWS **serverless, event-driven** pipeline for Spotify datasets. Users sign in through Amazon Cognito, upload CSV files directly to Amazon S3 using presigned URLs, check batch processing status, and explore analytics in a React dashboard hosted with AWS Amplify.

Amazon SQS and AWS Lambda ETL handle ingestion, validation, and transformation to Parquet. AWS Glue Data Catalog and Amazon Athena support SQL queries; a Lambda Analytics Worker produces JSON reports for the dashboard.

### Main components

- **Frontend:** React, Chart.js, and AWS Amplify — website and dashboard.
- **Authentication and API:** Amazon Cognito, API Gateway, and AWS Lambda — sign-in, access control, uploads, queries, and reports.
- **Storage:** Amazon S3 Raw, Curated, and Reports — CSV, Parquet, and JSON report storage.
- **Event-driven processing:** Amazon SQS and Lambda ETL — event ingestion and data preparation.
- **State tracking:** Amazon DynamoDB — batches and processing status.
- **Analytics:** AWS Glue Data Catalog, Amazon Athena, and Lambda Analytics Worker — SQL and report generation.
- **Monitoring:** Amazon CloudWatch, Amazon SNS, and AWS Budgets — logs, metrics, alerts, and budget tracking.

### Contents

- [5.1. Introduction]({{< relref "/5-Workshop/5.1-introduction" >}})
- [5.2. Prerequisites]({{< relref "/5-Workshop/5.2-prerequisites" >}})
- [5.3. Configure Amazon S3]({{< relref "/5-Workshop/5.3-amazon-s3" >}})
- [5.4. Build the Data Processing Pipeline]({{< relref "/5-Workshop/5.4-data-ingestion-and-processing" >}})
- [5.5. Analyze Data with Athena]({{< relref "/5-Workshop/5.5-build-the-analytics-system" >}})
- [5.6. Build the Backend and Access Control]({{< relref "/5-Workshop/5.6-build-the-serverless-backend" >}})
- [5.7. Develop and Deploy the Website]({{< relref "/5-Workshop/5.7-develop-and-deploy-website" >}})
- [5.8. Website User Guide]({{< relref "/5-Workshop/5.8-user-guide-and-demonstration" >}})
- [5.9. Test and Monitor the System]({{< relref "/5-Workshop/5.9-testing-and-validation" >}})
- [5.10. Clean Up Resources]({{< relref "/5-Workshop/5.10-clean-up-aws-resources" >}})
