---
title: "Worklog Tuần 10"
date: 2024-01-01
weight: 2
chapter: false
pre: " <b> 1.10. </b> "
---

## Mục tiêu tuần

**Thời gian:** 07/12/2026 - 11/12/2026

Nghiên cứu kiến trúc Event-Driven Serverless Data Analytics trên AWS. Xây dựng tầng phân tích dữ liệu Spotify bằng AWS Glue Data Catalog và Amazon Athena. Triển khai quy trình xử lý yêu cầu phân tích với Amazon SQS và AWS Lambda. Tích hợp Amazon Bedrock để tạo báo cáo AI Insights. Lưu trữ kết quả phân tích và chuẩn bị tích hợp với Dashboard.

## Các công việc thực hiện trong tuần

| Thứ | Nội dung công việc | Ngày bắt đầu | Ngày kết thúc | Nguồn tài liệu |
| --- | --- | --- | --- | --- |
| 2 | **Phân tích kiến trúc và chuẩn bị dữ liệu**<br>• Nghiên cứu kiến trúc tổng thể của dự án.<br>• Xác định vai trò và phạm vi công việc của tầng Analytics & AI Insights.<br>• Tìm hiểu cấu trúc dữ liệu Artists, Tracks và Albums.<br>• Xác định các KPI cần phân tích. | 07/12/2026 | 07/12/2026 | Kiến trúc dự án, Spotify Dataset, AWS Documentation |
| 3 | **Xây dựng AWS Glue Data Catalog và Amazon Athena**<br>• Định nghĩa schema cho ba bảng dữ liệu.<br>• Kết nối dữ liệu Parquet từ Amazon S3 Curated.<br>• Kiểm tra khả năng truy vấn và liên kết giữa các bảng.<br>• Thực hiện các truy vấn SQL tính toán KPI. | 08/12/2026 | 08/12/2026 | [Amazon Athena](<https://aws.amazon.com/vi/athena/?nc=sn&loc=1&trk=0f9b78b8-4ea2-40da-a050-84d0322ff9e1&sc_channel=ps>) |
| 4 | **Triển khai Analytics Queue và Lambda Analytics Worker**<br>• Cấu hình Amazon SQS Analytics Queue và Dead-Letter Queue (DLQ).<br>• Xây dựng Lambda xử lý yêu cầu phân tích.<br>• Tích hợp Athena để thực thi truy vấn SQL và tổng hợp kết quả KPI. | 09/12/2026 | 09/12/2026 | [Amazon SQS](<https://aws.amazon.com/vi/sqs/>)<br>[AWS Lambda](<https://aws.amazon.com/vi/lambda/>) |
| 5 | **Tìm hiểu về tích hợp Amazon Bedrock**<br>• Tìm hiểu cách sử dụng Foundation Model trên Amazon Bedrock.<br>• Thiết kế prompt dựa trên kết quả KPI.<br>• Xây dựng chức năng tạo báo cáo phân tích bằng AI.<br>• Kiểm tra tính phù hợp của nội dung phản hồi. | 10/12/2026 | 10/12/2026 | [Amazon Bedrock](<https://aws.amazon.com/vi/bedrock/>) |
| 6 | **Hoàn thiện tầng Analytics Insights**<br>• Lưu kết quả dashboard.json và ai\_insights.json vào Amazon S3 Reports.<br>• Kiểm tra luồng xử lý từ Analytics Queue đến kết quả đầu ra.<br>• Chuẩn bị tích hợp dữ liệu với API và Dashboard.<br>• Tổng hợp kết quả triển khai. | 11/12/2026 | 11/12/2026 | |

## Kết quả đạt được tuần 10

- Hiểu vai trò của tầng Analytics trong hệ thống Spotify và mối liên hệ giữa dữ liệu Artists, Tracks, Albums với các KPI cần phân tích.
- Rèn kỹ năng định nghĩa schema trong AWS Glue Data Catalog và kết nối dữ liệu Parquet ở S3 Curated để Athena truy vấn.
- Có kinh nghiệm sử dụng SQL để kiểm tra dữ liệu, liên kết các bảng và tổng hợp chỉ số phục vụ báo cáo Spotify.
- Hiểu cách SQS Analytics Queue, DLQ và Lambda Analytics Worker phối hợp xử lý yêu cầu phân tích bất đồng bộ, từ nhận thông điệp đến thực thi truy vấn Athena.
- Củng cố cách tổ chức báo cáo dashboard.json trong S3 Reports và kiểm tra luồng tạo kết quả, làm cơ sở chuẩn bị dữ liệu cho API và Dashboard.
