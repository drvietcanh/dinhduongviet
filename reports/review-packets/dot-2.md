# Hồ sơ kiểm duyệt y khoa — Đợt 2 (Nhóm bài Ung thư)

**Người thẩm định:** BSCKII Đỗ Việt Cảnh  
**Dự án:** Dinh dưỡng Việt  
**Phạm vi:** 10 bài viết chuyên khoa Ung thư (`src/pages/kien-thuc-dinh-duong/*.astro`) + metadata đề xuất tại `reports/review-packets/dot-2-meta.json` (`reviewStatus: "pending-review"`, `featured: false`, chưa gắn `reviewedAt`).

---

## 1. Tóm tắt thay đổi (Cũ → Mới)

| # | Slug | Trước đây (Cũ) | Sau khi viết lại (Mới) |
|---|---|---|---|
| 1 | `tin-don-nhin-doi-ung-thu` | Mới có 4 section (tình huống, TL;DR, cơ chế, 2 cột giải pháp); còn dùng từ "bệnh nhân"; thiếu định lượng, thực đơn 1 ngày, red flags và link nội bộ. | Chuẩn hóa đủ 9 phần theo `template-9-phan.md`, đổi sang xưng hô "bạn", giải thích rõ vì sao nhịn đói không bỏ đói được khối u, bổ sung khẩu phần ước lượng, bảng thực đơn 5 bữa, red flags và 4 link nội bộ. |
| 2 | `dinh-duong-hoa-tri` | Nội dung bị lặp 2 phần cuối (sau thẻ `<hr />` lặp lại buồn nôn và loét miệng), thiếu bảng thực đơn 1 ngày và định lượng khẩu phần rõ ràng. | Gộp mạch lạc thành đúng 9 phần không trùng lặp, giữ trọng tâm xử trí buồn nôn, loét miệng, vị kim loại và an toàn thực phẩm khi giảm bạch cầu; thêm định lượng, thực đơn 5 bữa, red flags sốt/nhiễm trùng. |
| 3 | `dinh-duong-ung-thu-vu` | Dạng 4 thẻ văn bản dài, thiếu phần "Ăn bao nhiêu", bảng thực đơn 1 ngày và chưa liên kết thực phẩm/công cụ nội bộ. | Chuyển sang cấu trúc 9 phần dễ đọc, giữ nguyên lập trường khoa học về đậu nành và tamoxifen, bổ sung khẩu phần cụ thể, thực đơn 1 ngày và cảnh báo rượu bia/viên isoflavone đậm đặc. |
| 4 | `ung-thu-da-day` | Bài ngắn (~250 từ), thiếu tình huống mở đầu, thiếu giải thích cơ chế hội chứng dumping bằng ngôn ngữ đời thường, thiếu thực đơn và định lượng. | Mở rộng lên chuẩn 9 phần (~600 từ), giải thích dễ hiểu hội chứng dumping và thiếu B12/sắt, hướng dẫn chia 6-8 bữa nhỏ, bảng thực đơn 6 bữa và dấu hiệu cấp cứu. |
| 5 | `ung-thu-phoi` | Bài ngắn (~376 từ), thiếu tình huống, thiếu định lượng khẩu phần và bảng thực đơn 1 ngày hoàn chỉnh. | Chuẩn hóa 9 phần, giải thích vì sao ăn quá no làm ép cơ hoành gây khó thở, hướng dẫn món mềm đặc năng lượng, tư thế ngồi khi ăn, thực đơn 5 bữa và cảnh báo ho sặc/khó thở. |
| 6 | `ung-thu-gan-hcc` | Bài ngắn (~291 từ), thiếu tình huống và giải thích cơ chế dị hóa cơ qua đêm ở người xơ gan/HCC. | Chuẩn hóa 9 phần, nhấn mạnh không tự kiêng đạm (trừ khi bác sĩ chỉnh vì bệnh não gan), thêm bữa phụ tối 21h, giảm muối khi cổ trướng, cảnh báo thực phẩm mốc và dấu hiệu não gan/xuất huyết tiêu hóa. |
| 7 | `dinh-duong-ung-thu-dai-trang` | Cấu trúc cũ (`article-section`, `food-table`, `faq-item`), thiếu tình huống, thiếu định lượng khẩu phần và thực đơn 1 ngày; có ký tự `<` thô. | Chuẩn hóa 9 phần dùng `<section class="section card">`, phân biệt rõ 2-4 tuần đầu sau mổ (ít xơ thô) với giai đoạn hồi phục (25-30 g xơ/ngày), bổ sung lưu ý túi thông (ostomy) và red flags tắc ruột. |
| 8 | `ung-thu-co-tu-cung` | Bài rất ngắn (~242 từ), thiếu tình huống, thiếu định lượng và bảng thực đơn 1 ngày, chưa có red flags cụ thể. | Mở rộng đủ 9 phần, hướng dẫn xử trí tiêu chảy/đầy hơi khi xạ trị vùng chậu, phòng thiếu máu, an toàn thực phẩm khi giảm bạch cầu, bảng thực đơn 5 bữa và red flags mất nước/ra máu. |
| 9 | `ung-thu-tuy-duong-mat` | Bài rất ngắn (~221 từ), thiếu tình huống, chưa có thực đơn 1 ngày và hướng dẫn chia nhỏ chất béo kèm men tụy. | Chuẩn hóa 9 phần, giải thích cơ chế phân nổi váng mỡ và dao động đường huyết, nhấn mạnh không tự cắt sạch dầu mỡ hay tinh bột, nhắc uống men tụy đầu bữa, thực đơn 6 bữa và red flags tắc mật. |
| 10 | `ung-thu-mau-lymphoma` | Bài rất ngắn (~210 từ), thiếu tình huống, thiếu định lượng, thiếu bảng thực đơn 1 ngày và red flags xuất huyết/nhiễm trùng. | Mở rộng đủ 9 phần, nhấn mạnh quy tắc ăn chín uống sôi, tiệt trùng khi bạch cầu trung tính giảm, chọn món mềm nguội khi loét miệng, bảng thực đơn 5 bữa và red flags sốt/chảy máu. |

---

## 2. Tự chấm 5 tiêu chí kiểm duyệt (`xuong-song/kiem-duyet.md`)

| # | Tiêu chí | Đạt / Chưa đạt | Ghi chú kiểm tra |
|---|---|---|---|
| 1 | Người bệnh đọc hiểu (không biệt ngữ, câu ngắn, xưng "bạn", không dùng "bệnh nhân") | Đạt | Đã giải thích các thuật ngữ như *hội chứng dumping*, *bạch cầu trung tính*, *bệnh não gan*, *isoflavone*; xưng hô nhất quán là "bạn". |
| 2 | Trả lời được "ăn gì, kiêng gì, ăn bao nhiêu" + thực đơn 1 ngày | Đạt | Tất cả 10 bài đều có đủ 3 mục "Nên ăn gì?", "Nên hạn chế gì?", "Ăn bao nhiêu là vừa?" (ước lượng bằng bát con, lòng bàn tay, thìa) và bảng thực đơn 1 ngày. |
| 3 | Có cảnh báo an toàn + red flag rõ ràng | Đạt | Mỗi bài đều có mục "Mẹo thực tế và khi nào cần đi khám" với các dấu hiệu cấp cứu đặc thù từng bệnh và lưu ý an toàn thực phẩm khi giảm bạch cầu. |
| 4 | Không cực đoan, không khuyến khích kiêng quá mức | Đạt | Khẳng định dinh dưỡng không thay thế hóa trị/xạ trị/phẫu thuật; bác bỏ tin đồn nhịn đói, cắt hoàn toàn đường/đạm hoặc tự uống thuốc nam/TPCN. |
| 5 | Có ít nhất 3 nguồn uy tín chính thống | Đạt | Mỗi slug trong `dot-2-meta.json` đều có 3-4 nguồn chính thức từ NCI, ACS, ESPEN, WCRF, WHO, Bộ Y tế. |

---

## 3. Danh sách nguồn tham khảo chính thức đã đối chiếu

- **National Cancer Institute (NCI):** *Nutrition During Cancer Treatment* (`https://www.cancer.gov/about-cancer/treatment/side-effects/nutrition`) & *Nutrition in Cancer Care (PDQ)* (`https://www.cancer.gov/about-cancer/treatment/side-effects/appetite-loss/nutrition-pdq`)
- **American Cancer Society (ACS):** *Nutrition for People With Cancer* (`https://www.cancer.org/cancer/survivorship/coping/nutrition.html`), *Nutrition and Physical Activity Guideline for Cancer Survivors* (`https://www.cancer.org/cancer/supportive-care/nutrition-activity-with-cancer/acs-nutrition-and-physical-activity-guideline-for-survivors.html`), *Breast Cancer Recurrence & Soy* (`https://www.cancer.org/cancer/types/breast-cancer/living-as-a-breast-cancer-survivor/can-i-lower-my-risk-of-breast-cancer-progressing-or-coming-back.html`), *Food Safety During Cancer Treatment* (`https://www.cancer.org/cancer/survivorship/coping/nutrition/weak-immune-system.html`)
- **ESPEN:** *ESPEN Guidelines (Clinical Nutrition in cancer / liver disease)* (`https://www.espen.org/guidelines-home/espen-guidelines`)
- **World Cancer Research Fund (WCRF):** *Diet, Nutrition, Physical Activity and Cancer* (`https://www.wcrf.org/diet-activity-and-cancer/`)
- **World Health Organization (WHO):** *Healthy diet* (`https://www.who.int/news-room/fact-sheets/detail/healthy-diet`)
- **Bộ Y tế Việt Nam:** *Cổng thông tin Bộ Y tế* (`https://moh.gov.vn/`)

---

## 4. Quyết định kiểm duyệt của BSCKII Đỗ Việt Cảnh

- [ ] Duyệt xuất bản
- [ ] Cần chỉnh sửa

**Ghi chú của bác sĩ:**

........................................................................................................................................
