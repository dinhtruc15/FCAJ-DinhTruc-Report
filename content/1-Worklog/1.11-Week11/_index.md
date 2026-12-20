---
title: "Week 11 Worklog"
date: 2024-01-01
weight: 2
chapter: false
pre: " <b> 1.11 </b> "
---

## Weekly Objectives

**Period:** 14/12/2026 - 18/12/2026

Complete the integration of the Analytics & Insights layer with the project's other components. Test the data processing flow from ingestion to the Dashboard. Review security, monitoring capabilities, and AWS service costs. Develop Workshop materials that explain how to deploy the system. Complete the product, supporting documentation, and project results report.

## Tasks Performed During the Week

| Day | Task Description | Start Date | End Date | Reference Materials |
| --- | --- | --- | --- | --- |
| 2 | **Integrate the system and Dashboard**<br>• Coordinate with team members to integrate the Analytics layer with Ingestion and the Application Layer.<br>• Verify the mechanism that triggers analytics when data is ready.<br>• Verify that KPIs and AI Insights are displayed on the Dashboard. | 14/12/2026 | 14/12/2026 | [SPOTIFY DATA PLATFORM](https://main.dbhfjljg5y1dw.amplifyapp.com/) |
| 3 | **Test, secure, and monitor the system**<br>• Test the End-to-End data processing flow.<br>• Test cases where an Athena query fails, Lambda encounters an error, or a message is moved to the DLQ.<br>• Review IAM Permissions, CloudWatch Logs, and service costs. | 15/12/2026 | 15/12/2026 | |
| 4 | **Develop the Workshop content**<br>• Define the Workshop's objectives, target audience, and prerequisites.<br>• Complete the architecture diagram and explain the processing flow.<br>• Write instructions for deploying AWS Glue Data Catalog, Athena, and Spotify analytics queries. | 16/12/2026 | 16/12/2026 | |
| 5 | **Complete the Workshop deployment instructions**<br>• Write instructions for configuring SQS, the Lambda Analytics Worker, Amazon Bedrock, and S3 Reports.<br>• Add supporting images, query results, and Insights.<br>• Write instructions for testing, troubleshooting, and cleaning up AWS resources. | 17/12/2026 | 17/12/2026 | [GROUP REPORT](https://github.com/Trantien2005/spotify-analytics-aw/) |
| 6 | **Complete the Workshop and project report**<br>• Review the accuracy and completeness of the Workshop materials.<br>• Repeat the instructions to verify that the deployment can be reproduced.<br>• Finalize the supporting images, reference materials, and project deliverables.<br>• Compile the results and lessons learned. | 18/12/2026 | 18/12/2026 | Workshop materials, source code, test results<br>[INDIVIDUAL REPORT](https://github.com/dinhtruc15/FCAJ-DinhTruc-Report/)<br>[GROUP REPORT](https://github.com/Trantien2005/spotify-analytics-aw/) |

## Week 11 Learning Outcomes

- Gain further experience coordinating the integration of Ingestion, Analytics, and the Application Layer, particularly data readiness conditions and KPI presentation on the Dashboard.
- Develop skills in end-to-end testing and reviewing Athena failures, Lambda errors, and messages entering a DLQ rather than testing services only in isolation.
- Reinforce the use of IAM Permissions checks, CloudWatch Logs, and cost reviews to support system monitoring and troubleshooting.
- Develop technical writing skills by connecting architecture diagrams and data flows with Glue Data Catalog, Athena, SQS, the Analytics Worker, and S3 Reports in Workshop instructions.
- Understand the value of repeating instructions, organizing supporting images, and including testing and cleanup steps to make documentation easier to follow and reproduce.
