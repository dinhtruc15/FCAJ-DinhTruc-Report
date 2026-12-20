---
title: "Đề xuất dự án"
date: 2026-12-19
weight: 2
chapter: false
pre: "<b>2. </b>"
---


<h1 style="text-align: center; color: #7B8FA5; font-size: 36px; font-weight: 400; line-height: 1.4; margin: 30px 0 40px;">
  SPOTIFY EVENT-DRIVEN SERVERLESS DATA ANALYTICS & INSIGHTS ON AWS
</h1>


## Thông tin nhóm thực hiện

| Thành viên | MSSV | Email |
|---|---|---|
| Trần Thảo Tiến | 23133076 | 23133076@student.hcmute.edu.vn |
| Lê An Bình     | 23133007 | 23133007@student.hcmute.edu.vn |
| Thái Đinh Trúc | 23133081 | 23133081@student.hcmute.edu.vn |

![Team]({{< siteurl "images/proposal/team.png" >}})

## Nội dung

1. [Tổng quan bài toán](#1-tổng-quan-bài-toán)
2. [Mục tiêu và phạm vi](#2-mục-tiêu-và-phạm-vi)
3. [Vấn đề cần giải quyết](#3-vấn-đề-cần-giải-quyết)
4. [Kiến trúc giải pháp sơ bộ](#4-kiến-trúc-giải-pháp-sơ-bộ)
5. [Kế hoạch và Timeline thực hiện](#5-kế-hoạch-và-timeline-thực-hiện)
6. [Bảng dự toán ngân sách và chi phí](#6-bảng-dự-toán-ngân-sách-và-chi-phí-cost-estimation)
7. [Rủi ro và phương án giảm thiểu](#7-rủi-ro-và-phương-án-giảm-thiểu)
8. [Kết quả kỳ vọng và tiêu chí nghiệm thu](#8-kết-quả-kỳ-vọng-và-tiêu-chí-nghiệm-thu)

## 1. Tổng quan bài toán
Dữ liệu Spotify gồm nghệ sĩ (Artists), bài hát (Tracks) và album (Albums) thường được cung cấp dưới dạng các tệp CSV riêng biệt. Khi quy mô bản ghi tăng, việc kiểm tra, chuẩn hóa, tổng hợp chỉ số và cập nhật báo cáo bằng thao tác thủ công mất thời gian, khó theo dõi trạng thái xử lý và dễ xảy ra sai sót. Ngoài ra, việc chia sẻ báo cáo cho nhiều người dùng cần cơ chế xác thực, phân quyền và giao diện trực quan.

Nhóm đề xuất xây dựng Spotify Event-Driven Serverless Data Analytics & Insights on AWS, một nền tảng phân tích dữ liệu Spotify sử dụng kiến trúc Serverless và Event-Driven. Người quản trị tải dữ liệu CSV qua website React; hệ thống xử lý bất đồng bộ, chuyển đổi sang Parquet, truy vấn bằng Amazon Athena và xuất báo cáo JSON để hiển thị trên Dashboard. Các dịch vụ AWS được kết hợp nhằm giảm nhu cầu vận hành máy chủ, tách biệt các giai đoạn xử lý, hỗ trợ kiểm thử quyền truy cập và quản lý ngân sách thực hành.

## 2. Mục tiêu và phạm vi
### 2.1. Mục tiêu
- Xây dựng website hỗ trợ đăng nhập, tải CSV, theo dõi tình trạng batch, tra cứu và xem báo cáo.

- Thiết lập cơ chế tiếp nhận dữ liệu theo từng batch gồm artists.csv, track.csv và albums.csv.

- Tự động kiểm tra, chuẩn hóa và chuyển dữ liệu CSV sang định dạng Parquet phục vụ phân tích.

- Theo dõi trạng thái từng dataset và chỉ chạy phân tích khi cả ba dataset của một batch đã sẵn sàng.

- Xây dựng các truy vấn SQL trên Amazon Athena để thống kê số lượng Artists, Tracks, Albums và các chỉ số tổng hợp.

- Phân quyền Admin và Analyst, kiểm tra giới hạn xem báo cáo theo Active Batch.

- Có khả năng theo dõi logs, lỗi xử lý, hàng đợi và ngân sách AWS.

### 2.2. Phạm vi thực hiện
- Frontend React và Chart.js, triển khai qua AWS Amplify và GitHub.

- Xác thực người dùng bằng Amazon Cognito; API Gateway HTTP API với JWT Authorizer.

- Backend AWS Lambda phục vụ upload, quản lý batch, báo cáo và truy vấn dữ liệu.

- Amazon S3 cho dữ liệu Raw CSV, Curated Parquet và Reports JSON.

- Amazon SQS cho ingestion và analytics; DLQ để lưu thông điệp lỗi.

- AWS Lambda ETL, Lambda Analytics Worker và Amazon DynamoDB quản lý trạng thái.

- AWS Glue Data Catalog, Amazon Athena và Dashboard trực quan hóa.

- IAM, CloudWatch và AWS Budgets để bảo mật, giám sát và kiểm soát chi phí.

## 3. Vấn đề cần giải quyết
| **Vấn đề**                                          | **Ảnh hưởng**                                          | **Giải pháp đề xuất**                                               |
|-----------------------------------------------------|--------------------------------------------------------|---------------------------------------------------------------------|
| Dữ liệu Artists, Tracks, Albums nằm ở các CSV riêng | Khó quản lý và liên kết kết quả theo một lượt upload   | Gắn `batch_id`, lưu S3 Raw theo từng batch và theo dõi trong DynamoDB |
| Xử lý thủ công, khó tự động hóa                     | Dễ bỏ sót bước, mất thời gian chuẩn hóa                | S3 Event Notification → SQS → Lambda ETL                            |
| Dữ liệu chưa tối ưu cho truy vấn                    | Truy vấn CSV lặp lại có thể quét nhiều dữ liệu         | Chuẩn hóa sang Parquet, dùng Glue Data Catalog và Athena            |
| Phân tích khi dữ liệu chưa đủ                       | Báo cáo thiếu hoặc sai lệch                            | Chỉ gửi yêu cầu analytics khi cả ba dataset sẵn sàng                |
| Khó theo dõi lỗi và trạng thái xử lý                | Người dùng không biết batch đã thành công hay thất bại | DynamoDB, CloudWatch, SQS DLQ và API kiểm tra trạng thái            |
| Nhiều vai trò truy cập                              | Nguy cơ xem hoặc thao tác ngoài quyền                  | Cognito, JWT Authorizer và kiểm tra quyền trong Lambda              |
| Vận hành và chi phí cần kiểm soát                   | Dễ phát sinh tài nguyên không cần thiết                | Serverless, cấu hình timeout phù hợp, AWS Budgets và cleanup        |

## 4. Kiến trúc giải pháp sơ bộ
### 4.1. Các lớp chức năng
**Lớp giao diện và xác thực:** Website xây dựng bằng React/Chart.js, lưu mã nguồn tại GitHub và triển khai với AWS Amplify. Người dùng xác thực qua Amazon Cognito, sử dụng nhóm Admin và Analyst. React gửi JWT khi gọi API Gateway.

**Lớp API:** API Gateway HTTP API xác minh JWT và định tuyến đến các Lambda: spotify-lambda-api cho đăng ký upload/batch và tạo Presigned URL, spotify-lambda-reports-api cho báo cáo, spotify-lambda-query-api cho truy vấn tra cứu.

**Lớp tiếp nhận và xử lý:** Admin upload trực tiếp CSV lên bucket spotify-analytics-raw bằng Presigned PUT URL. S3 Event Notification đưa sự kiện vào spotify-ingestion-queue; spotify-lambda-etl kiểm tra dữ liệu, ghi Parquet vào spotify-analytics-curated và cập nhật trạng thái trong bảng DynamoDB spotify-dataset-status.

**Lớp phân tích:** Khi ba dataset của batch sẵn sàng, hệ thống phát thông điệp đến spotify-analytics-queue. spotify-lambda-analytics-worker dùng Amazon Athena truy vấn bảng được mô tả trong AWS Glue Data Catalog (database spotify_analytics, các bảng artists, track, albums) và tạo JSON tại bucket spotify-analytics-reports.

**Lớp giám sát và bảo mật:** IAM giới hạn quyền giữa dịch vụ; CloudWatch theo dõi logs/metrics; SQS DLQ giữ thông điệp lỗi theo cấu hình; AWS Budgets hỗ trợ cảnh báo chi phí.

### 4.2. Sơ đồ kiến trúc tổng thể
![Sơ đồ kiến trúc tổng thể của hệ thống Spotify trên AWS]({{< siteurl "images/proposal/spotify-architecture.png" >}})

### 4.3. Quy trình xử lý dữ liệu
- Đăng nhập: Admin hoặc Analyst mở website và xác thực bằng Cognito.

- Tạo batch và tải dữ liệu: Admin chọn ba CSV; Upload API đăng ký batch và cấp Presigned URL thời hạn 300 giây; trình duyệt PUT lên S3 Raw theo raw/{batch_id}/{filename}.

- Tiếp nhận sự kiện: S3 phát sự kiện tạo object đến SQS Ingestion Queue để Lambda ETL xử lý bất đồng bộ.

- Chuẩn hóa: Lambda ETL xác minh cấu trúc CSV, chuyển đổi sang Parquet và lưu S3 Curated; đồng thời cập nhật trạng thái dataset vào DynamoDB.

- Kích hoạt phân tích: Khi Artists, Tracks và Albums cùng batch đều sẵn sàng, yêu cầu phân tích được đưa vào SQS Analytics Queue.

- Tính toán báo cáo: Lambda Analytics Worker sử dụng Athena/Glue để chạy SQL và tạo JSON báo cáo trong S3 Reports.

- Hiển thị kết quả: Reports API kiểm tra quyền xem batch và cung cấp dữ liệu cho Dashboard, Query API xử lý nhu cầu tra cứu.

- Theo dõi: CloudWatch và DLQ hỗ trợ xử lý lỗi; AWS Budgets cảnh báo khi chi phí đến ngưỡng cấu hình.

### 4.4. Vai trò các dịch vụ AWS
| **Dịch vụ**           | **Vai trò trong giải pháp**                                                                 |
|-----------------------|---------------------------------------------------------------------------------------------|
| Amazon S3             | Lưu CSV tại Raw, Parquet tại Curated, báo cáo JSON và kết quả Athena tại Reports.           |
| Amazon SQS            | Tách luồng Ingestion và Analytics; DLQ giữ thông điệp không xử lý được sau các lần thử lại. |
| AWS Lambda            | Thực hiện ETL, Analytics Worker và các API upload, batch, báo cáo, tra cứu.                 |
| Amazon DynamoDB       | Quản lý thông tin batch, trạng thái dataset và trạng thái phân tích.                        |
| AWS Glue Data Catalog | Quản lý database, tables và schema để Athena truy vấn dữ liệu Parquet trong S3 Curated.     |
| Amazon Athena         | Thực thi truy vấn SQL trên dữ liệu Parquet và tạo kết quả phục vụ KPI.                      |
| Amazon Cognito        | Quản lý đăng nhập, JWT và nhóm người dùng Admin/Analyst.                                    |
| Amazon API Gateway    | Cung cấp HTTP API, JWT Authorizer và tích hợp Lambda Backend.                               |
| AWS Amplify           | Build và lưu trữ React Dashboard từ repository GitHub.                                      |
| Amazon CloudWatch     | Theo dõi logs, metrics và cảnh báo vận hành.                                                |
| Amazon SNS            | Cung cấp kênh thông báo email cho cảnh báo giám sát.                                        |
| AWS Budgets           | Theo dõi ngân sách và cảnh báo chi phí, không tự động giới hạn mức chi tiêu.                |
| AWS IAM               | Quản lý execution roles và quyền giữa các dịch vụ.                                          |

## 5. Kế hoạch và Timeline thực hiện
Dự án **Spotify Event-Driven Serverless Data Analytics & Insights on AWS** dự kiến được triển khai trong **4 tuần**, gồm các giai đoạn phân tích và chuẩn bị, xử lý và phân tích dữ liệu, phát triển Website và Backend, cuối cùng là kiểm thử và hoàn thiện Workshop. Kế hoạch được xây dựng nhằm bảo đảm tiến độ triển khai và chất lượng các sản phẩm đầu ra.

| **Giai đoạn**                              | **Công việc trọng tâm**                                                                                                                            | **Kết quả đầu ra**                                                             |
|--------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------|
| **Tuần 1 – Phân tích và chuẩn bị**         | Xác định yêu cầu, use case, thiết kế kiến trúc AWS; cấu hình IAM, S3, SQS, DLQ và DynamoDB.                                                        | Proposal, sơ đồ kiến trúc và hệ thống lưu trữ, tiếp nhận dữ liệu ban đầu.      |
| **Tuần 2 – Xử lý và phân tích dữ liệu**    | Triển khai Lambda ETL, chuẩn hóa CSV sang Parquet, quản lý trạng thái batch; cấu hình Glue Data Catalog, Athena và Analytics Worker.               | Quy trình ETL tự động, dữ liệu Curated và báo cáo KPI dạng JSON.               |
| **Tuần 3 – Phát triển Website và Backend** | Cấu hình Cognito, API Gateway, Lambda Backend; xây dựng React Dashboard, tích hợp biểu đồ và triển khai Website qua GitHub, AWS Amplify.           | Website hoàn chỉnh, kết nối API, hiển thị dữ liệu và phân quyền Admin/Analyst. |
| **Tuần 4 – Kiểm thử và hoàn thiện**        | Kiểm thử quy trình End-to-End, xác thực và phân quyền, giám sát CloudWatch, kiểm soát chi phí; hoàn thiện tài liệu Workshop và dọn dẹp tài nguyên. | Hệ thống được kiểm thử, Website demo, tài liệu hướng dẫn và báo cáo tổng kết.  |

## 6. Bảng dự toán ngân sách và chi phí (Cost Estimation)
- Khu vực triển khai: ap-southeast-2 (Sydney).

- Dự án được định hướng trong môi trường thực hành với ngân sách theo dõi **200 USD/tháng.** Nhóm phân bổ ngân sách theo từng dịch vụ AWS nhằm chủ động kiểm soát chi phí trong quá trình thực hành. AWS Budgets được sử dụng để theo dõi mức sử dụng và gửi cảnh báo khi chi phí đạt các ngưỡng đã thiết lập.

| **Nhóm dịch vụ**                       | **Ngân sách phân bổ dự kiến (USD/tháng)** | **Cơ sở kiểm soát**                                                   |
|----------------------------------------|-------------------------------------------|-----------------------------------------------------------------------|
| Amazon S3 (Raw, Curated, Reports)      | 15                                        | Giới hạn dung lượng và số object, xóa dữ liệu demo cũ                 |
| AWS Lambda (Backend, ETL, Analytics)   | 20                                        | Chọn memory/timeout phù hợp, hạn chế retry kéo dài                    |
| Amazon API Gateway và Cognito          | 15                                        | Giới hạn request/demo users, theo dõi mức sử dụng                     |
| Amazon SQS và DynamoDB                 | 15                                        | Theo dõi request, batch, dữ liệu trạng thái và retention              |
| Amazon Athena và AWS Glue Data Catalog | 25                                        | Dùng Parquet, giới hạn dữ liệu quét, chỉ truy vấn batch cần thiết     |
| AWS Amplify Hosting                    | 15                                        | Theo dõi build, lưu trữ và truyền tải website                         |
| CloudWatch, SNS và dịch vụ phụ trợ     | 15                                        | Giới hạn log retention và số lần cảnh báo                             |
| **Dự phòng phát sinh**                 | **80**                                    | Dành cho tăng tải, thử nghiệm lặp, sai cấu hình hoặc dao động chi phí |
| **Tổng ngân sách**                     | **200**                                   | **Không vượt mục tiêu phân bổ cho tháng thực hành**                   |

Nhóm sẽ đo dung lượng của bộ CSV và Parquet, chạy batch thử để lấy thời gian Lambda và lượng dữ liệu Athena quét, rồi xác định tần suất sử dụng dự kiến. Các đầu vào này sẽ được đưa vào công cụ tính giá AWS trước khi chốt dự toán. Việc lập dự toán sẽ đối chiếu điều kiện tính phí của từng dịch vụ theo cấu hình sử dụng.

Tối ưu chi phí tập trung vào Parquet và truy vấn theo batch, cấu hình Lambda phù hợp, thời gian lưu logs, theo dõi cảnh báo và dọn dẹp tài nguyên. Chưa đưa ra tổng chi phí, tỷ lệ tiết kiệm hoặc thời gian hoàn vốn khi thiếu dữ liệu đo lường.

## 7. Rủi ro và phương án giảm thiểu
Ma trận dưới đây sử dụng mức tác động định tính để ưu tiên xử lý các rủi ro của pipeline, API và Website. Các biện pháp giảm thiểu kết hợp cấu hình dịch vụ, theo dõi trạng thái và kiểm thử trong quá trình triển khai; xác suất xảy ra cần được đánh giá sau khi có dữ liệu vận hành.

| **Rủi ro**                             | **Tác động**                                        | **Biện pháp giảm thiểu**                                     | **Kiểm thử và xử lý**                                                                 |
|----------------------------------------|-----------------------------------------------------|--------------------------------------------------------------|---------------------------------------------------------------------------------------|
| CSV sai định dạng hoặc thiếu trường    | Cao: ETL không tạo được dữ liệu hợp lệ              | Lambda ETL kiểm tra cấu trúc và ghi log lỗi                  | Thống nhất schema, kiểm thử tệp sai và thông báo rõ nguyên nhân để Admin sửa dữ liệu. |
| Lambda xử lý thất bại                  | Cao: batch dừng hoặc chậm                           | SQS retry, DLQ và CloudWatch Logs                            | Kiểm tra timeout, bộ nhớ, thư viện và cách cập nhật trạng thái khi lỗi.               |
| Thông điệp SQS thất bại nhiều lần      | Cao: yêu cầu chưa hoàn tất                          | Ingestion DLQ và Analytics DLQ                               | Theo dõi DLQ, xác định nguyên nhân trước khi xử lý lại.                               |
| Dữ liệu hoặc yêu cầu xử lý trùng       | Cao: có thể làm sai trạng thái hoặc báo cáo         | Batch ID và DynamoDB hỗ trợ quản lý trạng thái               | Kiểm thử nhận lại thông điệp và đối chiếu trạng thái batch trước khi xử lý lại.       |
| Truy vấn Athena thất bại               | Cao: không tạo được báo cáo                         | Worker theo dõi truy vấn; logs hỗ trợ kiểm tra               | Kiểm tra SQL, schema, batch partition và quyền S3/Glue/Athena trước khi chạy lại.     |
| IAM hoặc JWT/phân quyền sai            | Cao: từ chối truy cập hợp lệ hoặc cấp quyền quá mức | Execution roles, JWT Authorizer và kiểm tra quyền tại Lambda | Kiểm thử Admin/Analyst, Active Batch và yêu cầu thiếu hoặc sai token.                 |
| Vượt ngân sách                         | Cao: phát sinh chi phí ngoài dự kiến                | Budgets, theo dõi chi phí và dọn dẹp                         | Hoàn thiện dự toán, kiểm tra cảnh báo và rà soát dịch vụ gây tăng chi phí.            |
| Backend và Dashboard không tương thích | Cao: không upload hoặc hiển thị được báo cáo        | Thống nhất API, CORS và cấu hình Frontend                    | Đối chiếu JSON, route, biến môi trường và kiểm thử tích hợp sau thay đổi.             |

## 8. Kết quả kỳ vọng và tiêu chí nghiệm thu
- **Tiếp nhận và xử lý tự động:** Admin tải lên ba tệp CSV (Artists, Tracks, Albums) theo batch; hệ thống tự động kích hoạt ETL, chuẩn hóa và chuyển đổi dữ liệu sang Parquet.

- **Quản lý dữ liệu:** Dữ liệu được phân chia thành ba khu vực S3 Raw, Curated và Reports; DynamoDB theo dõi trạng thái batch và chỉ kích hoạt phân tích khi đủ dữ liệu hợp lệ.

- **Phân tích và báo cáo:** AWS Glue Data Catalog kết hợp Amazon Athena truy vấn dữ liệu, tổng hợp KPI và xuất báo cáo JSON phục vụ Dashboard.

- **Website và trực quan hóa:** React Dashboard hỗ trợ đăng nhập, upload CSV, theo dõi batch, tra cứu dữ liệu và hiển thị KPI, biểu đồ thống kê.

- **Bảo mật và phân quyền:** Amazon Cognito và API Gateway xác thực người dùng; Admin quản lý dữ liệu, Analyst chỉ được xem báo cáo thuộc Active Batch.

- **Giám sát và chi phí:** CloudWatch theo dõi hoạt động hệ thống, SQS/DLQ hỗ trợ xử lý lỗi và AWS Budgets giám sát ngân sách **200 USD/tháng**.

- **Hoàn thiện Workshop:** Cung cấp tài liệu hướng dẫn, sơ đồ kiến trúc, hình ảnh minh chứng, quy trình kiểm thử và dọn dẹp tài nguyên để người học có thể triển khai lại.

Các kết quả sẽ được nghiệm thu qua luồng dữ liệu đầu cuối, tính đúng đắn của báo cáo, phân quyền và khả năng thực hiện lại Workshop. Thời gian xử lý và mức sử dụng tài nguyên sẽ được ghi nhận trong quá trình kiểm thử để đánh giá cấu hình triển khai.
