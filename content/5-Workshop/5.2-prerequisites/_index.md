---
title: "5.2. Prerequisites"
weight: 2
translationKey: "spotify-5-2"
---

{{< workshopstyle >}}

## Overview

Before starting the **Spotify Event-Driven Serverless Data Analytics & Insights on AWS** workshop, prepare an AWS account, appropriate IAM access, a development environment, source control, and the Spotify datasets. Preparing these items in advance helps the build, deployment, and testing steps go smoothly.

## Required tools

### 1. Node.js and npm

Download and install an LTS version of Node.js that is compatible with the project: <https://nodejs.org/>. Verify the installation:

```bash
node --version
npm --version
```

{{< workshopimage src="images/5-Workshop/image3.png" >}}

### 2. Python

Download Python at <https://www.python.org/downloads/>. Python is used to develop and test the Lambda code.

```bash
python --version
python -m pip --version
```

{{< workshopimage src="images/5-Workshop/image4.png" >}}

### 3. Git

Download and install Git from <https://git-scm.com/> and verify it:

```bash
git --version
```

{{< workshopimage src="images/5-Workshop/image5.png" >}}

### 4. Visual Studio Code

Use Visual Studio Code (<https://code.visualstudio.com/>) as the frontend and backend development environment. Recommended extensions include AWS Toolkit, Python, ESLint, and Prettier.

## Set up AWS access

### 1. Prepare an AWS account

Sign in to an active AWS account at <https://aws.amazon.com/> or create one there. In the upper-right navigation, choose the AWS Region for workshop resources and confirm that the AWS Management Console opens successfully.

{{< workshopimage src="images/5-Workshop/image6.png" >}}

### 2. Prepare IAM permissions

AWS Identity and Access Management (IAM) controls access to AWS resources. Open the IAM console, use an IAM user or role that is authorized to deploy the workshop, and confirm that it can create and manage the required resources.

{{< workshopimage src="images/5-Workshop/image7.png" >}}

### 3. Prepare GitHub and the project source

Sign in to <https://github.com/> and prepare a repository for the Spotify Analytics project.

{{< workshopimage src="images/5-Workshop/image8.png" >}}

### 4. Prepare the Spotify datasets

The workshop uses three CSV datasets:

- **artists.csv:** Artist information, popularity, and related attributes.
- **track.csv:** Track information, duration, popularity, and musical attributes.
- **albums.csv:** Album information, release dates, and related attributes.

These files are inputs to the ETL pipeline. The pipeline converts them to Parquet for analysis with Amazon Athena.

{{< workshopimage src="images/5-Workshop/image9.png" >}}

### 5. Set an AWS budget

Use AWS Budgets to monitor costs during the workshop. The target budget is **USD 200**. Configure cost alert thresholds and email notifications.

{{< workshopimage src="images/5-Workshop/image10.png" >}}

After preparing these items, continue to section 5.3 to configure Amazon S3 for Raw, Curated, and Reports data.

## Next step

Continue to **[5.3. Configure Amazon S3]({{< relref "/5-Workshop/5.3-amazon-s3" >}})**.
