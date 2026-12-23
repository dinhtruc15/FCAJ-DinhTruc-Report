---
title: "Blog"
date: 2026-12-20
weight: 3
chapter: false
pre: "<b>3.3 </b>"
---

# AWS STORAGE BLOG | IS STORING EVERYTHING ON AMAZON S3 REALLY CHEAP?

When building a data pipeline or data lake, **Amazon S3** is a popular storage choice because it scales, is highly durable, and integrates well with many AWS services.

However, as the volume of data grows, storage costs can also increase significantly over time, especially for **logs, backups, and historical data**.

While learning about AWS, I read the AWS Storage Blog post **“Analyze access patterns and use the most cost-effective Amazon S3 storage class.”**

The point I found most interesting was:

**The storage class with the lowest storage price does not necessarily have the lowest total cost of use.**

So how can we optimize Amazon S3 storage costs?

### 1. Not all data should use the same storage class

Amazon S3 offers multiple storage classes for different access needs:

- **S3 Standard:** Suitable for frequently accessed data, such as data used by applications or analytics.
- **S3 Standard-IA:** Suitable for infrequently accessed data that still needs rapid retrieval. This class has retrieval fees and a minimum storage duration.
- **S3 Intelligent-Tiering:** Automatically moves data between access tiers based on usage, which is useful when access patterns are difficult to predict.
- **S3 Glacier:** Suitable for long-term, infrequently accessed data. Retrieval time varies by Glacier class, from milliseconds to several hours.

For example, data in a pipeline might be categorized like this:

- **Recent data** → S3 Standard
- **Historical data** → S3 Standard-IA / Intelligent-Tiering
- **Long-term archive** → S3 Glacier

This is only an example. The right choice depends on access frequency, retention period, and data recovery requirements.

### 2. How can S3 Lifecycle help optimize costs?

Instead of moving data manually, we can use **S3 Lifecycle rules** to automatically transition objects between storage classes or delete data when its retention period ends.

For example, a log retention policy might:

- Keep logs in **S3 Standard for the first 30 days** for frequent inspection and analysis.
- Transition them to **S3 Standard-IA after 30 days** if access becomes less frequent.
- Transition them to **S3 Glacier after 90 days** if they are mainly kept for long-term storage.

This can reduce storage costs without managing each object manually. The 30-day and 90-day periods are examples, not optimal settings for every system.

### 3. Why not move all old data to Glacier?

Imagine a company moves all historical data to a Glacier storage class with a low storage price. Later, the data analytics team needs to retrieve it to run a report or train a machine learning model.

The team may then encounter:

- Retrieval or restore charges.
- A wait for the restore process to finish before the data can be used.
- Storage class transition fees.
- Charges related to the minimum storage duration.

Retrieval time also differs between Glacier classes. Therefore, **storage optimization should consider the total cost of use, not only the storage price per GB.**

### 4. Analyze access patterns before optimizing

The AWS Storage Blog discusses **S3 Storage Lens** and **S3 Storage Class Analysis** as tools that can inform storage decisions.

- **S3 Storage Lens** provides visibility into storage usage, activity, and cost optimization opportunities.
- **S3 Storage Class Analysis** analyzes access frequency over time to help identify when a storage class transition may be appropriate.

The process can be summarized in three steps:

1. **Enable:** Turn on Storage Class Analysis to collect data.
2. **Analyze:** Review access frequency and determine whether access patterns are predictable.
3. **Act:** Choose S3 Lifecycle or Intelligent-Tiering based on the analysis.

For example:

- If access patterns are **stable and predictable**, S3 Lifecycle rules may be appropriate.
- If access patterns **change and are difficult to predict**, S3 Intelligent-Tiering may be worth considering.

### 5. Should Intelligent-Tiering be used for all data?

In my view, S3 Intelligent-Tiering is useful when access frequency cannot be determined in advance. It can move data between access tiers automatically without requiring many custom Lifecycle rules.

However, keep in mind:

- Monitoring and automation fees apply to eligible objects.
- Objects smaller than 128 KB are not automatically tiered.
- For data with stable access patterns, Lifecycle rules may be a better fit.

Intelligent-Tiering is therefore not always the cheapest option for every workload.

### 6. What I learned

After reading the article, I realized that:

**Optimizing Amazon S3 costs is not simply a matter of choosing the cheapest storage class. It means choosing a class that fits how the data is actually used.**

An effective storage strategy balances:

- Storage cost.
- Access frequency.
- Retrieval and restore time.
- Request and transition costs.

For data lakes and pipelines that continue to grow, analyzing access patterns and setting suitable Lifecycle rules can help manage costs over the long term.

<p><img src="{{< siteurl "images/report/blog_01.png" >}}" alt="" style="max-width: 100%; height: auto;"></p>

### References

- [AWS Storage Blog – Analyze access patterns and use the most cost-effective Amazon S3 storage class](https://aws.amazon.com/blogs/storage/analyze-access-patterns-and-use-the-most-cost-effective-amazon-s3-storage-class/)
- [AWS Documentation – Understanding and managing Amazon S3 storage classes](https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html)
- [AWS Documentation – Managing the lifecycle of objects](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html)
- [AWS Documentation – Amazon S3 Storage Lens](https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens.html)

<p><strong style="font-size: 20px;">Post Link:</strong> <a href="https://www.facebook.com/groups/awsstudygroupfcj/permalink/2368193963945562/?rdid=kQZm0cJYh2rNRpFW#">https://www.facebook.com/groups/awsstudygroupFCAJ/posts/2365986600832965?notif_id=1796882908691286&amp;notif_t=group_post_approved&amp;ref=notif</a></p>

<p><strong style="font-size: 20px;">Image:</strong></p>

<p><img src="{{< siteurl "images/report/blog3.jpg" >}}" alt="" style="max-width: 100%; height: auto;"></p>