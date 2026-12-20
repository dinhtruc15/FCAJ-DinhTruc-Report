---
title: "Worklog Tuần 2"
date: 2024-01-01
weight: 1
chapter: false
pre: " <b> 1.2. </b> "
---

## Mục tiêu tuần

**Thời gian:** 12/10/2026 - 16/10/2026

Nắm vững kiến thức về kết nối và định tuyến mạng trên AWS. Cấu hình Hybrid DNS với Route 53 Resolver, VPC Peering và AWS Transit Gateway; kiểm thử kết nối, quản lý và bảo mật hệ thống mạng.

## Các công việc thực hiện trong tuần

| Thứ | Nội dung công việc | Ngày bắt đầu | Ngày kết thúc | Nguồn tài liệu |
| --- | --- | --- | --- | --- |
| 2 | **Thiết lập Hybrid DNS (Phần 1)**<br>• Tìm hiểu Hybrid DNS và Amazon Route 53 Resolver.<br>• Tìm hiểu kiến trúc kết nối DNS giữa AWS và On-premises.<br>• Chuẩn bị hạ tầng mạng VPC, Subnet và EC2 Instance. | 12/10/2026 | 12/10/2026 | [Video hướng dẫn](<https://www.youtube.com/watch?v=FGicpWOmMDI&list=PLahN4TLWtox2a3vElknwzU_urND8hLn1i&index=45>)<br>[AWS Management Console](<http://ap-southeast-2.console.aws.amazon.com/console/home?useDefaultRegion=true>)<br>[Hybrid DNS](<https://000010.awsfcaj.com/5-setuphyriddns/>) |
| 3 | **Thiết lập Hybrid DNS (Phần 2)**<br>• Cấu hình hệ thống DNS và Route 53 Private Hosted Zone.<br>• Tạo Inbound Endpoint và Outbound Endpoint.<br>• Cấu hình Resolver Rules để chuyển tiếp truy vấn DNS.<br>• Kiểm thử phân giải tên miền giữa AWS và On-premises.<br>• Kiểm tra kết quả và dọn dẹp tài nguyên. | 13/10/2026 | 13/10/2026 | [Video hướng dẫn](<https://www.youtube.com/watch?v=3KwnJsVivOs&list=PLahN4TLWtox2a3vElknwzU_urND8hLn1i&index=52>)<br>[Hybrid DNS](<https://000010.awsfcaj.com/>) |
| 4 | **Cấu hình VPC Peering (Phần 1)**<br>• Tìm hiểu cơ chế kết nối VPC Peering.<br>• Khởi tạo hai VPC và thiết lập kết nối Peering.<br>• Tạo EC2 Instance, cấu hình Security Group và Network ACLs. | 14/10/2026 | 14/10/2026 | [Video hướng dẫn](<https://www.youtube.com/watch?v=sllYqAECBoM&list=PLahN4TLWtox2a3vElknwzU_urND8hLn1i&index=56>)<br>[VPC Peering](<https://000019.awsfcaj.com/>) |
| 5 | **Cấu hình VPC Peering (Phần 2)**<br>• Cấu hình Route Table và Cross-Peer DNS.<br>• Kiểm thử kết nối giữa hai VPC.<br>• Sử dụng AWS CloudFormation để tự động triển khai hạ tầng.<br>• Kiểm tra kết quả và dọn dẹp tài nguyên | 15/10/2026 | 15/10/2026 | [Video hướng dẫn](<https://www.youtube.com/watch?v=sllYqAECBoM&list=PLahN4TLWtox2a3vElknwzU_urND8hLn1i&index=56>)<br>[VPC Peering](<https://000019.awsfcaj.com/7-cleanup/>) |
| 6 | **Thiết lập AWS Transit Gateway**<br>• Tìm hiểu kiến trúc và chức năng của Transit Gateway.<br>• Khởi tạo Transit Gateway và các VPC Attachments.<br>• Cấu hình Route Table để định tuyến giữa các VPC.<br>• Kiểm thử kết nối mạng, kiểm tra kết quả và dọn dẹp tài nguyên. | 16/10/2026 | 16/10/2026 | [AWS Transit Gateway](<https://000020.awsfcaj.com/>) |

## Kết quả đạt được tuần 2

- Hiểu cách Hybrid DNS kết nối hoạt động phân giải tên miền giữa AWS và On-premises, cũng như vai trò của Route 53 Private Hosted Zone và Resolver Rules.
- Thực hành cấu hình Inbound Endpoint, Outbound Endpoint và kiểm tra phân giải tên miền, qua đó nhận biết các thành phần cần phối hợp trong luồng truy vấn DNS.
- Rèn kỹ năng thiết lập VPC Peering và đối chiếu Route Table, Cross-Peer DNS, Security Group, Network ACLs khi kiểm tra kết nối giữa hai VPC.
- Hiểu vai trò của Transit Gateway và VPC Attachments trong kết nối nhiều mạng, kết hợp thực hành cấu hình định tuyến và kiểm tra lưu lượng.
- Có thêm kinh nghiệm sử dụng AWS CloudFormation để triển khai hạ tầng trong bài VPC Peering, kiểm tra cấu hình mạng và thu hồi tài nguyên sau khi kết thúc.
