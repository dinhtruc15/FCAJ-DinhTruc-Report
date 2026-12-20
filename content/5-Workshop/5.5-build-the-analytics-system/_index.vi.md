---
title: "5.5. Phân tích dữ liệu với Athena"
weight: 5
translationKey: "spotify-5-5"
---

{{< workshopstyle >}}

**Tổng quan**

Trong phần này, chúng ta sẽ xây dựng hệ thống phân tích dữ liệu Spotify bằng **AWS Glue Data Catalog, Amazon Athena và AWS Lambda Analytics Worker** theo kiến trúc Serverless.

Sau khi dữ liệu Artists, Tracks và Albums được Lambda ETL kiểm tra, chuẩn hóa và lưu trữ dưới định dạng Parquet trong Amazon S3 Curated, hệ thống sử dụng AWS Glue Data Catalog để quản lý metadata và Amazon Athena để thực hiện các truy vấn SQL.

Khi nhận được yêu cầu từ SQS Analytics Queue, Lambda Analytics Worker thực hiện truy vấn dữ liệu thông qua Athena, tổng hợp các chỉ số phân tích và lưu báo cáo dưới định dạng JSON vào Amazon S3 Reports. Các báo cáo này sẽ được Backend API cung cấp cho Spotify Analytics Dashboard.

**Các thành phần chính**

- **AWS Glue Data Catalog**: Quản lý database, tables và schema của dữ liệu Spotify.
- **Amazon Athena**: Thực hiện truy vấn SQL trên dữ liệu Parquet trong S3 Curated.
- **AWS Lambda Analytics Worker**: Tiếp nhận yêu cầu phân tích, thực thi truy vấn và tổng hợp báo cáo.
- **Amazon SQS Analytics Queue**: Gửi yêu cầu phân tích bất đồng bộ.
- **Amazon S3 Reports**: Lưu báo cáo JSON phục vụ Dashboard.
- **Amazon DynamoDB**: Theo dõi trạng thái phân tích của batch.
- **Amazon CloudWatch**: Theo dõi quá trình thực thi và lỗi phân tích.

**5.5.1. Thiết lập AWS Glue Data Catalog:** Tạo database, cấu hình tables và schema cho Artists, Tracks và Albums.
**5.5.2. Cấu hình Amazon Athena:** Thiết lập môi trường truy vấn và kiểm tra dữ liệu Spotify.
**5.5.3. Xây dựng truy vấn SQL và các chỉ số phân tích:** Thực hiện truy vấn KPI, Top Artists, Top Tracks và các thống kê âm nhạc.
**5.5.4. Triển khai Lambda Analytics Worker:** Tự động thực thi truy vấn, tổng hợp kết quả và lưu báo cáo vào S3 Reports.

**Nội dung**

- [5.5.1. Thiết lập Glue Data Catalog]({{< relref "/5-Workshop/5.5-build-the-analytics-system/5.5.1-set-up-aws-glue-data-catalog" >}})
- [5.5.2. Cấu hình Amazon Athena]({{< relref "/5-Workshop/5.5-build-the-analytics-system/5.5.2-configure-amazon-athena" >}})
- [5.5.3. Truy vấn dữ liệu Spotify]({{< relref "/5-Workshop/5.5-build-the-analytics-system/5.5.3-build-sql-queries-and-kpis" >}})
- [5.5.4. Tạo báo cáo với Lambda]({{< relref "/5-Workshop/5.5-build-the-analytics-system/5.5.4-deploy-lambda-analytics-worker" >}})

**Bước tiếp theo**

Tiếp tục thực hiện **[5.5.1. Thiết lập Glue Data Catalog]({{< relref "/5-Workshop/5.5-build-the-analytics-system/5.5.1-set-up-aws-glue-data-catalog" >}})**.
