# JCI Hanoi 10th Anniversary — The Legacy Journey

Landing page tĩnh (HTML/CSS/JS thuần, không cần build) cho chương trình
**JCI Hanoi 10th Anniversary Celebration 2026 — "10 YEARS. ONE LEGACY."**
(15.10.2026, Hà Nội), phục vụ khách tham dự trong nước.

Đây là một dự án độc lập, tách biệt hoàn toàn với ứng dụng Sunfreight Sales
Dashboard trong repo — không dùng chung code, không dùng chung server/DB.

## Chạy thử local

Không cần cài dependency. Mở trực tiếp `index.html` bằng trình duyệt, hoặc
chạy 1 static server bất kỳ, ví dụ:

```bash
cd jci-hanoi-landing
python3 -m http.server 8080
# mở http://localhost:8080
```

## Cấu trúc

- `index.html` — khung 7 section theo brief (Hero → Legacy Story → Why Join
  → Agenda → Stories → Registration → FAQ/Final CTA), không chứa nội dung
  cứng — mọi text được render từ `content.js`.
- `content.js` — **toàn bộ nội dung có thể chỉnh sửa** (ngày, địa điểm, giá
  vé, agenda, số liệu, testimonials, logo partner, FAQ, contact, trạng thái
  đăng ký mở/đóng/hết vé...) gom về một object `window.JCI_CONTENT` duy
  nhất. Sửa nội dung landing = sửa file này, không cần đụng HTML/CSS/JS.
  Các dòng có `// TODO BTC` là dữ liệu chưa chốt, cần xác nhận trước
  go-live (xem mục "Data BTC cần chốt" trong brief gốc).
- `styles.css` — toàn bộ style, mobile-first, palette tím/hồng/cam lấy theo
  key visual "10 Years One Legacy".
- `script.js` — render nội dung từ `content.js` ra DOM, xử lý: sticky
  header, mobile nav, testimonial carousel (scroll-snap), FAQ accordion,
  logic form đăng ký (member type → hiện field JCI, tính tổng tiền theo
  chương trình đã chọn, validate, hiển thị success state), trạng thái
  đăng ký đóng/hết vé.

## Giới hạn hiện tại — cần hoàn thiện trước khi go-live

1. **Backend đăng ký**: form hiện chỉ lưu tạm vào `localStorage` của trình
   duyệt (khoá `jci_legacy_registrations`) để demo — **chưa gửi dữ liệu đi
   đâu cả**. Trước khi mở đăng ký thật, cần nối `script.js` (hàm
   `initForm`) tới một backend thật (Google Sheet/Airtable/API riêng) để
   lưu và gửi email xác nhận.
2. **Thanh toán**: nút "TIẾP TỤC THANH TOÁN" ở success state hiện là
   placeholder, chưa nối cổng thanh toán/QR — chờ BTC chốt phương thức.
3. **Ảnh/logo thật**: testimonial đang dùng avatar chữ cái viết tắt, logo
   partner đang là text-chip placeholder — cần thay bằng ảnh/logo thật.
4. **Nội dung cần BTC chốt**: xem toàn bộ các dòng `// TODO BTC` trong
   `content.js` (venue, giá vé, deadline đăng ký, chính sách hoàn/chuyển
   vé, dress code, giờ agenda chi tiết, số liệu 10 năm, contact...).

## Deploy

Đây là site tĩnh — có thể deploy trực tiếp thư mục này lên bất kỳ static
hosting nào (Netlify, Vercel, GitHub Pages, Render static site, Cloudflare
Pages...) mà không cần build step.
