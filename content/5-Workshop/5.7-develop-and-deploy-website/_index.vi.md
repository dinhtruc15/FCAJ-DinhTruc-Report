---
title: "5.7. Xây dựng và triển khai Website"
weight: 7
translationKey: "spotify-5-7"
---

{{< workshopstyle >}}

**Tổng quan**

Trong phần này, chúng ta sẽ xây dựng và triển khai Website Spotify Analytics nhằm cung cấp giao diện trực quan để người dùng tương tác với hệ thống phân tích dữ liệu trên AWS.

Website được phát triển bằng React, sử dụng Chart.js để trực quan hóa dữ liệu, tích hợp Amazon Cognito để xác thực người dùng và Amazon API Gateway để giao tiếp với các Lambda Backend.

Sau khi hoàn thiện, mã nguồn Website được lưu trữ trên GitHub và triển khai thông qua AWS Amplify Hosting, cho phép người dùng truy cập ứng dụng bằng trình duyệt Web.

**Các nội dung thực hiện**

- **5.7.1**: Xây dựng React Dashboard và tích hợp API
- **5.7.2**: Triển khai Website bằng GitHub và AWS Amplify

**Kết quả mong đợi**

- Xây dựng giao diện Spotify Analytics Dashboard.

- Tích hợp chức năng đăng nhập và phân quyền Admin/Analyst.

- Kết nối React với API Gateway để tải dữ liệu và truy xuất báo cáo.

- Hiển thị các chỉ số KPI và biểu đồ phân tích Spotify.

- Triển khai Website lên AWS Amplify và kết nối với GitHub.

**Nội dung**

- [5.7.1. Xây dựng React Dashboard]({{< relref "/5-Workshop/5.7-develop-and-deploy-website/5.7.1-build-react-dashboard-and-integrate-api" >}})
- [5.7.2. Triển khai với GitHub và Amplify]({{< relref "/5-Workshop/5.7-develop-and-deploy-website/5.7.2-connect-github-and-deploy-amplify" >}})

**Bước tiếp theo**

Tiếp tục thực hiện **[5.7.1. Xây dựng React Dashboard]({{< relref "/5-Workshop/5.7-develop-and-deploy-website/5.7.1-build-react-dashboard-and-integrate-api" >}})**.
