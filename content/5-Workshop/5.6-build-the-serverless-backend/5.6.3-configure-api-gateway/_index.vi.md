---
title: "5.6.3. Cấu hình API Gateway"
weight: 3
translationKey: "spotify-5-6-3"
---

{{< workshopstyle >}}

## Tổng quan

Amazon API Gateway được sử dụng để cung cấp các API endpoint cho ứng dụng React giao tiếp với hệ thống Backend Serverless.

Trong dự án **Spotify Event-Driven Serverless Data Analytics & Insights on AWS**, hệ thống sử dụng **Amazon API Gateway HTTP API**, tích hợp với các AWS Lambda Functions để quản lý batch, cấp Presigned URL, truy vấn và cung cấp báo cáo phân tích Spotify.

Ngoài ra, API Gateway được tích hợp với Amazon Cognito thông qua **JWT Authorizer** nhằm xác thực người dùng trước khi chuyển yêu cầu đến Lambda Backend.

## 1. Tạo HTTP API

**Bước 1:** Truy cập **AWS Management Console**, tìm kiếm và chọn **Amazon API Gateway**.

**Bước 2:** Chọn **Create API → HTTP API → Build**.

**Bước 3:** Cấu hình thông tin API:

- **API name**: `spotify-http-api`
- **API type**: HTTP API
- **AWS Region**: `ap-southeast-2`
- **Stage**: \$default

**Bước 4:** Kiểm tra thông tin và hoàn tất tạo HTTP API.

{{< workshopimage src="images/5-Workshop/image83.png" >}}

## 2. Cấu hình API Routes

Sau khi tạo HTTP API, chúng ta tiến hành cấu hình các Routes để chuyển yêu cầu từ React Frontend đến các Lambda Backend tương ứng.

**Bước 1:** Chọn API `spotify-http-api`.

**Bước 2:** Trong menu bên trái, chọn **Routes**.

**Bước 3:** Kiểm tra hoặc tạo các Routes theo chức năng Backend thực tế của dự án.

Các nhóm chức năng bao gồm:

- **Upload API**: Cấp Presigned URL để tải dữ liệu CSV lên S3 Raw
- **Batch API**: Tạo và quản lý batch dữ liệu Spotify
- **Reports API**: Truy xuất báo cáo JSON từ S3 Reports
- **Query API**: Xử lý các yêu cầu truy vấn dữ liệu

Trong hệ thống đã triển khai, Route đọc báo cáo sử dụng:

- **Method:** GET

- **Resource path:** /reports/{batchId}

- **Integration:** `spotify-lambda-reports-api`

**Bước 4:** Kiểm tra các phương thức HTTP và đường dẫn của từng Route.

{{< workshopimage src="images/5-Workshop/image84.png" >}}

## 3. Tích hợp API Gateway với AWS Lambda

API Gateway sử dụng Lambda Integration để chuyển các yêu cầu API đến Lambda Functions tương ứng.

**Bước 1:** Trong API `spotify-http-api`, chọn **Integrations**.

**Bước 2:** Kiểm tra Lambda Integration của từng Route.

Các Lambda Backend trong dự án gồm:

- **`spotify-lambda-api`**: Quản lý batch và tạo Presigned URL
- **`spotify-lambda-reports-api`**: Đọc báo cáo JSON từ Amazon S3 Reports
- **`spotify-lambda-query-api`**: Xử lý yêu cầu truy vấn dữ liệu

**Bước 3:** Đối với Route GET /reports/{batchId}, kiểm tra Integration đã kết nối đến `spotify-lambda-reports-api`.

**Bước 4:** Kiểm tra cấu hình **Payload format version 2.0** và quyền cho phép API Gateway gọi Lambda.

{{< workshopimage src="images/5-Workshop/image85.png" >}}

## 4. Cấu hình JWT Authorizer

JWT Authorizer được sử dụng để xác thực các yêu cầu API thông qua token do Amazon Cognito phát hành.

**Bước 1:** Trong API Gateway, chọn **Authorization**.

**Bước 2:** Chọn **Manage authorizers → Create**.

**Bước 3:** Chọn Authorizer type là **JWT**.

**Bước 4:** Cấu hình:

- **Authorizer type**: JWT
- **Identity source**: \$request.header.Authorization
- **Issuer URL**: URL của Cognito User Pool
- **Audience**: Cognito App Client ID

Issuer URL có định dạng:

<https://cognito-idp.ap-southeast-2.amazonaws.com/ap-southeast-2_oEqzic73g> .

**Bước 5:** Chọn **Create** để lưu JWT Authorizer.

{{< workshopimage src="images/5-Workshop/image86.png" >}}

## 5. Gán JWT Authorizer cho các Routes

**Bước 1:** Trong phần **Authorization**, chọn các API Routes cần bảo vệ.

**Bước 2:** Gán JWT Authorizer đã tạo.

**Bước 3:** Lưu cấu hình và kiểm tra trạng thái Authorization.

Khi nhận yêu cầu, API Gateway kiểm tra tính hợp lệ của JWT trước khi chuyển yêu cầu đến Lambda. Sau đó, Lambda Backend tiếp tục kiểm tra quyền truy cập theo hai nhóm **Admin** và **Analyst**.

- **Admin:** Có quyền quản lý dữ liệu và truy cập báo cáo.

- **Analyst:** Chỉ được xem báo cáo của Active Batch.

{{< workshopimage src="images/5-Workshop/image87.png" >}}

## 6. Cấu hình CORS

CORS được sử dụng để cho phép ứng dụng React được triển khai trên AWS Amplify gửi yêu cầu đến API Gateway từ trình duyệt.

**Bước 1:** Trong HTTP API `spotify-http-api`, chọn **CORS**.

**Bước 2:** Cấu hình:

- **Access-Control-Allow-Origin**: URL Website AWS Amplify của dự án
- **Access-Control-Allow-Methods**: GET, POST, PUT, OPTIONS theo các Routes thực tế
- **Access-Control-Allow-Headers**: Content-Type, Authorization

**Bước 3:** Chọn **Save** để lưu cấu hình.

{{< workshopimage src="images/5-Workshop/image88.png" >}}

## 7. Kiểm tra Invoke URL

**Bước 1:** Trong API Gateway, chọn **Stages**.

**Bước 2:** Chọn Stage \$default.

**Bước 3:** Kiểm tra và sao chép Invoke URL của API.

Invoke URL có cấu trúc:

[https://21u2i4ijb3.execute-api.ap-southeast-2.amazonaws.com](https://21u2i4ijb3.execute-api.ap-southeast-2.amazonaws.com/)

URL này được sử dụng trong ứng dụng React để gửi yêu cầu đến Backend.

{{< workshopimage src="images/5-Workshop/image89.png" >}}

## Kết quả

Sau khi hoàn thành phần này, Amazon API Gateway đã được cấu hình để kết nối React Frontend với các Lambda Backend và sử dụng JWT Authorizer để bảo vệ các API Routes.

Hệ thống hỗ trợ xác thực người dùng, kiểm tra quyền Admin/Analyst, quản lý dữ liệu và cung cấp báo cáo phân tích Spotify thông qua các API endpoint.

## Bước tiếp theo

Tiếp tục thực hiện **[5.7. Xây dựng và triển khai Website]({{< relref "/5-Workshop/5.7-develop-and-deploy-website" >}})**.
