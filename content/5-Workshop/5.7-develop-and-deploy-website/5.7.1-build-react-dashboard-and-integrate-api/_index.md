---
title: "5.7.1. Build the React Dashboard and Integrate the API"
weight: 1
translationKey: "spotify-5-7-1"
---

{{< workshopstyle >}}

## Overview

The React dashboard is the main interface for Spotify Analytics. Users can sign in, manage data, and view analysis as charts. The application authenticates with Amazon Cognito, sends requests to the Lambda backend through API Gateway, and displays JSON reports generated from Amazon Athena.

## 1. Set up the React project

1. Create or open the Spotify Analytics website project directory.
2. Initialize the React application with the frontend build tool used by the project.
3. Install the libraries needed for the interface, API requests, and charts, including React, Chart.js, and related packages.

{{< workshopimage src="images/5-Workshop/image90.png" >}}

## 2. Build the website interface

The application provides these main features:

- **Login:** Sign in to the system.
- **Dashboard:** View a summary of Spotify data.
- **Upload:** Allow Admin users to upload CSV files.
- **Reports:** View analysis by Batch ID.
- **Charts:** Visualize analytics results.

Build the navigation, content, and dashboard layout. Add KPI components for Total Artists, Total Tracks, and Total Albums, then use Chart.js to display analysis results. Check the rendered data in a browser.

{{< workshopimage src="images/5-Workshop/image91.png" >}}

## 3. Integrate Amazon Cognito

Configure the Cognito User Pool and App Client in React, then add sign-in and sign-out. After a successful sign-in, the application receives a JWT from Cognito. Send the access token, or the token required by the JWT Authorizer configuration, with requests to API Gateway.

Show features appropriate to each role:

- **Admin:** Manage data, upload CSV files, and view analytics reports.
- **Analyst:** View reports for the active batch.

Role-based UI helps users navigate the application, but Lambda must still enforce access permissions on the backend.

{{< workshopimage src="images/5-Workshop/image92.png" >}}

## 4. Integrate data upload

The Upload feature lets Admin users send Spotify CSV files to the system with presigned URLs:

1. Admin selects CSV files in the website.
2. React requests a presigned URL from API Gateway.
3. Lambda API checks permissions and returns the URL.
4. The browser sends an HTTP PUT request directly to Amazon S3 Raw.
5. The system receives the data and starts ETL processing through SQS.

{{< workshopimage src="images/5-Workshop/image93.png" >}}

## 5. Display Spotify analytics reports

After ETL and the Analytics Worker finish, the JSON report is stored in S3 Reports. React retrieves it through the API Gateway route `GET /reports/{batchId}`, integrated with `spotify-lambda-reports-api`.

1. React requests the report for a Batch ID.
2. API Gateway validates the JWT and forwards the request to Lambda Reports API.
3. Lambda Reports API checks access and reads the report from S3 Reports.
4. React receives the JSON and updates the dashboard.

The tested report included **37,012 artists**, **438,938 tracks**, and **78,172 albums**. Top Artists data is also available for display.

{{< workshopimage src="images/5-Workshop/image94.png" >}}

## Result

The React dashboard provides an interface to Spotify Analytics with user authentication, API Gateway integration, CSV uploads, and KPI and chart displays. Next, the website source is published to GitHub and deployed through AWS Amplify Hosting.

## Next step

Continue to **[5.7.2. Connect GitHub and Deploy with Amplify]({{< relref "/5-Workshop/5.7-develop-and-deploy-website/5.7.2-connect-github-and-deploy-amplify" >}})**.
