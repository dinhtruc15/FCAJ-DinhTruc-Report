---
title: "5.6.1. Configure Amazon Cognito"
weight: 1
translationKey: "spotify-5-6-1"
---

{{< workshopstyle >}}

## Overview

Amazon Cognito authenticates users and manages their accounts for Spotify Analytics. The system uses a Cognito User Pool to manage sign-in and issue JSON Web Tokens (JWTs). User groups distinguish Admin and Analyst permissions.

## 1. Create an Amazon Cognito User Pool

1. Sign in to the AWS Management Console and open **Amazon Cognito**.
2. Choose **User pools → Create user pool**.
3. Configure the pool for the web application:
   - **Application type:** Single-page application (SPA)
   - **Application name:** `Spotify-web`
   - **Sign-in identifier:** Email
   - **Authentication:** Username/Password
   - **User Pool name:** `User pool - stwhwl`
4. Review password requirements, account recovery, and authentication options.
5. Choose **Create user pool**.

For a React application running in a browser, use a public app client. Do not store a client secret in frontend source code.

{{< workshopimage src="images/5-Workshop/image66.png" >}}

{{< workshopimage src="images/5-Workshop/image67.png" >}}

## 2. Create Admin and Analyst groups

The application uses two groups to implement role-based access control (RBAC).

1. In the User Pool, choose **Groups → Create group**.
2. Create a group named `Admin` that matches the value checked by the application code.
3. Repeat the process to create the `Analyst` group.

- **Admin:** Can upload data, manage batches, and view analytics results.
- **Analyst:** Can view the dashboard and reports for the active batch they are allowed to access.

Group names are case-sensitive and must match the checks in the Lambda API.

{{< workshopimage src="images/5-Workshop/image68.png" >}}

{{< workshopimage src="images/5-Workshop/image69.png" >}}

{{< workshopimage src="images/5-Workshop/image70.png" >}}

## 3. Create test accounts

1. In the User Pool, choose **Users → Create user**.
2. Enter the account details and configure sign-in.
3. Create one Admin account and one Analyst account for testing.
4. Open each account and add it to the appropriate group under **Group memberships**.

{{< workshopimage src="images/5-Workshop/image71.png" >}}

{{< workshopimage src="images/5-Workshop/image72.png" >}}

{{< workshopimage src="images/5-Workshop/image73.png" >}}

## 4. Verify authorization information in the JWT

After sign-in, Amazon Cognito provides a JWT to the application. Group information may appear in the `cognito:groups` claim. The backend must use the identity information verified by API Gateway to enforce role-based access. Hiding an Upload button in React alone does not protect the operation.

**Expected result:** The Cognito User Pool has an app client, two user groups, and test accounts, and is ready to integrate with the backend API.

## Next step

Continue to **[5.6.2. Deploy the Lambda APIs]({{< relref "/5-Workshop/5.6-build-the-serverless-backend/5.6.2-deploy-lambda-api" >}})**.
