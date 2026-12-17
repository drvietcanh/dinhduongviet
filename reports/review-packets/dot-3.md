# Gói kiểm duyệt nội dung — Đợt 3 (Thận, Tim mạch, Đột quỵ, COPD, Ung thư)

- **Người tiếp nhận kiểm duyệt:** BSCKII Đỗ Việt Cảnh
- **Nhánh làm việc:** `swarm-p5-rewrite-dot3-fb157183`
- **Phạm vi:** 10 bài viết thuộc cụm Thận – Tiết niệu, Tim mạch – Đột quỵ, Hô hấp (COPD) và Ung thư, kèm bản vá metadata tại `reports/review-packets/dot-3-meta.json` (không sửa trực tiếp `src/data/articles.ts`).
- **Trạng thái đề xuất:** `pending-review`, `featured: false` (chưa gắn `reviewedAt`).

---

## Tóm tắt thay đổi (Cũ -> Mới)

| # | Slug | Cũ | Mới |
|---|---|---|---|
| 1 | `suy-than` | 1.089 từ (quá dài), 7 section, 0 link nội bộ, còn chữ "người bệnh" và emoji trong tiêu đề phụ | 760 từ, đủ 9 phần chuẩn (8 section HTML + Nguồn tham khảo), xưng hô "bạn", giải thích `eGFR`, làm rõ muối vs natri (< 5 g muối ~ < 2.000 mg natri), không cấm kali/phốt pho đồng loạt khi chưa có xét nghiệm, 10 link nội bộ hợp lệ |
| 2 | `dinh-duong-chay-than-nhan-tao` | 522 từ, thiếu phần Ăn bao nhiêu, Thực đơn 1 ngày, Mẹo & Red flags; 0 link nội bộ | 747 từ, đủ 9 phần chuẩn, nhấn mạnh cần tăng đạm (1,0–1,2 g/kg) so với giai đoạn chưa lọc máu, giới hạn dịch theo nước tiểu và lọc máu, 6 link nội bộ |
| 3 | `benh-than-do-dai-thao-duong` | 284 từ (quá ngắn), dùng class cũ `article-section`, thiếu bảng thực đơn và red flags; 0 link nội bộ | 736 từ, chuẩn hóa 9 phần, giải thích `albumin niệu` và `eGFR`, giữ tinh bột ổn định kết hợp kiểm soát muối/đạm theo giai đoạn, 10 link nội bộ |
| 4 | `dinh-duong-suy-tim` | 794 từ, không dùng `<section class="section card">`, thiếu bảng thực đơn; chỉ 1 link nội bộ | 766 từ, chuẩn hóa 9 phần, làm rõ chỉ giới hạn dịch khi bác sĩ dặn, hướng dẫn theo dõi cân nặng mỗi sáng và cảnh báo muối kali, 11 link nội bộ |
| 5 | `xo-vua-dong-mach-vanh` | 456 từ, thiếu phần Ăn bao nhiêu, Thực đơn, Red flags; 0 link nội bộ | 715 từ, đủ 9 phần, giải thích `xơ vữa động mạch` và `LDL-cholesterol`, nhấn mạnh dinh dưỡng không thay thuốc tim mạch, 11 link nội bộ |
| 6 | `dinh-duong-sau-nhau-mau-co-tim` | 928 từ (vượt khung), 6 section `article-section`, 0 link nội bộ | 742 từ, chuẩn hóa 9 phần, chia nhỏ 5–6 bữa mềm giai đoạn đầu, ngừa táo bón, thận trọng dầu cá liều cao khi dùng thuốc chống đông, 10 link nội bộ |
| 7 | `dot-quy-dinh-duong` | 663 từ, 7 section, có emoji trong tiêu đề phụ, 0 link nội bộ | 732 từ, chuẩn hóa 9 phần, bỏ emoji trong tiêu đề, phân biệt dự phòng vs phục hồi (khó nuốt, tăng đạm 1,2–1,5 g/kg), nhắc giữ ổn định rau xanh khi dùng warfarin, 11 link nội bộ |
| 8 | `dinh-duong-benh-copd` | 537 từ, thiếu phần Ăn bao nhiêu, Thực đơn, Red flags; 0 link nội bộ | 822 từ, đủ 9 phần, giải thích `COPD` và cơ hoành, không cực đoan low-carb, chia 5–6 bữa nhỏ và tăng đạm giữ cơ hô hấp, 13 link nội bộ |
| 9 | `cham-soc-giam-nhe-ung-thu-dinh-duong` | 210 từ (quá ngắn), thiếu Tình huống, Ăn bao nhiêu, Thực đơn, Red flags; 0 link nội bộ | 790 từ, đủ 9 phần, giữ giọng nhân văn (ưu tiên thoải mái, không ép ăn), hướng dẫn món mềm ít mùi và chăm sóc miệng, 9 link nội bộ |
| 10 | `suy-kiet-ung-thu-cachexia` | 470 từ, thiếu phần Ăn bao nhiêu, Thực đơn, Red flags; 0 link nội bộ | 820 từ, đủ 9 phần, giải thích `cachexia`, bác bỏ sai lầm "bỏ đói khối u", hướng dẫn tăng mật độ năng lượng và đạm (1,2–1,5 g/kg), 10 link nội bộ |

---

## Bảng kiểm duyệt 5 tiêu chí (`xuong-song/kiem-duyet.md`)

| # | Slug | 1. Đọc hiểu (không biệt ngữ, xưng "bạn", câu ngắn) | 2. Đủ Ăn gì / Hạn chế gì / Bao nhiêu / Thực đơn | 3. Có cảnh báo an toàn & Red flags | 4. Không cực đoan / không kiêng quá mức | 5. Có >= 3 nguồn uy tín (`dot-3-meta.json`) |
|---|---|---|---|---|---|---|
| 1 | `suy-than` | Đạt | Đạt | Đạt | Đạt | Đạt (KDIGO, NKF, WHO) |
| 2 | `dinh-duong-chay-than-nhan-tao` | Đạt | Đạt | Đạt | Đạt | Đạt (NKF, KDIGO, ESPEN) |
| 3 | `benh-than-do-dai-thao-duong` | Đạt | Đạt | Đạt | Đạt | Đạt (KDIGO, ADA, NKF) |
| 4 | `dinh-duong-suy-tim` | Đạt | Đạt | Đạt | Đạt | Đạt (AHA, ESC, WHO) |
| 5 | `xo-vua-dong-mach-vanh` | Đạt | Đạt | Đạt | Đạt | Đạt (ESC, AHA, WHO) |
| 6 | `dinh-duong-sau-nhau-mau-co-tim` | Đạt | Đạt | Đạt | Đạt | Đạt (AHA, ESC, Bộ Y tế) |
| 7 | `dot-quy-dinh-duong` | Đạt | Đạt | Đạt | Đạt | Đạt (AHA/ASA, ESPEN, WHO) |
| 8 | `dinh-duong-benh-copd` | Đạt | Đạt | Đạt | Đạt | Đạt (GOLD, ESPEN, NHS) |
| 9 | `cham-soc-giam-nhe-ung-thu-dinh-duong` | Đạt | Đạt | Đạt | Đạt | Đạt (ESPEN, ACS, WHO) |
| 10 | `suy-kiet-ung-thu-cachexia` | Đạt | Đạt | Đạt | Đạt | Đạt (ESPEN, ACS, NCI) |

---

## Quyết định của Bác sĩ kiểm duyệt

- [ ] Duyệt xuất bản (cập nhật `dot-3-meta.json` vào `src/data/articles.ts` và mở `featured` nếu đạt)
- [ ] Cần chỉnh sửa (ghi chú cụ thể theo từng slug bên dưới):
  - Ghi chú: ....................................................................................
