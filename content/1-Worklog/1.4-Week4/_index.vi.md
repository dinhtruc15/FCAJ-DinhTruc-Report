---
title: "Worklog Tuần 4"
date: 2024-01-01
weight: 1
chapter: false
pre: " <b> 1.4. </b> "
---

## Mục tiêu tuần

**Thời gian:** 26/10/2026 - 30/10/2026

Nâng cao kỹ năng di chuyển máy ảo, triển khai và quản lý dịch vụ lưu trữ AWS. Amazon FSx, Storage Gateway, S3 và CloudFront; tìm hiểu quản lý danh tính, phân quyền truy cập và giám sát bảo mật với AWS Security Hub.

## Các công việc thực hiện trong tuần

| Thứ | Nội dung công việc | Ngày bắt đầu | Ngày kết thúc | Nguồn tài liệu |
| --- | --- | --- | --- | --- |
| 2 | **AWS VM Import/Export**<br>• Xuất máy ảo từ VMware và tải lên AWS.<br>• Import máy ảo, triển khai EC2 từ AMI và tìm hiểu cách Export Instance.<br>**AWS Storage Gateway**<br>• Triển khai Storage Gateway trên EC2.<br>• Cấu hình File Share, kết nối S3 và kiểm thử hoạt động. | 26/10/2026 | 26/10/2026 | [AWS VM Import/Export](<https://000014.awsfcaj.com/>)<br>[Video hướng dẫn](<https://www.youtube.com/watch?v=PaEv0YFVVhI&list=PLahN4TLWtox2a3vElknwzU_urND8hLn1i&index=122>) |
| 3 | **Triển khai Amazon FSx trên Windows**<br>• Chuẩn bị môi trường bằng CloudFormation.<br>• Tạo hệ thống lưu trữ FSx SSD/HDD Multi-AZ và File Share.<br>• Kiểm tra và giám sát hiệu năng.<br>• Cấu hình Data Deduplication, Shadow Copies và hạn ngạch lưu trữ.<br>• Tìm hiểu cách mở rộng dung lượng và thông lượng. | 27/10/2026 | 27/10/2026 | [Video hướng dẫn](<https://www.youtube.com/watch?v=9FgS3XS-OdM&list=PLahN4TLWtox2a3vElknwzU_urND8hLn1i&index=126>)<br>[Amazon FSx](<https://000025.awsfcaj.com/>) |
| 4 | **S3 Website và CloudFront**<br>• Tạo S3 Bucket và triển khai website tĩnh.<br>• Cấu hình quyền truy cập và Amazon CloudFront.<br>• Thực hành Versioning, sao chép và Replication dữ liệu.<br>• Kiểm thử hoạt động và dọn dẹp tài nguyên. | 28/10/2026 | 28/10/2026 | [S3 Website và CloudFront](<https://000094.awsfcaj.com/>)<br>[S3 Static Website Hosting](<https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteHosting.html>) |
| 5 | **Module 05 – Quản lý danh tính và bảo mật trên AWS**<br>• Tìm hiểu mô hình Shared Responsibility Model.<br>• Tìm hiểu AWS IAM: User, Group, Role, Policy và MFA.<br>• Tìm hiểu Amazon Cognito, AWS Organizations và AWS KMS.<br>• Tìm hiểu các nguyên tắc quản lý quyền truy cập và bảo mật tài nguyên. | 29/10/2026 | 29/10/2026 | [AWS IAM](<https://000002.awsfcaj.com/>)<br>[AWS Organizations](<https://000141.awsfcaj.com/>)<br>[AWS KMS](<https://aws.amazon.com/vi/kms/>)<br>[Video hướng dẫn](<https://www.youtube.com/watch?v=pZ2fgEFK3Vs&list=PLahN4TLWtox2a3vElknwzU_urND8hLn1i&index=152>)<br>[AWS KMS](<https://000033.awsfcaj.com/>) |
| 6 | **AWS Security Hub**<br>• Tìm hiểu các tiêu chuẩn bảo mật AWS.<br>• Kích hoạt và cấu hình AWS Security Hub.<br>• Kiểm tra điểm bảo mật, cảnh báo và trạng thái tuân thủ.<br>• Đánh giá kết quả và dọn dẹp tài nguyên. | 30/10/2026 | 30/10/2026 | [AWS Security Hub](<https://000018.awsfcaj.com/>) |

## Kết quả đạt được tuần 4

- Hiểu quy trình đưa máy ảo VMware lên AWS và sử dụng AMI để khởi tạo EC2 qua bài thực hành VM Import/Export; phân biệt thao tác import đã thực hành với nội dung tìm hiểu về export.
- Củng cố kinh nghiệm triển khai File Share với Storage Gateway và cấu hình truy cập website qua S3, CloudFront, qua đó phân biệt các cách sử dụng dịch vụ lưu trữ.
- Rèn kỹ năng chuẩn bị Amazon FSx bằng CloudFormation, cấu hình File Share, Data Deduplication, Shadow Copies và hạn ngạch; hiểu thêm các yếu tố dung lượng, thông lượng và giám sát hiệu năng.
- Hiểu Shared Responsibility Model và vai trò của IAM, MFA, Cognito, Organizations, KMS trong nội dung quản lý danh tính và bảo mật đã tìm hiểu.
- Có kinh nghiệm ban đầu trong cấu hình Security Hub, đọc điểm bảo mật, cảnh báo và trạng thái tuân thủ để xem xét cấu hình tài nguyên.
