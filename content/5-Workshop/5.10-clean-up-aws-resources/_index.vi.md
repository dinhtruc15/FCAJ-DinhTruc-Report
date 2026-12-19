---
title: "5.10. Dọn dẹp tài nguyên"
weight: 10
translationKey: "spotify-5-10"
---

{{< workshopstyle >}}

Sau khi hoàn thành Workshop **Spotify Event-Driven Serverless Data Analytics & Insights on AWS**, chúng ta tiến hành kiểm tra và dọn dẹp các tài nguyên AWS không còn sử dụng nhằm hạn chế chi phí phát sinh.

Trước khi xóa, cần sao lưu mã nguồn, dữ liệu và các kết quả phân tích cần thiết để phục vụ báo cáo và trình diễn hệ thống.

## 1. Sao lưu dữ liệu và mã nguồn

**Bước 1:** Kiểm tra Repository GitHub chứa mã nguồn React Spotify Analytics.

**Bước 2:** Sao lưu các tệp CSV, Parquet và báo cáo JSON cần giữ lại từ Amazon S3.

**Bước 3:** Lưu các hình ảnh minh chứng, kết quả kiểm thử và thông tin cấu hình cần thiết cho Workshop.

**Bước 4:** Xác nhận dữ liệu quan trọng đã được lưu trước khi thực hiện xóa tài nguyên.

## 2. Dọn dẹp AWS Amplify và Amazon Cognito

**Bước 1:** Truy cập **AWS Amplify → All apps**.

**Bước 2:** Chọn ứng dụng `spotify-analytics-aw`.

**Bước 3:** Nếu không còn nhu cầu sử dụng Website, chọn chức năng xóa ứng dụng và xác nhận thao tác.

**Bước 4:** Truy cập **Amazon Cognito → User pools**.

**Bước 5:** Chọn Cognito User Pool đã sử dụng trong Workshop và xóa nếu không còn ứng dụng nào phụ thuộc vào User Pool đó.

**Lưu ý:** Chỉ thực hiện các thao tác này sau khi đã hoàn thành phần trình diễn Website.

## 3. Dọn dẹp Amazon API Gateway và AWS Lambda

**Bước 1:** Truy cập **Amazon API Gateway → APIs**.

**Bước 2:** Chọn HTTP API `spotify-http-api` và xóa khi không còn sử dụng.

**Bước 3:** Truy cập **AWS Lambda → Functions**.

**Bước 4:** Kiểm tra các Lambda Functions đã triển khai:

- `spotify-lambda-api`

- `spotify-lambda-reports-api`

- `spotify-lambda-query-api`

- `spotify-lambda-etl`

- `spotify-lambda-analytics-worker`

**Bước 5:** Xóa các Lambda Functions không còn cần thiết.

## 4. Dọn dẹp Amazon SQS và DynamoDB

**Bước 1:** Truy cập **Amazon SQS → Queues**.

**Bước 2:** Kiểm tra các hàng đợi thuộc quy trình xử lý dữ liệu:

- Ingestion Queue và Dead-Letter Queue tương ứng.

- Analytics Queue và Dead-Letter Queue tương ứng.

**Bước 3:** Xóa các hàng đợi không còn sử dụng sau khi bảo đảm không còn thông điệp cần xử lý.

**Bước 4:** Truy cập **Amazon DynamoDB → Tables**.

**Bước 5:** Chọn bảng `spotify-dataset-status` và thực hiện xóa nếu không cần lưu trạng thái batch.

## 5. Dọn dẹp Amazon S3 và AWS Glue Data Catalog

**Bước 1:** Truy cập **Amazon S3 → Buckets**.

**Bước 2:** Kiểm tra ba bucket của dự án:

- **`spotify-analytics-raw`**: Dữ liệu CSV đầu vào
- **`spotify-analytics-curated`**: Dữ liệu Parquet sau ETL
- **`spotify-analytics-reports`**: Báo cáo JSON và kết quả truy vấn Athena

**Bước 3:** Sao lưu các dữ liệu cần giữ và kiểm tra các đối tượng trong từng bucket.

**Bước 4:** Xóa các đối tượng không còn sử dụng. Nếu bucket có bật Versioning, kiểm tra và xóa cả các phiên bản đối tượng cùng Delete Markers khi cần xóa hoàn toàn.

**Bước 5:** Xóa các bucket sau khi đã xác nhận không còn dữ liệu cần thiết.

**Bước 6:** Truy cập **AWS Glue → Data Catalog → Databases**.

**Bước 7:** Chọn database spotify_analytics, kiểm tra các bảng và xóa metadata không còn sử dụng.

## 6. Kiểm tra CloudWatch và IAM

**Bước 1:** Truy cập **Amazon CloudWatch → Logs → Log groups**.

**Bước 2:** Kiểm tra các Log Groups được tạo cho Lambda Functions của dự án.

**Bước 3:** Xóa các Log Groups không còn cần lưu giữ.

**Bước 4:** Truy cập **AWS IAM → Roles**.

**Bước 5:** Kiểm tra các IAM Roles và Policies phục vụ Workshop.

**Bước 6:** Chỉ xóa các Role và Policy không còn được tài nguyên khác sử dụng.

## 7. Kiểm tra chi phí AWS

**Bước 1:** Truy cập **AWS Billing and Cost Management**.

**Bước 2:** Mở **Cost Explorer** để theo dõi chi phí theo dịch vụ.

**Bước 3:** Truy cập **AWS Budgets** và kiểm tra Budget `spotify-project-budget` đã được cấu hình với mức 200 USD/tháng.

**Bước 4:** Kiểm tra các tài nguyên còn hoạt động và theo dõi chi phí sau khi hoàn tất dọn dẹp.

**Lưu ý:** Việc xóa tài nguyên không làm mất các khoản chi phí đã phát sinh trước đó. AWS Budgets là công cụ theo dõi và cảnh báo, không tự động giới hạn chi tiêu ở mức ngân sách đã đặt.

## Kết quả

Sau khi hoàn thành các bước dọn dẹp, những tài nguyên AWS không còn sử dụng được xác định và có thể xóa để hạn chế chi phí phát sinh.

Các dữ liệu, mã nguồn và hình ảnh minh chứng cần thiết được lưu giữ nhằm phục vụ quá trình tổng hợp báo cáo và trình diễn Workshop.

**Lưu ý:** Các bước xóa tài nguyên chỉ được thực hiện khi dự án không còn nhu cầu vận hành hoặc trình diễn.
