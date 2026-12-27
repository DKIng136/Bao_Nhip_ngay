# Nhịp Ngày — Giao diện Web Báo Điện Tử (HTML / CSS / JS cơ bản)

Sản phẩm đồ án môn **Thiết kế Web cơ bản**, chuyển thể sát giao diện Figma gồm đủ **5 màn hình Desktop (`1280px`)** và **5 màn hình Điện thoại (`390px`)**.

## Cấu trúc thư mục
- `index.html`: Trang chủ (Dải Tin nóng + Tin nóng khác, 6 bài Tin mới cập nhật, Tin nhanh, Sự kiện, Bản tin hằng ngày, 3 bài cuối, nút Xem thêm).
- `bai-viet.html`: Trang Bài báo podcast (Breadcrumb, Tác giả & Người đọc podcast, Nội dung bài, Đọc tiếp, Trình phát podcast cố định).
- `chuyen-muc.html`: Trang Chuyên mục (*Công nghệ*).
- `chu-de.html`: Trang Chủ đề trong tin tức (lưới 4×2 trên Desktop, 2×4 trên Mobile).
- `tim-kiem.html`: Trang Tìm kiếm bài viết (lưới 3×3 kết quả).
- `css/style.css`: Định kiểu chung & giao diện Desktop.
- `css/responsive.css`: Giao diện thích ứng Tablet & Điện thoại (`<= 768px`, kèm bảng Menu di động).
- `js/main.js`: Đóng/mở menu di động và lọc tìm kiếm đơn giản (~40 dòng).
- `js/podcast.js`: Phát lặp file giọng đọc podcast đủ 5 phút bằng thẻ `<audio>` HTML5 (~75 dòng).
- `images/`: 9 ảnh chụp `.jpg` sử dụng cho bài viết & chủ đề.
- `audio/giong-doc-podcast.wav`: File giọng đọc podcast.
