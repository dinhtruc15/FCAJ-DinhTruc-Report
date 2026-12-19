---
title: "5.8. Hướng dẫn sử dụng Website"
weight: 8
translationKey: "spotify-5-8"
---

{{< workshopstyle >}}

## Tổng quan

Sau khi hoàn thành quá trình triển khai, chúng ta tiến hành sử dụng và trình diễn Website Spotify Event-Driven Serverless Data Analytics & Insights on AWS.

Website cho phép người dùng đăng nhập, tải dữ liệu Spotify, theo dõi trạng thái xử lý, tra cứu thông tin và xem kết quả phân tích thông qua Dashboard.

Quá trình thực hiện gồm các bước sau:

## 1. Truy cập Website và đăng nhập

**Bước 1:** Mở trình duyệt Web và truy cập Website Spotify Analytics được triển khai trên AWS Amplify.

**Bước 2:** Tại giao diện đăng nhập, nhập thông tin tài khoản đã được tạo trong Amazon Cognito.

**Bước 3:** Nhấn Login để đăng nhập vào hệ thống.

**Bước 4:** Sau khi đăng nhập thành công, Website hiển thị giao diện tương ứng với quyền của người dùng.

Hệ thống hỗ trợ hai nhóm người dùng:

- **Admin:** Quản lý dữ liệu, Upload CSV và xem báo cáo phân tích.

- **Analyst:** Tra cứu và xem báo cáo thuộc Active Batch.

{{< workshopimage src="images/5-Workshop/image106.png" >}}

{{< workshopimage src="images/5-Workshop/image107.png" >}}

{{< workshopimage src="images/5-Workshop/image108.png" >}}

## 2. Upload dữ liệu Spotify

Sau khi đăng nhập bằng tài khoản Admin, người dùng có thể tải các tệp CSV lên hệ thống để thực hiện phân tích.

**Bước 1:** Trên giao diện Website, chọn chức năng Upload.

**Bước 2:** Chọn các tệp CSV tương ứng với dữ liệu Artists, Tracks và Albums.

**Bước 3:** Nhấn Upload để tải dữ liệu lên hệ thống.

**Bước 4:** Kiểm tra thông báo kết quả tải tệp và Batch ID tương ứng.

Dữ liệu được tải trực tiếp lên Amazon S3 Raw thông qua Presigned URL do Lambda API cung cấp. Sau đó, hệ thống tự động tiếp nhận và xử lý dữ liệu.

{{< workshopimage src="images/5-Workshop/image109.png" >}}

## 3. Theo dõi trạng thái xử lý dữ liệu

Sau khi Upload, hệ thống bắt đầu thực hiện quy trình xử lý dữ liệu theo kiến trúc Event-Driven.

**Bước 1:** Truy cập khu vực hiển thị trạng thái Batch trên Website.

**Bước 2:** Kiểm tra Batch ID của bộ dữ liệu đã tải lên.

**Bước 3:** Theo dõi trạng thái xử lý được hệ thống cập nhật.

**Bước 4:** Khi quá trình phân tích hoàn thành, kiểm tra trạng thái hoàn tất và chuyển sang xem kết quả.

Trong quá trình xử lý, Lambda ETL chuẩn hóa dữ liệu CSV thành Parquet. Sau đó, Analytics Worker sử dụng Amazon Athena để tạo báo cáo phân tích và lưu kết quả vào S3 Reports.

{{< workshopimage src="images/5-Workshop/image110.png" >}}

{{< workshopimage src="images/5-Workshop/image111.png" >}}

## 4. Tra cứu dữ liệu Spotify

Website cung cấp chức năng tra cứu để người dùng tìm kiếm và xem thông tin dữ liệu Spotify thông qua giao diện Web.

**Bước 1:** Sau khi đăng nhập, chọn chức năng **Tra cứu (Analytics Explorer)** trên Website.

**Bước 2:** Nhập từ khóa hoặc lựa chọn điều kiện tìm kiếm theo các trường được hỗ trợ.

**Bước 3:** Nhấn **Tra cứu dữ liệu** thực hiện truy vấn trên giao diện.

**Bước 4:** Kiểm tra danh sách kết quả được trả về.

{{< workshopimage src="images/5-Workshop/image112.png" >}}

{{< workshopimage src="images/5-Workshop/image113.png" >}}

{{< workshopimage src="images/5-Workshop/image114.png" >}}

## 5. Xem báo cáo phân tích trên Dashboard

Sau khi dữ liệu được xử lý và phân tích thành công, người dùng có thể truy cập Dashboard để xem kết quả.

**Bước 1:** Trên giao diện Website, chọn chức năng **Dashboard**

**Bước 2:** Chọn Batch dữ liệu cần xem theo quyền truy cập được cấp.

**Bước 3:** Kiểm tra các chỉ số KPI được hiển thị.

**Bước 4:** Quan sát các biểu đồ phân tích và danh sách Top Artists trên Dashboard.

{{< workshopimage src="images/5-Workshop/image115.png" >}}

{{< workshopimage src="images/5-Workshop/image116.png" >}}

## 6. Đăng xuất khỏi hệ thống

Sau khi hoàn thành quá trình sử dụng, người dùng có thể đăng xuất để kết thúc phiên đăng nhập.

{{< workshopimage src="images/5-Workshop/image117.png" >}}

{{< workshopimage src="images/5-Workshop/image118.png" >}}

## Kết quả

Thông qua quá trình trình diễn, người dùng có thể thực hiện các thao tác chính trên Website Spotify Analytics, bao gồm đăng nhập, tải dữ liệu CSV, theo dõi trạng thái xử lý, tra cứu thông tin và xem báo cáo phân tích.

Hệ thống kết hợp React Dashboard với các dịch vụ AWS Serverless để cung cấp giao diện quản lý và phân tích dữ liệu Spotify, đồng thời kiểm soát quyền truy cập theo vai trò Admin và Analyst.

## Bước tiếp theo

Tiếp tục thực hiện **[5.9. Kiểm thử và giám sát hệ thống]({{< relref "/5-Workshop/5.9-testing-and-validation" >}})**.
