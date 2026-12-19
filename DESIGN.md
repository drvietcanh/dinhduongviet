# DESIGN.md — Hệ thống thiết kế "Giấy ấm y khoa" (Dinh dưỡng Việt)

Tài liệu này quy định hướng thiết kế, bảng token màu sắc, hệ thống kiểu chữ, cơ chế phóng to cỡ chữ cho người cao tuổi, chuẩn biểu tượng và tiêu chí truy cập cho **Dinh dưỡng Việt**.

## 1. Triết lý thiết kế: "Giấy ấm y khoa"

Lấy cảm hứng từ các hệ thống thông tin y tế tin cậy (NHS.uk, Mayo Clinic, ZOE), giao diện ưu tiên cảm giác **điềm tĩnh, rõ ràng, dễ đọc cho người bệnh mạn tính và người lớn tuổi**:

- **Nền giấy ấm (`#f6f8f5`) thay vì trắng gắt (`#ffffff`) hay xám lạnh (`#f8fafc`):** giảm chói mắt khi đọc bài kiến thức y khoa hoặc tra bảng dinh dưỡng dài.
- **Phân tầng bằng khoảng trắng và đường viền mảnh (`#dde4db`):** thẻ trắng `#ffffff` nổi nhẹ trên nền giấy ấm; tránh bóng đổ nặng, hiệu ứng kính mờ (glassmorphism) hay trang trí thừa.
- **Giao diện tối "Rừng đêm dịu mắt" (`#0e1614`):** nền xanh rêu sâu, chữ trắng ấm `#eef4f1`, giữ độ tương phản cao mà không gây lóa vào ban đêm.
- **Một nguồn token duy nhất:** toàn bộ biến CSS được định nghĩa tập trung tại [`src/styles/tokens.css`](./src/styles/tokens.css) và nạp toàn cục qua [`src/layouts/BaseLayout.astro`](./src/layouts/BaseLayout.astro).

---

## 2. Hệ thống màu sắc & Token (`src/styles/tokens.css`)

### 2.1. Bề mặt & Chữ

| Vai trò | Token | Light ("Giấy ấm y khoa") | Dark ("Rừng đêm dịu mắt") | Ghi chú tương phản |
| :--- | :--- | :--- | :--- | :--- |
| Nền trang (Canvas) | `--bg` | `#f6f8f5` | `#0e1614` | Nền giấy ấm / rừng đêm |
| Nền phụ (Soft) | `--bg-soft` | `#eef2ec` | `#14201d` | Footer, thanh lọc, ô nhập phụ |
| Nền nâng nhẹ | `--bg-elevated` | `#e6ece4` | `#1b2a26` | Chip gợi ý, vùng nhấn nhẹ |
| Thẻ nội dung | `--card` | `#ffffff` | `#16221f` | Nổi rõ trên `--bg` |
| Thẻ khi hover | `--card-hover` | `#fbfcfa` | `#1e2e2a` | Chuyển sắc tinh tế |
| Viền thẻ / kẻ mảnh | `--card-border`, `--line` | `#dde4db` | `#263833` | Hairline 1px nhất quán |
| Viền nhạt | `--line-light` | `#edf1eb` | `#1a2824` | Đường ngăn bảng / danh sách |
| Chữ chính | `--ink` | `#14221c` | `#eef4f1` | WCAG AAA (> 14:1) |
| Chữ phụ | `--ink-secondary` | `#41544b` | `#b4c4bc` | WCAG AAA (~7.4:1 Light) |
| Chữ chú thích | `--ink-tertiary` | `#5a6d64` | `#8ea399` | WCAG AA (> 5:1 Light) |

### 2.2. Màu thương hiệu y khoa & Ngữ nghĩa lâm sàng

| Vai trò | Token | Light | Dark | Mục đích sử dụng |
| :--- | :--- | :--- | :--- | :--- |
| Thương hiệu chính | `--brand` | `#0f766e` | `#34d399` | Liên kết, nút chính, trạng thái chọn |
| Nhấn / Hover | `--brand-dark`, `--brand-hover` | `#0b5c56` | `#10b981` | Trạng thái hover, tiêu đề nhấn |
| Đậm lâm sàng | `--brand-strong` | `#047857` | `#10b981` | Điểm nhấn phụ |
| Chữ trên nền thương hiệu | `--on-brand` | `#ffffff` | `#05251b` | Đạt chuẩn AA+ trên `--brand` |
| Nền thương hiệu nhạt | `--brand-light` / `--brand-light2` / `--brand-subtle` | `#e6f4f1` / `#c5e5de` / `#f1f8f6` | `#10322b` / `#17463c` / `#0b241f` | Thẻ chọn, pill, trạng thái active |
| Lưu ý / Thận trọng ấm | `--warm-accent` / `--warm-bg` / `--warm-border` / `--warm-text` | `#b45309` / `#fef7ec` / `#f0cc96` / `#7c3807` | `#f59e0b` / `#2a2113` / `#6b4e1e` / `#fde68a` | Lưu ý chế độ ăn, ngưỡng cần theo dõi |
| Thông tin / Khuyến nghị tốt | `--surface-info` / `--border-info` / `--text-info` | `#ebf7f2` / `#86c7b0` / `#114232` | `#12362b` / `#2d755c` / `#dcfce7` | Tóm tắt TL;DR, gợi ý nên ăn |
| Cảnh báo đỏ (Red flags) | `--surface-danger` / `--border-danger` / `--text-danger` | `#fdf2f2` / `#e49b95` / `#7f1d1d` | `#351818` / `#8b3c3c` / `#fee2e2` | Dấu hiệu cần đi khám / cấp cứu |

### 2.3. Quy tắc ngữ nghĩa lâm sàng

- **Không dùng màu chói kiểu đèn neon** cho cảnh báo bệnh lý; khối cảnh báo phải điềm tĩnh, dễ đọc, độ tương phản chữ cao (`--text-danger` trên `--surface-danger`).
- **Luôn tách biệt 3 mức độ:** khuyến nghị tích cực (`--surface-info` / `--brand`), lưu ý cá thể hóa & thận trọng (`--warm-bg` / `--warm-accent`), và dấu hiệu nguy hiểm cần gặp bác sĩ (`--surface-danger` / `--text-danger`).
- **Bảo toàn 100% alias kế thừa:** `--primary`, `--primary-bg`, `--text-color`, `--border`, `--border-color`, `--bg-card`, `--bg-card-alt`, `--fg`, `--ink-primary`, `--accent`, `--accent-light`, `--bg-success`, `--bg-info`, `--bg-warning`, `--bg-highlight`, `--dtn-*`, `--myth-*`, `--truth-*` đều ánh xạ sang hệ token mới để mọi trang cũ hiển thị đồng bộ.

---

## 3. Kiểu chữ & Độ chính xác dữ liệu dinh dưỡng

- **Phông chữ tự lưu trữ (self-hosted):** `'Inter', 'Noto Sans', system-ui, -apple-system, sans-serif` qua `src/components/Fonts.astro` — hỗ trợ đầy đủ dấu tiếng Việt (`unicode-range` tiếng Việt, `font-display: swap`).
- **Cân bằng dòng tiêu đề:** `h1, h2, h3 { text-wrap: balance; }` giúp hạn chế từ mồ côi trên tiêu đề bài viết và trang chủ.
- **Số liệu thẳng cột:** `.tabular-nums, table td, table th { font-variant-numeric: tabular-nums; }` áp dụng cho mọi bảng thành phần dinh dưỡng, calo, GI/GL, natri, kali và chỉ số công cụ.
- **Độ rộng đọc tối ưu:** `--reading-max: 720px`, `--container-max: 1200px`; không dùng cỡ chữ chú thích quá nhỏ trên nội dung y khoa.

---

## 4. Hợp đồng phóng to cỡ chữ cho người cao tuổi (`data-font-scale`)

Hệ thống hỗ trợ 3 mức cỡ chữ lưu bền vững qua `localStorage` và khôi phục trước khi vẽ trang (0 FOUC):

| Thuộc tính trên `<html>` | Giá trị `localStorage` (`ddv-font-scale`) | Biến `--font-scale` | Nhãn tiếng Việt | Tỷ lệ |
| :--- | :--- | :--- | :--- | :--- |
| `data-font-scale="md"` (mặc định) | `"md"` | `1` | Vừa | `100%` |
| `data-font-scale="lg"` | `"lg"` | `1.15` | Lớn | `115%` |
| `data-font-scale="xl"` | `"xl"` | `1.3` | Rất lớn | `130%` |

### 4.1. Khởi tạo không chớp (FOUC-free)
Script inline siêu gọn trong `<head>` của `BaseLayout.astro` đọc `ddv-theme` (`dark`/`light`), `ddv-font-scale` (`md`/`lg`/`xl`), đặt lên `document.documentElement` và cập nhật `<meta name="theme-color">` (`#0f766e` cho sáng, `#0e1614` cho tối) trước lần sơn đầu tiên.

### 4.2. Quy tắc giãn chữ an toàn
- `main { font-size: calc(1rem * var(--font-scale)); overflow-wrap: break-word; }` phóng to văn bản chính.
- Các vùng đọc chuyên biệt (như `.article-body`, `.article-summary-box`) dùng `calc(1.0625rem * var(--font-scale, 1))` hoặc `calc(1rem * var(--font-scale, 1))` để phóng to đúng 1 lần (vì `rem` giữ gốc `16px` tại `<html>`).
- Thanh điều hướng `.top-bar` và `.mobile-bottom-bar` giữ cố định `font-size: 1rem` để không bao giờ gây tràn ngang ở `360px` hoặc `390px` ngay cả khi bật mức `xl` (`130%`).

### 4.3. Hợp đồng thuộc tính DOM & Sự kiện (`src/scripts/base-layout.ts`)
Mọi nút điều chỉnh cỡ chữ ở header (`.top-bar`) hoặc thanh công cụ bên trong trang (ví dụ thanh phải của `ArticleLayout.astro`) tự động đồng bộ 100% khi gắn một trong các thuộc tính sau:

- **Đặt trực tiếp mức cỡ chữ:** `data-font-scale-set="md" | "lg" | "xl"`
  - `base-layout.ts` tự động bắt sự kiện click (event delegation), lưu `ddv-font-scale`, đồng bộ `aria-pressed="true"|"false"` và class `.is-active`.
- **Hành động tương đối / xoay vòng:** `data-font-scale-action="dec" | "reset" | "inc" | "cycle"`
  - `dec` / `inc`: giảm/tăng từng bậc và tự động `disabled` + `aria-disabled="true"` ở hai biên `md` / `xl`.
  - `reset`: đưa về `md` (`100%`), đồng bộ `aria-pressed` và `title`.
  - `cycle`: xoay vòng `md → lg → xl → md`, tự động cập nhật nhãn ngắn (`Aa` / `A+` / `A++`) trong `.font-scale-cycle-label`, `aria-pressed` và `aria-label`.
- **Hiển thị trạng thái (tùy chọn):** phần tử gắn `data-font-scale-status` tự cập nhật chuỗi `Vừa (100%)` / `Lớn (115%)` / `Rất lớn (130%)`.
- **Sự kiện tùy chỉnh:** mỗi lần đổi cỡ chữ, `window` phát sự kiện `ddv:font-scale-change` với `detail: { scale, label, pct }`. Đồng thời đồng bộ qua các tab khác bằng sự kiện `storage`.

---

## 5. Hệ thống biểu tượng (`src/components/ui/Icon.astro`)

- Dùng duy nhất bộ biểu tượng SVG nét mảnh (`stroke-width="1.8"`, `viewBox="0 0 24 24"`) tại `src/components/ui/Icon.astro` với danh sách tên có kiểm tra kiểu tại `src/components/ui/icon-names.ts`.
- **Không dùng emoji trang trí** trên tiêu đề y khoa, cảnh báo an toàn, nút hành động hoặc thanh điều hướng.
- Mọi nút chỉ có biểu tượng hoặc nhãn viết tắt (`A-`, `A`, `A+`, `Aa`, nút sáng/tối) bắt buộc có `aria-label` rõ ràng bằng tiếng Việt phổ thông; SVG bên trong đặt `aria-hidden="true"`.

---

## 6. Cổng kiểm duyệt Responsive, Chuyển động & Truy cập (WCAG)

1. **Khung hình kiểm tra bắt buộc:** `360px`, `390px`, `768px`, `1024px`, và `1280px+` ở cả chế độ Sáng, Tối và cỡ chữ `xl` (`130%`).
2. **Không tràn ngang (`0px` horizontal overflow):** kiểm tra trên mọi khung hình, đặc biệt bảng dinh dưỡng và thanh header di động (`360px`).
3. **Vùng chạm tối thiểu `44×44px`:** mọi nút điều khiển tương tác (`#hamburger-btn`, `.font-scale-btn`, `.font-scale-cycle`, `#theme-toggle`, mục `.mobile-bottom-bar`, liên kết trong menu thả xuống).
4. **Tập trung bàn phím rõ ràng:** `:focus-visible` hiển thị viền nổi `3px` màu `--focus-ring`, thứ tự Tab tự nhiên, hỗ trợ `Escape` để đóng menu/dropdown và liên kết `.skip-link` bỏ qua đến `#main-content`.
5. **Tôn trọng giảm chuyển động:** quy tắc `@media (prefers-reduced-motion: reduce)` trong `src/styles/tokens.css` tắt cuộn mượt và rút gọn thời lượng animation/transition về `0.01ms`.
