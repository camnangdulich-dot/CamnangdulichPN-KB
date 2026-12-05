# Phong Nha Compass: cẩm nang du lịch số Vườn quốc gia Phong Nha – Kẻ Bàng

Website tĩnh (HTML, CSS, JS thuần) giới thiệu quần thể hang động Phong Nha – Kẻ Bàng theo ba cấp độ, với Hang Sơn Đoòng là chuyên đề trọng tâm. Cẩm nang chỉ cung cấp thông tin, không bán tour.

## Gồm những file nào

| File | Dùng để làm gì |
|---|---|
| `index.html` | Trang chủ: tổng quan, chọn tuyến, Sơn Đoòng, lịch, giá, an toàn, liên hệ |
| `phong-nha.html`, `thien-duong.html`, `nuoc-mooc.html`, `hang-toi.html`, `hang-en.html`, `tu-lan.html`, `son-doong.html` | Trang riêng cho từng hang (giới thiệu, thông tin nhanh, lịch mở cửa theo tháng, mẹo, FAQ) |
| `style.css`, `main.js` | Giao diện và chức năng (lọc tuyến, gợi ý tuyến, lịch theo tháng, tự kiểm tra thể lực, tính chi phí, form liên hệ) |
| `logo-mark.svg` | Biểu tượng logo, dùng làm favicon và trên menu |
| `logo.svg` / `logo-on-light.svg` | Logo ngang cho nền tối / nền sáng |
| `logo*.png` | Bản PNG nền trong suốt để dùng trong Canva, slide, báo cáo |
| `CREDITS.md` | Ghi công ảnh và nguồn dữ liệu |

Tất cả nằm chung một thư mục, không cần thư mục con, nên tải lên bằng iPad rất dễ.

## Đưa lên GitHub Pages bằng iPad

1. Vào github.com, tạo repo mới `phong-nha-compass`, chọn Public.
2. Bấm **uploading an existing file**, chọn đủ các file (kể cả 7 trang hang và file logo), bấm **Commit changes**.
3. Vào **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main, folder /(root) → Save**.
4. Sau 1-2 phút web chạy tại `https://<tai-khoan>.github.io/phong-nha-compass/`.

## Thêm một trang hang mới

Sao chép một trang có sẵn (ví dụ `hang-toi.html`), đổi tên file, sửa tiêu đề, mô tả, thông tin nhanh và dòng `data-row` của lịch mở cửa (12 ký tự cho 12 tháng: `o` thuận lợi, `l` hạn chế, `x` đóng). Sau đó thêm một liên kết trong thẻ tương ứng ở `index.html`.

## Làm việc nhóm

- Mỗi người sửa một phần, mở **Pull Request** để bạn khác xem lại rồi mới gộp vào `main`.
- Dùng **Issues** để chia việc: nội dung, ảnh, giao diện, kiểm tra số liệu.

## Việc cần làm trước khi công bố

- [ ] Thay địa chỉ, số điện thoại, email mẫu trong mục Liên hệ (tìm `phongnhacompass.example` trong `index.html` và `main.js`).
- [ ] Kiểm tra lại giá vé, giờ mở cửa với cổng thông tin chính thức của vườn quốc gia (phongnhakebang.vn) và từng nhà điều hành.
- [ ] Kiểm tra mã vùng điện thoại và tên đơn vị hành chính (xã Phong Nha, tỉnh Quảng Trị sau sáp nhập tỉnh năm 2025).
- [ ] Xác nhận giấy phép chính xác của ảnh `Phong_Nha-Ke_Bang_cave3.jpg` và cập nhật `CREDITS.md`.
- [ ] Tải ảnh về cùng thư mục và đổi đường dẫn nếu muốn trang chạy ổn định khi Wikimedia chậm.
- [ ] Nối form liên hệ với Formspree hoặc dịch vụ tương tự.

## Lưu ý pháp lý và nội dung

Hiện chỉ Oxalis Adventure được cấp phép tổ chức tour vào Hang Sơn Đoòng. Website này không đại diện cho Oxalis và không nhận đặt tour. Mọi nội dung về giá, lịch và quy định chỉ để tham khảo, luôn dẫn người đọc tới kênh chính thức.
