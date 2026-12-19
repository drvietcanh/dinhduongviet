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

## 5. Hệ thống biểu tượng (`src/components/ui/Icon.astro`) & Kỷ luật không emoji

- Dùng duy nhất bộ biểu tượng SVG nét mảnh (`stroke-width="1.8"`, `viewBox="0 0 24 24"`) tại `src/components/ui/Icon.astro` với danh sách tên có kiểm tra kiểu tại `src/components/ui/icon-names.ts`.
- **Quy tắc tuyệt đối không dùng emoji trang trí (Zero-Decorative-Emoji):** không đặt emoji Unicode (`🩸`, `⚠️`, `✅`, `🟡`, `🔴`, `🍜`, `🔥`, v.v.) trên tiêu đề y khoa, thẻ lọc, nhóm Hỏi đáp, cảnh báo lâm sàng (`HealthAlert.astro`, `VNHealthScore.astro`), nút hành động, trạng thái trống, thẻ công cụ hoặc thanh điều hướng. Với chuỗi render động phía client không gọi trực tiếp `<Icon>`, dùng nhãn chữ tiếng Việt rõ ràng hoặc SVG nội tuyến cùng nét `stroke-width="1.8"` (`aria-hidden="true"`).
- Mọi nút chỉ có biểu tượng hoặc nhãn viết tắt (`A`, `A+`, `A++`, `Aa`, nút sáng/tối) bắt buộc có `aria-label` rõ ràng bằng tiếng Việt phổ thông; SVG bên trong đặt `aria-hidden="true"`.

---

## 6. Mẫu giao diện lâm sàng Wave 6

### 6.1. Đèn giao thông lâm sàng truy cập (Màu + `<Icon>` + Nhãn tiếng Việt)

Không bao giờ truyền đạt ngưỡng dinh dưỡng hoặc cảnh báo bệnh lý chỉ bằng màu sắc (người mù màu hoặc in đen trắng vẫn phải hiểu ngay). Mọi thẻ trạng thái trên trang chi tiết thực phẩm/món ăn (`Natri`, `Kali`, `Phốt-pho`, `GI`, `Purin`), `HealthAlert.astro`, `VNHealthScore.astro` và thẻ kết quả công cụ bắt buộc kết hợp đủ 3 tín hiệu: **Token màu + `<Icon>` + Nhãn tiếng Việt**:

| Mức độ lâm sàng | Token nền / viền / chữ | `<Icon>` khuyến nghị | Nhãn tiếng Việt chuẩn |
| :--- | :--- | :--- | :--- |
| An toàn / Đạt / Thấp | `--surface-info` / `--border-info` / `--text-info` | `check-circle` hoặc `info` | `Thấp` · `Đạt` · `Phù hợp` |
| Thận trọng / Trung bình | `--warm-bg` / `--warm-border` / `--warm-text` (`--warm-accent`) | `alert-triangle` | `Trung bình` · `Vừa` · `Thận trọng` |
| Cao / Rất cao / Cảnh báo đỏ | `--surface-danger` / `--border-danger` / `--text-danger` | `x-circle` hoặc `alert-triangle` | `Cao` · `Rất cao` · `Cảnh báo` |
| Thiếu dữ liệu đo thực tế | `--bg-soft` / `--line` / `--ink-secondary` | `info` | `Chưa có dữ liệu` |

> **Nguyên tắc an toàn dữ liệu:** Không suy diễn giá trị chưa đo (ví dụ: cảnh báo Purin cho bệnh Gout chỉ phát khi `purineMg != null`, tuyệt đối không suy đoán từ lượng đạm).

### 6.2. Khối nhấn `Callout.astro` đồng bộ token (0 mã màu hex cứng)

4 biến thể của [`src/components/ui/Callout.astro`](./src/components/ui/Callout.astro) ánh xạ hoàn toàn sang `src/styles/tokens.css`, tự thích ứng Light (`#f6f8f5`) và Dark (`#0e1614`):

- `variant="info"`: `--brand-subtle` / `--brand-light2` / viền trái `--brand` — ghi chú hướng dẫn, phạm vi dữ liệu.
- `variant="tip"`: `--surface-info` / `--border-info` / viền trái `--brand-strong` — tóm tắt TL;DR, khuyến nghị tích cực.
- `variant="warning"`: `--warm-bg` / `--warm-border` / viền trái `--warm-accent` — lưu ý cá thể hóa, ngưỡng theo dõi.
- `variant="danger"`: `--surface-danger` / `--border-danger` / viền trái `--text-danger` — dấu hiệu nguy hiểm cần gặp bác sĩ ngay.

### 6.3. Quy ước chuyển khẩu phần Việt Nam 1 chạm (1-Tap Serving Toggle)

Trên trang chi tiết thực phẩm (`src/pages/thuc-pham/[slug].astro`), khi thực phẩm có khẩu phần dân gian thực tế (`hasPracticalServing`, ví dụ `1 chén vừa (~150 g)`), đặt bộ chuyển 1 chạm ngay đầu bảng tóm tắt dinh dưỡng giữa **Khẩu phần thực tế** và **Theo 100 g**:

- Nút chuyển có `min-height: 44px`, đồng bộ `aria-pressed="true" | "false"`, không gây nhảy bố cục.
- Chạm 1 lần cập nhật tức thì chỉ số năng lượng, thanh tỷ lệ Đạm/Carb/Béo, chất xơ và các vi chất lâm sàng (`Natri`, `Kali`, `Phốt-pho`, `Purin`) với `tabular-nums`.
- Hoạt động độc lập, không phá vỡ `PortionCalculator` tùy chỉnh gram/khẩu phần bên dưới.

### 6.4. Hệ thống công cụ lâm sàng (`src/styles/tools.css`) & Thẻ kết quả 3 tầng

Các trang công cụ trong `src/pages/cong-cu/` dùng chung [`src/styles/tools.css`](./src/styles/tools.css) để đồng nhất trải nghiệm thân thiện với người bệnh trung niên và cao tuổi:

- **Ô nhập & nút điều khiển:** chiều cao tối thiểu `48px` (`min-height: 48px`), viền `var(--card-border)`, hậu tố đơn vị rõ ràng (`kg`, `cm`, `g`, `ml`), nhãn chữ `>= 0.9375rem` (`15px`), trạng thái `:focus-visible` nổi `3px` màu `--focus-ring`, có trạng thái trống/lỗi/đang tải điềm tĩnh.
- **Mẫu Thẻ kết quả lâm sàng 3 tầng (3-Tier Clinical Result Card):**
  1. **`.tool-result-hero` (Con số chính):** số liệu lớn dùng `tabular-nums` đi kèm huy hiệu trạng thái theo quy ước đèn giao thông (màu + `<Icon>` + nhãn tiếng Việt).
  2. **`.tool-result-meaning` (Ý nghĩa bằng tiếng Việt phổ thông):** giải thích ngắn gọn con số đó có nghĩa gì với người bệnh/người nhà, giải nghĩa từ viết tắt ở lần xuất hiện đầu tiên (BMI, GI, GL, BMR, TDEE, CKD).
  3. **`.tool-result-actions` (Bước tiếp theo an toàn & Miễn trừ):** nút hành động tiếp theo (`>= 44px`) kết hợp dòng miễn trừ y khoa điềm tĩnh (công cụ mang tính tham khảo giáo dục, không thay thế chẩn đoán hay chỉ định điều trị của bác sĩ).

### 6.5. Chế độ in A4 phát cho người bệnh (`@media print`)

Bài viết kiến thức (`ArticleLayout.astro`) và các khối tóm tắt lâm sàng hỗ trợ in giấy A4 dán tủ lạnh hoặc mang theo tái khám: ẩn toàn bộ thanh điều hướng, thanh công cụ, nút chia sẻ và footer tương tác; chuyển nền về trắng tinh, chữ đen rõ ràng, không cắt đôi khối cảnh báo (`break-inside: avoid`), và hiển thị chân trang nguồn trích dẫn.

---

## 7. Cổng kiểm duyệt Responsive, Chuyển động & Truy cập (WCAG)

1. **Khung hình kiểm tra bắt buộc:** `360px`, `390px`, `768px`, `1024px`, và `1280px+` ở cả chế độ Sáng, Tối và cỡ chữ `xl` (`130%`).
2. **Không tràn ngang (`0px` horizontal overflow):** kiểm tra trên mọi khung hình, đặc biệt bảng dinh dưỡng (`.table-scroll`), lưới thẻ (`minmax(min(..., 100%), 1fr)`), nhãn `.ui-badge` cho phép xuống dòng trên màn hình hẹp và thanh header di động (`360px`).
3. **Cỡ chữ tối thiểu cho người lớn tuổi:** mọi chữ chú thích/nhãn phụ đạt tối thiểu `0.8125rem` (`13px`), nội dung đọc và mô tả thẻ đạt `>= 0.9rem–1rem` và phóng to đồng bộ theo `var(--font-scale, 1)`.
4. **Vùng chạm tối thiểu `44×44px`:** mọi nút điều khiển tương tác (`#hamburger-btn`, `.font-scale-btn`, `.font-scale-cycle`, `#theme-toggle`, mục `.mobile-bottom-bar`, tab lọc, chip gợi ý, nút `<summary>`, liên kết danh sách).
5. **Tập trung bàn phím rõ ràng:** `:focus-visible` hiển thị viền nổi `3px` màu `--focus-ring`, thứ tự Tab tự nhiên, hỗ trợ `Escape` để đóng menu/dropdown và liên kết `.skip-link` bỏ qua đến `#main-content`.
6. **Tôn trọng giảm chuyển động:** quy tắc `@media (prefers-reduced-motion: reduce)` trong `src/styles/tokens.css` tắt cuộn mượt và rút gọn thời lượng animation/transition về `0.01ms`.
7. **Kỹ năng kiểm duyệt nội bộ cố định:** mọi thay đổi giao diện mới trong kho mã phải tuân thủ [`giao-dien-y-khoa`](./.agents/skills/giao-dien-y-khoa/SKILL.md).
