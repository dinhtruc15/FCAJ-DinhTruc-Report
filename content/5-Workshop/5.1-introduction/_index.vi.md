---
title: "5.1. Giới thiệu"
weight: 1
translationKey: "spotify-5-1"
---

{{< workshopstyle >}}

Workshop **Spotify Event-Driven Serverless Data Analytics & Insights on AWS** hướng dẫn xây dựng hệ thống xử lý và phân tích dữ liệu Spotify theo kiến trúc Serverless và Event-Driven trên AWS. Hệ thống hỗ trợ tải dữ liệu CSV, tự động xử lý, tra cứu và trực quan hóa kết quả thông qua Website.

## Các thành phần chính

- **Frontend:** React và Chart.js, triển khai trên AWS Amplify.

- **Authentication:** Amazon Cognito xác thực và phân quyền Admin/Analyst.

- **Backend:** Amazon API Gateway kết hợp AWS Lambda cung cấp các API.

- **Data Storage:** Amazon S3 lưu dữ liệu Raw, Curated và Reports.

- **Data Processing:** Amazon SQS, AWS Lambda ETL và DynamoDB xử lý, quản lý trạng thái batch.

- **Analytics:** AWS Glue Data Catalog và Amazon Athena thực hiện phân tích dữ liệu.

- **Monitoring:** Amazon CloudWatch, Amazon SNS và AWS Budgets hỗ trợ giám sát, cảnh báo và theo dõi chi phí.

## Sơ đồ kiến trúc

Hệ thống sử dụng kiến trúc Event-Driven Serverless, trong đó dữ liệu được tải lên Amazon S3, tự động xử lý qua SQS và Lambda, sau đó phân tích bằng Athena và hiển thị kết quả trên React Dashboard.

{{< workshopimage src="images/5-Workshop/image1.png" >}}

## Quy trình Workshop

1.  **Các bước chuẩn bị:** Chuẩn bị tài khoản AWS, dữ liệu và môi trường phát triển.

2.  **Cấu hình Amazon S3:** Tạo các bucket lưu trữ dữ liệu.

3.  **Xây dựng quy trình xử lý dữ liệu:** Cấu hình SQS, DynamoDB và Lambda ETL.

4.  **Xây dựng hệ thống phân tích:** Triển khai Glue Data Catalog, Athena và Analytics Worker.

5.  **Xây dựng Backend Serverless:** Cấu hình Cognito, Lambda API và API Gateway.

6.  **Xây dựng và triển khai Website:** Phát triển React Dashboard và triển khai trên AWS Amplify.

7.  **Hướng dẫn sử dụng hệ thống:** Đăng nhập, Upload, tra cứu và xem báo cáo.

8.  **Kiểm thử và đo lường:** Theo dõi Logs, Metrics, Alerts và kiểm tra phân quyền.

9.  **Dọn dẹp tài nguyên AWS:** Kiểm tra và giải phóng tài nguyên không còn sử dụng.

## Những gì sẽ học

- Thiết kế kiến trúc **Serverless và Event-Driven** trên AWS.

- Xây dựng quy trình xử lý dữ liệu với Amazon S3, SQS, Lambda và DynamoDB.

- Phân tích dữ liệu bằng AWS Glue Data Catalog và Amazon Athena.

- Phát triển Backend API với API Gateway, Lambda và Amazon Cognito.

- Xây dựng Spotify Analytics Dashboard bằng React và Chart.js.

- Triển khai Website qua GitHub và AWS Amplify.

- Kiểm thử, giám sát và theo dõi chi phí bằng CloudWatch và AWS Budgets.

## Ước tính chi phí triển khai

Dự án được định hướng triển khai với **ngân sách tối đa 200 USD** trong môi trường thực hành.

Các dịch vụ có thể phát sinh chi phí gồm Amazon S3, AWS Lambda, API Gateway, Amazon Athena, AWS Glue, Amazon Cognito, AWS Amplify và Amazon CloudWatch.

### Các biện pháp tối ưu chi phí:

- Sử dụng kiến trúc Serverless để hạn chế chi phí máy chủ.

- Tối ưu truy vấn Athena và cấu hình Lambda phù hợp.

- Giới hạn thời gian lưu trữ CloudWatch Logs.

- Theo dõi ngân sách bằng AWS Budgets.

- Dọn dẹp tài nguyên sau khi hoàn thành Workshop.

***Lưu ý:** Ngân sách AWS Budgets được cấu hình ở mức 200 USD/tháng. Đây là ngưỡng theo dõi và cảnh báo, không phải giới hạn chi tiêu tự động.*

## Tính năng chính

- Upload dữ liệu Spotify CSV lên Amazon S3.

- Tự động kiểm tra, chuẩn hóa và xử lý dữ liệu.

- Phân tích Artists, Tracks và Albums bằng Amazon Athena.

- Hiển thị KPI, biểu đồ và Top Artists trên Dashboard.

- Đăng nhập và phân quyền Admin/Analyst.

- Tra cứu dữ liệu thông qua Serverless API.

- Giám sát hoạt động và trạng thái xử lý hệ thống.

{{< workshopimage src="images/5-Workshop/image2.png" >}}

## Bước tiếp theo

Tiếp tục thực hiện **[5.2. Các bước chuẩn bị]({{< relref "/5-Workshop/5.2-prerequisites" >}})**.
