
---
title: "Blog"
date: 2024-01-01
weight: 1
chapter: false
pre: " <b> 3.2. </b> "
---

<h1>AWS GLUE JOB BOOKMARKS | Khi dữ liệu mới xuất hiện, có nhất thiết phải xử lý lại toàn bộ Data Lake?</h1>

<p>Chào mọi người,</p>

<p>Giả sử chúng ta đang xây dựng một data pipeline xử lý dữ liệu giao dịch hằng ngày. Sau một thời gian hoạt động, hệ thống đã tích lũy 100 GB dữ liệu lịch sử, nhưng mỗi ngày chỉ phát sinh thêm khoảng 1 GB dữ liệu mới.</p>

<p>Nếu mỗi lần ETL job chạy đều phải đọc và xử lý toàn bộ dữ liệu, chúng ta không chỉ lãng phí tài nguyên tính toán mà còn làm tăng thời gian xử lý và chi phí vận hành hệ thống.</p>

<p>Vậy có cách nào để pipeline biết dữ liệu nào đã được xử lý và dữ liệu nào cần xử lý tiếp theo không?</p>

<p>Mình vừa tìm hiểu bài “Process data with varying data ingestion frequencies using AWS Glue job bookmarks” trên AWS Big Data Blog. Bài viết giới thiệu cách sử dụng AWS Glue Job Bookmarks để theo dõi trạng thái xử lý dữ liệu và xây dựng Incremental ETL Pipeline.</p>

<p>Từ những kiến thức trong bài viết, mình thử liên hệ với một bài toán thực tế trong Data Engineering: làm thế nào để xử lý dữ liệu tăng dần một cách hiệu quả mà vẫn đảm bảo tính nhất quán của hệ thống?</p>

<h2>1. Full Processing và Incremental Processing khác nhau như thế nào?</h2>

<p>Trong Data Engineering, hai phương pháp xử lý dữ liệu thường gặp là Full Processing và Incremental Processing.</p>

<p><strong>Full Processing:</strong> Đọc và xử lý lại toàn bộ tập dữ liệu trong mỗi lần thực thi pipeline.</p>

<p>Phương pháp này tương đối đơn giản, nhưng khi dữ liệu ngày càng lớn, thời gian xử lý và tài nguyên cần thiết cũng có thể tăng lên.</p>

<p><strong>Incremental Processing:</strong> Chỉ xử lý phần dữ liệu mới hoặc dữ liệu thay đổi kể từ lần xử lý trước đó.</p>

<p>Ví dụ, giả sử một Data Lake tiếp nhận thêm 10 GB dữ liệu mỗi ngày:</p>

<table>
  <thead>
    <tr>
      <th>Ngày</th>
      <th>Dữ liệu mới</th>
      <th>Full Processing</th>
      <th>Incremental Processing</th>
    </tr>
  </thead>
  <tbody>
    <tr><td>Ngày 1</td><td>10 GB</td><td>10 GB</td><td>10 GB</td></tr>
    <tr><td>Ngày 2</td><td>10 GB</td><td>20 GB</td><td>10 GB</td></tr>
    <tr><td>Ngày 3</td><td>10 GB</td><td>30 GB</td><td>10 GB</td></tr>
    <tr><td>Ngày 4</td><td>10 GB</td><td>40 GB</td><td>10 GB</td></tr>
    <tr><td>Ngày 5</td><td>10 GB</td><td>50 GB</td><td>10 GB</td></tr>
    <tr>
      <td><strong>Tổng cộng</strong></td>
      <td><strong>50 GB</strong></td>
      <td><strong>150 GB</strong></td>
      <td><strong>50 GB</strong></td>
    </tr>
  </tbody>
</table>

<p>Trong ví dụ đơn giản này, Incremental Processing giúp giảm khoảng 66,7% khối lượng dữ liệu đầu vào cần xử lý so với Full Processing.</p>

<p>Tuy nhiên, đây chỉ là số liệu minh họa về khối lượng dữ liệu, không đồng nghĩa với việc chi phí thực tế cũng giảm tương ứng.</p>

<p>Để thực hiện Incremental Processing, pipeline cần một cơ chế lưu lại tiến độ xử lý. Đây cũng là bài toán mà AWS Glue Job Bookmarks hướng đến.</p>


<div style="text-align: center; margin: 24px 0;">
    <p><img src="{{< siteurl "images/report/01_full_vs_incremental_processing.png" >}}" alt="" style="max-width: 100%; height: auto;"></p>
  <p><em>Hình 1. So sánh khối lượng dữ liệu xử lý giữa Full Processing và Incremental Processing qua nhiều lần thực thi ETL job.</em></p>
</div>

<h2>2. AWS Glue Job Bookmarks hoạt động như thế nào?</h2>

<p>AWS Glue là dịch vụ tích hợp dữ liệu serverless trên AWS, hỗ trợ xây dựng và thực thi các quy trình ETL phục vụ phân tích dữ liệu.</p>

<p>Một trong những tính năng đáng chú ý của AWS Glue là Job Bookmarks.</p>

<p>Job Bookmarks cho phép AWS Glue lưu lại thông tin trạng thái xử lý từ những lần chạy trước đó, giúp xác định phần dữ liệu cần xử lý trong lần chạy tiếp theo.</p>

<p>Ví dụ, một Incremental Data Pipeline có thể hoạt động như sau:</p>

<ul>
  <li>Amazon S3 tiếp nhận các file dữ liệu thô.</li>
  <li>AWS Glue ETL Job đọc trạng thái Job Bookmark.</li>
  <li>AWS Glue xác định dữ liệu đầu vào cần xử lý.</li>
  <li>Apache Spark thực hiện làm sạch và chuyển đổi dữ liệu.</li>
  <li>Dữ liệu sau xử lý được ghi vào Amazon S3 hoặc bảng Apache Iceberg.</li>
  <li>Trạng thái Job Bookmark được lưu khi job thực hiện <code>job.commit()</code>.</li>
  <li>Amazon Athena truy vấn dữ liệu phục vụ phân tích.</li>
</ul>

<p>Đối với nguồn dữ liệu Amazon S3 được hỗ trợ, AWS Glue sử dụng thông tin thời điểm chỉnh sửa gần nhất của object để hỗ trợ xác định những file cần xử lý.</p>

<p>Điều này có nghĩa là một file cũ đã được cập nhật trên S3 vẫn có thể được xử lý lại trong lần chạy tiếp theo.</p>

<p>Đối với nguồn dữ liệu JDBC, AWS Glue có thể sử dụng một hoặc nhiều cột làm Bookmark Key để xác định dữ liệu cần đọc.</p>

<p>Tùy vào đặc điểm của nguồn dữ liệu, Developer cần lựa chọn cơ chế theo dõi tiến độ phù hợp.</p>


<div style="text-align: center; margin: 24px 0;">
    <p><img src="{{< siteurl "images/report/02_aws_glue_incremental_pipeline.png" >}}" alt="" style="max-width: 100%; height: auto;"></p>
  <p><em>Hình 2. Minh họa kiến trúc Incremental ETL Pipeline sử dụng Amazon S3, AWS Glue Job Bookmarks, Apache Iceberg và Amazon Athena.</em></p>
</div>


<h2>3. Có phải tất cả nguồn dữ liệu đều nên xử lý Incremental?</h2>

<p>Đây là một điểm mình thấy khá thú vị trong bài viết của AWS.</p>

<p>Trong một data pipeline thực tế, không phải nguồn dữ liệu nào cũng có cùng tần suất cập nhật hoặc cùng phương pháp xử lý.</p>

<p>Ví dụ, một hệ thống phân tích giao dịch bán hàng có hai nguồn dữ liệu:</p>

<ul>
  <li>Transaction Data: Dữ liệu giao dịch mới được tiếp nhận mỗi ngày.</li>
  <li>Product Reference Data: Dữ liệu danh mục sản phẩm được cập nhật không thường xuyên.</li>
</ul>

<p>Mỗi lần pipeline chạy, chúng ta có thể chỉ cần đọc các giao dịch mới nhưng vẫn cần sử dụng toàn bộ danh mục sản phẩm để thực hiện phép JOIN.</p>

<p>Nếu áp dụng Job Bookmarks cho cả hai nguồn một cách không phù hợp, dữ liệu danh mục cần thiết cho quá trình JOIN có thể không được đọc đầy đủ.</p>

<p>AWS Glue hỗ trợ tham số <code>transformation_ctx</code> để nhận diện và quản lý trạng thái của từng thành phần xử lý được hỗ trợ trong ETL job.</p>

<p>Trong trường hợp này, Developer có thể thiết kế:</p>

<ul>
  <li>Transaction Data: Sử dụng Job Bookmark thông qua <code>transformation_ctx</code> để xử lý tăng dần.</li>
  <li>Product Reference Data: Đọc toàn bộ dữ liệu tham chiếu ở mỗi lần chạy bằng cách không áp dụng <code>transformation_ctx</code> khi đọc nguồn này.</li>
</ul>

<p>Nhờ đó, pipeline có thể kết hợp Incremental Processing với Full Processing trong cùng một ETL job.</p>

<p>Tuy nhiên, nếu dữ liệu danh mục sản phẩm thay đổi và ảnh hưởng đến các giao dịch lịch sử đã xử lý, chúng ta vẫn cần thiết kế thêm cơ chế cập nhật hoặc Backfill phù hợp.</p>

<p>Điều này cho thấy việc xây dựng Incremental Pipeline không chỉ phụ thuộc vào công nghệ mà còn phụ thuộc vào đặc điểm và mối quan hệ giữa các nguồn dữ liệu.</p>

<h2>4. Nhưng Job Bookmarks có đảm bảo dữ liệu không bị trùng lặp không?</h2>

<p>Giả sử AWS Glue đã đọc một file chứa 10.000 records và ghi thành công dữ liệu vào bảng đích.</p>

<p>Tuy nhiên, ETL job gặp sự cố trước khi trạng thái Job Bookmark được lưu thông qua <code>job.commit()</code>.</p>

<p>Trong lần chạy tiếp theo, pipeline có thể đọc và xử lý lại file đó vì trạng thái trước đó chưa được cập nhật.</p>

<p>Nếu hệ thống chỉ sử dụng thao tác INSERT hoặc Append, 10.000 records có thể bị ghi thêm một lần nữa.</p>

<p>Đây là sự khác biệt giữa việc theo dõi tiến độ xử lý dữ liệu và việc đảm bảo tính nhất quán của dữ liệu đầu ra.</p>

<p>Job Bookmarks giúp xác định dữ liệu đầu vào cần xử lý, nhưng không tự động đảm bảo Exactly-once Processing cho toàn bộ pipeline.</p>

<p>Để hạn chế vấn đề này, Data Engineer có thể kết hợp thêm các cơ chế như:</p>

<ul>
  <li>Sử dụng Unique Key để nhận diện bản ghi.</li>
  <li>Sử dụng Deduplication để loại bỏ dữ liệu trùng lặp.</li>
  <li>Sử dụng UPSERT hoặc MERGE INTO thay vì luôn Append dữ liệu.</li>
  <li>Sử dụng các định dạng bảng hỗ trợ giao dịch như Apache Iceberg, Delta Lake hoặc Apache Hudi.</li>
  <li>Quản lý trạng thái batch và xây dựng cơ chế kiểm tra dữ liệu sau khi ghi.</li>
  <li>Kiểm soát các trường hợp ghi dữ liệu một phần hoặc nhiều job chạy đồng thời.</li>
</ul>

<p>Ví dụ, khi kết hợp AWS Glue với Apache Iceberg, pipeline có thể sử dụng Job Bookmarks để lựa chọn các file mới, sau đó sử dụng MERGE INTO để thêm bản ghi mới hoặc cập nhật bản ghi đã tồn tại dựa trên Business Key.</p>

<p>Tuy nhiên, MERGE INTO cũng cần được thiết kế cẩn thận, đặc biệt khi dữ liệu đầu vào chứa nhiều bản ghi có cùng khóa hoặc các bản cập nhật đến không đúng thứ tự.</p>

<p>Job Bookmark và tính giao dịch của bảng dữ liệu là hai cơ chế bổ sung cho nhau, chứ không tự động tạo thành một giao dịch thống nhất cho toàn bộ pipeline.</p>

<h2>5. Nếu cần xử lý lại dữ liệu lịch sử thì sao?</h2>

<p>Trong thực tế, đôi khi chúng ta không chỉ cần xử lý dữ liệu mới mà còn cần xử lý lại dữ liệu cũ.</p>

<p>Ví dụ:</p>

<ul>
  <li>Logic chuyển đổi dữ liệu có sai sót.</li>
  <li>Công thức tính toán nghiệp vụ thay đổi.</li>
  <li>Một số file dữ liệu lịch sử cần được cập nhật.</li>
  <li>Hệ thống cần thực hiện Backfill cho một giai đoạn nhất định.</li>
</ul>

<p>AWS Glue cung cấp ba chế độ Job Bookmarks:</p>

<p><strong>Enable:</strong> Theo dõi và lưu trạng thái để hỗ trợ xử lý tăng dần.</p>

<p><strong>Disable:</strong> Không sử dụng Bookmark để giới hạn dữ liệu đầu vào dựa trên tiến độ của những lần chạy trước.</p>

<p><strong>Pause:</strong> Cho phép xử lý dữ liệu dựa trên Bookmark hoặc phạm vi Job Run được chỉ định mà không cập nhật trạng thái Bookmark.</p>

<p>Ngoài ra, AWS Glue còn hỗ trợ:</p>

<ul>
  <li><strong>Rewind:</strong> Đưa Job Bookmark về trạng thái của một lần chạy trước đó để xử lý lại dữ liệu từ mốc tương ứng.</li>
  <li><strong>Reset:</strong> Xóa trạng thái Bookmark của job để cho phép xử lý lại nguồn dữ liệu mà không dựa trên tiến độ cũ.</li>
</ul>

<p>Tuy nhiên, một điểm quan trọng là Rewind hoặc Reset Job Bookmarks không tự động xóa dữ liệu đã được ghi tại hệ thống đích.</p>

<p>Nếu thực hiện Backfill mà không có chiến lược quản lý dữ liệu đầu ra phù hợp, pipeline vẫn có thể tạo ra dữ liệu trùng lặp hoặc kết quả không nhất quán.</p>

<p>Vì vậy, trước khi xử lý lại dữ liệu lịch sử, Developer cần xác định rõ phạm vi dữ liệu, phương pháp ghi và cách kiểm tra kết quả sau khi Backfill.</p>

<h2>6. Có nên sử dụng Incremental Processing cho mọi Data Pipeline?</h2>

<p>Theo mình, Incremental Processing phù hợp với những hệ thống có:</p>

<ul>
  <li>Khối lượng dữ liệu lịch sử lớn và liên tục tăng.</li>
  <li>Dữ liệu mới được tiếp nhận theo giờ, ngày hoặc tuần.</li>
  <li>Nhu cầu giảm thời gian xử lý và tài nguyên tính toán.</li>
  <li>Yêu cầu cập nhật dữ liệu định kỳ cho Data Lake hoặc Data Warehouse.</li>
  <li>Nhu cầu theo dõi tiến độ và phục hồi quá trình xử lý.</li>
</ul>

<p>Tuy nhiên, Incremental Processing cũng làm tăng độ phức tạp trong việc quản lý trạng thái, xử lý dữ liệu đến muộn, kiểm soát dữ liệu trùng lặp và phục hồi khi job thất bại.</p>

<p>Đối với những tập dữ liệu nhỏ, dữ liệu tham chiếu hoặc những hệ thống cần tính toán lại toàn bộ dữ liệu sau mỗi lần cập nhật, Full Processing đôi khi vẫn là lựa chọn đơn giản và phù hợp hơn.</p>

<p>Ngoài ra, khi sử dụng AWS Glue Job Bookmarks, Developer cần kiểm tra khả năng hỗ trợ của nguồn dữ liệu, cách đọc dữ liệu và tính ổn định của <code>transformation_ctx</code> trong quá trình thay đổi ETL job.</p>

<p>Vì vậy, việc lựa chọn Full Processing hay Incremental Processing nên dựa trên đặc điểm dữ liệu, yêu cầu nghiệp vụ và chi phí vận hành, thay vì chỉ dựa trên khối lượng dữ liệu.</p>

<h2>Kết luận</h2>

<p>Điểm mình rút ra sau khi tìm hiểu AWS Glue Job Bookmarks là:</p>

<p><strong>Một data pipeline hiệu quả không nhất thiết phải xử lý mọi dữ liệu trong mỗi lần chạy, mà cần biết chính xác dữ liệu nào cần được xử lý.</strong></p>

<p>Job Bookmarks giúp pipeline ghi nhớ tiến độ, nhưng Developer vẫn cần thiết kế cơ chế kiểm soát dữ liệu trùng lặp, xử lý dữ liệu đến muộn và đảm bảo tính nhất quán khi xảy ra sự cố.</p>

<p>Đối với Data Engineer, xây dựng Incremental Pipeline không chỉ là bài toán giảm thời gian và chi phí xử lý mà còn là bài toán quản lý trạng thái, chất lượng dữ liệu và khả năng phục hồi của hệ thống.</p>

<p>Mọi người thường sử dụng phương pháp nào để theo dõi dữ liệu đã xử lý trong data pipeline: Job Bookmarks, Watermark, Checkpoint hay tự xây dựng bảng quản lý trạng thái batch?</p>

<p>Cảm ơn mọi người đã đọc!</p>

<h2>Nguồn tham khảo</h2>

<ol>
  <li>
    <a href="https://aws.amazon.com/blogs/big-data/process-data-with-varying-data-ingestion-frequencies-using-aws-glue-job-bookmarks/">
      AWS Big Data Blog – Process data with varying data ingestion frequencies using AWS Glue job bookmarks
    </a>
  </li>
  <li>
    <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-continuations.html">
      AWS Documentation – Tracking processed data using job bookmarks
    </a>
  </li>
  <li>
    <a href="https://docs.aws.amazon.com/glue/latest/dg/programming-etl-connect-bookmarks.html">
      AWS Documentation – Using job bookmarks
    </a>
  </li>
  <li>
    <a href="https://aws.amazon.com/blogs/big-data/implement-a-cdc-based-upsert-in-a-data-lake-using-apache-iceberg-and-aws-glue/">
      AWS Big Data Blog – Implement a CDC-based UPSERT in a data lake using Apache Iceberg and AWS Glue
    </a>
  </li>
  <li>
    <a href="https://aws.amazon.com/blogs/big-data/load-data-incrementally-and-optimized-parquet-writer-with-aws-glue/">
      AWS Big Data Blog – Load data incrementally and optimized Parquet writer with AWS Glue
    </a>
  </li>
</ol>

<p>#AWS #AWSGlue #JobBookmarks #DataEngineering #IncrementalProcessing #DataPipeline #DataLake #ApacheSpark #ApacheIceberg #Serverless #ETL</p>
<p>
  <strong>Liên kết bài viết:</strong>
  <a href="https://web.facebook.com/groups/awsstudygroupfcj/permalink/2371162653648693/?rdid=c0VWZr9fvxUgPJxe#" target="_blank" rel="noopener noreferrer">
    Xem bài viết AWS Glue Job Bookmarks trên AWS Study Group
  </a>
</p>
<div style="text-align: center; margin: 24px 0;">
  <p><img src="{{< siteurl "images/report/blog1-aws-study-group.png" >}}" alt="" style="max-width: 100%; height: auto;"></p>
  <p><em>Hình 3.1. Bài viết AWS Glue Job Bookmarks được chia sẻ trên cộng đồng AWS Study Group.</em></p>
</div>