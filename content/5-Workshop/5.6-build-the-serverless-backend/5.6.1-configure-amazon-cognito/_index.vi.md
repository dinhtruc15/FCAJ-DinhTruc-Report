---
title: "5.6.1. Cấu hình Amazon Cognito"
weight: 1
translationKey: "spotify-5-6-1"
---

{{< workshopstyle >}}

## Tổng quan

Amazon Cognito được sử dụng để xác thực danh tính và quản lý tài khoản người dùng của Spotify Analytics.

Hệ thống sử dụng **Cognito User Pool** để quản lý đăng nhập và phát hành JSON Web Token (JWT). Các nhóm người dùng được sử dụng để phân biệt quyền truy cập giữa Admin và Analyst.

## 1. Tạo Amazon Cognito User Pool

**Bước 1:** Đăng nhập AWS Management Console, tìm kiếm và mở dịch vụ **Amazon Cognito**.

**Bước 2:** Chọn **User pools → Create user pool**.

**Bước 3:** Cấu hình User Pool cho ứng dụng Web.

- **Application type**: Single-page application (SPA)
- **Application name**: Spotify-web
- **Sign-in identifier**: Email
- **Authentication**: Username/Password
- **User Pool name**: User pool - stwhwl

Đối với ứng dụng React chạy trong trình duyệt, sử dụng App Client công khai, không lưu Client Secret trong mã nguồn Frontend.

**Bước 4:** Kiểm tra các yêu cầu mật khẩu, phương thức khôi phục tài khoản và các tùy chọn xác thực.

**Bước 5:** Chọn **Create user pool**.

{{< workshopimage src="images/5-Workshop/image66.png" >}}

{{< workshopimage src="images/5-Workshop/image67.png" >}}

## 3. Tạo nhóm Admin và Analyst

Để triển khai cơ chế Role-Based Access Control (RBAC), hệ thống sử dụng hai nhóm người dùng.

**Bước 1:** Trong User Pool, chọn **Groups**.

**Bước 2:** Chọn **Create group**.

**Bước 3:** Tạo nhóm Admin với tên phù hợp với mã nguồn, Admin

**Bước 4:** Thực hiện tương tự để tạo nhóm Analyst

- **Admin**: Upload dữ liệu, quản lý batch và xem kết quả phân tích.
- **Analyst**: Xem Dashboard và báo cáo của batch được phép truy cập.

Tên nhóm có phân biệt chữ hoa/chữ thường, vì vậy cần khớp với giá trị kiểm tra trong Lambda API.

{{< workshopimage src="images/5-Workshop/image68.png" >}}

{{< workshopimage src="images/5-Workshop/image69.png" >}}

{{< workshopimage src="images/5-Workshop/image70.png" >}}

## 4. Tạo tài khoản kiểm thử

**Bước 1:** Trong User Pool, chọn **Users → Create user**.

**Bước 2:** Nhập thông tin tài khoản và cấu hình phương thức đăng nhập.

**Bước 3:** Tạo một tài khoản Admin và một tài khoản Analyst để phục vụ kiểm thử.

**Bước 4:** Chọn từng tài khoản và thêm vào nhóm tương ứng trong phần **Group memberships**.

{{< workshopimage src="images/5-Workshop/image71.png" >}}

{{< workshopimage src="images/5-Workshop/image72.png" >}}

{{< workshopimage src="images/5-Workshop/image73.png" >}}

## 5. Kiểm tra thông tin phân quyền trong JWT

Sau khi đăng nhập thành công, Amazon Cognito cung cấp JWT cho ứng dụng. Thông tin nhóm có thể xuất hiện trong claim cognito:groups.

Backend sử dụng thông tin đã được API Gateway xác minh để kiểm tra quyền truy cập nghiệp vụ theo vai trò. Không nên chỉ dựa vào việc ẩn nút Upload trên giao diện React.

**Kết quả mong đợi:** Cognito User Pool đã có App Client, hai nhóm người dùng và các tài khoản kiểm thử, sẵn sàng tích hợp với Backend API.

## Bước tiếp theo

Tiếp tục thực hiện **[5.6.2. Triển khai Lambda API]({{< relref "/5-Workshop/5.6-build-the-serverless-backend/5.6.2-deploy-lambda-api" >}})**.
