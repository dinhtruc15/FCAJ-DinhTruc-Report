---
title: "5.3. Cấu hình Amazon S3"
weight: 3
translationKey: "spotify-5-3"
---

{{< workshopstyle >}}

## Tổng quan

Trong phần này, chúng ta sẽ cấu hình Amazon S3 để lưu trữ dữ liệu cho hệ thống **Spotify Event-Driven Serverless Data Analytics & Insights on AWS**.

Theo kiến trúc của dự án, dữ liệu được tổ chức trong ba bucket:

- **`spotify-analytics-raw`**: Lưu các tệp CSV đầu vào: artists.csv, track.csv và albums.csv.
- **`spotify-analytics-curated`**: Lưu dữ liệu Parquet sau khi được Lambda ETL kiểm tra và chuẩn hóa.
- **`spotify-analytics-reports`**: Lưu báo cáo JSON do Lambda Analytics Worker tạo, phục vụ hiển thị trên Dashboard.

{{< workshopimage src="images/5-Workshop/image11.png" >}}

## 1. Tạo S3 Raw Bucket

**Bước 1:** Đăng nhập [AWS S3 Management Console](https://s3.console.aws.amazon.com/s3/home), tìm kiếm và mở dịch vụ **Amazon S3**.

**Bước 2:** Chọn **General purpose buckets → Create bucket**.

**Bước 3:** Cấu hình bucket theo bảng sau:

- **Bucket type**: General purpose
- **Bucket name**: `spotify-analytics-raw`
- **AWS Region**: Asia Pacific (Sydney) `ap-southeast-2`
- **Object Ownership**: ACLs disabled — Bucket owner enforced
- **Block Public Access**: Giữ bật **Block all public access**
- **Default encryption**: Server-side encryption with Amazon S3 managed keys — **SSE-S3**

**Bước 4:** Kiểm tra cấu hình và chọn **Create bucket**.

{{< workshopimage src="images/5-Workshop/image12.png" >}}

{{< workshopimage src="images/5-Workshop/image13.png" >}}

## 2. Tạo S3 Curated và S3 Reports

Thực hiện lại các bước tạo bucket ở trên để chuẩn bị hai khu vực lưu trữ còn lại:

<div class="workshop-table-scroll" tabindex="0">

| Bucket | Tên | Dữ liệu dự kiến |
| --- | --- | --- |
| **S3 Curated** | `spotify-analytics-curated` | Dữ liệu Artists, Tracks và Albums ở định dạng Parquet |
| **S3 Reports** | `spotify-analytics-reports` | Báo cáo phân tích ở định dạng JSON |

</div>

Áp dụng cùng thiết lập **Block all public access**, **ACLs disabled** và **SSE-S3** như S3 Raw. Sau khi tạo xong, quay lại danh sách bucket để kiểm tra tên và Region.

Ở bước này, Curated và Reports có thể chưa chứa dữ liệu. Theo luồng thiết kế, Lambda ETL sẽ ghi dữ liệu vào Curated, còn Lambda Analytics Worker sẽ ghi báo cáo vào Reports trong các phần triển khai sau.

{{< workshopimage src="images/5-Workshop/image14.png" >}}

## 3. Cấu hình CORS cho S3 Raw

Ứng dụng React của dự án tải dữ liệu trực tiếp lên S3 Raw bằng **Presigned URL**. Cần cấu hình CORS để trình duyệt cho phép yêu cầu từ tên miền Website đến S3. CORS không thay thế quyền IAM hoặc quyền được cấp qua Presigned URL.

**Bước 1:** Mở bucket **S3 Raw → Permissions**.

**Bước 2:** Tìm **Cross-origin resource sharing (CORS)** và chọn **Edit**.

**Bước 3:** Nhập cấu hình phù hợp với Website.

{{< workshopimage src="images/5-Workshop/image15.png" >}}

**Bước 4: Chọn Save changes.**

## 4. Tải dữ liệu Spotify để kiểm tra lưu trữ

Bước này dùng AWS Console để kiểm tra việc lưu trữ dữ liệu. Chức năng upload từ Dashboard sẽ được tích hợp sau khi hoàn thành Backend và Frontend.

**Bước 1:** Mở **S3 Raw → Objects**, chọn vị trí lưu dữ liệu thử nghiệm và nhấn **Upload**.

**Bước 2:** Chọn **Add files**, thêm ba tệp artists.csv, track.csv và albums.csv.

**Bước 3:** Kiểm tra danh sách tệp, vị trí đích và chọn **Upload**.

**Bước 4:** Kiểm tra thông báo tải lên thành công, sau đó quay lại tab **Objects** để xác nhận các tệp đã xuất hiện.

{{< workshopimage src="images/5-Workshop/image16.png" >}}

## Bước tiếp theo

Tiếp tục thực hiện **[5.4. Xây dựng quy trình xử lý dữ liệu]({{< relref "/5-Workshop/5.4-data-ingestion-and-processing" >}})**.
