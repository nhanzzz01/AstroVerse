# AstroVerse

Bảo tàng vũ trụ trực tuyến bằng tiếng Việt. Ứng dụng dùng HTML, CSS, JavaScript, Three.js và WebGL ở trình duyệt, Node.js và SQLite ở máy chủ.

## Khởi chạy

Yêu cầu Node.js 24 trở lên.

```sh
npm ci
npm start
```

Mặc định ứng dụng lắng nghe cổng 3000 trên mọi giao diện mạng và lưu dữ liệu trong `var/astroverse.sqlite`. Có thể đặt biến `PORT` và `ASTRO_DB` để thay đổi. Sau khi triển khai, dùng HTTPS để tài khoản được bảo vệ khi truy cập qua mạng.

## AstroAI

Khi có `OPENAI_API_KEY` phía máy chủ, AstroAI dùng OpenAI Responses API kèm trích đoạn từ thư viện AstroVerse. `OPENAI_MODEL` cho phép đổi mô hình. Khi thiếu khóa hoặc API không phản hồi, giao diện cho biết AstroAI đang trả lời bằng dữ liệu thư viện. Khóa API chỉ được đọc ở máy chủ.

## Quản trị

Tạo tài khoản qua giao diện và cấp quyền bằng lệnh sau, dùng cùng tệp dữ liệu như tiến trình máy chủ.

```sh
node server.mjs grant-admin ban@example.com
```

Sau khi cấp quyền, tải lại trang và mở mục **Quản trị dữ liệu** từ tài khoản. Mục này lưu phần tóm tắt của từng hồ sơ vào SQLite. Dữ liệu và các nguồn gốc được duy trì trong `public/data.js`.

## Tư liệu

Các trang hồ sơ liên kết đến hồ sơ ảnh và tài liệu gốc của NASA, JPL, ESA, EHT, SETI và các tổ chức liên quan. Trang ngoại hành tinh tra số lượng trực tiếp qua TAP của NASA Exoplanet Archive, lưu đệm trong một giờ. Trang mô phỏng mở NASA Eyes mặc định và có nút chuyển sang AstroVerse 3D. Liên kết quan sát từ hồ sơ thiên thể mở thẳng thiên thể tương ứng trong AstroVerse 3D.

Ảnh mở đầu là minh họa tạo bằng AI. Phông nền tương tác và mô hình 3D dùng bản đồ bề mặt từ bộ mẫu Three.js và dự án THREEx Planets. Kích thước, khoảng cách và tốc độ mô phỏng được điều chỉnh để quan sát thuận tiện.
