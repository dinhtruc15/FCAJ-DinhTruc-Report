---
title: "Worklog Tuần 5"
date: 2024-01-01
weight: 1
chapter: false
pre: " <b> 1.5. </b> "
---

## Mục tiêu tuần

**Thời gian:** 02/11/2026 - 06/11/2026

Nâng cao kỹ năng quản lý tài nguyên, tối ưu chi phí AWS bằng Lambda, quản lý và kiểm soát quyền truy cập với IAM, Resource Tag và Permission Boundary. Thực hành mã hóa dữ liệu bằng AWS KMS và kiểm thử các chính sách bảo mật.

## Các công việc thực hiện trong tuần

| Thứ | Nội dung công việc | Ngày bắt đầu | Ngày kết thúc | Nguồn tài liệu |
| --- | --- | --- | --- | --- |
| 2 | **Tối ưu chi phí EC2 với Lambda**<br>• Tạo VPC, Security Group và EC2 Instance.<br>• Gắn Tag cho Instance và tạo IAM Role cho Lambda.<br>• Tạo Lambda Function tự động bật/tắt EC2.<br>• Cấu hình thông báo qua Slack, kiểm thử và dọn dẹp tài nguyên. | 02/11/2026 | 02/11/2026 | [Tối ưu chi phí EC2](<https://000032.awsfcaj.com/>)<br>[Video hướng dẫn](<https://www.youtube.com/watch?v=j9hGJXIDdBQ&list=PLahN4TLWtox2a3vElknwzU_urND8hLn1i&index=164>) |
| 3 | **Quản lý tài nguyên bằng Tag và Resource Groups**<br>• Tìm hiểu Tag và AWS Resource Groups.<br>• Thực hành thêm, xóa và lọc tài nguyên theo Tag.<br>• Quản lý Tag bằng Console và CLI.<br>• Tạo Resource Group và kiểm tra kết quả. | 03/11/2026 | 03/11/2026 | [Quản lý Tag](<https://000027.awsfcaj.com/2-using-tags/2.1-using-tags-console/2.1.2-manage-tag/>)<br>[Resource Groups](<https://000027.awsfcaj.com/3-resource-group/>) |
| 4 | **Quản lý truy cập EC2 Resource Tag với AWS IAM**<br>• Tạo IAM User, IAM Policy và IAM Role.<br>• Cấu hình quyền truy cập EC2 dựa trên Resource Tag.<br>• Thực hành Switch Role và kiểm tra chính sách phân quyền.<br>• Kiểm thử quyền truy cập và chỉnh sửa Tag. | 04/11/2026 | 04/11/2026 | [Tạo IAM User](<https://000028.awsfcaj.com/2-createiamuser/>)<br>[Tạo IAM Policy](<https://000028.awsfcaj.com/3-createiampolicy/>)<br>[Tạo IAM Role](<https://000028.awsfcaj.com/4-createiamrole/>) |
| 5 | **IAM Permission Boundary**<br>• Tạo Policy giới hạn quyền và IAM User.<br>• Cấu hình Permission Boundary và kiểm thử quyền truy cập.<br>**Mã hóa dữ liệu với AWS KMS**<br>• Tạo IAM Policy, Role và khóa mã hóa KMS.<br>• Thực hành mã hóa dữ liệu S3.<br>• Tìm hiểu CloudTrail và Athena để kiểm tra hoạt động. | 05/11/2026 | 05/11/2026 | [Tạo Policy giới hạn quyền](<https://000030.awsfcaj.com/2-createpolicy/>)<br>[Tạo IAM User](<https://000030.awsfcaj.com/3-createiamuser/>)<br>[Kiểm thử quyền IAM](<https://000030.awsfcaj.com/4-checkuser/>)<br>[Tạo IAM Role cho KMS](<https://000033.awsfcaj.com/2-create-role-user/2.1-create-role/>)<br>[Tạo khóa AWS KMS](<https://000033.awsfcaj.com/3-create-kms/>) |
| 6 | **IAM Role & Condition**<br>• Tìm hiểu IAM và cơ chế Assume Role.<br>• Tạo IAM Group, IAM User và IAM Role.<br>• Cấu hình Switch Role.<br>• Giới hạn quyền truy cập theo địa chỉ IP và thời gian.<br>• Kiểm thử chính sách và dọn dẹp tài nguyên. | 06/11/2026 | 06/11/2026 | [IAM Role và Condition](<https://000044.awsfcaj.com/>)<br>[IAM Role và Condition](<https://000044.awsfcaj.com/3-create-iam-user/3.1-createuser/>) |

## Kết quả đạt được tuần 5

- Hiểu cách kết hợp Lambda, IAM Role và Tag để tự động hóa việc bật/tắt EC2, đồng thời có thêm kinh nghiệm kiểm thử và theo dõi thông báo qua Slack.
- Thực hành tổ chức, tìm kiếm và quản lý tài nguyên bằng Tag, Resource Groups, Console và CLI, qua đó nhận thấy vai trò của việc đặt Tag nhất quán.
- Rèn kỹ năng xây dựng IAM Policy dựa trên Resource Tag và kiểm tra quyền sau khi Switch Role hoặc thay đổi Tag.
- Phân biệt vai trò của Policy, Permission Boundary và Condition khi giới hạn quyền; hiểu cách áp dụng điều kiện địa chỉ IP, thời gian trong bài thực hành IAM.
- Có kinh nghiệm ban đầu trong cấu hình IAM Role, Policy và khóa AWS KMS để thực hành mã hóa dữ liệu S3.
- Nhận biết vai trò của CloudTrail và Athena trong việc kiểm tra hoạt động trên AWS qua nội dung đã tìm hiểu.
