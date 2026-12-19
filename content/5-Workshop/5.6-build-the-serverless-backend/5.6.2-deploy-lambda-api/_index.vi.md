---
title: "5.6.2. Triển khai Lambda API"
weight: 2
translationKey: "spotify-5-6-2"
---

{{< workshopstyle >}}

## Tổng quan

Trong phần này, chúng ta sẽ triển khai các AWS Lambda Functions phục vụ hệ thống Backend Serverless của Spotify Analytics.

Hệ thống sử dụng spotify-lambda-api để xử lý yêu cầu upload và quản lý batch, spotify-lambda-reports-api để cung cấp báo cáo JSON từ Amazon S3 Reports và spotify-lambda-query-api để xử lý các yêu cầu truy vấn dữ liệu. Các Lambda Functions được tích hợp với Amazon API Gateway và sử dụng thông tin xác thực từ Amazon Cognito để kiểm soát quyền truy cập.

## 1. Kiểm tra IAM Role cho Lambda API

**Bước 1:** Truy cập AWS IAM → Roles.

**Bước 2:** Tìm và chọn Role spotify**-lambda-api-role.**

**Bước 3:** Mở tab Permissions và kiểm tra các IAM Policies đã được gắn:

- **AWSLambdaBasicExecutionRole:** Cho phép Lambda ghi nhật ký thực thi vào CloudWatch Logs.

- **SpotifyBatchStatusPolicy:** Cấp quyền truy cập DynamoDB để quản lý thông tin batch.

- **SpotifyRawUploadPolicy:** Cấp quyền thao tác với S3 Raw phục vụ tạo Presigned URL.

**Bước 4:** Kiểm tra các policy được gắn và xác nhận Role cung cấp những quyền cần thiết cho chức năng Upload và quản lý batch.

{{< workshopimage src="images/5-Workshop/image74.png" >}}

## 2. Tạo Lambda API Function

**Bước 1:** Truy cập **AWS Lambda → Functions → Create function**.

**Bước 2:** Chọn **Author from scratch**.

**Bước 3:** Cấu hình:

- **Function name**: `spotify-lambda-api`
- **Runtime**: Python 3.13
- **Architecture**: Theo cấu hình triển khai thực tế
- **Execution role**: Use an existing role
- **Existing role**: `spotify-lambda-api-role`

**Bước 4:** Chọn **Create function**.

{{< workshopimage src="images/5-Workshop/image75.png" >}}

Thực hiện tương tự để triển khai spotify-lambda-reports-api và spotify-lambda-query-api theo chức năng của từng API. Mỗi Lambda sử dụng IAM Execution Role, Environment Variables và mã nguồn phù hợp với nghiệp vụ xử lý.

## 3. Cấu hình Lambda API

**Bước 1:** Mở Lambda Function vừa tạo.

**Bước 2:** Chọn **Configuration → General configuration → Edit**.

**Bước 3:** Cấu hình Memory 128 MB và Timeout 3 secs. Các tác vụ truy vấn Athena chạy bất đồng bộ nên Lambda API không cần chờ toàn bộ quá trình ETL hoặc phân tích hoàn thành.

**Bước 4:** Chọn **Save**.

{{< workshopimage src="images/5-Workshop/image76.png" >}}

## 4. Cấu hình biến môi trường

Truy cập **Configuration → Environment variables → Edit**.

Các biến cần thiết có thể bao gồm:

- **RAW_BUCKET**: `spotify-analytics-raw`
- **STATUS_TABLE**: `spotify-dataset-status`

{{< workshopimage src="images/5-Workshop/image77.png" >}}

## 5. Triển khai mã nguồn Backend

**Bước 1:** Truy cập AWS Lambda và mở Function `spotify-lambda-api`.

**Bước 2:** Mở tab **Code**, kiểm tra mã nguồn và Lambda Handler.

**Bước 3:** Thực hiện tương tự đối với `spotify-lambda-reports-api` và `spotify-lambda-query-api`.

**Bước 4:** Chọn **Deploy** để triển khai mã nguồn của từng Function khi có thay đổi.

Các Lambda Backend đảm nhiệm những chức năng sau:

<div class="workshop-table-scroll" tabindex="0">

| Lambda Function | Nhóm chức năng | Nội dung |
| --- | --- | --- |
| `spotify-lambda-api` | Upload API | Kiểm tra quyền Admin, tạo Presigned URL để tải CSV lên S3 Raw. |
| `spotify-lambda-api` | Batch Management | Đăng ký và quản lý thông tin batch trong DynamoDB. |
| `spotify-lambda-reports-api` | Reports API | Đọc báo cáo JSON từ S3 Reports và cung cấp kết quả cho Dashboard. |
| `spotify-lambda-reports-api` | Authorization | Kiểm tra quyền Admin/Analyst và giới hạn Analyst chỉ truy cập Active Batch. |
| `spotify-lambda-query-api` | Query API | Xử lý các yêu cầu tra cứu dữ liệu Spotify. |

</div>

{{< workshopimage src="images/5-Workshop/image78.png" >}}

## 6. Xử lý yêu cầu tạo Presigned URL

Lambda API sử dụng **Amazon S3 Presigned URL** để cho phép Admin tải dữ liệu Spotify trực tiếp lên S3 Raw mà không cần cung cấp AWS Credentials cho ứng dụng React.

Khi nhận được yêu cầu từ API Gateway, Lambda API kiểm tra quyền người dùng, xác định Batch ID và tên tệp, sau đó đăng ký thông tin upload trong DynamoDB trước khi tạo Presigned URL.

## Quy trình thực hiện:

1.  React gửi yêu cầu tạo Presigned URL đến API Gateway kèm JWT.

2.  API Gateway xác thực JWT, sau đó Lambda API kiểm tra quyền **Admin**.

3.  Lambda API xác định batch_id, tên tệp và đăng ký thông tin upload trong DynamoDB bằng hàm register_upload_once().

4.  Lambda API sử dụng generate_presigned_url() để tạo URL cho phương thức PUT, với thời hạn **300 giây (5 phút)**.

5.  API Gateway trả Presigned URL cùng thông tin upload về ứng dụng React.

6.  Trình duyệt sử dụng URL để tải trực tiếp tệp CSV lên S3 Raw theo đường dẫn raw/{batch_id}/{filename}.

{{< workshopimage src="images/5-Workshop/image79.png" >}}

**Lưu ý:** Presigned URL giới hạn thao tác, đối tượng và thời hạn truy cập theo cấu hình được ký. Lambda API cần kiểm tra quyền Admin trước khi cấp URL, đồng thời không công khai URL hoặc thông tin xác thực trong báo cáo.

## 7. Đọc báo cáo phân tích từ S3 Reports

Sau khi Lambda Analytics Worker hoàn thành quá trình phân tích, báo cáo JSON được lưu trong Amazon S3 Reports.

Hệ thống sử dụng **AWS Lambda Reports API (spotify-lambda-reports-api)** để cung cấp kết quả phân tích cho React Dashboard.

## Quy trình thực hiện:

1.  React Dashboard gửi yêu cầu GET /reports/{batchId} đến Amazon API Gateway.

2.  API Gateway xác thực JWT và chuyển yêu cầu đến Lambda Reports API.

3.  Lambda Reports API kiểm tra quyền truy cập đối với batch được yêu cầu.

4.  Lambda Reports API đọc báo cáo JSON từ Amazon S3 Reports.

5.  Kết quả được trả về React Dashboard để hiển thị các chỉ số và biểu đồ phân tích.

{{< workshopimage src="images/5-Workshop/image80.png" >}}

## Kiểm tra kết quả:

Thực hiện kiểm thử Lambda Reports API với tài khoản Admin được mô phỏng trong Test Event. Kết quả trả về HTTP 200, trạng thái SUCCESS và báo cáo phân tích từ Amazon Athena.

Các chỉ số KPI thu được gồm:

- **Total Artists:** 37.012 nghệ sĩ.

- **Total Tracks:** 438.938 bài hát.

- **Total Albums:** 78.172 album.

Ngoài ra, báo cáo còn cung cấp danh sách Top Artists và các thông tin thống kê phục vụ trực quan hóa dữ liệu trên Spotify Analytics Dashboard.

{{< workshopimage src="images/5-Workshop/image81.png" >}}

**Kết quả:** Lambda Reports API đã được kiểm thử thành công, xác nhận chức năng truy xuất và cung cấp báo cáo phân tích theo Batch ID.

## 8. Kiểm tra phân quyền tại Lambda API

Hệ thống Spotify Analytics sử dụng Amazon Cognito kết hợp với AWS Lambda để kiểm soát quyền truy cập theo hai nhóm người dùng **Admin** và **Analyst**.

Trong đó, Admin có quyền truy cập báo cáo của các batch dữ liệu, còn Analyst chỉ được xem báo cáo thuộc batch đang hoạt động (Active Batch).

## Các bước thực hiện:

**Bước 1:** Truy cập **AWS Lambda → Functions → `spotify-lambda-reports-api`**.

**Bước 2:** Mở tab **Code** và kiểm tra hàm check_report_access() để xác nhận cơ chế phân quyền theo nhóm người dùng.

- **Admin:** Được phép truy cập các batch báo cáo.

- **Analyst:** Chỉ được truy cập Active Batch.

- **Người dùng không thuộc hai nhóm:** Bị từ chối quyền truy cập.

{{< workshopimage src="images/5-Workshop/image82.png" >}}

**Kết quả:** Lambda Reports API thực hiện kiểm tra quyền truy cập theo nhóm người dùng và giới hạn Analyst chỉ được xem báo cáo của Active Batch.

## Kết quả

Các AWS Lambda Backend đã được triển khai theo từng chức năng, bao gồm quản lý batch và Upload dữ liệu, truy xuất báo cáo JSON và xử lý yêu cầu tra cứu. Các Lambda Functions được tích hợp với Amazon API Gateway để cung cấp dịch vụ Backend cho React Dashboard.

Trong đó, Lambda Reports API đã được kiểm thử thành công với HTTP 200 khi đọc báo cáo hợp lệ và HTTP 403 khi Analyst truy cập batch không được phép.

## Bước tiếp theo

Tiếp tục thực hiện **[5.6.3. Cấu hình API Gateway]({{< relref "/5-Workshop/5.6-build-the-serverless-backend/5.6.3-configure-api-gateway" >}})**.
