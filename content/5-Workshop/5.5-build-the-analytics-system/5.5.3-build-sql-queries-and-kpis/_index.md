---
title: "5.5.3. Build SQL Queries and KPIs"
weight: 3
translationKey: "spotify-5-5-3"
---

{{< workshopstyle >}}

**Dashboard queries**

Use Amazon Athena to prepare the metrics and chart data shown in the dashboard. The screenshots below show the queries and results for each analysis:

**Total artists, tracks, and albums**

![]({{< siteurl "images/workshop/image48.png" >}})

**Top 10 artists by followers**

![]({{< siteurl "images/workshop/image49.png" >}})

**Tracks released by year**

![]({{< siteurl "images/workshop/image50.png" >}})

**Top 10 tracks**

![]({{< siteurl "images/workshop/image51.png" >}})

**Track popularity distribution**

![]({{< siteurl "images/workshop/image52.png" >}})

**Top 10 genres**

![]({{< siteurl "images/workshop/image53.png" >}})

**Average artist popularity by genre**

![]({{< siteurl "images/workshop/image54.png" >}})

**Albums released by year**

![]({{< siteurl "images/workshop/image55.png" >}})

**Track duration distribution**

![]({{< siteurl "images/workshop/image56.png" >}})

**Result**

Amazon Athena is configured with AWS Glue Data Catalog and an Amazon S3 Reports location for query results. The system can query Spotify data by batch and provide the foundation for aggregating KPIs and building analytics reports.

**Next step**

Continue to **[5.5.4. Deploy the Lambda Analytics Worker]({{< relref "/5-Workshop/5.5-build-the-analytics-system/5.5.4-deploy-lambda-analytics-worker" >}})**.
