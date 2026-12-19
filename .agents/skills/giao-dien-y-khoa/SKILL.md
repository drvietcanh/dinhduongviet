---
name: giao-dien-y-khoa
description: Quy chuẩn thiết kế, lập trình và kiểm duyệt giao diện "Giấy ấm y khoa" cho dự án Dinh dưỡng Việt — bắt buộc dùng khi tạo mới, sửa đổi hoặc đánh giá bất kỳ trang, thành phần, công cụ hay bảng dinh dưỡng nào trong repo.
---

# Giao diện y khoa — "Giấy ấm y khoa" (Dinh dưỡng Việt)

Kỹ năng nội bộ cố định của dự án **Dinh dưỡng Việt**. Mọi thay đổi UI/CSS/component trên repo này phải tuân thủ bộ quy chuẩn dưới đây cùng với [`DESIGN.md`](../../../DESIGN.md) và [`src/styles/tokens.css`](../../../src/styles/tokens.css).

## 1. Hệ thống token "Giấy ấm y khoa" (Sáng & Tối)

- **Nguồn chân lý duy nhất:** đọc và dùng biến CSS từ `src/styles/tokens.css`. **Không viết mã màu hex cứng (`#...`)** và **không viết `style="..."` nội tuyến** cho màu sắc hay bố cục trong file `.astro`.
- **Phân tầng bề mặt rõ ràng, điềm tĩnh:**
  - Nền trang Light `#f6f8f5` (`--bg`), Dark `#0e1614` (`--bg`).
  - Thẻ nội dung `--card` nổi nhẹ bằng viền mảnh `1px solid var(--card-border)` và `--shadow-sm`; tuyệt đối **không lồng thẻ trong thẻ (double-box)**, không dùng gradient tím/xanh chói kiểu AI-slop, không dùng bóng đổ nặng hay glassmorphism.
- **Ba mức màu ngữ nghĩa lâm sàng (tự động đổi Sáng/Tối):**
  - Tích cực / Thông tin chuẩn: `--surface-info`, `--border-info`, `--text-info`, `--brand`, `--brand-light`, `--brand-light2`, `--brand-subtle`.
  - Thận trọng / Cá thể hóa: `--warm-bg`, `--warm-border`, `--warm-text`, `--warm-accent`.
  - Cảnh báo đỏ (Red flags): `--surface-danger`, `--border-danger`, `--text-danger`.
- **Ngôn ngữ & an toàn y khoa:** tiếng Việt phổ thông, giải thích chữ viết tắt ở lần xuất hiện đầu tiên (`BMI`, `GI`, `GL`, `CKD`, `DASH`, `TDEE`); giữ giọng điệu điềm tĩnh, không bao giờ ngụ ý công cụ thay thế chẩn đoán hay chỉ định của bác sĩ; không đặt dữ liệu định danh bệnh nhân trong fixture hay ảnh mẫu.

## 2. Cỡ chữ người cao tuổi (`A / A+ / A++`) & Độ chính xác số liệu

- **Hợp đồng `data-font-scale` trên `<html>`:**
  - `md` → `--font-scale: 1` (`100%`, nhãn `A` / `Vừa`)
  - `lg` → `--font-scale: 1.15` (`115%`, nhãn `A+` / `Lớn`)
  - `xl` → `--font-scale: 1.3` (`130%`, nhãn `A++` / `Rất lớn`)
  - Lưu ở `localStorage` (`ddv-font-scale`, cùng `ddv-theme`), khởi tạo inline trong `<head>` để **0 FOUC** và đồng bộ qua `data-font-scale-set` / `data-font-scale-action` trong `src/scripts/base-layout.ts`.
- **Quy tắc giãn chữ không phóng đúp & không tràn:**
  - Nội dung đọc dùng `calc(Xrem * var(--font-scale, 1))` để phóng to đúng 1 lần theo gốc `rem`.
  - Thanh điều hướng `.top-bar` và `.mobile-bottom-bar` giữ cố định `1rem` để không vỡ ở `360px` khi bật `xl` (`130%`).
  - **Không dùng cỡ chữ dưới `13px` (`0.8125rem`)** ở bất kỳ nhãn, badge hay chú thích nào; chữ nội dung chính tối thiểu `0.9375rem–1.0625rem`.
- **Số liệu thẳng cột (`tabular-nums`):** luôn bật `font-variant-numeric: tabular-nums` (hoặc class `.tabular-nums`) cho calo, macro, vi chất, chỉ số GI/GL, BMI, số lượng bài/công cụ và bảng dinh dưỡng.
- **Phông tiếng Việt chuẩn:** chỉ dùng `'Inter', 'Noto Sans', system-ui, sans-serif` (tự lưu trữ qua `src/components/Fonts.astro`); cân bằng dòng tiêu đề bằng `text-wrap: balance`.

## 3. Kỷ luật Zero-Emoji & Biểu tượng `<Icon>`

- **Tuyệt đối không dùng emoji trang trí** trong tiêu đề, thẻ lọc, nhóm FAQ, nút bấm, trạng thái trống, huy hiệu trạng thái, `Callout`, `HealthAlert`, `VNHealthScore` hoặc kết quả công cụ.
- Chỉ dùng `<Icon name="..." />` từ `src/components/ui/Icon.astro` (`stroke-width="1.8"`, `viewBox="0 0 24 24"`) và xác minh mọi `name` có tồn tại trong `src/components/ui/icon-names.ts`.
- Với HTML sinh động phía client (JS), ưu tiên nhãn chữ rõ ràng hoặc SVG nội tuyến cùng nét `1.8px` có `aria-hidden="true"`.
- Mọi nút chỉ có biểu tượng hoặc nhãn viết tắt bắt buộc có `aria-label` tiếng Việt rõ ràng; biểu tượng bên trong đặt `aria-hidden="true"`.

## 4. Mẫu thành phần lâm sàng chuẩn của Dinh dưỡng Việt

1. **Đèn giao thông truy cập (không chỉ dựa vào màu):** luôn hiển thị đủ **Màu token + `<Icon>` + Nhãn tiếng Việt** (`Thấp`/`Đạt`, `Trung bình`/`Thận trọng`, `Cao`/`Rất cao`/`Cảnh báo`, `Chưa có dữ liệu`). Không bao giờ suy đoán giá trị chưa đo (ví dụ: không suy diễn purin từ đạm).
2. **`Callout.astro` (4 biến thể `info`, `tip`, `warning`, `danger`):** dùng để hiển thị TL;DR, ghi chú phạm vi, lưu ý cá thể hóa và dấu hiệu cần đi khám ngay.
3. **Chuyển khẩu phần 1 chạm (`thuc-pham/[slug].astro`):** khi có khẩu phần dân gian (`1 chén vừa`, `1 quả`, v.v.), cho phép đổi tức thì giữa khẩu phần thực tế và `100 g` với `aria-pressed`, `>= 44px`, `tabular-nums`, giữ `PortionCalculator` hoạt động bình thường.
4. **Công cụ lâm sàng (`src/styles/tools.css`):**
   - Ô nhập/chọn/nút `min-height: 48px`, đơn vị rõ (`kg`, `cm`, `g`, `ml`), bảo toàn 100% DOM IDs, `localStorage` keys (`ddv_*`) và query params hiện có.
   - Kết quả trình bày theo **Thẻ 3 tầng**: `.tool-result-hero` (số liệu lớn `tabular-nums` + trạng thái) → `.tool-result-meaning` (giải thích tiếng Việt dễ hiểu) → `.tool-result-actions` (hành động an toàn + miễn trừ y khoa).
5. **Chế độ in A4 phát cho người bệnh (`@media print`):** ẩn chrome điều hướng/footer/nút tương tác, nền trắng chữ đen độ tương phản cao, `break-inside: avoid` cho khối cảnh báo và bảng ngắn, giữ lại chân trang nguồn.

## 5. Chuẩn WCAG, Vùng chạm & Chống tràn ngang

- **Vùng chạm tối thiểu `44×44px`** cho mọi nút, tab lọc, chip, `<summary>`, nút phân trang và liên kết danh sách.
- **Độ tương phản:** chữ chính `--ink` đạt WCAG AAA; chữ phụ `--ink-secondary`, nhãn nút và thương hiệu `--brand` đạt tối thiểu WCAG AA+ ở cả hai chế độ Sáng và Tối.
- **Bàn phím & Chuyển động:**
  - Mọi phần tử tương tác có `:focus-visible { outline: 3px solid var(--focus-ring); outline-offset: 2px; }`.
  - Hỗ trợ `Escape` đóng dropdown/drawer, thứ tự Tab tự nhiên, liên kết `.skip-link` đến `#main-content`.
  - Chuyển động tiết chế, luôn tôn trọng `@media (prefers-reduced-motion: reduce)` (tắt animation/transition/smooth-scroll).
- **Chống tràn ngang (`0px` horizontal overflow):**
  - Mọi lưới thẻ dùng `minmax(min(<width>, 100%), 1fr)` và đặt `min-width: 0` trên phần tử con trong grid/flex.
  - Bọc mọi `<table>` trong `.table-scroll` (`overflow-x: auto`).
  - Cho phép `.ui-badge`, pill lọc và nút dài xuống dòng (`white-space: normal; max-width: 100%`) để chịu được `360px` ở mức chữ `xl` (`130%`).

## 6. Cổng kiểm duyệt bắt buộc trước khi hoàn tất

### Bước A — Cổng tự động (Windows PowerShell 5.1, không dùng `&&` hay `||`)
1. `npm run typecheck` — bắt buộc `0 errors, 0 warnings, 0 hints` (Astro check + strict `tsc`).
2. `npm run test:tools` — PASS toàn bộ unit test công cụ (nếu có chạm vào công cụ hoặc logic tính toán).
3. `npm run build:astro` (hoặc `npm run build` khi cần làm mới API/search) — build sạch không lỗi.
4. `npm run qa` — PASS toàn bộ kiểm tra bài viết, liên kết nội bộ, điều hướng, sitemap và ngân sách dung lượng HTML (`dist/index.html`, `dist/mon-an/index.html`, `dist/thuc-pham/index.html`, 6 công cụ `< 250 KB`).

### Bước B — Checklist kiểm tra trực quan Playwright trên `dist/`
Khởi chạy preview tĩnh của `dist/` và kiểm tra các tuyến chịu ảnh hưởng trên trình duyệt thật (Chromium) qua ma trận:
- **Khung hình:** `360×800`, `390×844`, `768×1024`, `1280×800`.
- **Trạng thái:** Light (`#f6f8f5`) + Dark (`#0e1614`) + `data-font-scale="xl"` (`130%`, đặc biệt trên `360px`/`390px`) + `@media print` A4 (với trang bài viết/tài liệu phát).
- **Tiêu chí đạt (PASS):**
  - `0` lỗi console, `0` pageerror, `0` request thất bại.
  - `0px` tràn ngang (`document.documentElement.scrollWidth <= window.innerWidth`) ở mọi tổ hợp khung hình × `xl`.
  - `0` nút/chip/tab tương tác có chiều rộng hoặc chiều cao nhỏ hơn `44px`.
  - `0` FOUC khi tải lại trang ở trạng thái `ddv-theme="dark"` và `ddv-font-scale="xl"`.
  - Mở và xem trực tiếp ảnh chụp màn hình trước khi xác nhận hoàn tất; dừng máy chủ preview và kiểm tra `git status` sạch sẽ.
