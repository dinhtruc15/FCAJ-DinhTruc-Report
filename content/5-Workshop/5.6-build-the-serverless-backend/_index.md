---
title: "5.6. Build the Serverless Backend"
weight: 6
translationKey: "spotify-5-6"
---

{{< workshopstyle >}}

**Overview**

This section builds the serverless backend for **Spotify Event-Driven Serverless Data Analytics & Insights on AWS** with Amazon Cognito, AWS Lambda, and Amazon API Gateway.

The backend authenticates and authorizes users, manages Spotify data batches, creates presigned URLs for uploads to Amazon S3 Raw, and serves analytics results to the React dashboard. The two main user roles are:

- **Admin:** Uploads Spotify data, manages batches, and views analytics reports.
- **Analyst:** Uses the dashboard and views reports for batches they are authorized to access.

**Main components**

- **Amazon Cognito:** Authenticates users and manages the Admin/Analyst groups.
- **AWS Lambda API (`spotify-lambda-api`):** Manages batches and creates presigned URLs for CSV uploads to S3 Raw.
- **AWS Lambda Reports API (`spotify-lambda-reports-api`):** Checks access and reads JSON reports from S3 Reports for the dashboard.
- **AWS Lambda Query API (`spotify-lambda-query-api`):** Handles Spotify data lookup requests.
- **Amazon API Gateway:** Provides an HTTP API and validates JWTs before forwarding requests to the Lambda backend.
- **Amazon DynamoDB:** Stores batch information and data processing status.
- **Amazon S3 Raw:** Receives CSV files through presigned URLs.
- **Amazon S3 Reports:** Stores JSON reports for the dashboard.
- **AWS IAM:** Grants Lambda access to the required AWS resources.
- **Amazon CloudWatch:** Logs and monitors backend activity.

**Contents**

- [5.6.1. Configure Amazon Cognito]({{< relref "/5-Workshop/5.6-build-the-serverless-backend/5.6.1-configure-amazon-cognito" >}})
- [5.6.2. Deploy the Lambda APIs]({{< relref "/5-Workshop/5.6-build-the-serverless-backend/5.6.2-deploy-lambda-api" >}})
- [5.6.3. Configure API Gateway]({{< relref "/5-Workshop/5.6-build-the-serverless-backend/5.6.3-configure-api-gateway" >}})

**Next step**

Continue to **[5.6.1. Configure Amazon Cognito]({{< relref "/5-Workshop/5.6-build-the-serverless-backend/5.6.1-configure-amazon-cognito" >}})**.
