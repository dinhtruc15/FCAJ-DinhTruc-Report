---
title: "Blog"
date: 2026-12-20
weight: 3
chapter: false
pre: "<b>3.3. </b>"
---


# AWS STORAGE BLOG | LƯU MỌI THỨ TRÊN AMAZON S3 CÓ THỰC SỰ RẺ?

Khi xây dựng một Data Pipeline hoặc Data Lake, **Amazon S3** thường là một trong những lựa chọn phổ biến để lưu trữ dữ liệu nhờ khả năng mở rộng, độ bền cao và tích hợp tốt với nhiều dịch vụ AWS.

Tuy nhiên, khi lượng dữ liệu ngày càng tăng, đặc biệt là **logs, backups và historical data**, chi phí lưu trữ cũng có thể tăng đáng kể theo thời gian.

Trong quá trình tìm hiểu AWS, mình có đọc bài viết **“Analyze access patterns and use the most cost-effective Amazon S3 storage class”** trên AWS Storage Blog.

Điều mình thấy thú vị nhất là:

**Storage Class có giá lưu trữ thấp nhất chưa chắc đã mang lại tổng chi phí sử dụng thấp nhất.**

Vậy làm thế nào để tối ưu chi phí lưu trữ trên Amazon S3?

### 1. Không phải dữ liệu nào cũng nên lưu cùng một Storage Class

Amazon S3 cung cấp nhiều lớp lưu trữ phù hợp với từng nhu cầu sử dụng:

- **S3 Standard:** Phù hợp với dữ liệu được truy cập thường xuyên, chẳng hạn dữ liệu phục vụ ứng dụng hoặc phân tích.
- **S3 Standard-IA:** Phù hợp với dữ liệu ít truy cập nhưng vẫn cần truy xuất nhanh. Tuy nhiên, lớp này có phí truy xuất và thời gian lưu trữ tối thiểu.
- **S3 Intelligent-Tiering:** Tự động điều chỉnh tầng lưu trữ dựa trên tần suất truy cập, phù hợp khi access patterns khó dự đoán.
- **S3 Glacier:** Phù hợp với dữ liệu lưu trữ lâu dài, ít truy cập. Tùy từng lớp Glacier mà thời gian truy xuất có thể từ mili giây đến nhiều giờ.

Ví dụ, trong một Data Pipeline, dữ liệu có thể được phân loại như sau:

- **Recent Data** → S3 Standard
- **Historical Data** → S3 Standard-IA / Intelligent-Tiering
- **Long-term Archive** → S3 Glacier

Đây chỉ là cách phân loại minh họa. Việc lựa chọn thực tế còn phụ thuộc vào tần suất truy cập, thời gian lưu trữ và yêu cầu khôi phục dữ liệu.

### 2. S3 Lifecycle giúp tối ưu chi phí như thế nào?

Thay vì chuyển dữ liệu thủ công, chúng ta có thể sử dụng **S3 Lifecycle Rules** để tự động chuyển object giữa các Storage Class hoặc xóa dữ liệu khi hết thời hạn lưu giữ.

Ví dụ, với dữ liệu logs:

- **30 ngày đầu:** Lưu tại S3 Standard để phục vụ việc kiểm tra và phân tích thường xuyên.
- **Sau 30 ngày:** Chuyển sang S3 Standard-IA nếu tần suất truy cập đã giảm.
- **Sau 90 ngày:** Chuyển sang S3 Glacier nếu dữ liệu chủ yếu phục vụ lưu trữ dài hạn.

Nhờ đó, hệ thống có thể giảm chi phí lưu trữ mà không cần quản lý từng object thủ công.

Tuy nhiên, các mốc 30 ngày và 90 ngày chỉ mang tính minh họa, không phải cấu hình tối ưu cho mọi hệ thống.

### 3. Vì sao không nên chuyển toàn bộ dữ liệu cũ sang Glacier?

Giả sử một doanh nghiệp chuyển toàn bộ dữ liệu lịch sử sang lớp lưu trữ Glacier có chi phí thấp.

Một thời gian sau, đội Data Analytics cần truy xuất dữ liệu để chạy báo cáo hoặc huấn luyện mô hình Machine Learning.

Lúc này, hệ thống có thể gặp một số vấn đề:

- Phát sinh chi phí truy xuất hoặc khôi phục dữ liệu.
- Phải chờ quá trình restore trước khi sử dụng.
- Phát sinh phí chuyển đổi Storage Class.
- Chịu chi phí do chưa đáp ứng thời gian lưu trữ tối thiểu.

Đặc biệt, không phải mọi lớp Glacier đều có cùng thời gian truy xuất.

Vì vậy, **tối ưu chi phí lưu trữ cần xem xét tổng chi phí sử dụng, thay vì chỉ so sánh giá lưu trữ trên mỗi GB.**

### 4. Phân tích Access Patterns trước khi tối ưu

Một điểm quan trọng trong bài viết AWS Storage Blog là việc sử dụng **S3 Storage Lens** và **S3 Storage Class Analysis** để hỗ trợ đưa ra quyết định.

- **S3 Storage Lens** giúp quan sát tổng quan mức sử dụng, hoạt động lưu trữ và những cơ hội tối ưu chi phí.
- **S3 Storage Class Analysis** giúp phân tích tần suất truy cập dữ liệu theo thời gian, từ đó xác định thời điểm phù hợp để chuyển Storage Class.

Theo cách tiếp cận của bài viết, quá trình tối ưu có thể chia thành 3 bước:

**Bước 1: Enable:** Bật Storage Class Analysis để thu thập dữ liệu.

**Bước 2: Analyze:** Phân tích tần suất truy cập và xác định access patterns có dự đoán được hay không.

**Bước 3: Act:** Lựa chọn S3 Lifecycle hoặc Intelligent-Tiering phù hợp với kết quả phân tích.

Ví dụ:

- Nếu dữ liệu có **access patterns ổn định, dễ dự đoán** → Có thể sử dụng S3 Lifecycle Rules.
- Nếu dữ liệu có **access patterns thay đổi, khó dự đoán** → S3 Intelligent-Tiering là lựa chọn đáng cân nhắc.

### 5. Có nên sử dụng Intelligent-Tiering cho mọi dữ liệu?

Theo mình, S3 Intelligent-Tiering là giải pháp hữu ích khi không thể xác định trước tần suất truy cập.

Dịch vụ có thể tự động chuyển dữ liệu sang các tầng lưu trữ phù hợp mà không cần tự xây dựng nhiều quy tắc Lifecycle phức tạp.

Tuy nhiên, cũng cần lưu ý:

- Có phí monitoring và automation đối với các object đủ điều kiện.
- Object nhỏ hơn 128 KB không được tự động phân tầng.
- Với dữ liệu có tần suất truy cập ổn định, Lifecycle Rules có thể là lựa chọn phù hợp hơn.

Vì vậy, Intelligent-Tiering không phải lúc nào cũng là phương án tiết kiệm nhất cho mọi workload.

### 6. Bài học mình rút ra

Sau khi tìm hiểu bài viết, mình nhận ra rằng:

**Tối ưu chi phí Amazon S3 không đơn giản là chọn Storage Class rẻ nhất, mà là lựa chọn Storage Class phù hợp với cách dữ liệu thực sự được sử dụng.**

Một chiến lược lưu trữ hiệu quả cần cân bằng giữa:

- Storage Cost – Chi phí lưu trữ.
- Access Frequency – Tần suất truy cập.
- Retrieval Time – Thời gian truy xuất, khôi phục.
- Request & Transition Cost – Chi phí request và chuyển đổi.

Đặc biệt, đối với những hệ thống Data Lake và Data Pipeline có lượng dữ liệu tăng liên tục, việc phân tích access patterns và thiết lập Lifecycle phù hợp có thể giúp tối ưu chi phí trong dài hạn.

<p><img src="{{< siteurl "images/report/blog_01.png" >}}" alt="" style="max-width: 100%; height: auto;"></p>

### Nguồn tham khảo

- [AWS Storage Blog – Analyze access patterns and use the most cost-effective Amazon S3 storage class](https://aws.amazon.com/blogs/storage/analyze-access-patterns-and-use-the-most-cost-effective-amazon-s3-storage-class/)
- [AWS Documentation – Understanding and managing Amazon S3 storage classes](https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html)
- [AWS Documentation – Managing the lifecycle of objects](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html)
- [AWS Documentation – Amazon S3 Storage Lens](https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens.html)

<p><strong style="font-size: 20px;">Link bài viết:</strong> <a href="https://www.facebook.com/groups/awsstudygroupfcj/permalink/2368193963945562/?rdid=kQZm0cJYh2rNRpFW#">https://www.facebook.com/groups/awsstudygroupFCAJ/posts/2365986600832965?notif_id=1796882908691286&amp;notif_t=group_post_approved&amp;ref=notif</a></p>

<p><strong style="font-size: 20px;">Hình ảnh:</strong></p>

<p><img src="{{< siteurl "images/report/blog3.jpg" >}}" alt="" style="max-width: 100%; height: auto;"></p>