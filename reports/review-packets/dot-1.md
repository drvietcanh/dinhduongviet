# Hồ sơ kiểm duyệt Đợt 1 — 10 bài bệnh lý trọng tâm

**Người nhận duyệt:** BSCKII Đỗ Việt Cảnh  
**Dự án:** Dinh dưỡng Việt  
**Nhánh làm việc:** `swarm-p5-rewrite-dot1-abfa55ce`  
**Metadata patch đi kèm:** `reports/review-packets/dot-1-meta.json` (`reviewStatus: "pending-review"`, `featured: false`, chưa gắn `reviewedAt`)

---

## 1. Bảng tóm tắt thay đổi (Cũ → Mới)

| # | Slug bài viết | Bản cũ | Bản mới (chuẩn 9 phần) |
|---|---|---|---|
| 1 | `gout` | Dạng bài tổng hợp ngắn, chưa có tình huống mở đầu, thiếu định lượng trực quan và bảng thực đơn 1 ngày | Đủ 8 section nội dung HTML + nguồn trong metadata; tình huống anh Tuấn, giải thích purin/acid uric, khẩu phần lòng bàn tay/bát con, thực đơn Sáng/Trưa/Tối/Phụ, cảnh báo đỏ và nhắc không tự bỏ thuốc |
| 2 | `tieu-duong-an-com-duoc-khong` | Giải thích khá tốt nhưng chưa theo cấu trúc `<section class="section card">` 9 phần đồng bộ | Viết lại theo 9 phần; giải thích rõ HbA1c, thứ tự ăn Rau–Đạm–Cơm, định lượng 1 bát con cơm, thực đơn mẫu, liên kết công cụ tính GL/GI và cảnh báo không tự bỏ thuốc/insulin |
| 3 | `huyet-ap-cao-muoi-an-o-dau` | Chưa có tình huống, thiếu bảng thực đơn 1 ngày và định lượng cụ thể | Tình huống chú Minh, giải thích natri giữ nước, chỉ rõ muối ẩn (nước mắm, hạt nêm, mì gói), mốc dưới 5g/ngày, thực đơn mẫu, cảnh báo huyết áp 180/120 mmHg |
| 4 | `mo-mau-cao-7-mon-an-nguy-hiem` | Dạng liệt kê ngắn (~479 từ), thiếu tình huống và thực đơn 1 ngày | Bổ sung tình huống anh Nam, phân biệt LDL và triglyceride, nhóm nên ăn/hạn chế cụ thể, định lượng cá/dầu ăn/rau, thực đơn mẫu, cảnh báo đau ngực và viêm tụy |
| 5 | `cao-huyet-ap-dash-diet` | Bài cũ khá dài (~985 từ), hơi nặng thuật ngữ | Cô đọng còn ~600 từ, bình dân hóa DASH bằng món Việt (khoai lang, chuối, rau muống, cá kho nhạt), có lưu ý thận trọng kali cho người bệnh thận mạn |
| 6 | `tieu-duong-thai-ky-gestational` | Chưa có bảng thực đơn 5–6 bữa và định lượng trực quan | Tình huống chị Mai tuần 26, giải thích kháng insulin thai kỳ, chia 3 bữa chính + 2–3 bữa phụ, liên kết công cụ dinh dưỡng thai kỳ, cảnh báo đỏ sản khoa |
| 7 | `gan-nhiem-mo-nafld-fructose` | Chưa theo template 9 phần, thiếu bảng thực đơn | Tình huống anh Khoa uống trà sữa, giải thích đường fructose lỏng tại gan, mục tiêu giảm cân an toàn 0,5 kg/tuần, cảnh báo vàng da/tránh thuốc giải độc gan trôi nổi |
| 8 | `ha-duong-huyet-insulin-sulfonylurea` | Bài cũ rất ngắn (~259 từ), thiếu cấu trúc chuẩn | Mở rộng đầy đủ theo 9 phần; nhấn mạnh quy tắc 15–15, lý do không dùng thịt/mỡ/sô-cô-la để cấp cứu, cảnh báo không tự chỉnh insulin và xử trí khi hôn mê |
| 9 | `tang-huyet-ap-an-ngoai-muoi-an` | Bài cũ ngắn (~226 từ), chưa có thực đơn ăn ngoài | Tình huống chị Hương ăn cơm văn phòng, hướng dẫn gọi món ít natri (bỏ nước dùng, không chan nước kho), thực đơn có bữa ăn quán, cảnh báo đỏ |
| 10 | `viem-tuy-cap-man-tinh` | Chưa phân biệt rõ lúc đau cấp phải nhập viện vs giai đoạn ổn định | Phân định rạch ròi cấp cứu nội viện khi đau cấp và ăn 5–6 bữa nhỏ ít béo khi ổn định/mạn; kiêng tuyệt đối rượu bia; nhắc uống đúng men tụy nếu được kê |

---

## 2. Tự chấm 5 tiêu chí kiểm duyệt (`xuong-song/kiem-duyet.md`)

| # | Tiêu chí | Đạt / Chưa | Ghi chú kiểm tra |
|---|---|---|---|
| 1 | Người bệnh đọc hiểu (không biệt ngữ, dùng "bạn", không dùng "bệnh nhân", câu ngắn rõ) | ✅ Đạt | Tất cả thuật ngữ (HbA1c, purin, acid uric, LDL, triglyceride, fructose, natri, kali, men tụy, hạ đường huyết) đều giải thích bằng tiếng Việt đời thường; xưng hô "bạn" xuyên suốt |
| 2 | Trả lời được "ăn gì, kiêng gì, bao nhiêu" + thực đơn 1 ngày | ✅ Đạt | Đầy đủ mục Ăn gì, Nên hạn chế gì, Ăn bao nhiêu (bát con, lòng bàn tay, thìa cà phê) và bảng thực đơn Sáng/Trưa/Tối/Phụ |
| 3 | Có cảnh báo an toàn + red flag + không tự chỉnh thuốc | ✅ Đạt | Mục 8 ở cả 10 bài đều nêu rõ dấu hiệu cấp cứu/đi khám sớm và nhắc không tự ý ngưng/đổi liều thuốc hoặc insulin |
| 4 | Không cực đoan, không khuyến khích kiêng quá mức | ✅ Đạt | Không cấm hoàn toàn tinh bột, đạm hay chất béo; dùng từ "hạn chế", "giảm bớt", "lượng vừa"; nhắc giảm cân từ từ |
| 5 | Có >= 3 nguồn uy tín chính thống | ✅ Đạt | Mỗi bài trong `dot-1-meta.json` đều có 3 nguồn chính thức (WHO, Bộ Y tế, Viện Dinh dưỡng Quốc gia, ADA, ACR, AHA, NHLBI, AASLD, EASL, ESPEN, NIDDK, NHS) |

---

## 3. Nguồn tham khảo theo từng bài

- **gout:** ACR 2020 Gout Guideline (`pmc.ncbi.nlm.nih.gov/articles/PMC10563586/`), ACR Patient Info (`rheumatology.org/patients/gout`), Bộ Y tế (`moh.gov.vn`)
- **tieu-duong-an-com-duoc-khong:** ADA Understanding Carbohydrates (`diabetes.org`), WHO Diabetes (`who.int`), Viện Dinh dưỡng Quốc gia (`viendinhduong.vn`)
- **huyet-ap-cao-muoi-an-o-dau:** WHO Sodium reduction (`who.int`), Bộ Y tế (`moh.gov.vn`), AHA (`heart.org`)
- **mo-mau-cao-7-mon-an-nguy-hiem:** AHA Cholesterol (`heart.org`), WHO Healthy diet (`who.int`), Viện Dinh dưỡng Quốc gia (`viendinhduong.vn`)
- **cao-huyet-ap-dash-diet:** NHLBI DASH Eating Plan (`nhlbi.nih.gov`), AHA (`heart.org`), Bộ Y tế (`moh.gov.vn`)
- **tieu-duong-thai-ky-gestational:** ADA Gestational Diabetes (`diabetes.org`), WHO (`who.int`), Bộ Y tế (`moh.gov.vn`)
- **gan-nhiem-mo-nafld-fructose:** AASLD (`aasld.org`), EASL (`easl.eu`), NIDDK NAFLD (`niddk.nih.gov`)
- **ha-duong-huyet-insulin-sulfonylurea:** ADA Hypoglycemia (`diabetes.org`), NHS (`nhs.uk`), Bộ Y tế (`moh.gov.vn`)
- **tang-huyet-ap-an-ngoai-muoi-an:** WHO Salt reduction (`who.int`), AHA (`heart.org`), Viện Dinh dưỡng Quốc gia (`viendinhduong.vn`)
- **viem-tuy-cap-man-tinh:** ESPEN Pancreatitis Guideline (`espen.org`), NIDDK Pancreatitis (`niddk.nih.gov`), NHS (`nhs.uk`)

---

## 4. Quyết định kiểm duyệt của BSCKII Đỗ Việt Cảnh

- [ ] Duyệt xuất bản
- [ ] Cần chỉnh sửa

**Ghi chú của bác sĩ duyệt:**  
........................................................................................................................................  
........................................................................................................................................
