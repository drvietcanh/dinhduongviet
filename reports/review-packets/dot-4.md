# Hồ sơ kiểm duyệt chuyên môn — Đợt 4 (10 bài viết)

**Người duyệt:** BSCKII Đỗ Việt Cảnh  
**Phạm vi:** 10 bài viết thực đơn nền và chủ đề dinh dưỡng lâm sàng/cộng đồng cốt lõi trên **Dinh dưỡng Việt**  
**Trạng thái đề xuất:** `pending-review` (chưa gắn `featured: true` hay `reviewedAt`)

---

## 1. Tóm tắt thay đổi (Cũ → Mới)

1. **Chuẩn hóa cấu trúc 9 phần (`xuong-song/template-9-phan.md`):**
   - **Trước:** 5 bài `thuc-don-*` mở đầu trực tiếp bằng bảng món ăn từng bữa hoặc thiếu tình huống/cơ chế/red flags rõ ràng; `suy-dinh-duong-copd-suy-tim-ckd` quá ngắn (chỉ 3 đoạn); `tre-bieng-an-me-can-lam-gi` thiếu bảng thực đơn và khẩu phần định lượng; `muoi-loi-khuyen-dinh-duong-2030` dùng định dạng prose cũ, còn link hỏng `/cong-cu/tinh-nang-luong` và sai tên thương hiệu; `dinh-duong-sau-phau-thuat` có tên thương hiệu sữa thương mại; `thieu-mau` dùng emoji trong `<h4>` và cần thống nhất xưng hô "bạn".
   - **Sau:** Cả 10 bài viết được viết lại thống nhất theo 9 phần HTML (`<section class="section card">`): Tình huống → Câu trả lời ngắn → Vì sao lại thế → Nên ăn gì → Nên hạn chế gì → Ăn bao nhiêu là vừa → Gợi ý 1 ngày ăn (`<table>`) → Mẹo thực tế & Khi nào cần đi khám (red flags rõ ràng) → Nguồn tham khảo.
2. **Ngôn ngữ & Định lượng kiểu Việt (450–900 từ/bài):**
   - Xưng hô nhất quán **"bạn"**, không dùng từ "bệnh nhân".
   - Giữ câu ngắn, giải thích thuật ngữ y khoa bằng ngôn ngữ đời thường (ví dụ: Hb → huyết sắc tố, COPD → bệnh phổi tắc nghẽn mạn tính).
   - 5 bài `thuc-don-*` (`tieu-duong`, `tang-huyet-ap`, `gout`, `mo-mau`, `gan-nhiem-mo`) giữ định lượng quen thuộc (`bát con`, `lòng bàn tay`, `gram`) và có đủ 3 phiên bản thực tế: **bình dân tiết kiệm / người bận rộn / người cao tuổi**.
3. **An toàn lâm sàng & Nhi khoa:**
   - `tre-bieng-an-me-can-lam-gi`: Chỉ dùng thực phẩm an toàn cho trẻ dưới 5 tuổi (loại bỏ hoàn toàn hàu sống/tái và nguyên hạt cứng gây hóc sặc).
   - `dinh-duong-sau-phau-thuat`: Bỏ tên thương hiệu sữa cụ thể, giải thích rõ không kiêng thịt gà/rau muống theo lời đồn nếu không dị ứng.
   - `suy-dinh-duong-copd-suy-tim-ckd`: Nhấn mạnh ăn nhạt không đồng nghĩa ăn cháo loãng bỏ đạm, kèm cảnh báo cá thể hóa đạm/kali/dịch ở bệnh thận mạn và suy tim nặng.
4. **Liên kết nội bộ & Metadata:**
   - Mỗi bài có 6–9 liên kết nội bộ hợp lệ tới `/thuc-pham/*`, `/mon-an/*`, `/cong-cu/*`.
   - Không có emoji trong thẻ `<h2>`, `<h3>`, không có `<` thô trong text, đúng tên thương hiệu **Dinh dưỡng Việt**.
   - Metadata bổ sung (`tldr`, `eat`, `limit`, `portion`, `redFlags`, `menu`, `sources`) được đóng gói riêng tại `reports/review-packets/dot-4-meta.json`.

---

## 2. Tự kiểm tra 5 tiêu chí (`xuong-song/kiem-duyet.md`)

| # | Tiêu chí kiểm duyệt | Kết quả | Ghi chú |
|---|---|---|---|
| 1 | Người bệnh đọc hiểu (không biệt ngữ, câu ngắn, dùng "bạn") | ✅ Đạt | Đã loại bỏ toàn bộ từ "bệnh nhân", giải thích rõ Hb, COPD, CKD, purin, LDL. |
| 2 | Trả lời được "ăn gì, kiêng gì, bao nhiêu" | ✅ Đạt | Có đủ 3 mục riêng + bảng thực đơn 1 ngày + quy đổi bát con, lòng bàn tay, gram. |
| 3 | Có cảnh báo an toàn + red flag rõ ràng | ✅ Đạt | Mỗi bài có mục "Khi nào cần đi khám ngay" với dấu hiệu cấp cứu/tái khám cụ thể. |
| 4 | Không cực đoan, không khuyến khích kiêng quá mức | ✅ Đạt | Không cắt bỏ hoàn toàn tinh bột/đạm/béo; dùng "giảm bớt", "hạn chế", không quảng cáo TPCN. |
| 5 | Có ≥ 3 nguồn uy tín chính thức | ✅ Đạt | Mỗi bài có 3 nguồn chính thức (WHO, Bộ Y tế, Viện Dinh dưỡng, ADA, AHA, ESC, ACR, EULAR, EASL, ESPEN, KDIGO, GOLD, AAP, NHS, MedlinePlus). |

---

## 3. Danh sách bài viết & Nguồn tham khảo chính

1. **`thuc-don-tieu-duong`** — Thực đơn 1 ngày cho người đái tháo đường type 2  
   - Nguồn: ADA (`diabetes.org`), WHO (`who.int`), Viện Dinh dưỡng Quốc gia (`viendinhduong.vn`).
2. **`thuc-don-tang-huyet-ap`** — Thực đơn mẫu giảm natri cho người tăng huyết áp  
   - Nguồn: WHO Salt reduction (`who.int`), AHA (`heart.org`), Bộ Y tế (`moh.gov.vn`).
3. **`thuc-don-gout`** — Thực đơn mẫu kiểu Việt cho người bệnh gout  
   - Nguồn: ACR (`rheumatology.org`), EULAR (`eular.org`), Viện Dinh dưỡng Quốc gia (`viendinhduong.vn`).
4. **`thuc-don-mo-mau`** — Thực đơn 1 ngày cho người mỡ máu cao  
   - Nguồn: AHA Cholesterol (`heart.org`), ESC (`escardio.org`), Viện Dinh dưỡng Quốc gia (`viendinhduong.vn`).
5. **`thuc-don-gan-nhiem-mo`** — Thực đơn tham khảo linh hoạt khi gan nhiễm mỡ  
   - Nguồn: EASL (`easl.eu`), AASLD (`aasld.org`), Viện Dinh dưỡng Quốc gia (`viendinhduong.vn`).
6. **`suy-dinh-duong-copd-suy-tim-ckd`** — COPD, suy tim, CKD kèm suy dinh dưỡng: ăn nhạt nhưng không ăn quá ít  
   - Nguồn: ESPEN (`espen.org`), KDIGO (`kdigo.org`), GOLD (`goldcopd.org`).
7. **`thieu-mau`** — Thiếu máu — Bổ sung sắt, folate, B12  
   - Nguồn: WHO Anaemia (`who.int`), Viện Dinh dưỡng Quốc gia (`viendinhduong.vn`), MedlinePlus (`medlineplus.gov`).
8. **`tre-bieng-an-me-can-lam-gi`** — Trẻ con biếng ăn, suy dinh dưỡng: Mẹ cần làm gì ngay bây giờ?  
   - Nguồn: WHO (`who.int`), AAP HealthyChildren (`healthychildren.org`), Bộ Y tế (`moh.gov.vn`).
9. **`muoi-loi-khuyen-dinh-duong-2030`** — 10 Lời Khuyên Dinh Dưỡng Hợp Lý (Cập nhật QĐ 3594/QĐ-BYT)  
   - Nguồn: Bộ Y tế QĐ 3594/QĐ-BYT (`moh.gov.vn`), Viện Dinh dưỡng Quốc gia (`viendinhduong.vn`), WHO (`who.int`).
10. **`dinh-duong-sau-phau-thuat`** — Dinh dưỡng sau phẫu thuật — Ăn gì để mau lành?  
    - Nguồn: ESPEN (`espen.org`), NHS (`nhs.uk`), Bộ Y tế (`moh.gov.vn`).

---

## 4. Kết luận của Bác sĩ kiểm duyệt

- [ ] **Duyệt xuất bản** (đủ điều kiện hợp nhất `dot-4-meta.json` vào `src/data/articles.ts` và cập nhật `reviewedAt`)
- [ ] **Cần chỉnh sửa** (ghi chú cụ thể bên dưới):
  - ....................................................................................
