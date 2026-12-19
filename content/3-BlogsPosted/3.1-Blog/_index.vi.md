---
title: "Blog"
date: 2024-01-01
weight: 1
chapter: false
pre: " <b> 3.1. </b> "
---


<h1><strong>AWS BIG DATA BLOG | Dữ liệu đã lên S3, nhưng liệu có đủ sạch để dùng?</strong></h1>

<p>Chào mọi người,</p>

<p>Chắc nhiều bạn từng gặp tình huống một data pipeline chạy thành công, dữ liệu đã được lưu vào Amazon S3, nhưng khi đưa vào phân tích lại phát hiện thiếu giá trị, sai định dạng ngày tháng hoặc xuất hiện các bản ghi trùng lặp.</p>

<p>Điều này cho thấy pipeline chạy thành công không đồng nghĩa với dữ liệu có chất lượng tốt.</p>

<p>Mình vừa tìm hiểu bài “Set up alerts and orchestrate data quality rules with AWS Glue Data Quality” trên AWS Big Data Blog. Bài viết giới thiệu cách tự động đánh giá chất lượng dữ liệu, điều phối quá trình kiểm tra và gửi thông báo về kết quả đánh giá.</p>

<ol start="1"><li><strong>AWS </strong><strong>Glue</strong><strong> </strong><strong>Data</strong><strong> </strong><strong>Quality</strong><strong> kiểm tra dữ liệu như thế nào?</strong></li></ol>

<p>AWS Glue Data Quality cho phép định nghĩa các quy tắc kiểm tra bằng Data Quality Definition Language (DQDL).</p>

<p>Một số quy tắc phổ biến gồm:</p>

<ul><li><strong>Completeness</strong><strong>:</strong> Kiểm tra tỷ lệ giá trị không bị NULL.</li></ul>

<ul><li><strong>Uniqueness</strong><strong>:</strong> Kiểm tra tính duy nhất của dữ liệu.</li></ul>

<ul><li><strong>ColumnDataType</strong><strong>:</strong> Kiểm tra khả năng chuyển đổi giá trị trong cột sang kiểu dữ liệu mong muốn.</li></ul>

<ul><li><strong>ColumnValues</strong><strong>:</strong> Kiểm tra giá trị có nằm trong phạm vi cho phép hay không.</li></ul>

<ul><li><strong>RowCount</strong><strong>:</strong> Kiểm tra số lượng bản ghi.</li></ul>

<p>Chẳng hạn, với dữ liệu giao dịch, chúng ta có thể yêu cầu order_id không được thiếu hoặc trùng lặp, amount không được âm và transaction_date có thể chuyển đổi sang kiểu ngày.</p>

<p>Sau khi đánh giá, AWS Glue Data Quality cung cấp Data Quality Score dựa trên tỷ lệ các quy tắc đạt yêu cầu.</p>

<ol start="2"><li><strong>Tự động kiểm tra và cảnh báo chất lượng dữ liệu</strong></li></ol>

<p><em><img src="{{< siteurl "images/report/image3.png" >}}" alt="" style="max-width: 100%; height: auto;"></em></p>

<p style="text-align: center;"><em>Hình 1 – Kiến trúc AWS Glue Data Quality</em></p>

<p>Trong kiến trúc được AWS giới thiệu:</p>

<ul><li><strong>AWS </strong><strong>Step</strong><strong> </strong><strong>Functions</strong><strong>:</strong> Điều phối quá trình đánh giá.</li></ul>

<ul><li><strong>AWS </strong><strong>Glue</strong><strong> </strong><strong>Data</strong><strong> </strong><strong>Quality</strong><strong>:</strong> Kiểm tra dữ liệu đã được đăng ký trong AWS Glue Data Catalog.</li></ul>

<ul><li><strong>Amazon</strong><strong> </strong><strong>EventBridge</strong><strong>:</strong> Tiếp nhận sự kiện kết quả và kích hoạt Lambda.</li></ul>

<ul><li><strong>AWS </strong><strong>Lambda</strong><strong>:</strong> Xử lý kết quả đánh giá.</li></ul>

<ul><li><strong>Amazon</strong><strong> S3:</strong> Lưu kết quả để theo dõi và phân tích.</li></ul>

<ul><li><strong>Amazon</strong><strong> SNS:</strong> Gửi thông báo qua email đến người phụ trách.</li></ul>

<p>Cách tiếp cận này giúp người quản trị chủ động phát hiện vấn đề thay vì đợi đến khi dashboard hoặc báo cáo xuất hiện kết quả bất thường.</p>

<ol start="3"><li><strong>Nếu dữ liệu không đạt yêu cầu thì sao?</strong></li></ol>

<p>Từ ý tưởng trên, chúng ta có thể mở rộng pipeline bằng cách xây dựng một Quality Gate trước khi đưa dữ liệu vào phân tích.</p>

<p><img src="{{< siteurl "images/report/image4.png" >}}" alt="" style="max-width: 100%; height: auto;"></p>

<p style="text-align: center;"><em>HÌNH 2 – Data Pipeline với Quality Gate</em></p>

<ul><li><strong>PASS:</strong> Dữ liệu đáp ứng các điều kiện chất lượng và được chuyển sang bước transformation hoặc analytics.</li></ul>

<ul><li><strong>FAIL:</strong> Dữ liệu được giữ lại để kiểm tra, ghi nhận lỗi hoặc gửi cảnh báo.</li></ul>

<p>Tuy nhiên, việc chặn dữ liệu lỗi không diễn ra tự động chỉ vì đã sử dụng AWS Glue Data Quality. Developer cần cấu hình cách workflow phản ứng với kết quả kiểm tra.</p>

<ol start="4"><li><strong>Data</strong><strong> </strong><strong>Quality</strong><strong> </strong><strong>Rules</strong><strong> có đủ để đảm bảo dữ liệu chính xác?</strong></li></ol>

<p>Đây là điểm cần lưu ý.</p>

<p>Ví dụ, cột rainfall_mm không có NULL, đúng kiểu số và tất cả giá trị đều lớn hơn hoặc bằng 0. Tuy nhiên, nếu thiết bị cảm biến bị lỗi hoặc nguồn dữ liệu ghi sai đơn vị đo, những quy tắc trên chưa chắc phát hiện được.</p>

<p>Vì vậy, ngoài các quy tắc cơ bản, hệ thống còn cần business rules, kiểm tra tính hợp lý của dữ liệu và monitoring phù hợp với từng bài toán.</p>

<p>Việc áp dụng quá nhiều quy tắc cũng có thể làm tăng thời gian xử lý và chi phí. Thay vì kiểm tra mọi thứ, mình nghĩ nên ưu tiên những quy tắc dựa trên đặc điểm dữ liệu và mức độ ảnh hưởng khi xảy ra lỗi.</p>

<ol start="5"><li><strong>Bài học rút ra</strong></li></ol>

<p>Data Quality không chỉ là việc phát hiện dữ liệu lỗi mà còn là cơ chế giúp hạn chế dữ liệu không đáng tin cậy đi vào hệ thống phân tích.</p>

<p>Một data pipeline tốt không chỉ cần đưa dữ liệu đến đúng nơi mà còn phải đảm bảo dữ liệu đủ chất lượng để sử dụng.</p>

<p>Mọi người thường kiểm tra Data Quality ngay khi ingestion, sau transformation hay trước khi đưa dữ liệu vào analytics?</p>

<p>Cảm ơn mọi người đã đọc!</p>

<p><strong>Nguồn tham khảo:</strong></p>

<p>[1] AWS Big Data Blog – Set up alerts and orchestrate data quality rules with AWS Glue Data Quality</p>

<p><a href="https://aws.amazon.com/blogs/big-data/set-up-alerts-and-orchestrate-data-quality-rules-with-aws-glue-data-quality/">https://aws.amazon.com/blogs/big-data/set-up-alerts-and-orchestrate-data-quality-rules-with-aws-glue-data-quality/</a></p>

<p>[2] AWS Glue Documentation – AWS Glue Data Quality</p>

<p><a href="https://docs.aws.amazon.com/glue/latest/dg/glue-data-quality.html">https://docs.aws.amazon.com/glue/latest/dg/glue-data-quality.html</a></p>

<p>[3] AWS Glue Documentation – Data Quality Definition Language (DQDL)</p>

<p><a href="https://docs.aws.amazon.com/glue/latest/dg/dqdl.html">https://docs.aws.amazon.com/glue/latest/dg/dqdl.html</a></p>

<p><strong style="font-size: 20px;">Link bài viết:</strong> <a href="https://www.facebook.com/groups/awsstudygroupFCAJ/posts/2365986600832965?notif_id=1796882908691286&amp;notif_t=group_post_approved&amp;ref=notif">https://www.facebook.com/groups/awsstudygroupFCAJ/posts/2365986600832965?notif_id=1796882908691286&amp;notif_t=group_post_approved&amp;ref=notif</a></p>

<p><strong style="font-size: 20px;">Hình ảnh:</strong></p>

<p><img src="{{< siteurl "images/report/image5.png" >}}" alt="" style="max-width: 100%; height: auto;"></p>