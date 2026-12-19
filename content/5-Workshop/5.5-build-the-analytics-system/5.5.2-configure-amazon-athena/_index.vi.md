---
title: "5.5.2. Cấu hình Amazon Athena"
weight: 2
translationKey: "spotify-5-5-2"
---

{{< workshopstyle >}}

## Tổng quan

Amazon Athena là dịch vụ truy vấn dữ liệu Serverless, cho phép sử dụng SQL để phân tích dữ liệu lưu trữ trong Amazon S3 mà không cần triển khai hoặc quản lý máy chủ cơ sở dữ liệu.

Trong dự án, Athena truy vấn các bảng Spotify thông qua AWS Glue Data Catalog và đọc dữ liệu Parquet từ S3 Curated.

## 1. Truy cập Amazon Athena

**Bước 1:** Tại AWS Management Console, tìm kiếm **Athena**.

**Bước 2:** Chọn **Query editor**.

**Bước 3:** Kiểm tra AWS Region và lựa chọn:

- Data source: AwsDataCatalog

- Database: spotify_analytics

- Workgroup: Workgroup sử dụng trong dự án, ví dụ primary.

{{< workshopimage src="images/5-Workshop/image45.png" >}}

## 2. Cấu hình vị trí lưu kết quả truy vấn

Athena cần có vị trí lưu kết quả truy vấn trên Amazon S3, trừ khi Workgroup sử dụng tính năng managed query results.

**Bước 1:** Tại giao diện Query Editor, chọn Query settings.

**Bước 2:** Trong phần Query result encryption, chọn Manage.

**Bước 3:** Chọn S3 Bucket `spotify-analytics-reports` và thiết lập đường dẫn lưu kết quả:

s3://spotify-analytics-reports/athena-results/

**Bước 4:** Chọn Save để hoàn tất cấu hình.

Sau khi lưu, hệ thống hiển thị thông báo **Settings successfully updated**, xác nhận vị trí lưu kết quả truy vấn đã được thiết lập thành công.

{{< workshopimage src="images/5-Workshop/image46.png" >}}

## 3. Kiểm tra truy vấn dữ liệu Spotify

Sau khi cấu hình, quay lại **Query Editor** và chọn Database spotify_analytics.

Dữ liệu Spotify được tổ chức theo từng batch thông qua cột phân vùng batch_id. Do sử dụng Partition Projection, các truy vấn cần chỉ định chính xác Batch ID để Athena xác định vị trí dữ liệu cần đọc.

Thực hiện câu lệnh SQL kiểm tra bảng Artists:

```sql
SELECT *
FROM spotify_analytics.artists
WHERE batch_id = 'cd48facf-b98d-4490-9a42-32aa2f9fb60f'
LIMIT 10;
```

Sau khi truy vấn thành công, Athena hiển thị dữ liệu tương ứng trong phần **Query results**.

{{< workshopimage src="images/5-Workshop/image47.png" >}}

## Bước tiếp theo

Tiếp tục thực hiện **[5.5.3. Truy vấn dữ liệu Spotify]({{< relref "/5-Workshop/5.5-build-the-analytics-system/5.5.3-build-sql-queries-and-kpis" >}})**.
