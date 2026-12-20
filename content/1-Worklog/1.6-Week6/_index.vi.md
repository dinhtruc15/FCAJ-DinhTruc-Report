---
title: "Worklog Tuần 6"
date: 2024-01-01
weight: 1
chapter: false
pre: " <b> 1.6. </b> "
---

## Mục tiêu tuần

**Thời gian:** 09/11/2026 - 13/11/2026

Nâng cao kỹ năng thực hành phân quyền truy cập ứng dụng với IAM Role; nắm vững kiến thức về cơ sở dữ liệu trên AWS. Triển khai Amazon RDS, di chuyển cơ sở dữ liệu với AWS DMS và xây dựng Data Lake phục vụ phân tích, trực quan hóa dữ liệu.

## Các công việc thực hiện trong tuần

| Thứ | Nội dung công việc | Ngày bắt đầu | Ngày kết thúc | Nguồn tài liệu |
| --- | --- | --- | --- | --- |
| 2 | **Application Access with IAM Role**<br>• Tìm hiểu cơ chế cấp quyền cho ứng dụng bằng IAM Role.<br>• Tạo IAM Role, Policy và gán quyền cho EC2 Instance.<br>• Kiểm thử khả năng truy cập dịch vụ AWS từ ứng dụng. | 09/11/2026 | 09/11/2026 | [Application Access với IAM Role](<https://000048.awsfcaj.com/3-iamroleec2/3.1-createrole/>) |
| 3 | **Module 06 – Dịch vụ cơ sở dữ liệu AWS**<br>• Tìm hiểu cơ sở dữ liệu quan hệ và NoSQL.<br>• Tìm hiểu Amazon RDS, Aurora và DynamoDB.<br>• Tìm hiểu Amazon Redshift, ElastiCache và Data Lake.<br>• So sánh chức năng và trường hợp sử dụng của các dịch vụ. | 10/11/2026 | 10/11/2026 | [Video hướng dẫn](<https://www.youtube.com/watch?v=OOD2RwWuLRw&list=PLahN4TLWtox2a3vElknwzU_urND8hLn1i&index=217>) |
| 4 | **Cơ sở dữ liệu Amazon RDS**<br>• Tìm hiểu kiến trúc Amazon RDS.<br>• Chuẩn bị môi trường mạng và Security Group.<br>• Khởi tạo cơ sở dữ liệu RDS.<br>• Kết nối, truy vấn và kiểm thử cơ sở dữ liệu. | 11/11/2026 | 11/11/2026 | [Amazon RDS](<https://000005.awsfcaj.com/3-iamroleec2/3.1-createrole/>) |
| 5 | **Di chuyển cơ sở dữ liệu với AWS DMS và SCT**<br>• Chuẩn bị cơ sở dữ liệu nguồn và đích.<br>• Chuyển đổi lược đồ bằng AWS SCT.<br>• Tạo Replication Instance, Source và Target Endpoint.<br>• Thực hiện di chuyển và kiểm tra dữ liệu. | 12/11/2026 | 12/11/2026 | [AWS DMS và SCT](<https://000043.awsfcaj.com/2-selectsource/2.1-oracle/2.1.1-connectsrcdb/>) |
| 6 | **Xây dựng Data Lake trên AWS**<br>• Tạo IAM Role, Policy và S3 Bucket.<br>• Thu thập dữ liệu bằng Delivery Stream.<br>• Tạo Data Catalog bằng AWS Glue Crawler.<br>• Chuyển đổi và truy vấn dữ liệu bằng Amazon Athena.<br>• Trực quan hóa dữ liệu với Amazon QuickSight và dọn dẹp tài nguyên. | 13/11/2026 | 13/11/2026 | [Data Lake trên AWS](<https://000035.awsfcaj.com/4-createdatacatalog/4.1-creategluecrawler/>) |

## Kết quả đạt được tuần 6

- Hiểu cách ứng dụng sử dụng IAM Role để truy cập dịch vụ AWS, kết hợp kinh nghiệm gán Role cho EC2 và kiểm thử quyền từ ứng dụng.
- Phân biệt cơ sở dữ liệu quan hệ và NoSQL; nhận biết vai trò và trường hợp sử dụng của RDS, Aurora, DynamoDB, Redshift, ElastiCache qua nội dung tìm hiểu.
- Rèn kỹ năng chuẩn bị mạng, Security Group, kết nối và truy vấn cơ sở dữ liệu trong bài thực hành Amazon RDS.
- Hiểu sự phối hợp giữa AWS SCT và AWS DMS qua các bước chuyển đổi schema, thiết lập endpoint, di chuyển và kiểm tra dữ liệu nguồn–đích.
- Có trải nghiệm về luồng Data Lake từ thu thập, lưu trữ đến quản lý metadata, truy vấn bằng Athena và trực quan hóa bằng QuickSight, qua đó phân biệt vai trò của từng công đoạn.
