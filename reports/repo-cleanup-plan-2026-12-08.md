# Kế hoạch dọn dẹp kho mã nguồn Dinh dưỡng Việt (2026-12-08)

Tài liệu này tổng hợp hiện trạng phân nhánh Git, các tệp tạm ngoài vùng theo dõi, cơ sở dữ liệu SQLite dư thừa, mã nguồn chết đã xóa và lộ trình bật kiểm tra TypeScript (`noCheck: false`) cho dự án **Dinh dưỡng Việt** (Astro 7.3.2).

---

## 1. Mã nguồn chết đã xác minh 0 tham chiếu & đã xóa

Trước khi xóa, đã kiểm tra toàn bộ `src/`, `scripts/` và `public/` bằng `Select-String`:

| Tệp đã xóa | Kết quả kiểm tra tham chiếu | Ghi chú |
| --- | --- | --- |
| `src/lib/vietnam-nutrition.ts` | 0 tham chiếu | Tệp helper cũ không còn được import |
| `src/components/Favorites.ts` | 0 tham chiếu ngoài chính tệp | `FAVORITES_KEY` hiện được quản lý độc lập trong `src/lib/user-store.ts` |
| `src/components/NutrientStats.astro` | 0 tham chiếu | Component thống kê cũ không còn sử dụng |
| `src/components/NutritionTable.astro` | 0 tham chiếu | Component bảng cũ không còn sử dụng |
| `public/vn-crossref.json` | 0 tham chiếu ở đường dẫn gốc | Toàn bộ mã nguồn và script (`src/pages/thuc-pham/[slug].astro`, `scripts/build-search-index.py`, `scripts/check-data-consistency.mjs`, `scripts/check-food-data.mjs`) đã dùng `public/api/vn-crossref.json` (đã giữ nguyên `public/api/vn-crossref.json`) |

---

## 2. Phân loại nhánh Git cục bộ (170 nhánh)

Tại thời điểm kiểm tra trên nhánh tích hợp `codex/ui-accessibility-roadmap` (commit `bafdc55`):

- **Tổng số nhánh cục bộ:** 170 nhánh
- **Đã merge vào `codex/ui-accessibility-roadmap`:** 169 nhánh
- **Chưa merge vào `codex/ui-accessibility-roadmap`:** 1 nhánh (`content/p0-rewrite`)
- **So sánh `codex/ui-accessibility-roadmap` với `master`:** `codex/ui-accessibility-roadmap` đang đi trước `master` 558 commit (0 commit tụt hậu).

### 2.1. Nhóm nhánh cần GIỮ LẠI (Không xóa)

| Nhóm / Tên nhánh | Trạng thái | Lý do giữ lại |
| --- | --- | --- |
| `master` | Đã merge vào `codex/ui-accessibility-roadmap` (tụt 558 commit) | Nhánh sản xuất gốc; cần fast-forward hoặc merge từ `codex/ui-accessibility-roadmap` trước khi deploy |
| `codex/ui-accessibility-roadmap` | HEAD tích hợp hiện tại (`bafdc55`) | Nhánh tích hợp chính chứa toàn bộ cải tiến UI/accessibility và dữ liệu |
| `content/p0-rewrite` | **Chưa merge** (đi trước 8 commit, HEAD `60e1849`) | Chứa bản viết lại nội dung P0 và bản vá y khoa mới nhất; cần review/merge trước khi dọn |
| `content/p0-new-19` (nếu tạo/tồn tại sau thời điểm kiểm kê) | Nhánh nội dung P0 mới | Giữ nguyên nếu đang phát triển nội dung P0 |
| `swarm-*` (4 nhánh worktree đang hoạt động: `swarm-next-hygiene-deploy-7817cffe`, `swarm-next-tools-tests-d2ce1bbc`, `swarm-p0-new-batch1-a56f7e4a`, `swarm-p0-new-batch2-4506757b`) | Đang gắn với `git worktree` | Chỉ xóa sau khi đã merge kết quả và chạy `git worktree remove` |

### 2.2. Nhóm nhánh đã merge vào `codex/ui-accessibility-roadmap` (Có thể dọn dẹp)

Tổng cộng ~162 nhánh lịch sử đã merge hoàn toàn vào `codex/ui-accessibility-roadmap`:

| Tiền tố nhóm | Số lượng | Ví dụ / Mô tả |
| --- | ---: | --- |
| `tool-*` | 97 | Nhánh từng giai đoạn công cụ (`*-spec-v1`, `*-implement-v1`, `*-qa-polish-v1`, `*-final-review-v1`, `*-safety-patch-v1`) |
| `tools-core-status-v*` | 35 | `tools-core-status-v1` đến `tools-core-status-v35` |
| `clinical-*` | 9 | `clinical-p0-02-safety-patch-v1` .. `clinical-p0-09-safety-patch-v1`, `clinical-high-risk-triage-v1` |
| `post-*` | 5 | `post-data-qa-6014-v1`, `post-needs-qa-polish-complete-v1`, `post-needs-spec-complete-v1`, `post-p0-clinical-high-risk-complete-v1`, `post-tools-core-stable-v1` |
| `food-*` / `fooddata-*` | 6 | `food-quality-notes-v1`, `food-source-*`, `fooddata-normalize-v1`, `fooddata-rice-alias-v2` |
| `data-*` | 3 | `data-pipeline-deterministic-v1`, `data-qa-6014-v1`, `data-qa-olive-metadata-followup-v1` |
| `needs-*` / `nutrition-*` | 4 | `needs-qa-polish-triage-v1`, `needs-spec-triage-v1`, `nutrition-goal-*` |
| Khác (`cleanup-*`, `stub-*`, `search-*`, `local-*`, `codex`, `content`) | 6 | Các nhánh phân loại/dọn dẹp cũ đã hợp nhất |

---

## 3. Kiểm kê tệp tạm ở thư mục gốc & SQLite dư thừa

### 3.1. Tệp log/tạm và script ad-hoc ở thư mục gốc (`D:\brainos\apps\dinh-duong-viet`)

Các tệp này đã được liệt kê trong `.gitignore` (`*.log`, `*.err`, `*.txt`, `_*mjs`) nên không nằm trong Git, nhưng chiếm dung lượng ổ đĩa tại thư mục làm việc chính:

- **Tổng số lượng khớp mẫu `*.log`, `*.txt`, `*.err`, `_*mjs`:** 232 tệp
- **Tổng dung lượng:** ~40.71 MB
- **Phân nhóm tiêu biểu:**
  - Nhật ký build/preview của các phiên trước: `.codex-build-*.log`, `.codex-preview-*.log`, `build-*.log`, `tmp-build-*.log`, `tmp-preview-*.log`, `predeploy-build*.log`, `stdout.txt`, `stderr.txt`
  - Nhật ký QA/audit: `qa-*.txt`, `tmp-qa*.log`, `audit-latest.txt`, `site-audit.txt`, `tq-out.txt`
  - Tệp liệt kê slug tạm: `all_food_slugs*.txt`, `recipes_slugs_*.txt`, `foods_*.txt`
  - 13 script Node ad-hoc (`_*.mjs`): `_add-notes.mjs`, `_add-sitemap.mjs`, `_check-fix.mjs`, `_check-foodids.mjs`, `_check-recipes.mjs`, `_check-scripts.mjs`, `_final-audit.mjs`, `_find-homepage-ids.mjs`, `_find-ids.mjs`, `_fix-check.mjs`, `_fix-note-2.mjs`, `_fix-note-icon.mjs`, `_tool-check.mjs`

### 3.2. Cơ sở dữ liệu SQLite trong `data/nutrition/`

| Tệp | Kích thước | Trạng thái |
| --- | ---: | --- |
| `data/nutrition/nutrition_final_with_core.sqlite` | 9,940,992 bytes (~9.94 MB) | **Đang dùng chính thức** (`scripts/export_vietnam_json.py:9`) |
| `data/nutrition/nutrition_final.sqlite` | 9,809,920 bytes (~9.81 MB) | Bản sao cũ hơn; không còn script nào đọc trực tiếp |

---

## 4. Lệnh PowerShell 5.1 dọn dẹp / lưu trữ an toàn (Copy-Paste)

> **Lưu ý:** Luôn chạy bước xem trước (`-WhatIf` hoặc in danh sách) trước khi xóa hoặc di chuyển. Không dùng `&&` hoặc `||` trong Windows PowerShell 5.1.

### 4.1. Lưu trữ & dọn các tệp log/script tạm ở thư mục gốc (chạy tại `D:\brainos\apps\dinh-duong-viet`)

```powershell
# Bước 1: Xem trước danh sách tệp sẽ dọn (an toàn, không sửa đổi)
$junk = Get-ChildItem -Path . -File | Where-Object { $_.Name -match '\.(log|txt|err)$|^_.*\.mjs$' }
Write-Host "Tim thay $($junk.Count) tep, tong $([math]::Round(($junk | Measure-Object Length -Sum).Sum / 1MB, 2)) MB"
$junk | Select-Object Name, Length | Format-Table -AutoSize

# Bước 2 (Tùy chọn A - Lưu trữ nén trước khi xóa):
$archiveDir = ".\.archive-cleanup-2026-12-08"
New-Item -ItemType Directory -Path $archiveDir -Force | Out-Null
Compress-Archive -Path $junk.FullName -DestinationPath "$archiveDir\root-logs-scripts-2026-12-08.zip" -Force
if ($?) { $junk | Remove-Item -WhatIf } # Bỏ -WhatIf sau khi đã kiểm tra file zip

# Bước 2 (Tùy chọn B - Xóa trực tiếp sau khi đã kiểm tra danh sách ở Bước 1):
# $junk | Remove-Item -WhatIf
```

### 4.2. Lưu trữ `data/nutrition/nutrition_final.sqlite` (không xóa ngay)

```powershell
# Kiểm tra lại script không còn tham chiếu nutrition_final.sqlite (chỉ dùng nutrition_final_with_core.sqlite)
Select-String -Path scripts\* -Pattern "nutrition_final\.sqlite"

# Di chuyển vào thư mục lưu trữ cục bộ (ngoài Git hoặc trước khi tạo commit dọn data)
New-Item -ItemType Directory -Path ".\.archive-cleanup-2026-12-08" -Force | Out-Null
Move-Item -Path ".\data\nutrition\nutrition_final.sqlite" -Destination ".\.archive-cleanup-2026-12-08\nutrition_final.sqlite" -WhatIf
# Bỏ -WhatIf để thực thi
```

### 4.3. Dọn các nhánh Git cục bộ đã merge vào `codex/ui-accessibility-roadmap`

```powershell
# Bảo vệ tuyệt đối các nhánh chính, nhánh chưa merge và worktree đang mở
$protected = @(
  'master',
  'main',
  'codex/ui-accessibility-roadmap',
  'content/p0-rewrite',
  'content/p0-new-19'
)

$candidates = git branch --merged codex/ui-accessibility-roadmap --format='%(refname:short)' | Where-Object {
  ($_ -notin $protected) -and ($_ -notmatch '^swarm-')
}

Write-Host "So nhanh da merge co the xoa: $($candidates.Count)"
$candidates

# Chạy thử (dry-run):
# $candidates | ForEach-Object { Write-Output "git branch -d $_" }

# Thực thi xóa an toàn (-d chỉ xóa nếu đã merge):
# $candidates | ForEach-Object { git branch -d $_ }
```

---

## 5. Lộ trình bật `noCheck: false` trong `tsconfig.json` (PR riêng sau này)

### 5.1. Hiện trạng `tsconfig.json`

`tsconfig.json` hiện tại kế thừa `astro/tsconfigs/strict`, nhưng đang tắt kiểm tra kiểu toàn phần:

```json
{
  "extends": "astro/tsconfigs/strict",
  "compilerOptions": {
    "baseUrl": ".",
    "strict": false,
    "noCheck": true,
    "noImplicitAny": false,
    "strictNullChecks": false,
    "noUnusedLocals": false,
    "paths": { "@/*": ["src/*"] }
  }
}
```

Khi chạy thử `tsc --noEmit --noCheck false --target ES2022 --lib ES2022,DOM,DOM.Iterable --module ESNext --moduleResolution bundler --skipLibCheck`, ghi nhận các lỗi hiện hữu:

1. **`src/data/foods-extra20.ts` (dòng 6 và 24):** `error TS2741: Property 'note' is missing in type ... but required in type 'Food'` — kiểu `Food` trong `src/data/nutrition.ts:78` đang khai báo `note: string` bắt buộc, nhưng 2 bản ghi gạo lứt USDA trong `foods-extra20.ts` thiếu trường `note`.
2. **`src/data/disease-hubs.ts:3` và `src/data/navigation.ts:2`:** `error TS2307: Cannot find module '../components/ui/Icon.astro'` khi chưa sinh `.astro/types.d.ts` bằng `astro sync`.

### 5.2. Các bước thực hiện an toàn trong PR tiếp theo

1. **Sinh metadata kiểu của Astro:** Chạy `npx astro sync` (hoặc `npx astro check`) để tạo `.astro/types.d.ts`, giúp TypeScript nhận diện các import `*.astro` (như `Icon.astro`).
2. **Sửa lỗi kiểu dữ liệu `Food`:** Bổ sung `note` cho 2 mục trong `src/data/foods-extra20.ts` (hoặc chuyển `note?: string` thành tùy chọn trong `src/data/nutrition.ts` nếu phù hợp với toàn bộ pipeline dữ liệu).
3. **Bật kiểm tra kiểu cơ bản trong `tsconfig.json`:** Xóa `"noCheck": true` (hoặc đặt `"noCheck": false`), **giữ nguyên** `"strict": false`, `"noImplicitAny": false`, `"strictNullChecks": false`, `"noUnusedLocals": false` ở bước đầu để giảm nhiễu.
4. **Kiểm tra toàn bộ `.astro` và `.ts`:** Chạy:
   ```powershell
   npx astro check; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
   npx tsc --noEmit; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
   ```
   Xử lý mọi lỗi phát sinh trong template `.astro` mà `tsc` thuần không kiểm tra.
5. **Khóa hồi quy & siết chặt dần:** Thêm script `"typecheck": "astro check && tsc --noEmit"` vào `package.json`, chạy trong quy trình QA, sau đó bật dần `strictNullChecks: true`, `noImplicitAny: true` và cuối cùng `strict: true` qua từng PR nhỏ.
