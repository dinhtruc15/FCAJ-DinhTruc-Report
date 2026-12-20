---
title: "Week 5 Worklog"
date: 2024-01-01
weight: 1
chapter: false
pre: " <b> 1.5. </b> "
---

## Weekly Objectives

**Period:** 02/11/2026 - 06/11/2026

Improve skills in resource management and AWS cost optimization using Lambda, and manage and control access with IAM, Resource Tag, and Permission Boundary. Practice data encryption with AWS KMS and test security policies.

## Tasks Performed During the Week

| Day | Task Description | Start Date | End Date | Reference Materials |
| --- | --- | --- | --- | --- |
| 2 | **Optimize EC2 costs with Lambda**<br>• Create a VPC, Security Group, and EC2 Instance.<br>• Tag the Instance and create an IAM Role for Lambda.<br>• Create a Lambda Function to automatically start/stop EC2.<br>• Configure Slack notifications, test the solution, and clean up resources. | 02/11/2026 | 02/11/2026 | [Optimize EC2 Costs](<https://000032.awsfcaj.com/>)<br>[Instructional Video](<https://www.youtube.com/watch?v=j9hGJXIDdBQ&list=PLahN4TLWtox2a3vElknwzU_urND8hLn1i&index=164>) |
| 3 | **Manage resources using Tags and Resource Groups**<br>• Learn about Tags and AWS Resource Groups.<br>• Practice adding, deleting, and filtering resources by Tag.<br>• Manage Tags using the Console and CLI.<br>• Create a Resource Group and check the results. | 03/11/2026 | 03/11/2026 | [Manage Tags](<https://000027.awsfcaj.com/2-using-tags/2.1-using-tags-console/2.1.2-manage-tag/>)<br>[Resource Groups](<https://000027.awsfcaj.com/3-resource-group/>) |
| 4 | **Manage access to EC2 Resource Tags with AWS IAM**<br>• Create an IAM User, IAM Policy, and IAM Role.<br>• Configure EC2 access permissions based on Resource Tags.<br>• Practice Switch Role and check access policies.<br>• Test access permissions and modify Tags. | 04/11/2026 | 04/11/2026 | [Create an IAM User](<https://000028.awsfcaj.com/2-createiamuser/>)<br>[Create an IAM Policy](<https://000028.awsfcaj.com/3-createiampolicy/>)<br>[Create an IAM Role](<https://000028.awsfcaj.com/4-createiamrole/>) |
| 5 | **IAM Permission Boundary**<br>• Create a permission-limiting Policy and an IAM User.<br>• Configure a Permission Boundary and test access permissions.<br>**Encrypt data with AWS KMS**<br>• Create an IAM Policy, Role, and KMS encryption key.<br>• Practice encrypting S3 data.<br>• Learn about CloudTrail and Athena to inspect activity. | 05/11/2026 | 05/11/2026 | [Create a Permission-Limiting Policy](<https://000030.awsfcaj.com/2-createpolicy/>)<br>[Create an IAM User](<https://000030.awsfcaj.com/3-createiamuser/>)<br>[Test IAM Permissions](<https://000030.awsfcaj.com/4-checkuser/>)<br>[Create an IAM Role for KMS](<https://000033.awsfcaj.com/2-create-role-user/2.1-create-role/>)<br>[Create an AWS KMS Key](<https://000033.awsfcaj.com/3-create-kms/>) |
| 6 | **IAM Role & Condition**<br>• Learn about IAM and the Assume Role mechanism.<br>• Create an IAM Group, IAM User, and IAM Role.<br>• Configure Switch Role.<br>• Restrict access by IP address and time.<br>• Test policies and clean up resources. | 06/11/2026 | 06/11/2026 | [IAM Role and Condition](<https://000044.awsfcaj.com/>)<br>[IAM Role and Condition](<https://000044.awsfcaj.com/3-create-iam-user/3.1-createuser/>) |

## Week 5 Learning Outcomes

- Understand how Lambda, IAM Roles, and Tags can automate EC2 start/stop operations, and gain experience testing the workflow and monitoring Slack notifications.
- Practice organizing, finding, and managing resources with Tags, Resource Groups, the Console, and CLI, recognizing the value of consistent tagging.
- Develop skills in building Resource Tag-based IAM Policies and checking permissions after switching roles or changing Tags.
- Distinguish the roles of Policies, Permission Boundaries, and Conditions in restricting permissions, and understand IP address and time conditions through the IAM exercises.
- Gain initial experience configuring IAM Roles, Policies, and AWS KMS keys to practice encrypting S3 data.
- Recognize the roles of CloudTrail and Athena in inspecting activity on AWS through the topics studied.
