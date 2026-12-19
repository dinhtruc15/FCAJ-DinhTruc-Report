---
title: "5.2. Các bước chuẩn bị"
weight: 2
translationKey: "spotify-5-2"
---

{{< workshopstyle >}}

## Tổng quan

Trước khi bắt đầu triển khai Workshop **Spotify Event-Driven Serverless Data Analytics & Insights on AWS**, chúng ta cần chuẩn bị tài khoản AWS, quyền truy cập IAM, môi trường phát triển, công cụ quản lý mã nguồn và bộ dữ liệu Spotify.

Việc chuẩn bị đầy đủ các thành phần này giúp quá trình xây dựng, triển khai và kiểm thử hệ thống diễn ra thuận lợi.

## Các công cụ cần thiết

### 1. Node.js và npm

Tải và cài đặt phiên bản Node.js LTS tương thích với dự án tại: <https://nodejs.org/>

Kiểm tra phiên bản sau khi cài đặt:

```bash
node --version
```

```bash
npm –version
```

{{< workshopimage src="images/5-Workshop/image3.png" >}}

### 2. Python

Tải và cài đặt Python tại: <https://www.python.org/downloads/>

Python được sử dụng để phát triển và kiểm tra mã nguồn Lambda sử dụng Python.

```bash
python --version
```

```bash
python -m pip --version
```

{{< workshopimage src="images/5-Workshop/image4.png" >}}

### 3. Git

Tải và cài đặt Git tại: <https://git-scm.com/>

Kiểm tra phiên bản:

```bash
git –version
```

{{< workshopimage src="images/5-Workshop/image5.png" >}}

### 4. Visual Studio Code

Sử dụng Visual Studio Code: <https://code.visualstudio.com/> để làm môi trường phát triển Frontend và Backend.

Các Extensions được khuyến nghị:

- AWS Toolkit

- Python

- ESLint

- Prettier

## Thiết lập tài khoản AWS

### 1. Chuẩn bị AWS Account

Để triển khai các dịch vụ AWS, chúng ta cần có một tài khoản AWS đang hoạt động và được cấp quyền truy cập phù hợp.

**Bước 1:** Truy cập <https://aws.amazon.com/> và đăng nhập vào tài khoản AWS.

Nếu chưa có tài khoản, thực hiện đăng ký tại <https://aws.amazon.com/>.

**Bước 2:** Tại thanh điều hướng phía trên bên phải, lựa chọn AWS Region sử dụng để triển khai các tài nguyên của Workshop.

**Bước 3:** Kiểm tra giao diện AWS Management Console sau khi đăng nhập thành công.

{{< workshopimage src="images/5-Workshop/image6.png" >}}

### 2. Chuẩn bị quyền truy cập IAM

AWS Identity and Access Management (IAM) được sử dụng để quản lý danh tính và kiểm soát quyền truy cập vào các tài nguyên AWS.

**Bước 1:** Truy cập **IAM Console**.

**Bước 2:** Sử dụng IAM User hoặc IAM Role được cấp quyền triển khai.

**Bước 3:** Kiểm tra các Permissions cần thiết để tạo và quản lý tài nguyên của Workshop.

{{< workshopimage src="images/5-Workshop/image7.png" >}}

### 3. Chuẩn bị GitHub và mã nguồn dự án

GitHub được sử dụng để lưu trữ và quản lý mã nguồn ứng dụng Spotify Analytics.

- Truy cập <https://github.com/>

- Đăng nhập tài khoản GitHub.

- Chuẩn bị Repository cho dự án.

{{< workshopimage src="images/5-Workshop/image8.png" >}}

### 6. Chuẩn bị bộ dữ liệu Spotify

Workshop sử dụng ba tập dữ liệu âm nhạc Spotify dưới định dạng CSV:

- **artists.csv**: Thông tin nghệ sĩ, độ phổ biến và các thuộc tính liên quan
- **track.csv**: Thông tin bài hát, thời lượng, độ phổ biến và các thuộc tính âm nhạc
- **albums.csv**: Thông tin album, ngày phát hành và các thuộc tính liên quan

Các tệp dữ liệu được sử dụng làm đầu vào cho quy trình ETL, chuyển đổi sang định dạng Parquet và phân tích bằng Amazon Athena.

{{< workshopimage src="images/5-Workshop/image9.png" >}}

### 7. Thiết lập ngân sách AWS

Sử dụng AWS Budgets để theo dõi và kiểm soát chi phí trong quá trình triển khai Workshop.

- Ngân sách mục tiêu: **200 USD**.

- Cấu hình các ngưỡng cảnh báo chi phí.

- Nhận thông báo qua Email.

{{< workshopimage src="images/5-Workshop/image10.png" >}}

Sau khi hoàn thành các bước chuẩn bị, chúng ta sẽ tiến hành 5.3. Cấu hình Amazon S3 để xây dựng hệ thống lưu trữ dữ liệu Raw, Curated và Reports.

## Bước tiếp theo

Tiếp tục thực hiện **[5.3. Cấu hình Amazon S3]({{< relref "/5-Workshop/5.3-amazon-s3" >}})**.
