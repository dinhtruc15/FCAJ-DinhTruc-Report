---
title: "5.7.2. Triển khai với GitHub và Amplify"
weight: 2
translationKey: "spotify-5-7-2"
---

{{< workshopstyle >}}

## Tổng quan

AWS Amplify Hosting được sử dụng để triển khai ứng dụng React Spotify Analytics lên môi trường Web.

Thông qua việc kết nối với GitHub, Amplify có thể tự động lấy mã nguồn, thực hiện quá trình Build và triển khai Website khi có thay đổi trên nhánh được cấu hình.

## 1. Đưa mã nguồn React lên GitHub

**Bước 1:** Truy cập GitHub và tạo Repository để lưu trữ mã nguồn Spotify Analytics.

**Bước 2:** Đưa mã nguồn ứng dụng React từ máy tính lên Repository.

**Bước 3:** Xác nhận mã nguồn đã được cập nhật lên nhánh main.

{{< workshopimage src="images/5-Workshop/image95.png" >}}

## 2. Tạo ứng dụng trên AWS Amplify

**Bước 1:** Truy cập **AWS Management Console → AWS Amplify**.

**Bước 2:** Chọn **Deploy an app**.

**Bước 3:** Chọn **GitHub** làm nguồn triển khai ứng dụng.

**Bước 4:** Thực hiện cấp quyền kết nối GitHub với AWS Amplify nếu hệ thống yêu cầu.

**Bước 5:** Chọn Repository chứa mã nguồn Spotify Analytics.

**Bước 6:** Chọn nhánh triển khai main.

{{< workshopimage src="images/5-Workshop/image96.png" >}}

## 3. Cấu hình ứng dụng Amplify

**Bước 1:** Kiểm tra thông tin ứng dụng.

- **App name**: `spotify-analytics-aw`
- **Repository provider**: GitHub
- **Branch**: main
- **Framework**: React
- **Hosting service**: AWS Amplify Hosting

**Bước 2:** Kiểm tra Build Settings được Amplify phát hiện từ mã nguồn.

{{< workshopimage src="images/5-Workshop/image97.png" >}}

{{< workshopimage src="images/5-Workshop/image98.png" >}}

**Bước 3:** Xác nhận thư mục Output phù hợp với công cụ Build được sử dụng trong dự án.

{{< workshopimage src="images/5-Workshop/image99.png" >}}

{{< workshopimage src="images/5-Workshop/image100.png" >}}

**Bước 4:** Lưu cấu hình và tiếp tục triển khai.

## 4. Cấu hình Environment Variables

Các thông tin cấu hình Frontend có thể được quản lý thông qua Environment Variables của AWS Amplify.

**Bước 1:** Mở ứng dụng `spotify-analytics-aw`.

**Bước 2:** Chọn **Hosting → Environment variables**.

**Bước 3:** Kiểm tra hoặc cấu hình các biến phù hợp với mã nguồn React.

- **VITE_API_URL**: [https://21u2i4ijb3.execute-api.ap-southeast-2.amazonaws.com/](https://21u2i4ijb3.execute-api.ap-southeast-2.amazonaws.com)
- **VITE_COGNITO_CLIENT_ID**: 6a6jtmeld68bnrf0ne0vlb8onn
- **VITE_COGNITO_DOMAIN**: ap-southeast-2oeqzic73g.auth.`ap-southeast-2`.amazoncognito.com
- **VITE_COGNITO_USER_POOL_ID**: ap-southeast-2_oEqzic73g

**Bước 4:** Lưu cấu hình. Nếu thay đổi biến được sử dụng trong quá trình Build, thực hiện triển khai lại để Website nhận giá trị mới.

{{< workshopimage src="images/5-Workshop/image101.png" >}}

## 5. Build và triển khai Website

**Bước 1:** Trong AWS Amplify, mở nhánh main.

**Bước 2:** Kiểm tra quá trình triển khai gồm các giai đoạn Build và Deploy.

**Bước 3:** Mở Build Logs để kiểm tra lỗi nếu quá trình Build không thành công.

**Bước 4:** Xác nhận trạng thái triển khai thành công trước khi truy cập Website.

## 6. Truy cập Website đã triển khai

Sau khi triển khai thành công, AWS Amplify cung cấp một Domain mặc định để truy cập Website bằng trình duyệt.

**Bước 1:** Trong AWS Amplify, chọn ứng dụng `spotify-analytics-aw`.

**Bước 2:** Mở Domain của nhánh main.

**Bước 3:** Kiểm tra giao diện Website Spotify Analytics.

**Bước 4:** Đăng nhập và kiểm tra khả năng truy cập các chức năng Dashboard.

{{< workshopimage src="images/5-Workshop/image102.png" >}}

{{< workshopimage src="images/5-Workshop/image103.png" >}}

{{< workshopimage src="images/5-Workshop/image104.png" >}}

## 7. Kiểm tra tự động triển khai từ GitHub

Sau khi kết nối GitHub với Amplify, các thay đổi được đẩy lên nhánh main có thể kích hoạt quá trình triển khai mới khi Automatic Build được bật.

**Bước 1:** Thực hiện thay đổi nhỏ trong mã nguồn React.

**Bước 2:** Commit và Push thay đổi lên GitHub.

**Bước 3:** Mở AWS Amplify và kiểm tra lịch sử triển khai của nhánh main.

**Bước 4:** Kiểm tra phiên bản Website sau khi quá trình Deploy hoàn tất.

{{< workshopimage src="images/5-Workshop/image105.png" >}}

## Kết quả

Website Spotify Analytics được triển khai bằng AWS Amplify Hosting và kết nối với Repository GitHub.

Giải pháp hỗ trợ cập nhật phiên bản Website thông qua GitHub, đồng thời cung cấp giao diện để người dùng truy cập các chức năng xác thực, quản lý dữ liệu và xem báo cáo phân tích Spotify.

## Bước tiếp theo

Tiếp tục thực hiện **[5.8. Hướng dẫn sử dụng Website]({{< relref "/5-Workshop/5.8-user-guide-and-demonstration" >}})**.
