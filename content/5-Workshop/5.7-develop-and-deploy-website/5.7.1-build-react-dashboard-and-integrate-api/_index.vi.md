---
title: "5.7.1. Xây dựng React Dashboard"
weight: 1
translationKey: "spotify-5-7-1"
---

{{< workshopstyle >}}

## Tổng quan

React Dashboard là giao diện chính của hệ thống Spotify Analytics, cho phép người dùng đăng nhập, quản lý dữ liệu và xem kết quả phân tích dưới dạng biểu đồ.

Ứng dụng kết nối với Amazon Cognito để xác thực, sử dụng API Gateway để gửi yêu cầu đến Lambda Backend và hiển thị báo cáo JSON được tạo từ Amazon Athena.

## 1. Khởi tạo dự án React

**Bước 1:** Tạo hoặc mở thư mục dự án Website Spotify Analytics.

**Bước 2:** Khởi tạo ứng dụng React bằng công cụ xây dựng Frontend được sử dụng trong dự án.

**Bước 3:** Cài đặt các thư viện phục vụ xây dựng giao diện, gọi API và hiển thị biểu đồ, bao gồm React, Chart.js và các thư viện liên quan.

{{< workshopimage src="images/5-Workshop/image90.png" >}}

## 2. Xây dựng giao diện Website

Ứng dụng React được xây dựng nhằm cung cấp các chức năng chính cho người dùng.

- **Login**: Đăng nhập vào hệ thống
- **Dashboard**: Hiển thị tổng quan dữ liệu Spotify
- **Upload**: Cho phép Admin tải dữ liệu CSV
- **Reports**: Hiển thị kết quả phân tích theo Batch ID
- **Charts**: Trực quan hóa số liệu phân tích

**Bước 1:** Xây dựng bố cục Website gồm các khu vực điều hướng, nội dung và Dashboard.

**Bước 2:** Tạo các thành phần hiển thị chỉ số KPI như Total Artists, Total Tracks và Total Albums.

**Bước 3:** Sử dụng Chart.js để biểu diễn các kết quả phân tích dưới dạng biểu đồ.

**Bước 4:** Kiểm tra khả năng hiển thị dữ liệu trên trình duyệt.

{{< workshopimage src="images/5-Workshop/image91.png" >}}

## 3. Tích hợp Amazon Cognito

Amazon Cognito được sử dụng để xác thực người dùng trước khi cho phép truy cập các chức năng của Website.

**Bước 1:** Cấu hình thông tin Cognito User Pool và App Client trong ứng dụng React.

**Bước 2:** Tích hợp chức năng đăng nhập và đăng xuất.

**Bước 3:** Sau khi đăng nhập thành công, ứng dụng nhận JWT từ Amazon Cognito.

**Bước 4:** Sử dụng Access Token hoặc token phù hợp với cấu hình JWT Authorizer để gửi yêu cầu đến API Gateway.

**Bước 5:** Hiển thị các chức năng tương ứng theo vai trò người dùng:

- **Admin:** Quản lý dữ liệu, tải CSV và xem báo cáo phân tích.

- **Analyst:** Xem báo cáo thuộc Active Batch.

Việc giới hạn giao diện theo vai trò giúp người dùng thao tác thuận tiện hơn. Quyền truy cập thực tế vẫn được kiểm tra tại Lambda Backend.

{{< workshopimage src="images/5-Workshop/image92.png" >}}

## 5. Tích hợp chức năng Upload dữ liệu

Chức năng Upload cho phép Admin tải các tệp CSV Spotify vào hệ thống thông qua Presigned URL.

## Quy trình thực hiện:

1.  Admin chọn tệp CSV trên giao diện Website.

2.  React gửi yêu cầu tạo Presigned URL đến API Gateway.

3.  Lambda API kiểm tra quyền và trả về Presigned URL.

4.  Trình duyệt gửi yêu cầu HTTP PUT trực tiếp đến Amazon S3 Raw.

5.  Hệ thống tiếp nhận dữ liệu và kích hoạt quy trình xử lý ETL thông qua SQS.

{{< workshopimage src="images/5-Workshop/image93.png" >}}

## 6. Hiển thị báo cáo phân tích Spotify

Sau khi quá trình ETL và Analytics Worker hoàn thành, báo cáo JSON được lưu trong S3 Reports.

React Dashboard truy xuất báo cáo thông qua API Gateway với Route: GET /reports/{batchId}

Route này được tích hợp với Lambda Function spotify-lambda-reports-api.

## Quy trình thực hiện:

1.  React gửi yêu cầu lấy báo cáo theo Batch ID.

2.  API Gateway xác thực JWT và chuyển yêu cầu đến Lambda Reports API.

3.  Lambda Reports API kiểm tra quyền truy cập và đọc báo cáo từ S3 Reports.

4.  React nhận kết quả JSON và cập nhật các thành phần Dashboard.

Các chỉ số phân tích đã được kiểm thử thành công bao gồm:

- **Total Artists**: 37.012
- **Total Tracks**: 438.938
- **Total Albums**: 78.172

Ngoài ra, dữ liệu Top Artists có thể được sử dụng để hiển thị danh sách nghệ sĩ nổi bật trên Dashboard.

{{< workshopimage src="images/5-Workshop/image94.png" >}}

## Kết quả

React Dashboard được xây dựng để cung cấp giao diện tương tác với hệ thống Spotify Analytics. Website hỗ trợ xác thực người dùng, kết nối API Gateway, tải dữ liệu CSV và hiển thị kết quả phân tích dưới dạng KPI và biểu đồ.

Tiếp theo, mã nguồn Website sẽ được đưa lên GitHub và triển khai bằng AWS Amplify Hosting.

## Bước tiếp theo

Tiếp tục thực hiện **[5.7.2. Triển khai với GitHub và Amplify]({{< relref "/5-Workshop/5.7-develop-and-deploy-website/5.7.2-connect-github-and-deploy-amplify" >}})**.
