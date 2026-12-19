---
title: "5. Workshop"
weight: 5
translationKey: "spotify-workshop"
---

{{< workshopstyle >}}

## SPOTIFY EVENT-DRIVEN SERVERLESS DATA ANALYTICS & INSIGHTS ON AWS

### Tổng quan

Workshop này hướng dẫn xây dựng hệ thống tiếp nhận, xử lý và phân tích dữ liệu Spotify trên AWS theo kiến trúc **Serverless** và **Event-Driven**. Người dùng đăng nhập bằng Amazon Cognito, tải tệp CSV trực tiếp lên Amazon S3 thông qua Presigned URL, theo dõi trạng thái batch và xem kết quả phân tích trên React Dashboard triển khai bằng AWS Amplify.

Dữ liệu đầu vào được chuyển qua Amazon SQS và AWS Lambda ETL để kiểm tra, chuẩn hóa thành Parquet. AWS Glue Data Catalog và Amazon Athena hỗ trợ truy vấn SQL; Lambda Analytics Worker tổng hợp báo cáo JSON phục vụ Dashboard.

### Các thành phần chính

- **Frontend:** React, Chart.js và AWS Amplify — giao diện Website và Dashboard.
- **Xác thực và API:** Amazon Cognito, Amazon API Gateway và AWS Lambda — đăng nhập, phân quyền, upload, tra cứu và đọc báo cáo.
- **Lưu trữ:** Amazon S3 Raw, Curated và Reports — lưu CSV, Parquet và báo cáo JSON.
- **Xử lý bất đồng bộ:** Amazon SQS và Lambda ETL — tiếp nhận sự kiện và chuẩn hóa dữ liệu.
- **Quản lý trạng thái:** Amazon DynamoDB — quản lý batch và tiến trình xử lý.
- **Phân tích:** AWS Glue Data Catalog, Amazon Athena và Lambda Analytics Worker — truy vấn và tạo báo cáo.
- **Giám sát:** Amazon CloudWatch, Amazon SNS và AWS Budgets — log, metric, cảnh báo và chi phí.

### Nội dung

- [5.1. Giới thiệu]({{< relref "/5-Workshop/5.1-introduction" >}})
- [5.2. Các bước chuẩn bị]({{< relref "/5-Workshop/5.2-prerequisites" >}})
- [5.3. Cấu hình Amazon S3]({{< relref "/5-Workshop/5.3-amazon-s3" >}})
- [5.4. Xây dựng quy trình xử lý dữ liệu]({{< relref "/5-Workshop/5.4-data-ingestion-and-processing" >}})
- [5.5. Phân tích dữ liệu với Athena]({{< relref "/5-Workshop/5.5-build-the-analytics-system" >}})
- [5.6. Xây dựng Backend và phân quyền]({{< relref "/5-Workshop/5.6-build-the-serverless-backend" >}})
- [5.7. Xây dựng và triển khai Website]({{< relref "/5-Workshop/5.7-develop-and-deploy-website" >}})
- [5.8. Hướng dẫn sử dụng Website]({{< relref "/5-Workshop/5.8-user-guide-and-demonstration" >}})
- [5.9. Kiểm thử và giám sát hệ thống]({{< relref "/5-Workshop/5.9-testing-and-validation" >}})
- [5.10. Dọn dẹp tài nguyên]({{< relref "/5-Workshop/5.10-clean-up-aws-resources" >}})
