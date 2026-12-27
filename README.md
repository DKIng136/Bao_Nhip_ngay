# Nhịp Ngày — Bản Demo Website Báo Điện Tử (Môn Thiết kế Web cơ bản)

Bản demo HTML5 / CSS3 / JavaScript thuần xây dựng từ thiết kế Figma **Nhịp Ngày** và áp dụng các nguyên lý trong **Bài giảng Thiết kế Web cơ bản (CDT1429 — PTIT)**.

## Cấu trúc thư mục
- `index.html`: Trang chủ (bố cục lưới 12 cột: Tin nổi bật 2×2, Tin nhanh, Sidebar Bản tin 24h / Sự kiện / Bản tin hằng ngày, Dải Đang nóng & Tin vừa cập nhật, Hàng 3 bài dưới, Footer).
- `bai-viet.html`: Trang chi tiết bài viết có tích hợp thanh **Podcast Player** (`<audio>` HTML5).
- `chuyen-muc.html`: Trang liệt kê bài viết theo chuyên mục (hỗ trợ `?cat=cong-nghe`, `?cat=thoi-su`, ...).
- `tim-kiem.html`: Trang nhiệm vụ tìm kiếm bài viết theo từ khóa.
- `sitemap.html`: Sơ đồ website dạng văn bản (Site map — Mục 2.1.3).
- `css/style.css` & `css/responsive.css`: External CSS3 tách biệt cấu trúc – trình bày và Media Queries cho Desktop / Tablet / Mobile / Print.
- `js/data.js`, `js/main.js`, `js/podcast.js`: Dữ liệu mẫu, điều hướng, kiểm tra form và trình điều khiển Podcast.
- `images/`: Bộ ảnh minh họa vector SVG tối ưu dung lượng, có đầy đủ thuộc tính `alt`.
- `audio/`: 3 tập âm thanh `.wav` (8 kHz, 8-bit, mono — định dạng nhẹ chuẩn Mục 2.2.6.1) chạy trực tiếp không cần internet.

## Các cải tiến Usability & UX đã khắc phục so với mockup ban đầu
1. **Nguyên lý `7 ± 2` & nhất quán chuyên mục:** Đồng bộ 7 chuyên mục (bổ sung *Môi trường*) ở cả Header và Footer.
2. **Định vị người dùng ("Where am I?"):** Thêm trạng thái `active` trên thanh menu chính, đường dẫn **Breadcrumb**, nút **Back-to-Top** và trang **Sơ đồ website**.
3. **Typography & Tương phản:** Căn trái cột *Tin nhanh* để đọc lướt nhanh; tăng độ tương phản ô *Tìm kiếm* (~27 ký tự kèm nút tìm); thêm viền tag cho *Chủ đề nóng* (hỗ trợ người mù màu).
4. **Tránh Banner Blindness & chuẩn Form UX:** Chuyển hộp *Bản tin hằng ngày* sang màu xanh navy trầm hài hòa, bổ sung `<label>` phía trên ô Email và thông báo xác nhận sau khi gửi.
5. **Sửa lỗi dàn trang trang Chuyên mục:** Bổ sung danh sách bài đầy đủ (xóa khoảng trắng bị động), thêm `padding-bottom` chống Footer cắt chữ và đồng bộ chữ `NGÀY` màu đỏ ở Footer.
6. **Luật Fitts trên Podcast Player:** Tăng diện tích vùng bấm, tạo khoảng cách an toàn giữa các nút media, thêm thanh trượt âm lượng, nút thu gọn và chừa `padding-bottom` ở Footer.

## Cách chạy thử
- Mở trực tiếp file `index.html` trên trình duyệt (Chrome, Edge, Firefox), **hoặc**
- Trong VS Code, nhấn chuột phải vào `index.html` → chọn **Open with Live Server** (nếu đã cài extension Live Server).
