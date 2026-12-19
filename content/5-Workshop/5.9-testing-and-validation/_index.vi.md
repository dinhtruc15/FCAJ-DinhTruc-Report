---
title: "5.9. Kiểm thử và giám sát hệ thống"
weight: 9
translationKey: "spotify-5-9"
---

{{< workshopstyle >}}

## Tổng quan

Sau khi hoàn thành quá trình triển khai và trình diễn hệ thống **Spotify Event-Driven Serverless Data Analytics & Insights on AWS**, chúng ta tiến hành kiểm thử và giám sát hoạt động của các dịch vụ AWS nhằm đánh giá khả năng xử lý dữ liệu, độ ổn định và cơ chế kiểm soát truy cập.

Quá trình kiểm thử tập trung vào Amazon CloudWatch Logs, CloudWatch Metrics, Amazon SQS, Dead-Letter Queue (DLQ), API Gateway, AWS Lambda và AWS Budgets.

## 1. Kiểm tra AWS Lambda bằng CloudWatch Logs

Amazon CloudWatch Logs được sử dụng để theo dõi quá trình thực thi, ghi nhận lỗi và kiểm tra hoạt động của các Lambda Functions.

**Bước 1:** Truy cập **AWS Management Console → Amazon CloudWatch → Logs → Log groups**.

**Bước 2:** Tìm các Log Groups tương ứng với Lambda Functions của dự án:

- /aws/lambda/spotify-lambda-api

- /aws/lambda/spotify-lambda-reports-api

- /aws/lambda/spotify-lambda-query-api

- /aws/lambda/spotify-lambda-etl

- /aws/lambda/spotify-lambda-analytics-worker

**Bước 3:** Chọn Log Group cần kiểm tra và mở Log Stream tương ứng với lần thực thi.

**Bước 4:** Kiểm tra các thông tin trong nhật ký:

- **START RequestId**: Xác định yêu cầu thực thi Lambda
- **END RequestId**: Ghi nhận kết thúc thực thi
- **REPORT RequestId**: Thống kê thời gian và tài nguyên sử dụng
- **Duration**: Thời gian xử lý yêu cầu
- **Max Memory Used**: Bộ nhớ tối đa sử dụng
- **Error Messages**: Phát hiện lỗi phát sinh

{{< workshopimage src="images/5-Workshop/image119.png" >}}

## 2. Theo dõi CloudWatch Metrics

CloudWatch Metrics hỗ trợ theo dõi hiệu suất và tình trạng hoạt động của AWS Lambda.

**Bước 1:** Truy cập **AWS Lambda → Functions**.

**Bước 2:** Chọn `spotify-lambda-analytics-worker`.

**Bước 3:** Mở tab **Monitor → Metrics**.

**Bước 4:** Kiểm tra các chỉ số:

- **Invocations**: Số lần Lambda được gọi
- **Duration**: Thời gian xử lý
- **Errors**: Số lần thực thi gặp lỗi
- **Throttles**: Số yêu cầu bị giới hạn
- **Concurrent Executions**: Số lần thực thi đồng thời

{{< workshopimage src="images/5-Workshop/image120.png" >}}

## 3. Giám sát Amazon SQS và Dead-Letter Queue

Amazon SQS được sử dụng để tiếp nhận và phân phối thông điệp giữa các thành phần xử lý dữ liệu trong hệ thống.

**Bước 1:** Truy cập **Amazon SQS → Queues**.

**Bước 2:** Chọn `spotify-ingestion-queue` hoặc `spotify-analytics-queue`.

**Bước 3:** Mở tab **Monitoring** và kiểm tra các chỉ số:

- **NumberOfMessagesSent**: Số thông điệp được gửi vào hàng đợi
- **NumberOfMessagesReceived**: Số lần thông điệp được nhận
- **NumberOfMessagesDeleted**: Số thông điệp được xóa khỏi hàng đợi sau khi xử lý
- **ApproximateNumberOfMessagesVisible**: Số thông điệp đang chờ xử lý
- **ApproximateAgeOfOldestMessage**: Thời gian chờ của thông điệp lâu nhất

{{< workshopimage src="images/5-Workshop/image121.png" >}}

**Bước 4:** Kiểm tra hai Dead-Letter Queue:

- `spotify-ingestion-dlq`

- `spotify-analytics-dlq`

**Bước 5:** Kiểm tra số lượng thông điệp trong DLQ để phát hiện các yêu cầu xử lý thất bại sau số lần thử lại được cấu hình.

{{< workshopimage src="images/5-Workshop/image122.png" >}}

## 4. Kiểm tra CloudWatch Alarms và Amazon SNS

Amazon CloudWatch Alarms hỗ trợ theo dõi các chỉ số vận hành và phát cảnh báo khi vượt ngưỡng cấu hình. Amazon SNS có thể được sử dụng để gửi thông báo đến người quản trị.

**Bước 1:** Truy cập **Amazon CloudWatch → Alarms → `spotify-lambda-api-errors`**

**Bước 3:** Kiểm tra các ngưỡng cảnh báo liên quan đến Lambda Errors, SQS DLQ hoặc các chỉ số vận hành khác nếu đã được thiết lập.

**Bước 4:** Kiểm tra trạng thái Alarm:

- **OK**: Chỉ số đang nằm trong điều kiện bình thường theo cấu hình
- **ALARM**: Điều kiện cảnh báo đã được kích hoạt
- **INSUFFICIENT_DATA**: Chưa đủ dữ liệu để đánh giá

{{< workshopimage src="images/5-Workshop/image123.png" >}}

**Bước 5:** Truy cập **Amazon SNS → Topics → Subscriptions** để kiểm tra Topic và Subscription nhận thông báo email.

{{< workshopimage src="images/5-Workshop/image124.png" >}}

## 5. Kiểm thử API và phân quyền người dùng

Hệ thống sử dụng Amazon Cognito, API Gateway và AWS Lambda để xác thực người dùng và kiểm soát quyền truy cập theo vai trò.

**Bước 1:** Truy cập **AWS Lambda → Functions → `spotify-lambda-reports-api`**.

**Bước 2:** Mở tab **Test** và chọn Test Event mô phỏng tài khoản Admin truy cập báo cáo hợp lệ.

**Bước 3:** Thực hiện kiểm thử và kiểm tra kết quả trả về.

Kết quả đã ghi nhận:

- **HTTP Status Code**: 200
- **Status**: SUCCESS
- **Source**: Amazon Athena
- **Total Artists**: 37.012
- **Total Tracks**: 438.938
- **Total Albums**: 78.172

{{< workshopimage src="images/5-Workshop/image125.png" >}}

**Bước 4:** Thực hiện kiểm thử với Test Event mô phỏng Analyst truy cập một batch không được phép.

Kết quả đã ghi nhận HTTP 403 Forbidden:

```json
{
"statusCode": 403,
"headers": {
"Content-Type": "application/json",
"Cache-Control": "no-store"
},
"body": "{\\status\\: \\FORBIDDEN\\, \\message\\: \\Authenticated user required\\}"
}
```

{{< workshopimage src="images/5-Workshop/image126.png" >}}

## 6. Kiểm tra AWS Budgets và chi phí

AWS Budgets được sử dụng để theo dõi ngân sách và hỗ trợ kiểm soát chi phí triển khai hệ thống trong quá trình thực hiện Workshop.

**Bước 1:** Truy cập **AWS Billing and Cost Management → Budgets**.

**Bước 2:** Chọn Budget `spotify-project-budget`.

**Bước 3:** Kiểm tra thông tin ngân sách:

- **Budget name**: `spotify-project-budget`
- **Budget type**: Cost budget
- **Budget amount**: 200 USD
- **Period**: Monthly
- **Budget alerts**: 3 cảnh báo

**Bước 4:** Theo dõi chi phí thực tế và so sánh với ngân sách đã thiết lập.

**Bước 5:** Kiểm tra trạng thái xác minh email để bảo đảm thông báo ngân sách có thể được gửi đến người quản trị.

{{< workshopimage src="images/5-Workshop/image127.png" >}}

*Lưu ý: AWS Budgets hỗ trợ theo dõi và cảnh báo chi phí, không tự động ngăn hệ thống phát sinh chi phí vượt ngân sách.*

## Kết quả

Quá trình kiểm thử đã ghi nhận Lambda Reports API trả về HTTP 200 với báo cáo phân tích Spotify và HTTP 403 khi Analyst truy cập batch không được phép.

Amazon CloudWatch, Amazon SQS và AWS Budgets cung cấp các công cụ để theo dõi hoạt động, phát hiện lỗi và kiểm soát chi phí. Các chỉ số, nhật ký và cảnh báo được sử dụng làm cơ sở đánh giá tình trạng vận hành của hệ thống.

## Bước tiếp theo

Tiếp tục thực hiện **[5.10. Dọn dẹp tài nguyên]({{< relref "/5-Workshop/5.10-clean-up-aws-resources" >}})**.
