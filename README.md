# Sunfreight · Sales Revenue & Productivity Dashboard

Bảng theo dõi tiến độ mục tiêu doanh thu (**Performance**) và mục tiêu hoạt động
hằng ngày/hằng tuần (**Productivity**) của đội sales — xem theo cả công ty và
theo từng cá nhân, nhập liệu trực tiếp trên web, không cần đăng nhập.

## Tính năng

- **Tổng quan** — mục tiêu doanh thu công ty vs thực tế trong tháng, dự phóng
  cuối tháng theo tốc độ hiện tại, xếp hạng tiến độ từng sales.
- **Bảng tuần** — mục tiêu vs kết quả 6 chỉ số hoạt động mỗi sales đặt ra cho
  từng tuần: số cuộc gọi, KH tiềm năng, KH gặp/trao đổi, KH mới, booking, doanh
  thu. Kết quả tuần được cộng dồn tự động từ số liệu nhập hằng ngày.
- **Nhập liệu** — 2 khu vực:
  - *Nhập kết quả hằng ngày*: mỗi sales chọn tên mình, chọn ngày, nhập 6 chỉ số
    thực tế trong ngày. Có thể bấm vào 1 ngày trong lịch sử 14 ngày gần nhất để
    sửa lại.
  - *Đặt mục tiêu*: mục tiêu doanh thu tổng công ty theo tháng, mục tiêu doanh
    thu cá nhân theo tháng, và mục tiêu 6 chỉ số hoạt động theo tuần cho từng
    sales.
- **Theo từng sales** — xem chi tiết 1 sales: mục tiêu/thực tế doanh thu
  tháng, tiến độ từng tuần trong tháng, nhật ký kết quả hằng ngày.
- Không cần tài khoản/mật khẩu — ai cũng vào trang và tự chọn tên mình để
  nhập. Có thể thêm sales mới ngay trong lúc nhập liệu.
- Màu sắc tiến độ (xanh/vàng/đỏ) được tính theo **tốc độ so với thời gian đã
  trôi qua** trong tháng/tuần, không chỉ so % hoàn thành đơn thuần — giúp phát
  hiện sớm ai đang chậm tiến độ.

## Kiến trúc

- `client/` — React + TypeScript + Vite (giao diện).
- `server/` — Node.js + Express + SQLite (`better-sqlite3`) — API và lưu dữ
  liệu vào 1 file `server/data.sqlite3`.
- Không cần dịch vụ ngoài (không Supabase/Firebase/cloud DB) — chạy được trên
  1 máy chủ nhỏ hoặc VPS bất kỳ có Node.js.

## Chạy thử ở máy local

```bash
npm run install:all   # cài dependencies cho cả client & server
npm start              # build giao diện + chạy server tại http://localhost:4000
```

Mở `http://localhost:4000` — server này vừa phục vụ giao diện vừa phục vụ API,
chỉ cần 1 cổng duy nhất.

Muốn sửa giao diện và xem thay đổi tức thời (hot reload) trong lúc phát triển:

```bash
npm run dev:server     # cửa sổ dòng lệnh 1 — API tại :4000
npm run dev:client     # cửa sổ dòng lệnh 2 — giao diện dev tại :5173 (tự proxy /api sang :4000)
```

## Triển khai nhanh nhất (không cần biết code)

Repo có sẵn file `render.yaml` để bấm 1 nút là deploy xong trên Render.com,
tự động kèm ổ đĩa lưu trữ để dữ liệu không bị mất:

1. Bấm vào link: `https://render.com/deploy?repo=https://github.com/anhntt236/sunfreight`
2. Đăng nhập bằng tài khoản GitHub `anhntt236` (tài khoản đang chứa repo này).
3. Render sẽ hiện sẵn cấu hình từ `render.yaml` — bấm **Apply** / **Deploy**.
4. Vì có lưu trữ dữ liệu lâu dài, Render sẽ yêu cầu thêm phương thức thanh
   toán cho gói **Starter** (khoảng 7 USD/tháng) — đây là khoản Render thu
   trực tiếp qua tài khoản của bạn, không qua Claude.
5. Đợi 3-5 phút để Render build xong, sau đó copy đường link (dạng
   `https://sunfreight-dashboard.onrender.com`) và gửi cho cả team dùng.

## Triển khai cho cả team dùng chung (các cách khác)

Vì đây là 1 process Node.js đơn giản với dữ liệu lưu trong 1 file SQLite, có
thể deploy theo vài cách:

1. **VPS/máy chủ nội bộ công ty** (khuyến nghị, đơn giản nhất): clone repo,
   chạy `npm run install:all && npm start`, dùng `pm2` hoặc `systemd` để giữ
   process luôn chạy, mở port 4000 (hoặc đặt sau Nginx/domain nội bộ). Sao lưu
   định kỳ file `server/data.sqlite3`.
2. **Render/Railway/Fly.io** (có disk lưu trữ bền vững — persistent volume):
   deploy thư mục gốc, build command `npm run install:all && npm run build`,
   start command `npm start --prefix server`, gắn volume vào
   `server/data.sqlite3` để dữ liệu không mất khi redeploy.

> Lưu ý: hiện tại không có xác thực đăng nhập — ai có đường link đều nhập/xem
> được, đúng theo yêu cầu "mở public, ai cũng tự nhập được". Nếu sau này cần
> giới hạn quyền (VD: sales chỉ sửa được số của mình), có thể bổ sung xác thực
> nhẹ (mã PIN riêng mỗi người) mà không cần đổi kiến trúc.

## Mô hình dữ liệu

- `salespeople` — danh sách sales (tự thêm khi nhập liệu).
- `company_targets` — mục tiêu doanh thu công ty theo tháng (`YYYY-MM`).
- `personal_targets` — mục tiêu doanh thu cá nhân theo tháng.
- `weekly_targets` — mục tiêu 6 chỉ số hoạt động theo tuần ISO (`YYYY-Www`).
- `daily_results` — kết quả thực tế 6 chỉ số nhập theo từng ngày; đây là
  nguồn duy nhất để tính tiến độ tuần/tháng (cộng dồn tự động, không cần nhập
  tay tổng tuần/tháng).
