# Danh sách kiểm tra sẵn sàng triển khai Dinh dưỡng Việt (2026-12-08)

Tài liệu này hướng dẫn cấu hình build Cloudflare Pages, quy trình hợp nhất và đẩy nhánh Git, kiểm tra chuyển hướng 301, xác minh Service Worker `ddv-v6` và nộp sitemap lên Google Search Console cho **Dinh dưỡng Việt** (`https://dinh-duong-viet.pages.dev`).

---

## 1. Cấu hình Build trên Cloudflare Pages

Theo `package.json`, `astro.config.mjs` và `scripts/build-data-all.mjs`:

| Thiết lập Cloudflare Pages | Giá trị | Ghi chú |
| --- | --- | --- |
| **Framework preset** | `Astro` | Astro `^7.3.2`, `output: "static"` |
| **Build command** | `npm run build` | Chạy `npm run data:all` (`scripts/build-data-all.mjs`), sinh `public/_redirects`, xuất JSON từ SQLite qua Python, build `public/api/*.json` và chạy `astro build` |
| **Build output directory** | `dist` | Thư mục đầu ra tĩnh mặc định của Astro |
| **Root directory** | `/` (mặc định) | — |
| **Node.js / Python** | Node 20+ & Python 3 | `scripts/run-python.mjs` cần Python 3 cho `data:vietnam`, `data:foods-full`, `data:search` (Cloudflare Pages v2 build image đã có sẵn Python 3) |
| **Production branch** | `master` (hoặc `codex/ui-accessibility-roadmap` nếu chưa merge về `master`) | Nên giữ `master` là nhánh production và fast-forward/merge trước khi đẩy |

> **Lưu ý về `npm run build` vs `npm run build:astro`:** `npm run build` chạy đầy đủ pipeline `data:all` (mất thêm thời gian chạy Python và 2 lượt `astro build` để đồng bộ `public/api/*` vào `dist/`). Nếu muốn kiểm tra nhanh cục bộ mà không tái tạo dữ liệu, dùng `npm run build:astro`, nhưng trên CI/Cloudflare Pages nên dùng `npm run build` để đảm bảo `public/_redirects` và `dist/api/*` luôn khớp mã nguồn mới nhất.

---

## 2. Các bước hợp nhất nhánh & `git push` (PowerShell 5.1)

Trước khi triển khai lên production (`origin`: `https://github.com/drvietcanh/dinhduongviet.git`):

```powershell
# 1. Đảm bảo đang ở nhánh tích hợp và làm việc trên thư mục sạch
git status -sb
git checkout codex/ui-accessibility-roadmap; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

# 2. (Nếu cần đưa content/p0-rewrite vào trước khi deploy)
# git merge --no-ff content/p0-rewrite; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

# 3. Chạy build & bộ kiểm tra QA trước khi đẩy
npm run build; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
npm run qa; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
npm run qa:data-consistency; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

# 4. Cập nhật nhánh master từ codex/ui-accessibility-roadmap
git checkout master; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
git merge --ff-only codex/ui-accessibility-roadmap; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

# 5. Đẩy lên remote origin (kích hoạt Cloudflare Pages deploy)
git push origin master; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
```

---

## 3. Kiểm tra 10 URL chuyển hướng 301 mẫu từ `public/_redirects`

Các quy tắc chuyển hướng được sinh tự động từ `src/data/redirects.mjs` vào `public/_redirects` (tổng 124 quy tắc 301). Sau khi deploy xong, kiểm tra 10 URL mẫu đại diện cho nhóm hub, công cụ có query/hash, bài viết "Đừng tin ngay" và món ăn/bệnh lý:

| # | URL cũ (Request) | Đích kỳ vọng (`Location`, HTTP `301`) |
| --- | --- | --- |
| 1 | `/ban-do-benh` | `/theo-benh#tat-ca` |
| 2 | `/thong-ke` | `/cong-cu/nhat-ky?tab=week` |
| 3 | `/cong-cu/muc-tieu-can-nang` | `/cong-cu/muc-tieu-dinh-duong` |
| 4 | `/cong-cu/tinh-nang-luong` | `/cong-cu/muc-tieu-dinh-duong?tab=energy` |
| 5 | `/cong-cu/tinh-macro` | `/cong-cu/muc-tieu-dinh-duong?tab=macro` |
| 6 | `/cong-cu/khau-phan-viet-clinical` | `/cong-cu/danh-gia-bua-an` |
| 7 | `/kien-thuc-dinh-duong/dung-tin-ngay-trai-cay-thay-com` | `/dung-tin-ngay/dung-tin-ngay-trai-cay-thay-com` |
| 8 | `/mon-an/khoai-lang-luoc-mon-an` | `/mon-an/khoai-lang-luoc` |
| 9 | `/kien-thuc-dinh-duong/dinh-duong-benh-gout-axit-uric` | `/kien-thuc-dinh-duong/gout` |
| 10 | `/kien-thuc-dinh-duong/tieu-duong-thai-ky-an-uong-theo-doi-duong-huyet` | `/kien-thuc-dinh-duong/tieu-duong-thai-ky-gestational` |

### Lệnh kiểm tra bằng PowerShell 5.1 (`Invoke-WebRequest`)

```powershell
$base = "https://dinh-duong-viet.pages.dev"
$paths = @(
  "/ban-do-benh",
  "/thong-ke",
  "/cong-cu/muc-tieu-can-nang",
  "/cong-cu/tinh-nang-luong",
  "/cong-cu/tinh-macro",
  "/cong-cu/khau-phan-viet-clinical",
  "/kien-thuc-dinh-duong/dung-tin-ngay-trai-cay-thay-com",
  "/mon-an/khoai-lang-luoc-mon-an",
  "/kien-thuc-dinh-duong/dinh-duong-benh-gout-axit-uric",
  "/kien-thuc-dinh-duong/tieu-duong-thai-ky-an-uong-theo-doi-duong-huyet"
)
foreach ($p in $paths) {
  try {
    $r = Invoke-WebRequest -Uri "$base$p" -Method Head -MaximumRedirection 0 -ErrorAction Stop
    Write-Output "$p -> $($r.StatusCode) $($r.Headers['Location'])"
  } catch {
    $resp = $_.Exception.Response
    if ($resp) {
      Write-Output "$p -> $([int]$resp.StatusCode) $($resp.Headers['Location'])"
    } else {
      Write-Output "$p -> ERROR: $($_.Exception.Message)"
    }
  }
}
```

### Lệnh kiểm tra nhanh bằng `curl.exe -I`

```powershell
curl.exe -s -I "https://dinh-duong-viet.pages.dev/cong-cu/tinh-nang-luong" | Select-String -Pattern "^HTTP/|^location:"
```

---

## 4. Xác minh Service Worker PWA (`ddv-v6`) & làm mới cache

`public/sw.js` sử dụng `const CACHE = "ddv-v6"`, `self.skipWaiting()` khi cài đặt, và trong sự kiện `activate` sẽ xóa mọi cache cũ có tên khác `"ddv-v6"`, sau đó gọi `self.clients.claim()`. Ngoài ra `sw.js` tự động đọc HTML của `PRECACHE_PAGES` để cache các file `/_astro/*.css|js` mới theo hash build.

Các bước kiểm tra sau khi deploy:

1. Kiểm tra tệp `sw.js` trên production trả về HTTP `200` và chứa `ddv-v6`:
   ```powershell
   (Invoke-WebRequest -Uri "https://dinh-duong-viet.pages.dev/sw.js" -UseBasicParsing).Content | Select-String "ddv-v6"
   ```
2. Mở `https://dinh-duong-viet.pages.dev` trong Chrome/Edge DevTools -> tab **Application**:
   - **Service Workers:** Xác nhận `/sw.js` ở trạng thái `activated and is running` (được đăng ký từ `src/layouts/BaseLayout.astro`).
   - **Cache Storage:** Xác nhận tồn tại cache `ddv-v6` và các cache phiên bản cũ (`ddv-v5` trở về trước) đã bị xóa tự động.
   - **Offline check:** Bật chế độ **Offline** trong DevTools và tải lại `/`, `/thuc-pham`, `/cong-cu/nhat-ky`, kiểm tra trang hiển thị bình thường từ cache; thử một URL không có trong cache để xác nhận fallback `/offline/`.

---

## 5. Nộp `sitemap-index.xml` lên Google Search Console

`astro.config.mjs` cấu hình `site: "https://dinh-duong-viet.pages.dev"` và tích hợp `@astrojs/sitemap` (tự động lọc bỏ các đường dẫn trong `SITEMAP_EXCLUDED_PATHS`). Sau build, Astro xuất `dist/sitemap-index.xml` và `dist/sitemap-0.xml`.

1. **Xác minh sitemap trên production:**
   ```powershell
   Invoke-WebRequest -Uri "https://dinh-duong-viet.pages.dev/sitemap-index.xml" -UseBasicParsing | Select-Object StatusCode, Content
   ```
2. **Nộp trong Google Search Console:**
   - Truy cập Google Search Console và chọn property `https://dinh-duong-viet.pages.dev/`.
   - Vào mục **Sitemaps** (Sơ đồ trang web) ở thanh điều hướng bên trái.
   - Tại ô **Add a new sitemap**, nhập `sitemap-index.xml` và nhấn **Submit**.
   - Kiểm tra trạng thái hiển thị **Success** và số lượng URL được phát hiện từ `sitemap-0.xml` khớp với số trang hợp lệ.
   - Dùng **URL Inspection** kiểm tra 1–2 URL mới (ví dụ `/thuc-pham`, `/dung-tin-ngay/dung-tin-ngay-trai-cay-thay-com`) và nhấn **Request Indexing** nếu cần cập nhật chỉ mục sớm.


---

## 6. Kết quả xác minh Playwright E2E trên `dist/` (2026-12-08)

- **Phạm vi kiểm thử:** Bản build tĩnh `dist/` (1.935 trang) trên Desktop (`1280x800`, Light & Dark) và Mobile (`390x844`, Light & Dark).
- **Lỗi console / pageerror / tràn ngang:** `0` console error, `0` page error, `0` horizontal overflow trên mọi trang kiểm thử.
- **Chi tiết 4 luồng E2E:**
  1. **Điều hướng 5 nhóm + Mega-menu 13 hub + Mobile bottom bar:** Desktop ghi nhận `5` nhóm điều hướng, `.nav-mega-menu` chứa `14` liên kết (`13` hub + `1` liên kết xem tất cả trong `5` cột `.nav-mega-grid`), chuyển đổi `data-theme="dark"` hoạt động; Mobile ghi nhận thanh điều hướng dưới `.mobile-bottom-bar` hiển thị dạng `grid` với `4` mục.
  2. **Công cụ lâm sàng tách module thuần (`src/lib/`):**
     - `/cong-cu/bmi` (`bmi-calculator.ts` + `#vong-eo`): `68 kg / 170 cm` -> `23.5`; vòng eo `88 cm / 170 cm` -> `Tỷ lệ: 0.52`.
     - `/cong-cu/sang-loc-suy-dinh-duong` (`malnutrition-screening.ts`): `72 tuổi, 165 cm, 50 kg (trước 56 kg)` -> hiển thị kết quả sàng lọc đầy đủ.
     - `/cong-cu/tinh-chat-xo` (`fiber-sugar-calculators.ts`): chọn thực phẩm đầu tiên -> tổng chất xơ cập nhật `5.4 g`.
     - `/cong-cu/duong-do-uong#duong-tu-do` (`fiber-sugar-calculators.ts`): `2000 kcal`, `30 g đường tự do` -> `Dưới ngưỡng 10% năng lượng/ngày`.
  3. **Mục tiêu dinh dưỡng -> Nhật ký tuần -> Xuất JSON:** `/cong-cu/muc-tieu-dinh-duong` lưu hồ sơ thành công (`"Đã lưu hồ sơ và mục tiêu 2158 kcal/ngày vào bộ nhớ trình duyệt."`), `/cong-cu/nhat-ky?tab=week` mở tab tuần (`#mt-panel-week` hiển thị), `/du-lieu-cua-toi` xuất tệp JSON hợp lệ (`4` khóa dữ liệu).
  4. **Thực đơn tuần bền vững -> Danh sách đi chợ:** `/cong-cu/lap-thuc-don-tuan` tạo thực đơn tuần (`1912` ký tự) và giữ nguyên sau `page.reload()` (`1912` ký tự); `/cong-cu/danh-sach-di-cho` tải từ thực đơn tuần thành công (`1399` ký tự).
