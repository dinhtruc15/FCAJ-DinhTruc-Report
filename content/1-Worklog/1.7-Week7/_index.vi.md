---
title: "Worklog Tuần 7"
date: 2024-01-01
weight: 1
chapter: false
pre: " <b> 1.7. </b> "
---

## Mục tiêu tuần

**Thời gian:** 16/11/2026 - 20/11/2026

Nâng cao kỹ năng quản lý cơ sở dữ liệu NoSQL với Amazon DynamoDB, phân tích chi phí bằng AWS Glue và Amazon Athena. Thực hành xây dựng Data Lake, thu thập, chuyển đổi, truy vấn và trực quan hóa dữ liệu trên AWS.

## Các công việc thực hiện trong tuần

| Thứ | Nội dung công việc | Ngày bắt đầu | Ngày kết thúc | Nguồn tài liệu |
| --- | --- | --- | --- | --- |
| 2 | **DynamoDB Immersion Day**<br>• Tìm hiểu kiến trúc và các thành phần của DynamoDB.<br>• Tạo bảng, tải dữ liệu mẫu và thực hiện CRUD.<br>• Thực hành Query, Scan, Transactions và Global Secondary Index (GSI).<br>• Thực hiện sao lưu và khôi phục dữ liệu. | 16/11/2026 | 16/11/2026 | [DynamoDB Immersion Day](<https://000039.awsfcaj.com/1-lhol/1.1/1.1.2/>) |
| 3 | **Phân tích chi phí và hiệu năng với AWS Glue và Amazon Athena**<br>• Chuẩn bị dữ liệu và cấu hình cơ sở dữ liệu.<br>• Sử dụng Athena để truy vấn dữ liệu chi phí.<br>• Phân tích mức sử dụng và phân bổ chi phí theo Tag. | 17/11/2026 | 17/11/2026 | [Phân tích chi phí với Athena](<https://000040.awsfcaj.com/1-introduce/>) |
| 4 | **Làm việc với Amazon DynamoDB**<br>• Tìm hiểu Primary Key, Secondary Index và Capacity Mode.<br>• Tạo bảng, cập nhật và truy vấn dữ liệu bằng Console và CloudShell.<br>• Kết nối và thao tác DynamoDB bằng Python SDK. | 18/11/2026 | 18/11/2026 | [Thành phần của DynamoDB](<https://000060.awsfcaj.com/1-introduce/1.1-corecomponentsofamazondynamodb/>)<br>[DynamoDB với AWS SDK](<https://000060.awsfcaj.com/3-gettingstartedwithawssdk/>) |
| 5 | **Xây dựng Data Lake với dữ liệu của bạn**<br>• Chuẩn bị và tải dữ liệu lên Amazon S3.<br>• Làm sạch dữ liệu bằng AWS Glue DataBrew.<br>• Tạo Data Catalog và chuyển đổi dữ liệu sang Parquet.<br>• Truy vấn bằng Athena và trực quan hóa với QuickSight. | 19/11/2026 | 19/11/2026 | [AWS Glue DataBrew](<https://000070.awsfcaj.com/3-ingestglue/>)<br>[Amazon QuickSight](<https://000070.awsfcaj.com/6-quicksight/6.1-registerquicksight/>) |
| 6 | **Analytics on AWS Workshop**<br>• Thu thập và lưu trữ dữ liệu bằng Kinesis Firehose và S3.<br>• Cấu hình IAM Role, AWS Glue Crawler và Data Catalog.<br>• Chuyển đổi, truy vấn và trực quan hóa dữ liệu.<br>• Tìm hiểu Amazon EMR, Redshift và dọn dẹp tài nguyên.<br>• Trực quan hóa dữ liệu với Amazon QuickSight và dọn dẹp tài nguyên. | 20/11/2026 | 20/11/2026 | [Analytics on AWS](<https://000072.awsfcaj.com/11-quicksight/>) |

## Kết quả đạt được tuần 7

- Hiểu vai trò của Primary Key, Secondary Index và Capacity Mode khi tổ chức dữ liệu NoSQL trong DynamoDB.
- Có kinh nghiệm thực hành CRUD, Query và Scan, đồng thời làm quen với các thao tác dữ liệu bằng Console và CloudShell.
- Bước đầu vận dụng Athena để đọc dữ liệu chi phí và xem xét mức sử dụng, phân bổ chi phí theo Tag.
- Thực hành chuỗi xử lý dữ liệu từ S3 qua bước làm sạch bằng Glue DataBrew, tổ chức Data Catalog, chuyển sang Parquet và truy vấn để phục vụ trực quan hóa.
- Phân biệt vai trò của Glue Crawler, Data Catalog, Athena và QuickSight trong bài Analytics; nhận biết thêm vị trí của EMR và Redshift qua phần tìm hiểu.
