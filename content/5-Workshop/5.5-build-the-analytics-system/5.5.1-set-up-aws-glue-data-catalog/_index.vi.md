---
title: "5.5.1. Thiết lập Glue Data Catalog"
weight: 1
translationKey: "spotify-5-5-1"
---

{{< workshopstyle >}}

## Tổng quan

AWS Glue Data Catalog được sử dụng để quản lý metadata của dữ liệu Spotify đã được xử lý và lưu trữ trong Amazon S3 Curated. Thông qua Data Catalog, Amazon Athena có thể nhận diện cấu trúc bảng và thực hiện truy vấn SQL trực tiếp trên dữ liệu Parquet.

## 1. Tạo Database trong AWS Glue

**Bước 1:** Đăng nhập AWS Management Console, tìm kiếm và truy cập dịch vụ **AWS Glue**.

**Bước 2:** Trong menu bên trái, chọn **Data Catalog → Databases**.

**Bước 3:** Chọn **Add database**.

**Bước 4:** Nhập thông tin Database:

- **Database name**: spotify_analytics
- **Description**: Spotify Analytics Data Catalog

**Bước 5:** Chọn **Create database** để hoàn tất.

{{< workshopimage src="images/5-Workshop/image43.png" >}}

## 2. Thiết lập AWS Glue Data Catalog:

**Bước 1:** Truy cập AWS Glue Data Catalog.

**Bước 2:** Kiểm tra Database **spotify_analytics.**

**Bước 3:** Kiểm tra ba bảng artists, track, albums.

**Bước 4:** Kiểm tra schema và đường dẫn lưu trữ S3 của từng bảng.

**Bước 5:** Xác nhận Data Catalog đã sẵn sàng để Amazon Athena thực hiện truy vấn.

{{< workshopimage src="images/5-Workshop/image44.png" >}}

## Kết quả

AWS Glue Data Catalog đã được cấu hình để quản lý metadata của các tập dữ liệu Spotify, sẵn sàng phục vụ truy vấn bằng Amazon Athena.

## Bước tiếp theo

Tiếp tục thực hiện **[5.5.2. Cấu hình Amazon Athena]({{< relref "/5-Workshop/5.5-build-the-analytics-system/5.5.2-configure-amazon-athena" >}})**.
