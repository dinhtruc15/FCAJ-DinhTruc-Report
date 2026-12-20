---
title: "Worklog Tuần 11"
date: 2024-01-01
weight: 2
chapter: false
pre: " <b> 1.11 </b> "
---

## Mục tiêu tuần

**Thời gian:** 14/12/2026 - 18/12/2026

Hoàn thiện tích hợp tầng Analytics & AI Insights với các thành phần khác của dự án. Kiểm thử luồng xử lý dữ liệu từ ingestion đến Dashboard. Rà soát bảo mật, khả năng giám sát và chi phí sử dụng dịch vụ AWS. Xây dựng tài liệu Workshop hướng dẫn triển khai hệ thống. Hoàn thiện sản phẩm, tài liệu minh chứng và báo cáo kết quả dự án.

## Các công việc thực hiện trong tuần

| Thứ | Nội dung công việc | Ngày bắt đầu | Ngày kết thúc | Nguồn tài liệu |
| --- | --- | --- | --- | --- |
| 2 | **Tích hợp hệ thống và Dashboard**<br>• Phối hợp với các thành viên để tích hợp tầng Analytics với Ingestion và Application Layer.<br>• Kiểm tra cơ chế kích hoạt phân tích khi dữ liệu sẵn sàng.<br>• Kiểm tra khả năng hiển thị KPI và các Insights trên Dashboard. | 14/12/2026 | 14/12/2026 | [SPOTIFY DATA PLATFORM](https://main.dbhfjljg5y1dw.amplifyapp.com/) |
| 3 | **Kiểm thử, bảo mật và giám sát hệ thống**<br>• Kiểm thử luồng xử lý dữ liệu End-to-End.<br>• Kiểm tra trường hợp truy vấn Athena thất bại, Lambda gặp lỗi hoặc thông điệp được chuyển vào DLQ.<br>• Rà soát IAM Permissions, CloudWatch Logs và chi phí sử dụng dịch vụ. | 15/12/2026 | 15/12/2026 | |
| 4 | **Xây dựng nội dung Workshop**<br>• Xác định mục tiêu, đối tượng và điều kiện thực hiện Workshop.<br>• Hoàn thiện sơ đồ kiến trúc và giải thích luồng xử lý.<br>• Viết hướng dẫn triển khai AWS Glue Data Catalog, Athena và các truy vấn phân tích Spotify. | 16/12/2026 | 16/12/2026 | |
| 5 | **Hoàn thiện hướng dẫn triển khai Workshop**<br>• Viết hướng dẫn cấu hình SQS, Lambda Analytics Worker, Amazon Bedrock và S3 Reports.<br>• Bổ sung hình ảnh minh chứng, kết quả truy vấn và các Insights.<br>• Viết hướng dẫn kiểm thử, xử lý lỗi và dọn dẹp tài nguyên AWS. | 17/12/2026 | 17/12/2026 | [REPORT NHÓM](https://github.com/Trantien2005/spotify-analytics-aw/) |
| 6 | **Hoàn thiện Workshop và báo cáo dự án**<br>• Rà soát tính chính xác và đầy đủ của tài liệu Workshop.<br>• Thực hiện lại các bước hướng dẫn để kiểm chứng khả năng triển khai.<br>• Hoàn thiện hình ảnh minh chứng, tài liệu tham khảo và sản phẩm bàn giao.<br>• Tổng hợp kết quả và bài học kinh nghiệm. | 18/12/2026 | 18/12/2026 | [REPORT CÁ NHÂN](https://github.com/dinhtruc15/FCAJ-DinhTruc-Report/)<br>[REPORT NHÓM](https://github.com/Trantien2005/spotify-analytics-aw/) |

## Kết quả đạt được tuần 11

- Có thêm kinh nghiệm phối hợp tích hợp Ingestion, Analytics và Application Layer, đặc biệt ở điều kiện dữ liệu sẵn sàng và việc hiển thị KPI trên Dashboard.
- Rèn kỹ năng kiểm thử luồng đầu cuối và xem xét các trường hợp Athena thất bại, Lambda gặp lỗi hoặc thông điệp đi vào DLQ, thay vì chỉ kiểm tra từng dịch vụ riêng lẻ.
- Củng cố cách đối chiếu IAM Permissions, đọc CloudWatch Logs và rà soát chi phí để hỗ trợ theo dõi, xử lý vấn đề trong hệ thống.
- Rèn kỹ năng viết tài liệu kỹ thuật từ sơ đồ và luồng dữ liệu, liên kết các bước Glue Data Catalog, Athena, SQS, Analytics Worker và S3 Reports thành hướng dẫn Workshop.
- Hiểu giá trị của việc thực hiện lại hướng dẫn, sắp xếp hình ảnh minh chứng, bổ sung phần kiểm thử và dọn dẹp để tài liệu dễ theo dõi và có thể tái hiện.
