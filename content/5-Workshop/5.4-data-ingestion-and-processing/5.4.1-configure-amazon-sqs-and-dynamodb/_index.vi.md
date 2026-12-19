---
title: "5.4.1. Tạo SQS và DynamoDB"
weight: 1
translationKey: "spotify-5-4-1"
---

{{< workshopstyle >}}

## Tổng quan

Amazon SQS được sử dụng để tách biệt quá trình tải dữ liệu, xử lý ETL và phân tích dữ liệu, giúp các thành phần hoạt động bất đồng bộ mà không phụ thuộc trực tiếp vào nhau.

Amazon DynamoDB lưu trữ thông tin batch và trạng thái xử lý của từng tập dữ liệu Spotify, hỗ trợ xác định thời điểm hệ thống có thể bắt đầu phân tích.

## 1. Tạo Dead-Letter Queue

Trước tiên, chúng ta tạo các Dead-Letter Queue để lưu trữ những thông điệp không thể xử lý thành công sau nhiều lần thử lại.

**Bước 1:** Truy cập **AWS Management Console**

**Bước 2:** Tại thanh tìm kiếm, nhập **SQS** và chọn Amazon Simple Queue Service.

**Bước 3:** Chọn **Create queue**.

**Bước 4:** Cấu hình Ingestion Dead-Letter Queue:

- **Type**: Standard
- **Name**: `spotify-ingestion-dlq`
- **Message retention period**: 14 days
- **Encryption**: SSE-SQS

{{< workshopimage src="images/5-Workshop/image18.png" >}}

**Bước 6:** Thực hiện tương tự để tạo Analytics Dead-Letter Queue với tên:

{{< workshopimage src="images/5-Workshop/image19.png" >}}

## 2. Tạo Ingestion Queue

Ingestion Queue tiếp nhận các sự kiện Object Created từ Amazon S3 Raw và cung cấp thông điệp cho Lambda ETL xử lý.

**Bước 1:** Tại Amazon SQS Console, chọn **Create queue**.

**Bước 2:** Cấu hình hàng đợi:

- **Type**: Standard
- **Name**: `spotify-ingestion-queue`
- **Visibility timeout**: 30 minutes
- **Message retention period**: 4 days
- **Delivery delay**: 0 seconds
- **Receive message wait time**: 20 seconds
- **Encryption**: SSE-SQS

Visibility timeout cần phù hợp với thời gian thực thi của Lambda ETL. AWS khuyến nghị đặt tối thiểu bằng sáu lần Lambda timeout, cộng thêm thời gian batching window nếu có.

{{< workshopimage src="images/5-Workshop/image20.png" >}}

**Bước 3:** Tại phần **Dead-letter queue**:

- Chọn **Enabled**.

- Chọn ARN của `spotify-ingestion-dlq`.

- Maximum receives: 5.

**Bước 4:** Chọn **Create queue**.

{{< workshopimage src="images/5-Workshop/image21.png" >}}

## 3. Cấu hình Access Policy cho Ingestion Queue

Để Amazon S3 có thể gửi thông báo sự kiện vào Ingestion Queue, cần cấu hình Access Policy cho phép dịch vụ S3 thực hiện hành động sqs:SendMessage.

**Bước 1:** Chọn `spotify-ingestion-queue`.

**Bước 2:** Chọn **Edit → Access policy → Advanced**.

**Bước 3:** Bổ sung statement sau vào Access Policy hiện tại:

```json
{
"Version": "2012-10-17",
"Statement": [
{
"Sid": "OwnerAccess",
"Effect": "Allow",
"Principal": {
"AWS": "arn:aws:iam::206465505278:root"
},
"Action": "SQS:*",
"Resource": "arn:aws:sqs:ap-southeast-2:206465505278:spotify-ingestion-queue"
},
{
"Sid": "AllowS3EventNotifications",
"Effect": "Allow",
"Principal": {
"Service": "s3.amazonaws.com"
},
"Action": "sqs:SendMessage",
"Resource": "arn:aws:sqs:ap-southeast-2:206465505278:spotify-ingestion-queue",
"Condition": {
"StringEquals": {
"aws:SourceAccount": "206465505278"
},
"ArnEquals": {
"aws:SourceArn": "arn:aws:s3:::spotify-analytics-raw"
}
}
}
]
}
```

**Bước 4:** Chọn **Save** để lưu cấu hình.

{{< workshopimage src="images/5-Workshop/image22.png" >}}

## 4. Tạo Analytics Queue

Analytics Queue tiếp nhận yêu cầu phân tích từ Lambda ETL sau khi cả ba tập dữ liệu của cùng một batch đã được xử lý thành công.

**Bước 1:** Tại Amazon SQS Console, chọn **Create queue**.

**Bước 2:** Cấu hình hàng đợi:

- **Type**: Standard
- **Name**: `spotify-analytics-queue`
- **Visibility timeout**: 30 mins
- **Message retention period**: 4 days
- **Receive message wait time**: 20 seconds
- **Encryption**: SSE-SQS
- **Dead-letter queue**: `spotify-analytics-dlq`
- **Maximum receives**: 3

**Bước 3:** Chọn **Create queue**.

{{< workshopimage src="images/5-Workshop/image23.png" >}}

## 5. Tạo bảng Amazon DynamoDB

Amazon DynamoDB được sử dụng để lưu thông tin batch, trạng thái xử lý của từng tập dữ liệu và trạng thái phân tích.

**Bước 1:** Tại AWS Management Console, tìm kiếm và truy cập **DynamoDB**.

**Bước 2:** Chọn **Tables → Create table**.

**Bước 3:** Cấu hình bảng quản lý trạng thái.

- **Table name**: `spotify-dataset-status`
- **Partition key**: batchId
- **Key type**: String
- **Capacity mode**: On-demand
- **Encryption**: AWS owned key

**Bước 4:** Chọn **Create table**.

**Bước 5:** Chờ đến khi trạng thái của bảng chuyển thành **Active**.

{{< workshopimage src="images/5-Workshop/image24.png" >}}

## 6. Cấu trúc dữ liệu quản lý batch

Mỗi batch chứa thông tin về trạng thái xử lý của ba tập dữ liệu Spotify.

Ví dụ cấu trúc logic của một batch:

```json
{
"batchId": "spotify-batch-001",
"status": "PROCESSING",
"datasets": {
"artists": "READY",
"tracks": "PROCESSING",
"albums": "PENDING"
},
"analyticsStatus": "PENDING"
}
```

Các trạng thái được sử dụng để theo dõi tiến trình xử lý:

- **PENDING**: Đang chờ xử lý
- **PROCESSING**: Đang thực hiện xử lý
- **READY**: Dữ liệu đã được xử lý thành công
- **FAILED**: Quá trình xử lý thất bại

Đây là cấu trúc minh họa; tên thuộc tính và trạng thái cần thống nhất với mã nguồn thực tế.

## Kết quả

Sau khi hoàn thành, chúng ta đã chuẩn bị các hàng đợi SQS, Dead-Letter Queue và bảng DynamoDB phục vụ quy trình tiếp nhận và xử lý dữ liệu Spotify.

## Bước tiếp theo

Tiếp tục thực hiện **[5.4.2. Triển khai Lambda ETL]({{< relref "/5-Workshop/5.4-data-ingestion-and-processing/5.4.2-deploy-lambda-etl" >}})**.
