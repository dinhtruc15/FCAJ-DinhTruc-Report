---
title: "5.4.2. Triển khai Lambda ETL"
weight: 2
translationKey: "spotify-5-4-2"
---

{{< workshopstyle >}}

## Tổng quan

AWS Lambda ETL là thành phần xử lý dữ liệu chính trong hệ thống. Lambda tiếp nhận thông điệp từ SQS Ingestion Queue, đọc dữ liệu CSV từ S3 Raw, kiểm tra tính hợp lệ, chuẩn hóa dữ liệu và chuyển đổi sang định dạng Parquet.

Sau khi xử lý thành công, dữ liệu được lưu vào S3 Curated và trạng thái tương ứng được cập nhật trong DynamoDB.

## 1. Tạo IAM Role cho Lambda ETL

**Bước 1:** Truy cập AWS Management Console và tìm kiếm **IAM**.

**Bước 2:** Chọn **Roles → Create role**.

**Bước 3:** Tại phần Trusted entity type:

- Chọn **AWS service**.

- Use case: **Lambda**.

- Chọn **Next**.

**Bước 4:** Thêm policy AWSLambdaBasicExecutionRole để Lambda có thể ghi logs vào Amazon CloudWatch.

Bổ sung các quyền cần thiết cho Lambda ETL:

<div class="workshop-table-scroll" tabindex="0">

<table>

<thead>
<tr>
<th>
<p><strong>Dịch vụ</strong></p>
</th>
<th>
<p><strong>Quyền cần thiết</strong></p>
</th>
<th>
<p><strong>Mục đích</strong></p>
</th>
</tr>
</thead>
<tbody>
<tr>
<td>
<p>Amazon S3 Raw</p>
</td>
<td>
<p>s3:GetObject</p>
</td>
<td>Đọc dữ liệu CSV</td>
</tr>
<tr>
<td>
<p>Amazon S3 Curated</p>
</td>
<td>
<p>s3:PutObject</p>
</td>
<td>Lưu dữ liệu Parquet</td>
</tr>
<tr>
<td>
<p>Amazon SQS Ingestion</p>
</td>
<td>
<p>sqs:ReceiveMessage, sqs:DeleteMessage, sqs:GetQueueAttributes</p>
</td>
<td>Tiếp nhận thông điệp</td>
</tr>
<tr>
<td>
<p>Amazon SQS Analytics</p>
</td>
<td>
<p>sqs:SendMessage</p>
</td>
<td>Gửi yêu cầu phân tích</td>
</tr>
<tr>
<td>
<p>Amazon DynamoDB</p>
</td>
<td>
<p>dynamodb:GetItem, dynamodb:UpdateItem</p>
</td>
<td>Đọc và cập nhật trạng thái batch</td>
</tr>
<tr>
<td>
<p>Amazon CloudWatch Logs</p>
</td>
<td>
<p>Quyền ghi logs</p>
</td>
<td>Theo dõi quá trình xử lý</td>
</tr>
</tbody>
</table>

</div>

**Bước 5:** Đặt tên Role:

- `spotify-lambda-etl-role`

**Bước 6:** Chọn **Create role**.

{{< workshopimage src="images/5-Workshop/image25.png" >}}

## 2. Tạo Lambda ETL Function

**Bước 1:** Tìm kiếm và truy cập dịch vụ **AWS Lambda**.

**Bước 2:** Chọn **Functions → Create function**.

**Bước 3:** Chọn **Author from scratch** và cấu hình:

- **Function name**: `spotify-lambda-etl`
- **Runtime**: Python 3.13
- **Architecture**: x86_64
- **Execution role**: Use an existing role
- **Existing role**: `spotify-lambda-etl-role`

**Bước 4:** Chọn **Create function**.

{{< workshopimage src="images/5-Workshop/image26.png" >}}

{{< workshopimage src="images/5-Workshop/image27.png" >}}

## 3. Cấu hình tài nguyên Lambda

**Bước 1:** Mở Lambda Function vừa tạo.

**Bước 2:** Chọn **Configuration → General configuration → Edit**.

**Bước 3:** Cấu hình tài nguyên:

- **Memory**: 512 MB
- **Timeout**: 5 minutes
- **Ephemeral storage**: 2048 MB

**Bước 4:** Chọn **Save**.

{{< workshopimage src="images/5-Workshop/image28.png" >}}

## 4. Cấu hình thư viện xử lý dữ liệu

Lambda ETL cần các thư viện hỗ trợ đọc CSV, chuẩn hóa dữ liệu và ghi dữ liệu Parquet.

- **boto3**: Tương tác với các dịch vụ AWS
- **pandas**: Đọc và xử lý dữ liệu dạng bảng
- **pyarrow**: Chuyển đổi và ghi dữ liệu Parquet

Đối với pandas và pyarrow, có thể sử dụng Lambda Layer tương thích hoặc đóng gói thư viện cùng mã nguồn.

**Bước 1:** Tại trang Lambda Function, tìm phần **Layers**.

**Bước 2:** Chọn **Add a layer**.

**Bước 3:** Lựa chọn Layer chứa các thư viện cần thiết, tương thích với Python Runtime và Architecture.

**Bước 4:** Chọn **Add**.

{{< workshopimage src="images/5-Workshop/image29.png" >}}

{{< workshopimage src="images/5-Workshop/image30.png" >}}

{{< workshopimage src="images/5-Workshop/image31.png" >}}

## 5. Cấu hình biến môi trường

Biến môi trường giúp Lambda truy cập các tài nguyên AWS mà không cần khai báo cố định tên tài nguyên trong mã nguồn.

**Bước 1:** Chọn **Configuration → Environment variables → Edit**.

**Bước 2:** Thêm các biến môi trường tương ứng với mã nguồn ETL.

{{< workshopimage src="images/5-Workshop/image32.png" >}}

**Bước 3:** Chọn **Save**.

## 6. Triển khai mã nguồn Lambda ETL

**Bước 1:** Tại Lambda Function, chọn tab **Code**.

**Bước 2:** Mở tệp mã nguồn Lambda Handler.

**Bước 3:** Triển khai mã nguồn ETL của dự án.

Xử lý bao gồm:

**Kiểm tra tính hợp lệ của dữ liệu:** Lambda ETL thực hiện kiểm tra định dạng CSV, tên tập dữ liệu, các cột bắt buộc và cấu trúc dữ liệu trước khi tiến hành xử lý.

**Chuẩn hóa dữ liệu:** Dữ liệu được chuẩn hóa theo schema của từng tập dữ liệu Artists, Tracks và Albums. Các kiểu dữ liệu và giá trị không hợp lệ được xử lý theo quy tắc của dự án.

**Chuyển đổi sang Parquet:** Dữ liệu sau khi chuẩn hóa được chuyển sang định dạng Parquet để tối ưu lưu trữ và giảm lượng dữ liệu quét khi thực hiện truy vấn Athena.

**Cập nhật trạng thái xử lý:** Sau khi ghi dữ liệu Parquet thành công vào S3 Curated, Lambda ETL cập nhật trạng thái tương ứng trong DynamoDB.

Nếu xảy ra lỗi, Lambda ghi thông tin vào CloudWatch Logs và xử lý thất bại theo cơ chế retry của SQS.

**Bước 4:** Chọn **Deploy** để triển khai mã nguồn.

{{< workshopimage src="images/5-Workshop/image33.png" >}}

## 7. Kết nối Lambda ETL với SQS Ingestion Queue

**Bước 1:** Tại trang Lambda ETL, chọn **Add trigger**.

**Bước 2:** Chọn nguồn kích hoạt là **SQS**.

**Bước 3:** Cấu hình:

- **SQS queue**: `spotify-ingestion-queue`
- **Activate trigger**: Enabled
- **Batch size**: 1
- **Batch window**: None

**Bước 4:** Chọn **Add**. Kiểm tra trạng thái Trigger đã chuyển thành **Enabled**.

{{< workshopimage src="images/5-Workshop/image34.png" >}}

## Kết quả

Lambda ETL đã được triển khai và kết nối với SQS Ingestion Queue, sẵn sàng tiếp nhận thông điệp để xử lý dữ liệu Spotify.

## Bước tiếp theo

Tiếp tục thực hiện **[5.4.3. Kiểm tra và kích hoạt phân tích]({{< relref "/5-Workshop/5.4-data-ingestion-and-processing/5.4.3-check-status-and-trigger-analytics" >}})**.
