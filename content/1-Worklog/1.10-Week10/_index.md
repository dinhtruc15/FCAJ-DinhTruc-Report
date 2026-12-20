---
title: "Week 10 Worklog"
date: 2024-01-01
weight: 2
chapter: false
pre: " <b> 1.10. </b> "
---

## Weekly Objectives

**Period:** 07/12/2026 - 11/12/2026

Study the Event-Driven Serverless Data Analytics architecture on AWS. Build the Spotify data analytics layer using AWS Glue Data Catalog and Amazon Athena. Implement an analytics request processing workflow with Amazon SQS and AWS Lambda. Integrate Amazon Bedrock to generate AI Insights reports. Store analytics results and prepare for integration with the Dashboard.

## Tasks Performed During the Week

| Day | Task Description | Start Date | End Date | Reference Materials |
| --- | --- | --- | --- | --- |
| 2 | **Analyze the architecture and prepare data**<br>• Study the project's overall architecture.<br>• Define the role and scope of work of the Analytics & Insights layer.<br>• Explore the structure of the Artists, Tracks, and Albums data.<br>• Identify the KPIs to analyze. | 07/12/2026 | 07/12/2026 | Project architecture, Spotify Dataset, AWS Documentation |
| 3 | **Build AWS Glue Data Catalog and Amazon Athena**<br>• Define the schemas for the three data tables.<br>• Connect to the Parquet data in Amazon S3 Curated.<br>• Verify that the tables can be queried and joined.<br>• Execute SQL queries to calculate KPIs. | 08/12/2026 | 08/12/2026 | [Amazon Athena](<https://aws.amazon.com/vi/athena/?nc=sn&loc=1&trk=0f9b78b8-4ea2-40da-a050-84d0322ff9e1&sc_channel=ps>) |
| 4 | **Deploy the Analytics Queue and Lambda Analytics Worker**<br>• Configure the Amazon SQS Analytics Queue and Dead-Letter Queue (DLQ).<br>• Build a Lambda function to process analytics requests.<br>• Integrate Athena to execute SQL queries and aggregate KPI results. | 09/12/2026 | 09/12/2026 | [Amazon SQS](<https://aws.amazon.com/vi/sqs/>)<br>[AWS Lambda](<https://aws.amazon.com/vi/lambda/>) |
| 5 | **Learn about to integrate Amazon Bedrock to generate Insights**<br>• Learn how to use a Foundation Model on Amazon Bedrock.<br>• Design prompts based on KPI results.<br>• Check the relevance of the responses. | 10/12/2026 | 10/12/2026 | [Amazon Bedrock](<https://aws.amazon.com/vi/bedrock/>) |
| 6 | **Complete the Analytics & Insights layer**<br>• Store dashboard.json and ai\_insights.json results in Amazon S3 Reports.<br>• Verify the processing flow from the Analytics Queue to the output results.<br>• Prepare to integrate the data with the API and Dashboard.<br>• Compile the implementation results. | 11/12/2026 | 11/12/2026 | |

## Week 10 Learning Outcomes

- Understand the role of the Analytics layer in Spotify and how Artists, Tracks, and Albums data relate to the KPIs to be analyzed.
- Develop skills in defining schemas in AWS Glue Data Catalog and connecting Parquet data in S3 Curated for Athena queries.
- Gain experience using SQL to check data, join tables, and aggregate metrics for Spotify reports.
- Understand how the SQS Analytics Queue, DLQ, and Lambda Analytics Worker coordinate asynchronous analytics requests, from message receipt to Athena query execution.
- Reinforce the organization of dashboard.json reports in S3 Reports and checks of the result-generation flow as a basis for preparing data for the API and Dashboard.
