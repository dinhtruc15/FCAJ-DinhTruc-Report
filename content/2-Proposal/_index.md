---
title: "Proposal"
date: 2026-12-19
weight: 2
chapter: false
pre: "<b>2. </b>"
---

<h1 style="text-align: center; color: #7B8FA5; font-size: 36px; font-weight: 400; line-height: 1.4; margin: 30px 0 40px;">
  SPOTIFY EVENT-DRIVEN SERVERLESS DATA ANALYTICS & INSIGHTS ON AWS
</h1>

## Project Team

| Member | Student ID | Email |
|---|---|---|
| Trần Thảo Tiến | 23133076 | 23133076@student.hcmute.edu.vn |
| Lê An Bình     | 23133007 | 23133007@student.hcmute.edu.vn |
| Thái Đinh Trúc | 23133081 | 23133081@student.hcmute.edu.vn |

![Team]({{< siteurl "images/proposal/team.png" >}})

## Contents

1. [Problem Overview](#1-problem-overview)
2. [Objectives and Scope](#2-objectives-and-scope)
3. [Problems to Address](#3-problems-to-address)
4. [Proposed Solution Architecture](#4-proposed-solution-architecture)
5. [Implementation Plan and Timeline](#5-implementation-plan-and-timeline)
6. [Budget and Cost Estimate](#6-budget-and-cost-estimate)
7. [Risks and Mitigation](#7-risks-and-mitigation)
8. [Expected Outcomes and Acceptance Criteria](#8-expected-outcomes-and-acceptance-criteria)

## 1. Problem Overview

Spotify data for artists, tracks, and albums is often provided in separate CSV files. As the number of records grows, manually validating and normalizing the files, aggregating metrics, and updating reports takes time, makes processing status difficult to track, and increases the chance of errors. Sharing reports with multiple users also requires authentication, access control, and a clear interface.

We propose **Spotify Event-Driven Serverless Data Analytics & Insights on AWS**, a Spotify analytics platform built with serverless and event-driven architecture. An administrator uploads CSV data through a React website. The system processes the files asynchronously, converts them to Parquet, queries the data with Amazon Athena, and produces JSON reports for a dashboard. The AWS services are combined to reduce server operations, separate processing stages, support access-control testing, and help manage costs during the hands-on project.

## 2. Objectives and Scope

### 2.1. Objectives

- Build a website that supports sign-in, CSV uploads, batch status tracking, data lookup, and report viewing.
- Ingest each batch of data as three files: artists.csv, track.csv, and albums.csv.
- Automatically validate and normalize CSV data, then convert it to Parquet for analysis.
- Track the status of each dataset and start analytics only when all three datasets in a batch are ready.
- Build Amazon Athena SQL queries to count Artists, Tracks, and Albums and calculate aggregate metrics.
- Apply Admin and Analyst roles, including a restriction that limits report access to the Active Batch for Analysts.
- Monitor logs, processing errors, queues, and the AWS budget.

### 2.2. Project Scope

- A React and Chart.js frontend deployed through AWS Amplify and GitHub.
- User authentication with Amazon Cognito and an API Gateway HTTP API with a JWT Authorizer.
- AWS Lambda backend functions for uploads, batch management, reports, and data queries.
- Amazon S3 for Raw CSV data, Curated Parquet data, and Reports JSON.
- Amazon SQS for ingestion and analytics, with dead-letter queues (DLQs) for failed messages.
- Lambda ETL, a Lambda Analytics Worker, and Amazon DynamoDB for status management.
- AWS Glue Data Catalog, Amazon Athena, and dashboard visualizations.
- IAM, CloudWatch, and AWS Budgets for security, monitoring, and cost control.

## 3. Problems to Address

| Problem | Impact | Proposed solution |
|---|---|---|
| Artists, Tracks, and Albums are stored in separate CSV files. | Difficult to manage and associate results with a single upload. | Assign a `batch_id`, store files in S3 Raw by batch, and track processing in DynamoDB. |
| Processing is manual and difficult to automate. | Steps can be missed and normalization takes time. | Use S3 Event Notifications → SQS → Lambda ETL. |
| Data is not optimized for queries. | Repeated CSV queries can scan large amounts of data. | Normalize data to Parquet and use Glue Data Catalog with Athena. |
| Analytics may run before all data is available. | Reports may be incomplete or inaccurate. | Send an analytics request only after all three datasets are ready. |
| Processing status and errors are difficult to track. | Users may not know whether a batch succeeded or failed. | Use DynamoDB, CloudWatch, SQS DLQs, and an API to check status. |
| Users have different access roles. | Users may view or perform actions beyond their authorization. | Use Cognito, a JWT Authorizer, and permission checks in Lambda. |
| Operations and costs need oversight. | Unneeded resources may continue to incur charges. | Use serverless services, appropriate timeouts, AWS Budgets, and cleanup. |

## 4. Proposed Solution Architecture

### 4.1. Functional Layers

**Interface and authentication layer:** The website is built with React and Chart.js, stored in GitHub, and deployed through AWS Amplify. Users authenticate through Amazon Cognito and belong to the Admin or Analyst group. React sends a JWT when calling API Gateway.

**API layer:** API Gateway HTTP API validates JWTs and routes requests to Lambda functions: `spotify-lambda-api` registers uploads and batches and creates presigned URLs; `spotify-lambda-reports-api` serves reports; and `spotify-lambda-query-api` handles data lookup.

**Ingestion and processing layer:** An Admin uploads CSV files directly to the `spotify-analytics-raw` bucket using a presigned PUT URL. An S3 Event Notification sends the event to `spotify-ingestion-queue`. `spotify-lambda-etl` validates the data, writes Parquet files to `spotify-analytics-curated`, and updates the `spotify-dataset-status` DynamoDB table.

**Analytics layer:** When all three datasets in a batch are ready, the system sends a message to `spotify-analytics-queue`. `spotify-lambda-analytics-worker` uses Amazon Athena to query tables described in AWS Glue Data Catalog (database `spotify_analytics`, tables `artists`, `track`, and `albums`) and creates JSON reports in the `spotify-analytics-reports` bucket.

**Monitoring and security layer:** IAM restricts permissions between services. CloudWatch monitors logs and metrics. SQS DLQs retain failed messages according to their configured retry policies. AWS Budgets provides cost alerts.

### 4.2. Overall Architecture Diagram

![Overall architecture of the Spotify system on AWS]({{< siteurl "images/proposal/spotify-architecture.png" >}})

### 4.3. Data Processing Workflow

1. **Sign in:** An Admin or Analyst opens the website and authenticates with Cognito.
2. **Create a batch and upload data:** The Admin selects three CSV files. The Upload API registers the batch and issues a presigned URL that expires after 300 seconds. The browser sends a PUT request to S3 Raw at `raw/{batch_id}/{filename}`.
3. **Receive the event:** S3 sends an object-created event to the SQS Ingestion Queue, which enables asynchronous processing by Lambda ETL.
4. **Normalize data:** Lambda ETL validates the CSV structure, converts the data to Parquet, stores it in S3 Curated, and updates each dataset's status in DynamoDB.
5. **Start analytics:** When Artists, Tracks, and Albums for the same batch are all ready, an analytics request is sent to the SQS Analytics Queue.
6. **Generate a report:** Lambda Analytics Worker uses Athena and Glue to run SQL queries and create a JSON report in S3 Reports.
7. **Display results:** Reports API checks whether the user can access the batch and provides data to the dashboard. Query API handles data lookup requests.
8. **Monitor:** CloudWatch and DLQs support error investigation. AWS Budgets sends alerts when configured cost thresholds are reached.

### 4.4. AWS Service Responsibilities

| Service | Role in the solution |
|---|---|
| Amazon S3 | Stores CSV files in Raw, Parquet files in Curated, and JSON reports and Athena results in Reports. |
| Amazon SQS | Separates the Ingestion and Analytics flows; DLQs retain messages that fail after retries. |
| AWS Lambda | Runs ETL, the Analytics Worker, and upload, batch, report, and lookup APIs. |
| Amazon DynamoDB | Manages batch information, dataset status, and analytics status. |
| AWS Glue Data Catalog | Manages databases, tables, and schemas so Athena can query Parquet data in S3 Curated. |
| Amazon Athena | Runs SQL queries on Parquet data and generates results for KPIs. |
| Amazon Cognito | Manages sign-in, JWTs, and the Admin/Analyst user groups. |
| Amazon API Gateway | Provides the HTTP API, JWT Authorizer, and integrations with the Lambda backend. |
| AWS Amplify | Builds and hosts the React dashboard from the GitHub repository. |
| Amazon CloudWatch | Monitors logs, metrics, and operational alarms. |
| Amazon SNS | Provides email notifications for monitoring alerts. |
| AWS Budgets | Tracks the budget and sends cost alerts; it does not automatically cap spending. |
| AWS IAM | Manages execution roles and permissions between services. |

## 5. Implementation Plan and Timeline

The **Spotify Event-Driven Serverless Data Analytics & Insights on AWS** project is planned over **four weeks**: requirements analysis and preparation, data processing and analytics, website and backend development, and testing and workshop completion. This schedule is intended to support delivery of the project and its outputs.

| Phase | Main activities | Deliverables |
|---|---|---|
| **Week 1 — Analysis and preparation** | Define requirements and use cases; design the AWS architecture; configure IAM, S3, SQS, DLQs, and DynamoDB. | Proposal, architecture diagram, and initial storage and data-ingestion setup. |
| **Week 2 — Data processing and analytics** | Deploy Lambda ETL; convert CSV data to Parquet; manage batch status; configure Glue Data Catalog, Athena, and the Analytics Worker. | Automated ETL pipeline, Curated data, and JSON KPI reports. |
| **Week 3 — Website and backend development** | Configure Cognito, API Gateway, and Lambda backend; build the React dashboard and charts; deploy through GitHub and AWS Amplify. | Website connected to APIs, displaying data and enforcing Admin/Analyst access. |
| **Week 4 — Testing and completion** | Test the end-to-end workflow, authentication, and permissions; monitor CloudWatch and costs; complete workshop documentation and clean up resources. | Tested system, demo website, user guide, and final report. |

## 6. Budget and Cost Estimate

- **Deployment Region:** `ap-southeast-2` (Sydney).
- The hands-on project uses a target monitoring budget of **USD 200 per month**. The team allocates this amount across AWS services to help manage costs during implementation. AWS Budgets tracks usage and sends alerts when configured thresholds are reached.

| Service group | Planned allocation (USD/month) | Cost control basis |
|---|---:|---|
| Amazon S3 (Raw, Curated, Reports) | 15 | Limit storage and object counts; remove old demo data. |
| AWS Lambda (Backend, ETL, Analytics) | 20 | Choose appropriate memory and timeouts; avoid prolonged retries. |
| Amazon API Gateway and Cognito | 15 | Limit requests and demo users; monitor usage. |
| Amazon SQS and DynamoDB | 15 | Monitor requests, batches, status data, and retention. |
| Amazon Athena and AWS Glue Data Catalog | 25 | Use Parquet, limit data scanned, and query only the required batch. |
| AWS Amplify Hosting | 15 | Monitor builds, storage, and website data transfer. |
| CloudWatch, SNS, and supporting services | 15 | Limit log retention and the number of alerts. |
| **Contingency** | **80** | **Reserve for increased load, repeated tests, configuration errors, or cost variation.** |
| **Total budget** | **200** | **Target allocation for the hands-on month.** |

The team will measure CSV and Parquet sizes, run a test batch to record Lambda duration and Athena data scanned, and estimate expected usage frequency. These inputs will be entered into the AWS Pricing Calculator before finalizing the estimate. The estimate will account for each service's pricing conditions and selected configuration.

Cost optimization will focus on Parquet and batch-scoped queries, appropriate Lambda settings, log retention, budget alerts, and resource cleanup. A total cost, savings percentage, or payback period is not claimed without measured data.

## 7. Risks and Mitigation

The following matrix uses qualitative impact to prioritize risks to the pipeline, APIs, and website. Mitigations combine service configuration, status monitoring, and testing during implementation. Likelihood should be reassessed when operational data becomes available.

| Risk | Impact | Mitigation | Testing and response |
|---|---|---|---|
| CSV has an invalid format or missing fields | High: ETL cannot produce valid data. | Lambda ETL validates the structure and logs errors. | Agree on a schema, test invalid files, and clearly explain errors so an Admin can correct the data. |
| Lambda processing fails | High: A batch stops or is delayed. | SQS retries, DLQs, and CloudWatch Logs. | Check timeout, memory, libraries, and status updates on failure. |
| SQS messages fail repeatedly | High: A request remains incomplete. | Ingestion and Analytics DLQs. | Monitor the DLQs and identify the cause before retrying a message. |
| Duplicate data or processing requests | High: Batch status or reports may be incorrect. | Use Batch IDs and DynamoDB to manage status. | Test redelivery and check batch status before processing a message again. |
| Athena query fails | High: A report cannot be generated. | The worker monitors query execution; logs support investigation. | Check SQL, schema, batch partition, and S3/Glue/Athena permissions before retrying. |
| IAM, JWT, or role configuration is incorrect | High: Valid access may be denied or excess access granted. | Execution roles, JWT Authorizer, and Lambda permission checks. | Test Admin and Analyst access, Active Batch restrictions, and missing or invalid tokens. |
| Budget is exceeded | High: Costs may be higher than expected. | AWS Budgets, cost monitoring, and resource cleanup. | Complete the estimate, check alerts, and review services driving cost increases. |
| Backend and dashboard are incompatible | High: Uploads or reports may not work. | Align API contracts, CORS, and frontend configuration. | Check JSON, routes, environment variables, and integration behavior after changes. |

## 8. Expected Outcomes and Acceptance Criteria

- **Automated ingestion and processing:** An Admin uploads the three CSV files (Artists, Tracks, Albums) as a batch; the system triggers ETL, normalizes the data, and converts it to Parquet.
- **Data management:** Data is organized into S3 Raw, Curated, and Reports. DynamoDB tracks batch status, and analytics starts only when sufficient valid data is ready.
- **Analytics and reporting:** AWS Glue Data Catalog and Amazon Athena query the data, aggregate KPIs, and produce JSON reports for the dashboard.
- **Website and visualization:** The React dashboard supports sign-in, CSV uploads, batch tracking, data lookup, and KPI and chart displays.
- **Security and access control:** Amazon Cognito and API Gateway authenticate users. Admins manage data; Analysts can view reports for the Active Batch only.
- **Monitoring and cost:** CloudWatch monitors system activity, SQS/DLQs support error handling, and AWS Budgets tracks the **USD 200 monthly** budget.
- **Workshop completion:** The project includes a user guide, architecture diagram, evidence images, testing workflow, and cleanup instructions so learners can repeat the deployment.

Acceptance will be evaluated through the end-to-end data workflow, report correctness, access controls, and the ability to repeat the workshop. Processing time and resource usage will be recorded during testing to assess the deployed configuration.
