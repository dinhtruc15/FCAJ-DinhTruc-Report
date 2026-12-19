---
title: "5.4.3. Kiểm tra và kích hoạt phân tích"
weight: 3
translationKey: "spotify-5-4-3"
---

{{< workshopstyle >}}

## Tổng quan

Trong phần này, chúng ta sẽ hoàn thiện kết nối giữa Amazon S3 và SQS Ingestion Queue, kiểm tra quá trình xử lý dữ liệu và xác nhận điều kiện kích hoạt phân tích khi cả ba tập dữ liệu Spotify đã sẵn sàng.

## 1. Cấu hình S3 Event Notifications

## Amazon S3 Event Notifications được sử dụng để tự động gửi thông báo đến SQS khi có tệp dữ liệu mới được tải lên S3 Raw.

**Bước 1:** Truy cập Amazon S3 Console.

**Bước 2:** Chọn S3 Raw Bucket đã tạo tại mục 5.3.

**Bước 3:** Chọn tab Properties.

**Bước 4:** Tìm phần Event notifications và chọn Create event notification.

- **Event name**: `spotify-raw-upload-event`
- **Prefix**: Theo cấu trúc đường dẫn upload thực tế
- **Suffix**: .csv
- **Event types**: All object create events
- **Destination**: SQS queue
- **SQS queue**: `spotify-ingestion-queue`

**Bước 6:** Chọn **Save changes**.

{{< workshopimage src="images/5-Workshop/image35.png" >}}

## 2. Chuẩn bị batch dữ liệu kiểm thử

Trước khi tải dữ liệu lên S3 Raw, cần đảm bảo batch kiểm thử đã được khởi tạo theo đúng cấu trúc mà Lambda ETL yêu cầu.

Do Backend API sẽ được triển khai tại mục 5.6, ở giai đoạn này có thể chuẩn bị một batch kiểm thử trực tiếp trong DynamoDB nếu mã nguồn hỗ trợ.

**Bước 1:** Truy cập **DynamoDB → Tables**.

**Bước 2:** Chọn bảng quản lý trạng thái batch.

**Bước 3:** Chọn **Explore table items → Create item**.

**Bước 4:** Tạo item kiểm thử với Batch ID và các thuộc tính đúng theo schema của dự án.

{{< workshopimage src="images/5-Workshop/image36.png" >}}

## 3. Tải dữ liệu Spotify lên S3 Raw

**Bước 1:** Truy cập S3 Raw Bucket.

**Bước 2:** Chuẩn bị vị trí lưu trữ dữ liệu theo Batch ID đã khởi tạo.

**Bước 3:** Chọn **Upload → Add files**.

**Bước 4:** Thêm các tệp dữ liệu Spotify.

**Bước 5:** Chọn **Upload** để tải dữ liệu lên hệ thống.

{{< workshopimage src="images/5-Workshop/image37.png" >}}

Sau khi tải lên thành công, Amazon S3 gửi thông báo sự kiện đến SQS Ingestion Queue và Lambda ETL bắt đầu xử lý dữ liệu.

## 4. Kiểm tra quá trình thực thi Lambda ETL

**Bước 1:** Truy cập AWS Lambda Console.

**Bước 2:** Chọn `spotify-lambda-etl`.

**Bước 3:** Chọn **Monitor → View CloudWatch logs**.

**Bước 4:** Mở Log Stream tương ứng với lần thực thi gần nhất.

Kiểm tra các thông tin được ghi nhận trong logs như Batch ID, tên dataset, quá trình đọc CSV, kết quả chuyển đổi Parquet và trạng thái xử lý.

{{< workshopimage src="images/5-Workshop/image38.png" >}}

## 5. Kiểm tra dữ liệu trong S3 Curated

**Bước 1:** Truy cập Amazon S3 Console.

**Bước 2:** Chọn `spotify-analytics-curated`.

**Bước 3:** Kiểm tra dữ liệu Parquet đã được tạo sau quá trình ETL.

{{< workshopimage src="images/5-Workshop/image39.png" >}}

Cấu trúc thư mục và phân vùng dữ liệu thực tế cần phù hợp với mã nguồn ETL và schema được khai báo trong AWS Glue Data Catalog.

## 6. Kiểm tra trạng thái xử lý trong DynamoDB

**Bước 1:** Truy cập DynamoDB Console.

**Bước 2:** Chọn bảng quản lý batch.

**Bước 3:** Chọn **Explore table items**.

**Bước 4:** Tìm kiếm Batch ID tương ứng và kiểm tra trạng thái của ba tập dữ liệu.

{{< workshopimage src="images/5-Workshop/image40.png" >}}

## 7. Kiểm tra Analytics Queue

**Bước 1:** Truy cập Amazon SQS Console.

**Bước 2:** Chọn `spotify-analytics-queue`.

**Bước 3:** Chọn tab **Monitoring**.

**Bước 4:** Kiểm tra các chỉ số:

- **NumberOfMessagesSent**: Số thông điệp được gửi vào hàng đợi
- **ApproximateNumberOfMessagesVisible**: Số thông điệp đang chờ xử lý
- **NumberOfMessagesReceived**: Số thông điệp được nhận

Ở giai đoạn này, nếu Analytics Worker chưa được triển khai, thông điệp phân tích có thể vẫn đang chờ trong hàng đợi.

{{< workshopimage src="images/5-Workshop/image41.png" >}}

{{< workshopimage src="images/5-Workshop/image42.png" >}}

## Kết quả

Sau khi hoàn thành phần này, hệ thống có thể thực hiện quy trình tự động:

- Tiếp nhận sự kiện khi dữ liệu CSV được tải lên S3 Raw.

- Gửi thông điệp đến SQS Ingestion Queue.

- Kích hoạt Lambda ETL để kiểm tra và chuẩn hóa dữ liệu.

- Chuyển đổi dữ liệu CSV sang Parquet và lưu vào S3 Curated.

- Cập nhật trạng thái xử lý trong DynamoDB.

- Gửi yêu cầu phân tích đến SQS Analytics Queue khi đủ điều kiện.

## Bước tiếp theo

Tiếp tục thực hiện **[5.5. Phân tích dữ liệu với Athena]({{< relref "/5-Workshop/5.5-build-the-analytics-system" >}})**.
