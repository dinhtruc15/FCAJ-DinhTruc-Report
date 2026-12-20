---
title: "Worklog Tuần 8"
date: 2024-01-01
weight: 1
chapter: false
pre: " <b> 1.8. </b> "
---

## Mục tiêu tuần

**Thời gian:** 23/11/2026 - 27/11/2026

Nâng cao kỹ năng quản lý cơ sở dữ liệu NoSQL với Amazon DynamoDB, phân tích chi phí bằng AWS Glue và Amazon Athena. Thực hành xây dựng Data Lake, thu thập, chuyển đổi, truy vấn và trực quan hóa dữ liệu trên AWS.

## Các công việc thực hiện trong tuần

| Thứ | Nội dung công việc | Ngày bắt đầu | Ngày kết thúc | Nguồn tài liệu |
| --- | --- | --- | --- | --- |
| 2 | **DynamoDB Immersion Day**<br>• Tìm hiểu kiến trúc và các thành phần của DynamoDB.<br>• Tạo bảng, tải dữ liệu mẫu và thực hiện CRUD.<br>• Thực hành Query, Scan, Transactions và Global Secondary Index (GSI).<br>• Thực hiện sao lưu và khôi phục dữ liệu. | 23/11/2026 | 23/11/2026 | [DynamoDB Immersion Day](<https://000039.awsfcaj.com/1-lhol/1.1/1.1.2/>) |
| 3 | **Phân tích chi phí và hiệu năng với AWS Glue và Amazon Athena**<br>• Chuẩn bị dữ liệu và cấu hình cơ sở dữ liệu.<br>• Sử dụng Athena để truy vấn dữ liệu chi phí.<br>• Phân tích mức sử dụng và phân bổ chi phí theo Tag. | 24/11/2026 | 24/11/2026 | [Phân tích chi phí với Athena](<https://000040.awsfcaj.com/1-introduce/>) |
| 4 | **Làm việc với Amazon DynamoDB**<br>• Tìm hiểu Primary Key, Secondary Index và Capacity Mode.<br>• Tạo bảng, cập nhật và truy vấn dữ liệu bằng Console và CloudShell.<br>• Kết nối và thao tác DynamoDB bằng Python SDK. | 25/11/2026 | 25/11/2026 | [Thành phần của DynamoDB](<https://000060.awsfcaj.com/1-introduce/1.1-corecomponentsofamazondynamodb/>)<br>[DynamoDB với AWS SDK](<https://000060.awsfcaj.com/3-gettingstartedwithawssdk/>) |
| 5 | **Xây dựng Data Lake với dữ liệu của bạn**<br>• Chuẩn bị và tải dữ liệu lên Amazon S3.<br>• Làm sạch dữ liệu bằng AWS Glue DataBrew.<br>• Tạo Data Catalog và chuyển đổi dữ liệu sang Parquet.<br>• Truy vấn bằng Athena và trực quan hóa với QuickSight. | 26/11/2026 | 26/11/2026 | [AWS Glue DataBrew](<https://000070.awsfcaj.com/3-ingestglue/>)<br>[Amazon QuickSight](<https://000070.awsfcaj.com/6-quicksight/6.1-registerquicksight/>) |
| 6 | **Analytics on AWS Workshop**<br>• Thu thập và lưu trữ dữ liệu bằng Kinesis Firehose và S3.<br>• Cấu hình IAM Role, AWS Glue Crawler và Data Catalog.<br>• Chuyển đổi, truy vấn và trực quan hóa dữ liệu.<br>• Tìm hiểu Amazon EMR, Redshift và dọn dẹp tài nguyên.<br>• Trực quan hóa dữ liệu với Amazon QuickSight và dọn dẹp tài nguyên. | 27/11/2026 | 27/11/2026 | [Analytics on AWS](<https://000072.awsfcaj.com/11-quicksight/>) |

## Kết quả đạt được tuần 8

- Củng cố cách sử dụng Global Secondary Index (GSI) và Transactions trong DynamoDB qua các bài thực hành truy cập, cập nhật dữ liệu.
- Rèn kỹ năng thao tác DynamoDB bằng Python SDK, liên hệ các thao tác lập trình với việc quản lý bảng và dữ liệu trên Console.
- Có thêm kinh nghiệm sao lưu và khôi phục dữ liệu DynamoDB, nhận thấy cần xem xét khả năng khôi phục bên cạnh các thao tác đọc, ghi.
- Hiểu sự phối hợp giữa Kinesis Firehose, S3 và Glue Crawler trong luồng thu thập, lưu trữ và tạo metadata của bài Analytics on AWS.
- Rút ra vai trò của bước làm sạch dữ liệu, schema và định dạng Parquet đối với các truy vấn Athena và biểu đồ QuickSight.
