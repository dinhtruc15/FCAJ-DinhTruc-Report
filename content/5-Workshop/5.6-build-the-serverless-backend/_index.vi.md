---
title: "5.6. Xây dựng Backend và phân quyền"
weight: 6
translationKey: "spotify-5-6"
---

{{< workshopstyle >}}

**Tổng quan**

Trong phần này, chúng ta sẽ xây dựng hệ thống Backend Serverless cho dự án **Spotify Event-Driven Serverless Data Analytics & Insights on AWS** bằng Amazon Cognito, AWS Lambda và Amazon API Gateway.

Hệ thống Backend có nhiệm vụ xác thực và phân quyền người dùng, quản lý các batch dữ liệu Spotify, tạo Presigned URL để tải dữ liệu lên Amazon S3 Raw và cung cấp kết quả phân tích cho React Dashboard.

Người dùng được chia thành hai vai trò chính:

- **Admin:** Tải dữ liệu Spotify lên hệ thống, quản lý batch và xem kết quả phân tích.

- **Analyst:** Truy cập Dashboard và xem báo cáo phân tích của batch được cấp quyền.

**Các thành phần chính**

- **Amazon Cognito**: Xác thực người dùng và quản lý nhóm Admin/Analyst.
- **AWS Lambda API (`spotify-lambda-api`)**: Quản lý batch và tạo Presigned URL để tải dữ liệu CSV lên S3 Raw.
- **AWS Lambda Reports API (`spotify-lambda-reports-api`)**: Kiểm tra quyền truy cập và đọc báo cáo JSON từ S3 Reports để cung cấp cho Dashboard.
- **AWS Lambda Query API (`spotify-lambda-query-api`)**: Tiếp nhận và xử lý các yêu cầu tra cứu dữ liệu Spotify.
- **Amazon API Gateway**: Cung cấp HTTP API và xác thực JWT trước khi chuyển yêu cầu đến Lambda Backend.
- **Amazon DynamoDB**: Lưu thông tin batch và trạng thái xử lý dữ liệu.
- **Amazon S3 Raw**: Tiếp nhận các tệp CSV thông qua Presigned URL.
- **Amazon S3 Reports**: Lưu báo cáo JSON phục vụ hiển thị trên Dashboard.
- **AWS IAM**: Cấp quyền cho Lambda truy cập các tài nguyên AWS cần thiết.
- **Amazon CloudWatch**: Ghi nhật ký và theo dõi hoạt động của Backend.


**Nội dung**

- [5.6.1. Cấu hình Amazon Cognito]({{< relref "/5-Workshop/5.6-build-the-serverless-backend/5.6.1-configure-amazon-cognito" >}})
- [5.6.2. Triển khai Lambda API]({{< relref "/5-Workshop/5.6-build-the-serverless-backend/5.6.2-deploy-lambda-api" >}})
- [5.6.3. Cấu hình API Gateway]({{< relref "/5-Workshop/5.6-build-the-serverless-backend/5.6.3-configure-api-gateway" >}})

**Bước tiếp theo**

Tiếp tục thực hiện **[5.6.1. Cấu hình Amazon Cognito]({{< relref "/5-Workshop/5.6-build-the-serverless-backend/5.6.1-configure-amazon-cognito" >}})**.
