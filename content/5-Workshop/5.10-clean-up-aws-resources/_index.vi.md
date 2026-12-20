---
title: "5.10. Dọn dẹp tài nguyên AWS"
weight: 10
translationKey: "spotify-5-10"
---

{{< workshopstyle >}}

**Tổng quan**

Sau khi hoàn thành Workshop **Spotify Event-Driven Serverless Data Analytics & Insights on AWS**, hãy kiểm tra và dọn dẹp các tài nguyên của dự án không còn sử dụng nhằm hạn chế chi phí phát sinh và quản lý môi trường AWS hiệu quả. Trước khi xóa, cần lưu lại dữ liệu, mã nguồn, nhật ký và hình ảnh minh chứng cần thiết cho báo cáo hoặc buổi trình diễn sau này.

**1. Dọn dẹp Amazon API Gateway và AWS Lambda**

**1.1. Amazon API Gateway**

1. Truy cập **AWS Management Console → Amazon API Gateway → APIs** và chọn `spotify-http-api`.
2. Kiểm tra Routes và Integrations để xác nhận API thuộc hệ thống Spotify Analytics.
3. Chọn API, nhấn **Delete** và xác nhận thao tác.
4. Kiểm tra lại danh sách API sau khi xóa.

![]({{< siteurl "images/workshop/image128.png" >}})

![]({{< siteurl "images/workshop/image129.png" >}})

![]({{< siteurl "images/workshop/image130.png" >}})

**1.2. AWS Lambda**

1. Truy cập **AWS Lambda → Functions**.
2. Kiểm tra các Lambda Functions thuộc dự án:
   - `spotify-lambda-api`
   - `spotify-lambda-reports-api`
   - `spotify-lambda-query-api`
   - `spotify-lambda-etl`
   - `spotify-lambda-analytics-worker`
3. Đối chiếu tên, cấu hình và các dịch vụ liên kết để tránh xóa nhầm Lambda của hệ thống khác.
4. Chọn Lambda Function của dự án, nhấn **Actions → Delete** và xác nhận.
5. Kiểm tra lại danh sách Functions sau khi xóa.

![]({{< siteurl "images/workshop/image131.png" >}})

![]({{< siteurl "images/workshop/image132.png" >}})

![]({{< siteurl "images/workshop/image133.png" >}})

**2. Dọn dẹp Amazon SQS và Amazon DynamoDB**

**2.1. Amazon SQS**

1. Truy cập **Amazon SQS → Queues**.
2. Kiểm tra các hàng đợi đã sử dụng trong hệ thống:
   - Ingestion Queue và Dead-Letter Queue tương ứng.
   - Analytics Queue và Dead-Letter Queue tương ứng.
3. Chọn từng hàng đợi của dự án, nhấn **Delete** và xác nhận thao tác.
4. Kiểm tra lại danh sách hàng đợi sau khi xóa.

![]({{< siteurl "images/workshop/image134.png" >}})

![]({{< siteurl "images/workshop/image135.png" >}})

![]({{< siteurl "images/workshop/image136.png" >}})

**2.2. Amazon DynamoDB**

1. Truy cập **Amazon DynamoDB → Tables**.
2. Tìm bảng `spotify-dataset-status`.
3. Chọn bảng, nhấn **Delete** và thực hiện các bước xác nhận trên AWS Console.
4. Kiểm tra lại danh sách Tables để xác nhận bảng đã được xóa.

![]({{< siteurl "images/workshop/image137.png" >}})

![]({{< siteurl "images/workshop/image138.png" >}})

![]({{< siteurl "images/workshop/image139.png" >}})

**3. Dọn dẹp AWS Glue Data Catalog và Amazon Athena**

**3.1. AWS Glue Data Catalog**

1. Truy cập **AWS Glue → Data Catalog → Databases**.
2. Tìm database `spotify_analytics`.
3. Kiểm tra các bảng Artists, Tracks và Albums đã được tạo cho dự án.
4. Xóa các bảng metadata không còn sử dụng, sau đó xóa database `spotify_analytics`.
5. Kiểm tra lại danh sách Databases và Tables.

![]({{< siteurl "images/workshop/image140.png" >}})

![]({{< siteurl "images/workshop/image141.png" >}})

![]({{< siteurl "images/workshop/image142.png" >}})

**3.2. Kiểm tra Amazon Athena**

1. Truy cập **Amazon Athena → Workgroups**.
2. Kiểm tra danh sách Workgroups và xác nhận chỉ có Workgroup mặc định `primary`.
3. Giữ nguyên `primary` vì dự án không có Workgroup riêng cần xóa.
4. Truy cập **Query editor → Query settings** và kiểm tra vị trí lưu kết quả truy vấn.
5. Kiểm tra các Amazon S3 Bucket được sử dụng để lưu dữ liệu và kết quả phân tích của dự án.

![]({{< siteurl "images/workshop/image143.png" >}})

**4. Dọn dẹp Amazon S3**

1. Truy cập **Amazon S3 → Buckets** và kiểm tra các bucket của dự án:
   - `spotify-analytics-raw`
   - `spotify-analytics-curated`
   - `spotify-analytics-reports`
2. Sao lưu các dữ liệu cần giữ lại.
3. Với từng bucket của dự án, chọn **Empty** và xác nhận để xóa các đối tượng bên trong.
4. Sau khi bucket đã trống, chọn **Delete** và xác nhận thao tác.
5. Kiểm tra lại danh sách Buckets để xác nhận các bucket của dự án đã được xóa.

![]({{< siteurl "images/workshop/image144.png" >}})

![]({{< siteurl "images/workshop/image145.png" >}})

![]({{< siteurl "images/workshop/image146.png" >}})

![]({{< siteurl "images/workshop/image147.png" >}})

**5. Kiểm tra Amazon CloudWatch**

1. Truy cập **Amazon CloudWatch → Logs → Log groups**.
2. Tìm các Log Groups liên quan đến Lambda Functions của dự án Spotify Analytics.
3. Lưu lại những nhật ký cần thiết để minh chứng hoạt động hệ thống hoặc quá trình xử lý lỗi.
4. Chọn các Log Groups không còn sử dụng, nhấn **Actions → Delete log group(s)** và xác nhận.
5. Kiểm tra lại danh sách Log Groups sau khi xóa.

![]({{< siteurl "images/workshop/image148.png" >}})

![]({{< siteurl "images/workshop/image149.png" >}})

![]({{< siteurl "images/workshop/image150.png" >}})

**6. Dọn dẹp Amazon Cognito và AWS Amplify**

Chỉ thực hiện phần này sau khi đã hoàn tất trình diễn và không còn nhu cầu sử dụng Website Spotify Analytics.

**6.1. Amazon Cognito**

1. Truy cập **Amazon Cognito → User pools**.
2. Chọn User Pool được dùng để xác thực tài khoản Admin và Analyst.
3. Xác nhận không còn ứng dụng nào phụ thuộc vào User Pool này.
4. Chọn **Delete user pool** và xác nhận thao tác.
5. Kiểm tra lại danh sách User Pools sau khi xóa.

![]({{< siteurl "images/workshop/image151.png" >}})

![]({{< siteurl "images/workshop/image152.png" >}})

![]({{< siteurl "images/workshop/image153.png" >}})

![]({{< siteurl "images/workshop/image154.png" >}})

![]({{< siteurl "images/workshop/image155.png" >}})

**6.2. AWS Amplify**

1. Truy cập **AWS Amplify → All apps**.
2. Chọn ứng dụng Spotify Analytics đã kết nối với GitHub.
3. Mở **Settings** của ứng dụng, tìm **Delete app** và làm theo hướng dẫn xác nhận trên AWS Console.
4. Kiểm tra lại danh sách ứng dụng sau khi xóa.

![]({{< siteurl "images/workshop/image156.png" >}})

![]({{< siteurl "images/workshop/image157.png" >}})

![]({{< siteurl "images/workshop/image158.png" >}})

**7. Kiểm tra chi phí AWS sau khi dọn dẹp**

1. Truy cập **AWS Billing and Cost Management**.
2. Mở **Cost Explorer** để kiểm tra chi phí phát sinh theo từng dịch vụ AWS.
3. Truy cập **Budgets** và tìm Budget `spotify-project-budget`.
4. Kiểm tra mức ngân sách và các cảnh báo chi phí đã cấu hình; đối chiếu với ngân sách thực hành dự kiến 200 USD của dự án.
5. Kiểm tra các tài nguyên của dự án còn hoạt động trong những dịch vụ đã sử dụng.
6. Tiếp tục theo dõi chi phí trong những ngày sau khi dọn dẹp để phát hiện tài nguyên còn sót hoặc khoản phí cập nhật muộn.

![]({{< siteurl "images/workshop/image159.png" >}})

**Kết quả**

Sau khi hoàn tất dọn dẹp, các tài nguyên không còn sử dụng của dự án được kiểm tra và xóa nhằm hạn chế chi phí phát sinh. Các dịch vụ được rà soát gồm Amazon API Gateway, AWS Lambda, Amazon SQS, DynamoDB, AWS Glue Data Catalog, Amazon S3, CloudWatch, Amazon Cognito và AWS Amplify. Workgroup mặc định `primary` của Amazon Athena được giữ nguyên.

Cuối cùng, kiểm tra AWS Billing and Cost Management để theo dõi chi phí và xác nhận không còn tài nguyên không cần thiết của dự án.


