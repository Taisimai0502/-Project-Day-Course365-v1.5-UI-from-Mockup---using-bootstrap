# README: Ionic Course365 Landing Page (v1.5)

## 1. Mô Tả Dự Án 📚

Dự án **Ionic Course365 Landing Page (v1.5)** là một trang đích (landing page) đơn giản, được xây dựng để trình bày giao diện người dùng (UI) cho một nền tảng học tập trực tuyến. Phiên bản này mở rộng bằng cách tích hợp thêm hệ thống **Quản Lý Dữ Liệu Khóa Học (CRUD)** phía client.

Mục tiêu chính là sử dụng **Bootstrap 4** để tạo một giao diện hiện đại, đáp ứng (responsive), bao gồm các khối nội dung cơ bản: Header, Slide Content, Courses Content, Footer và một giao diện Quản Lý riêng.

---

## 2. Các Chức Năng Chính (Giao Diện & Logic) ✨

Dự án đã hoàn thành các nhiệm vụ chính về UI và bổ sung logic quản lý dữ liệu (CRUD).

### 2.1. Task 45.20: Tạo Khối Menu (Header)

Thanh điều hướng cố định (fixed-top) với logo, các liên kết điều hướng (Home, Browse courses, About Us) và chức năng tìm kiếm khóa học.
* **Browse courses** và **About Us** có menu con (dropdown).

![giao diện web](/images/readme%20image/Header%20-%20Navbar%20menu.png/)

---

### 2.2. Task 45.30: Tạo Khối Slide Content

Đây là phần quảng cáo chính, được điều chỉnh để ảnh cô gái căn sát thanh Header và văn bản căn chỉnh gọn gàng bên trái.
* Chứa tiêu đề lớn, đoạn mô tả, và hai nút hành động (Browse Courses, Become an Instructor).

---

### 2.3. Task 45.40: Tạo Khối Courses Content

Khối này sử dụng **JavaScript** để tự động tạo và hiển thị các thẻ khóa học (Course Card) từ dữ liệu `gCoursesDB`.
Các khóa học được phân loại thành 3 mục:
* **Recommended to you**
![giao diện web](/images/readme%20image/Courses%20content%20Recommended%20to%20you%20.png)
* **Most Popular**
![giao diện web](/images/readme%20image/Most%20Popular.png)
* **Trending**
![giao diện web](/images/readme%20image/Trending.png)

Mỗi thẻ khóa học hiển thị đầy đủ thông tin về tên khóa học, giảng viên, giá, cấp độ (Level), thời lượng (`far fa-clock`), và icon Bookmark (`far fa-bookmark`).

---

### 🆕 2.5. Chức Năng Quản Lý Khóa Học (CRUD) 🛠️

Đây là phần mở rộng quan trọng trong phiên bản v1.5, cho phép thao tác trực tiếp với dữ liệu `gCoursesDB` (phía client).

* **Bảng Quản Lý**: Hiển thị chi tiết toàn bộ khóa học trong một bảng có 7 cột, bao gồm cả cột trạng thái **Popular/Trending** (với icon `fa-fire` và `fa-chart-line`).
![giao diện web](/images/readme%20image/bangquanly.png)
* **Thêm Mới (Create)**: Cho phép thêm khóa học mới vào mảng dữ liệu thông qua Modal Form.
![giao diện web](/images/readme%20image/themkhoahoc.png)
* **Chỉnh Sửa (Update)**: Cho phép sửa thông tin cơ bản của khóa học (Mã, Tên, Giá, Level) thông qua Modal Form.
![giao diện web](/images/readme%20image/chínhua.png)
* **Xóa (Delete)**: Sử dụng Modal xác nhận để loại bỏ một khóa học khỏi hệ thống.
![giao diện web](/images/readme%20image/xoa.png)
* **Đồng Bộ Dữ Liệu**: Sau mỗi thao tác CRUD, cả **Bảng Quản Lý** và các khối **Course Content** trên trang chủ đều được tải lại và cập nhật tự động.

---

### 2.4. Task 45.50: Tạo Khối Footer

Footer có nền trắng (`bg-white`) và được chia thành hai phần chính trên cùng một hàng:
* **Bên trái:** Thông báo bản quyền (`© 2021 Ionic Course365. All Rights Reserved.`).
* **Bên phải:** Các liên kết điều hướng (Privacy, Terms, Feedback, Support) với chữ màu xanh dương.
![giao diện web](/images/readme%20image/footer.png)

---

## 3. Công Nghệ Sử Dụng 💻

| Công nghệ | Mục đích |
|---|---|
| **HTML5** | Xây dựng cấu trúc trang và các Modal Form cho CRUD. |
| **CSS3** | Định kiểu giao diện. |
| **Bootstrap 4** | Framework chính để xây dựng giao diện đáp ứng (responsive design), các component (Navbar, Jumbotron, Card, Table) và Modal. |
| **JavaScript/jQuery** | Xử lý logic hiển thị dữ liệu (data rendering), **và triển khai toàn bộ chức năng CRUD**. |
| **Font Awesome 5** | Cung cấp các icon (ví dụ: `far fa-clock`, `far fa-bookmark`, `fa-edit`, `fa-trash-alt`). |