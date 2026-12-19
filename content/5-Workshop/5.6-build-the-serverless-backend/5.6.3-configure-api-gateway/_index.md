---
title: "5.6.3. Configure API Gateway"
weight: 3
translationKey: "spotify-5-6-3"
---

{{< workshopstyle >}}

## Overview

Amazon API Gateway provides endpoints for the React application to communicate with the serverless backend. The project uses an **HTTP API** integrated with AWS Lambda functions for batch management, presigned URL creation, data queries, and analytics reports. A **JWT Authorizer** validates Amazon Cognito tokens before forwarding requests to the Lambda backend.

## 1. Create an HTTP API

1. In the AWS Management Console, open **Amazon API Gateway**.
2. Choose **Create API → HTTP API → Build**.
3. Configure the API:
   - **API name:** `spotify-http-api`
   - **API type:** HTTP API
   - **AWS Region:** `ap-southeast-2`
   - **Stage:** `$default`
4. Review the settings and create the API.

{{< workshopimage src="images/5-Workshop/image83.png" >}}

## 2. Configure API routes

In `spotify-http-api`, open **Routes** and verify or create routes that match the backend functions. The project routes cover uploads, batch management, reports, and data queries. The reports route is:

- **Method:** GET
- **Resource path:** `/reports/{batchId}`
- **Integration:** `spotify-lambda-reports-api`

Verify each route's HTTP method and path.

{{< workshopimage src="images/5-Workshop/image84.png" >}}

## 3. Integrate API Gateway with AWS Lambda

Open **Integrations** in `spotify-http-api` and verify the Lambda integration for each route:

- **`spotify-lambda-api`:** Manages batches and creates presigned URLs.
- **`spotify-lambda-reports-api`:** Reads JSON reports from Amazon S3 Reports.
- **`spotify-lambda-query-api`:** Handles data lookup requests.

For `GET /reports/{batchId}`, verify the integration targets `spotify-lambda-reports-api`. Check that **Payload format version 2.0** is configured and API Gateway is allowed to invoke the Lambda function.

{{< workshopimage src="images/5-Workshop/image85.png" >}}

## 4. Configure a JWT Authorizer

The JWT Authorizer validates tokens issued by Amazon Cognito.

1. In API Gateway, choose **Authorization → Manage authorizers → Create**.
2. Choose **JWT** as the authorizer type.
3. Configure:
   - **Identity source:** `$request.header.Authorization`
   - **Issuer URL:** The Cognito User Pool URL
   - **Audience:** The Cognito App Client ID

The issuer URL has this format: <https://cognito-idp.ap-southeast-2.amazonaws.com/ap-southeast-2_oEqzic73g>.

4. Choose **Create**.

{{< workshopimage src="images/5-Workshop/image86.png" >}}

## 5. Assign the JWT Authorizer to routes

In **Authorization**, select the routes to protect and assign the JWT Authorizer. Save the configuration and verify the authorization status. API Gateway validates the JWT before forwarding a request; the Lambda backend then checks the user's **Admin** or **Analyst** role.

- **Admin:** Can manage data and access reports.
- **Analyst:** Can view reports for the active batch only.

{{< workshopimage src="images/5-Workshop/image87.png" >}}

## 6. Configure CORS

CORS allows the browser-based React application hosted on AWS Amplify to call API Gateway.

1. In the `spotify-http-api` HTTP API, choose **CORS**.
2. Configure the values to match the deployed application:
   - **Access-Control-Allow-Origin:** The project's AWS Amplify website URL
   - **Access-Control-Allow-Methods:** GET, POST, PUT, and OPTIONS, as required by the routes
   - **Access-Control-Allow-Headers:** Content-Type and Authorization
3. Choose **Save**.

{{< workshopimage src="images/5-Workshop/image88.png" >}}

## 7. Check the Invoke URL

1. In API Gateway, choose **Stages → `$default`**.
2. Copy the API's Invoke URL. It has a format like `https://21u2i4ijb3.execute-api.ap-southeast-2.amazonaws.com/`.
3. Use this URL in the React application to send requests to the backend.

{{< workshopimage src="images/5-Workshop/image89.png" >}}

## Result

Amazon API Gateway connects the React frontend to the Lambda backend and protects routes with a JWT Authorizer. The system can authenticate users, enforce Admin/Analyst access, manage data, and serve Spotify analytics through API endpoints.

## Next step

Continue to **[5.7. Build and Deploy the Website]({{< relref "/5-Workshop/5.7-develop-and-deploy-website" >}})**.
