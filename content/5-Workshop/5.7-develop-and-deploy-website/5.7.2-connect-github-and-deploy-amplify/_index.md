---
title: "5.7.2. Connect GitHub and Deploy with Amplify"
weight: 2
translationKey: "spotify-5-7-2"
---

{{< workshopstyle >}}

## Overview

AWS Amplify Hosting deploys the Spotify Analytics React application to the web. When connected to GitHub, Amplify can retrieve source code, build the application, and deploy website updates when the configured branch changes.

## 1. Publish the React source to GitHub

1. Create a GitHub repository for the Spotify Analytics source code.
2. Push the React application from your computer to the repository.
3. Confirm that the source is on the `main` branch.

{{< workshopimage src="images/5-Workshop/image95.png" >}}

## 2. Create an AWS Amplify app

1. Open **AWS Management Console → AWS Amplify** and choose **Deploy an app**.
2. Select **GitHub** as the source provider.
3. Authorize the GitHub connection if prompted.
4. Select the Spotify Analytics repository and the `main` branch.

{{< workshopimage src="images/5-Workshop/image96.png" >}}

## 3. Configure the Amplify app

Review the app settings:

- **App name:** `spotify-analytics-aw`
- **Repository provider:** GitHub
- **Branch:** `main`
- **Framework:** React
- **Hosting service:** AWS Amplify Hosting

Check the detected build settings and confirm that the output directory matches the build tool used by the project. Save the configuration and continue with deployment.

{{< workshopimage src="images/5-Workshop/image97.png" >}}

{{< workshopimage src="images/5-Workshop/image98.png" >}}

{{< workshopimage src="images/5-Workshop/image99.png" >}}

{{< workshopimage src="images/5-Workshop/image100.png" >}}

## 4. Configure environment variables

Frontend configuration can be stored as AWS Amplify environment variables.

1. Open the `spotify-analytics-aw` app.
2. Choose **Hosting → Environment variables**.
3. Check or configure the values expected by the React source:
   - **VITE_API_URL:** `https://21u2i4ijb3.execute-api.ap-southeast-2.amazonaws.com/`
   - **VITE_COGNITO_CLIENT_ID:** `6a6jtmeld68bnrf0ne0vlb8onn`
   - **VITE_COGNITO_DOMAIN:** `ap-southeast-2oeqzic73g.auth.ap-southeast-2.amazoncognito.com`
   - **VITE_COGNITO_USER_POOL_ID:** `ap-southeast-2_oEqzic73g`
4. Save the settings. If a build-time variable changes, redeploy so the website uses its new value.

{{< workshopimage src="images/5-Workshop/image101.png" >}}

## 5. Build and deploy the website

1. In AWS Amplify, open the `main` branch.
2. Check the **Build** and **Deploy** stages.
3. If the build fails, review the Build Logs for errors.
4. Confirm deployment succeeded before opening the website.

## 6. Open the deployed website

Amplify provides a default domain after deployment.

1. In AWS Amplify, open the `spotify-analytics-aw` app.
2. Open the domain for the `main` branch.
3. Check the Spotify Analytics website and sign in to verify dashboard access.

{{< workshopimage src="images/5-Workshop/image102.png" >}}

{{< workshopimage src="images/5-Workshop/image103.png" >}}

{{< workshopimage src="images/5-Workshop/image104.png" >}}

## 7. Verify GitHub automatic deployments

When automatic builds are enabled, pushes to `main` can trigger a new deployment.

1. Make a small change to the React source.
2. Commit and push it to GitHub.
3. In AWS Amplify, check the deployment history for `main`.
4. Verify the website after deployment completes.

{{< workshopimage src="images/5-Workshop/image105.png" >}}

## Result

The Spotify Analytics website is hosted on AWS Amplify and connected to its GitHub repository. Updates can be deployed from GitHub, and users can access the sign-in, data management, and analytics report features through the website.

## Next step

Continue to **[5.8. User Guide and Demonstration]({{< relref "/5-Workshop/5.8-user-guide-and-demonstration" >}})**.
