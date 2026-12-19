---
title: "5.4. Xây dựng quy trình xử lý dữ liệu"
weight: 4
translationKey: "spotify-5-4"
---

{{< workshopstyle >}}

## Tổng quan

Trong phần này, chúng ta sẽ xây dựng quy trình tiếp nhận và xử lý dữ liệu Spotify tự động theo kiến trúc Event-Driven Serverless, sử dụng Amazon SQS, Amazon DynamoDB và AWS Lambda.

Khi các tệp CSV được tải lên Amazon S3 Raw, sự kiện tạo đối tượng sẽ được gửi đến SQS Ingestion Queue. Lambda ETL tiếp nhận thông điệp, kiểm tra tính hợp lệ, chuẩn hóa dữ liệu và chuyển đổi sang định dạng Parquet trước khi lưu vào S3 Curated.

Amazon DynamoDB được sử dụng để quản lý batch và theo dõi trạng thái xử lý. Khi cả ba tập dữ liệu Artists, Tracks và Albums của cùng một batch đã sẵn sàng, Lambda ETL gửi yêu cầu phân tích đến SQS Analytics Queue.

{{< workshopimage src="images/5-Workshop/image17.png" >}}

## Các thành phần chính

- **Amazon SQS:** Tiếp nhận thông điệp và hỗ trợ xử lý dữ liệu bất đồng bộ.

- **Dead-Letter Queue (DLQ):** Lưu trữ các thông điệp xử lý thất bại sau số lần thử lại được cấu hình.

- **AWS Lambda ETL:** Kiểm tra, chuẩn hóa và chuyển đổi dữ liệu CSV sang Parquet.

- **Amazon DynamoDB:** Quản lý batch và trạng thái xử lý của từng tập dữ liệu.

- **Amazon S3 Curated:** Lưu trữ dữ liệu đã được chuẩn hóa để phục vụ phân tích.

## Nội dung

- [5.4.1. Tạo SQS và DynamoDB]({{< relref "/5-Workshop/5.4-data-ingestion-and-processing/5.4.1-configure-amazon-sqs-and-dynamodb" >}})
- [5.4.2. Triển khai Lambda ETL]({{< relref "/5-Workshop/5.4-data-ingestion-and-processing/5.4.2-deploy-lambda-etl" >}})
- [5.4.3. Kiểm tra và kích hoạt phân tích]({{< relref "/5-Workshop/5.4-data-ingestion-and-processing/5.4.3-check-status-and-trigger-analytics" >}})

## Bước tiếp theo

Tiếp tục thực hiện **[5.4.1. Tạo SQS và DynamoDB]({{< relref "/5-Workshop/5.4-data-ingestion-and-processing/5.4.1-configure-amazon-sqs-and-dynamodb" >}})**.
