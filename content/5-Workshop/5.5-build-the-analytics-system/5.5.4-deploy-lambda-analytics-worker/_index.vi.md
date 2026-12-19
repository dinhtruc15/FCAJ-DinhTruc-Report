---
title: "5.5.4. Tạo báo cáo với Lambda"
weight: 4
translationKey: "spotify-5-5-4"
---

{{< workshopstyle >}}

## Tổng quan

AWS Lambda Analytics Worker đảm nhiệm việc tự động hóa quá trình phân tích dữ liệu Spotify.

Khi nhận được thông điệp từ SQS Analytics Queue, Lambda Analytics Worker thực hiện truy vấn Amazon Athena, tổng hợp kết quả và lưu báo cáo JSON vào S3 Reports. Đồng thời, hệ thống cập nhật trạng thái phân tích trong DynamoDB.

## 1. Tạo IAM Role cho Analytics Worker

**Bước 1:** Truy cập **IAM → Roles → Create role**.

**Bước 2:** Chọn **AWS service → Lambda**.

**Bước 3:** Gán policy AWSLambdaBasicExecutionRole.

**Bước 4:** Bổ sung các quyền cần thiết:

- **Amazon SQS**: ReceiveMessage, DeleteMessage, GetQueueAttributes
- **Amazon Athena**: StartQueryExecution, GetQueryExecution, GetQueryResults
- **AWS Glue**: GetDatabase, GetTable, GetPartitions (nếu cần)
- **Amazon S3 Curated**: GetObject
- **Amazon S3 Reports**: PutObject và quyền đọc/ghi kết quả Athena phù hợp

**Bước 5:** Đặt tên Role `spotify-analytics-worker-role`

**Bước 6:** Chọn **Create role**.

{{< workshopimage src="images/5-Workshop/image57.png" >}}

{{< workshopimage src="images/5-Workshop/image58.png" >}}

## 2. Tạo Lambda Analytics Worker

**Bước 1:** Truy cập AWS Lambda Console.

**Bước 2:** Chọn Create function → Author from scratch.

**Bước 3:** Cấu hình:

- **Function name**: `spotify-lambda-analytics-worker`
- **Runtime**: Python 3.13
- **Architecture**: x86_64
- **Execution role**: Use an existing role
- **Existing role**: `spotify-analytics-worker-role`

**Bước 4:** Chọn **Create function**.

{{< workshopimage src="images/5-Workshop/image59.png" >}}

## 3. Cấu hình Lambda

**Bước 1:** Chọn **Configuration → General configuration → Edit**.

**Bước 2:** Cấu hình tài nguyên.

- **Memory**: 512 MB
- **Timeout**: 5 minutes
- **Ephemeral storage**: 512 MB

**Bước 3:** Chọn **Save**.

{{< workshopimage src="images/5-Workshop/image60.png" >}}

## 4. Cấu hình biến môi trường

Truy cập **Configuration → Environment variables → Edit**.

- **ATHENA_DATABASE**: spotify_analytics
- **ATHENA_OUTPUT**: s3://spotify-analytics-reports/athena-results/
- **ATHENA_WORKGROUP**: primary
- **REPORTS_BUCKET**: `spotify-analytics-reports`
- **STATUS_TABLE**: `spotify-dataset-status`

{{< workshopimage src="images/5-Workshop/image61.png" >}}

## 5. Triển khai mã nguồn Analytics Worker

**Bước 1:** Mở tab **Code** của Lambda Function.

**Bước 2:** Triển khai mã nguồn Analytics Worker của dự án.

**Bước 3:** Kiểm tra Lambda Handler và chọn **Deploy**.

{{< workshopimage src="images/5-Workshop/image62.png" >}}

## 6. Kết nối SQS Analytics Queue

**Bước 1:** Tại Lambda Analytics Worker, chọn **Add trigger**.

**Bước 2:** Chọn nguồn kích hoạt **SQS**.

**Bước 3:** Cấu hình:

- **SQS queue**: `spotify-analytics-queue`
- **Batch size**: 1
- **Batch window**: None
- **Activate trigger**: Enabled

**Bước 4:** Chọn **Add**.

{{< workshopimage src="images/5-Workshop/image63.png" >}}

## 7. Kiểm tra quá trình phân tích

**Bước 1:** Gửi yêu cầu phân tích bằng quy trình batch đã triển khai tại mục 5.4 hoặc thực hiện kiểm thử với thông điệp đúng schema.

**Bước 2:** Truy cập **Lambda → `spotify-lambda-analytics-worker` → Monitor → View CloudWatch logs**.

**Bước 3:** Kiểm tra quá trình thực thi, bao gồm:

- Tiếp nhận thông điệp phân tích.

- Khởi tạo và theo dõi truy vấn Athena.

- Tổng hợp kết quả KPI.

- Lưu báo cáo vào S3 Reports.

- Cập nhật trạng thái phân tích.

{{< workshopimage src="images/5-Workshop/image64.png" >}}

## 8. Kiểm tra báo cáo trong S3 Reports

**Bước 1:** Truy cập Amazon S3 Console.

**Bước 2:** Chọn `spotify-analytics-reports`.

**Bước 3:** Kiểm tra tệp JSON được tạo sau khi phân tích thành công.

{{< workshopimage src="images/5-Workshop/image65.png" >}}

## Kết quả

Sau khi hoàn thành, hệ thống có thể tự động tiếp nhận yêu cầu phân tích từ SQS, thực hiện truy vấn Athena và lưu báo cáo JSON vào S3 Reports.

Dữ liệu báo cáo sẽ được cung cấp cho ứng dụng Spotify Analytics Dashboard thông qua Backend API ở các phần tiếp theo.

## Bước tiếp theo

Tiếp tục thực hiện **[5.6. Xây dựng Backend và phân quyền]({{< relref "/5-Workshop/5.6-build-the-serverless-backend" >}})**.
