---
title: "Bài blog đã đăng"
date: 2024-01-01
weight: 3
chapter: false
pre: " <b> 3. </b> "
---

<h2><a href="3.1-blog/"><strong>Blog – AWS GLUE DATA QUALITY | DỮ LIỆU ĐÃ LÊN S3, NHƯNG LIỆU CÓ ĐỦ SẠCH ĐỂ DÙNG?</strong></a></h2>

<p>Blog này giới thiệu cách sử dụng AWS Glue Data Quality để kiểm tra chất lượng dữ liệu bằng các quy tắc DQDL, kết hợp với AWS Step Functions, Amazon EventBridge, AWS Lambda và Amazon SNS để tự động điều phối và gửi cảnh báo. Bài viết cũng phân tích cách xây dựng Quality Gate và những giới hạn của các quy tắc kiểm tra nhằm đảm bảo dữ liệu đủ tin cậy trước khi đưa vào phân tích.</p>

<h2><a href="3.2-blog/"><strong>Blog - AWS Glue Job Bookmarks: Khi dữ liệu mới xuất hiện, có nhất thiết phải xử lý lại toàn bộ Data Lake?</strong></a></h2>
<p>Bài viết giới thiệu cơ chế <strong>AWS Glue Job Bookmarks</strong>,
  giúp theo dõi trạng thái xử lý dữ liệu và hỗ trợ xây dựng
  <strong>Incremental ETL Pipeline</strong>.
  Thay vì đọc và xử lý lại toàn bộ dữ liệu trong mỗi lần chạy,
  hệ thống có thể xác định và xử lý phần dữ liệu mới hoặc đã thay đổi,
  góp phần giảm khối lượng xử lý và tối ưu tài nguyên tính toán.</p>

<h2><a href="3.3-blog/"><strong>AWS STORAGE BLOG | LƯU MỌI THỨ TRÊN AMAZON S3 CÓ THỰC SỰ RẺ?</strong></a></h2>

<p>Khi xây dựng một Data Pipeline hoặc Data Lake, Amazon S3 thường là một trong những lựa chọn phổ biến để lưu trữ dữ liệu nhờ khả năng mở rộng, độ bền cao và tích hợp tốt với nhiều dịch vụ AWS. Tuy nhiên, khi lượng dữ liệu ngày càng tăng, đặc biệt là logs, backups và historical data, chi phí lưu trữ cũng có thể tăng đáng kể theo thời gian.</p>