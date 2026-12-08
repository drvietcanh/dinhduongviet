# Hồ sơ thẩm định nội dung P0 — Đợt 1 (`new-batch-1`)

**Người thẩm định chuyên môn:** BSCKII Đỗ Việt Cảnh  
**Ngày lập hồ sơ:** 2026-12-08  
**Trạng thái mặc định:** `pending-review` (chưa gắn `reviewedAt`, `featured: false`)  
**Tài liệu tham chiếu:** `xuong-song/template-9-phan.md`, `xuong-song/kiem-duyet.md`, `reports/content-gaps-next-wave.md`

---

## Bảng tổng hợp 10 bài viết mới

| STT | Slug | Chuyên khoa | Nhóm chủ đề P0 | Tự kiểm tra 5/5 | Quyết định thẩm định |
| --- | --- | --- | --- | --- | --- |
| 1 | `dinh-duong-ung-thu-vom-hong` | `ung-thu` | Ung thư vòm họng | 5/5 | `[ ] Duyệt xuất bản / [ ] Cần chỉnh sửa` |
| 2 | `dinh-duong-ung-thu-thuc-quan` | `ung-thu` | Ung thư thực quản | 5/5 | `[ ] Duyệt xuất bản / [ ] Cần chỉnh sửa` |
| 3 | `dinh-duong-ung-thu-tien-liet-tuyen` | `ung-thu` | Ung thư tiền liệt tuyến | 5/5 | `[ ] Duyệt xuất bản / [ ] Cần chỉnh sửa` |
| 4 | `dinh-duong-lieu-phap-mien-dich-thuoc-dich` | `ung-thu` | Liệu pháp miễn dịch & thuốc đích | 5/5 | `[ ] Duyệt xuất bản / [ ] Cần chỉnh sửa` |
| 5 | `thuoc-nam-thao-duoc-tpcn-khi-dieu-tri-ung-thu` | `ung-thu` | Thuốc nam, thảo dược & TPCN | 5/5 | `[ ] Duyệt xuất bản / [ ] Cần chỉnh sửa` |
| 6 | `dinh-duong-trong-va-sau-xa-tri` | `ung-thu` | Dinh dưỡng trong & sau xạ trị | 5/5 | `[ ] Duyệt xuất bản / [ ] Cần chỉnh sửa` |
| 7 | `hieu-dung-ve-hba1c-va-bua-an` | `noi-tiet` | Hiểu đúng về HbA1c & bữa ăn | 5/5 | `[ ] Duyệt xuất bản / [ ] Cần chỉnh sửa` |
| 8 | `huong-dan-dem-carb-mon-an-viet` | `noi-tiet` | Đếm carb món ăn Việt | 5/5 | `[ ] Duyệt xuất bản / [ ] Cần chỉnh sửa` |
| 9 | `dinh-duong-dai-thao-duong-type-1-tre-em` | `noi-tiet` | ĐTĐ type 1 ở trẻ em | 5/5 | `[ ] Duyệt xuất bản / [ ] Cần chỉnh sửa` |
| 10 | `do-huyet-ap-tai-nha-va-theo-doi-an-nhat` | `tim-mach` | Đo huyết áp tại nhà & ăn nhạt | 5/5 | `[ ] Duyệt xuất bản / [ ] Cần chỉnh sửa` |

---

## Chi tiết kiểm duyệt từng bài (Checklist 5/5 theo `kiem-duyet.md`)

Tiêu chí 5/5:
1. Người đọc phổ thông hiểu (dùng "bạn", không dùng "bệnh nhân", giải thích thuật ngữ).
2. Trả lời rõ "ăn gì, kiêng/hạn chế gì, ăn bao nhiêu" + thực đơn 1 ngày.
3. Có cảnh báo an toàn & red flags cụ thể cần đi khám.
4. Không cực đoan, không khuyến khích kiêng khem quá mức hay bỏ điều trị.
5. Có >= 3 nguồn uy tín chính thức (WHO, Bộ Y tế, ESPEN, ACS, NCI, ADA, ISPAD, AHA, ESC, CDC...).

### 1. `dinh-duong-ung-thu-vom-hong` — Dinh dưỡng cho người ung thư vòm họng khi xạ trị
- **File bài viết:** `src/pages/kien-thuc-dinh-duong/dinh-duong-ung-thu-vom-hong.astro`
- **Trọng tâm lâm sàng:** Khô miệng, viêm niêm mạc miệng–họng, thay đổi vị giác, khó nuốt khi xạ trị đầu cổ; thức ăn mềm ẩm giàu đạm, tư thế ngồi thẳng và thời điểm bàn với bác sĩ về ống nuôi ăn nếu ăn dưới 50–60% nhu cầu quá 5–7 ngày.
- **Checklist 5/5:** `[x]` 1. Dễ hiểu | `[x]` 2. Ăn gì/Kiêng gì/Bao nhiêu | `[x]` 3. Red flags | `[x]` 4. Không cực đoan | `[x]` 5. 3 nguồn (ESPEN, NCI, ACS)
- **Thẩm định:** `[ ] Duyệt xuất bản / [ ] Cần chỉnh sửa`
- **Ghi chú bác sĩ:**

### 2. `dinh-duong-ung-thu-thuc-quan` — Dinh dưỡng cho người ung thư thực quản giảm sụt cân
- **File bài viết:** `src/pages/kien-thuc-dinh-duong/dinh-duong-ung-thu-thuc-quan.astro`
- **Trọng tâm lâm sàng:** Nuốt nghẹn tăng dần, sụt cân nhanh, điều chỉnh độ đặc từ mềm đến sệt mịn, phòng tắc stent thực quản (tránh xơ dai), chia 6–8 bữa nhỏ và dấu hiệu tắc nghẽn/sặc.
- **Checklist 5/5:** `[x]` 1. Dễ hiểu | `[x]` 2. Ăn gì/Kiêng gì/Bao nhiêu | `[x]` 3. Red flags | `[x]` 4. Không cực đoan | `[x]` 5. 3 nguồn (ESPEN, NCI, BDA)
- **Thẩm định:** `[ ] Duyệt xuất bản / [ ] Cần chỉnh sửa`
- **Ghi chú bác sĩ:**

### 3. `dinh-duong-ung-thu-tien-liet-tuyen` — Dinh dưỡng cho người ung thư tiền liệt tuyến đang điều trị
- **File bài viết:** `src/pages/kien-thuc-dinh-duong/dinh-duong-ung-thu-tien-liet-tuyen.astro`
- **Trọng tâm lâm sàng:** Quản lý mỡ bụng, khối cơ và sức khỏe xương khi điều trị nội tiết (ADT); cân bằng canxi–vitamin D từ thực phẩm, tránh tự ý dùng TPCN liều cao hay kiêng đạm/đậu nành cực đoan.
- **Checklist 5/5:** `[x]` 1. Dễ hiểu | `[x]` 2. Ăn gì/Kiêng gì/Bao nhiêu | `[x]` 3. Red flags | `[x]` 4. Không cực đoan | `[x]` 5. 3 nguồn (ACS, NCCN, ESPEN)
- **Thẩm định:** `[ ] Duyệt xuất bản / [ ] Cần chỉnh sửa`
- **Ghi chú bác sĩ:**

### 4. `dinh-duong-lieu-phap-mien-dich-thuoc-dich` — Ăn uống khi dùng liệu pháp miễn dịch và thuốc trúng đích
- **File bài viết:** `src/pages/kien-thuc-dinh-duong/dinh-duong-lieu-phap-mien-dich-thuoc-dich.astro`
- **Trọng tâm lâm sàng:** Phân biệt tiêu chảy do viêm đại tràng miễn dịch với ngộ độc thực phẩm, nhận diện dấu hiệu tuyến giáp/gan, tránh bưởi chùm (CYP3A4) và tuân thủ giờ uống thuốc đích so với bữa ăn.
- **Checklist 5/5:** `[x]` 1. Dễ hiểu | `[x]` 2. Ăn gì/Kiêng gì/Bao nhiêu | `[x]` 3. Red flags | `[x]` 4. Không cực đoan | `[x]` 5. 3 nguồn (ASCO, MedlinePlus, FDA)
- **Thẩm định:** `[ ] Duyệt xuất bản / [ ] Cần chỉnh sửa`
- **Ghi chú bác sĩ:**

### 5. `thuoc-nam-thao-duoc-tpcn-khi-dieu-tri-ung-thu` — Thuốc nam, thảo dược và TPCN khi điều trị ung thư
- **File bài viết:** `src/pages/kien-thuc-dinh-duong/thuoc-nam-thao-duoc-tpcn-khi-dieu-tri-ung-thu.astro`
- **Trọng tâm lâm sàng:** Giải thích cơ chế tương tác qua CYP450 và P-gp, nguy cơ độc gan thận, kim loại nặng/corticoid ẩn, quy trình 3 bước kiểm tra an toàn và nguyên tắc không bỏ phác đồ chuẩn.
- **Checklist 5/5:** `[x]` 1. Dễ hiểu | `[x]` 2. Ăn gì/Kiêng gì/Bao nhiêu | `[x]` 3. Red flags | `[x]` 4. Không cực đoan | `[x]` 5. 3 nguồn (MSKCC, NCI, Bộ Y tế)
- **Thẩm định:** `[ ] Duyệt xuất bản / [ ] Cần chỉnh sửa`
- **Ghi chú bác sĩ:**

### 6. `dinh-duong-trong-va-sau-xa-tri` — Dinh dưỡng trong và sau xạ trị giúp giữ cân và mau hồi phục
- **File bài viết:** `src/pages/kien-thuc-dinh-duong/dinh-duong-trong-va-sau-xa-tri.astro`
- **Trọng tâm lâm sàng:** Bảo toàn cân nặng bằng 5–6 bữa nhỏ đủ đạm, điều chỉnh chất xơ theo vùng chiếu xạ (đầu cổ, ngực hay bụng – chậu) và vệ sinh thực phẩm khi giảm bạch cầu.
- **Checklist 5/5:** `[x]` 1. Dễ hiểu | `[x]` 2. Ăn gì/Kiêng gì/Bao nhiêu | `[x]` 3. Red flags | `[x]` 4. Không cực đoan | `[x]` 5. 3 nguồn (ESPEN, ACS, NCI)
- **Thẩm định:** `[ ] Duyệt xuất bản / [ ] Cần chỉnh sửa`
- **Ghi chú bác sĩ:**

### 7. `hieu-dung-ve-hba1c-va-bua-an` — Hiểu đúng về HbA1c và mối liên hệ với bữa ăn hằng ngày
- **File bài viết:** `src/pages/kien-thuc-dinh-duong/hieu-dung-ve-hba1c-va-bua-an.astro`
- **Trọng tâm lâm sàng:** Ý nghĩa đường huyết trung bình 2–3 tháng, lý do đường huyết đói ổn mà HbA1c cao (đỉnh đường huyết sau ăn), giới hạn của HbA1c (thiếu máu, bệnh thận mạn) và thử đường huyết sau ăn 2 giờ.
- **Checklist 5/5:** `[x]` 1. Dễ hiểu | `[x]` 2. Ăn gì/Kiêng gì/Bao nhiêu | `[x]` 3. Red flags | `[x]` 4. Không cực đoan | `[x]` 5. 3 nguồn (ADA, WHO, Bộ Y tế)
- **Thẩm định:** `[ ] Duyệt xuất bản / [ ] Cần chỉnh sửa`
- **Ghi chú bác sĩ:**

### 8. `huong-dan-dem-carb-mon-an-viet` — Hướng dẫn đếm carbohydrate (carb) cho món ăn Việt
- **File bài viết:** `src/pages/kien-thuc-dinh-duong/huong-dan-dem-carb-mon-an-viet.astro`
- **Trọng tâm lâm sàng:** Quy đổi 1 suất carb (~15 g) qua cơm, phở, bún tươi, bánh mì, khoai lang, trái cây Việt, nhận diện carb ẩn trong nước sốt/đồ ngọt và đọc nhãn dinh dưỡng theo khẩu phần.
- **Checklist 5/5:** `[x]` 1. Dễ hiểu | `[x]` 2. Ăn gì/Kiêng gì/Bao nhiêu | `[x]` 3. Red flags | `[x]` 4. Không cực đoan | `[x]` 5. 3 nguồn (ADA, CDC, Viện Dinh dưỡng Quốc gia)
- **Thẩm định:** `[ ] Duyệt xuất bản / [ ] Cần chỉnh sửa`
- **Ghi chú bác sĩ:**

### 9. `dinh-duong-dai-thao-duong-type-1-tre-em` — Dinh dưỡng cho trẻ đái tháo đường type 1 phát triển bình thường
- **File bài viết:** `src/pages/kien-thuc-dinh-duong/dinh-duong-dai-thao-duong-type-1-tre-em.astro`
- **Trọng tâm lâm sàng:** Không kiêng giảm cân cực đoan, phối hợp carb với insulin nền–bữa ăn và vận động, quy tắc 15–15 xử trí hạ đường huyết và nguyên tắc không bỏ insulin nền trong ngày ốm để phòng DKA.
- **Checklist 5/5:** `[x]` 1. Dễ hiểu | `[x]` 2. Ăn gì/Kiêng gì/Bao nhiêu | `[x]` 3. Red flags | `[x]` 4. Không cực đoan | `[x]` 5. 3 nguồn (ISPAD, ADA, Bộ Y tế)
- **Thẩm định:** `[ ] Duyệt xuất bản / [ ] Cần chỉnh sửa`
- **Ghi chú bác sĩ:**

### 10. `do-huyet-ap-tai-nha-va-theo-doi-an-nhat` — Đo huyết áp tại nhà đúng chuẩn và theo dõi ăn nhạt
- **File bài viết:** `src/pages/kien-thuc-dinh-duong/do-huyet-ap-tai-nha-va-theo-doi-an-nhat.astro`
- **Trọng tâm lâm sàng:** Kỹ thuật đo bắp tay chuẩn (nghỉ 5 phút, cỡ vòng bít, tay ngang tim), nhật ký 7 ngày trước tái khám, cắt giảm muối ẩn (nước mắm, đồ chế biến sẵn) và dấu hiệu cấp cứu tăng huyết áp.
- **Checklist 5/5:** `[x]` 1. Dễ hiểu | `[x]` 2. Ăn gì/Kiêng gì/Bao nhiêu | `[x]` 3. Red flags | `[x]` 4. Không cực đoan | `[x]` 5. 3 nguồn (AHA, ESC, WHO)
- **Thẩm định:** `[ ] Duyệt xuất bản / [ ] Cần chỉnh sửa`
- **Ghi chú bác sĩ:**
