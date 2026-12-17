---
name: ra-soat-trung-du-lieu-dinh-duong
description: Rà soát trùng lặp và biến thể dư trong dữ liệu thực phẩm/món ăn của dự án Dinh dưỡng Việt; chỉ đề xuất hoặc xóa khi đã xác minh canonical, loại dữ liệu và liên kết.
---

# Rà soát trùng dữ liệu dinh dưỡng

## Mục tiêu

Phát hiện các bản ghi trùng thật (slug, tên chuẩn hóa, alias hoặc seed bulk) mà không làm mất dữ liệu nguồn, trạng thái chế biến, khẩu phần hay liên kết canonical.

## Quy trình bắt buộc

1. Chạy `npm run qa:food-data` (`scripts/check-food-data.mjs`) và `npm run qa:recipes` (`scripts/check-recipe-data.mjs`) từ thư mục gốc dự án để lập danh sách va chạm slug/tên/alias, trùng lặp món ăn và kiểm tra tính nhất quán trên catalog đang xuất bản (`test-results/food-data-qa.json`, `test-results/recipe-data-qa.json`), phân biệt rõ food/recipe trong `nutrition.ts`.
2. Phân loại từng va chạm: thực phẩm 100 g/100 ml, công thức theo khẩu phần, trạng thái chế biến, alias hợp lệ, hay bản ghi trùng thật.
3. Với bulk recipe, đối chiếu seed slug với các recipe trực tiếp; nếu slug trùng tuyệt đối thì giữ recipe chi tiết/canonical và loại seed bulk dư.
4. Với hậu tố địa danh (Hội An, Huế, Tam Kỳ, Vũng Tàu, miền Tây...), bỏ địa danh để tìm mục nền. Chỉ gộp khi công thức, khẩu phần và mục đích tra cứu thực sự trùng; đặc sản có thành phần/kỹ thuật riêng phải giữ.
5. Với hậu tố `tươi`, kiểm tra mục nền có thật sự là `raw` cùng cơ sở 100 g, giống/loại và phần ăn được hay không. Nếu cùng thực phẩm nhưng khác số liệu/nguồn, đối chiếu mã nguồn, cách tính năng lượng và carbohydrate; chênh carbohydrate bằng đúng lượng chất xơ chỉ là tín hiệu khác quy ước, không phải xác nhận. Chọn một bộ số liệu có thể truy nguyên cho mục công khai, giữ bản nguồn khác để rà soát và ghi rõ chênh lệch. Giữ mục luộc/nấu riêng.
6. Không xóa chỉ vì tên gần giống. Không trộn số liệu khác basis, nguồn, trạng thái, thành phần hoặc khẩu phần. Khi gộp mục công khai, giữ alias tên gọi cũ và chuyển slug cũ về slug chuẩn nếu đã từng xuất bản.
   Nếu hai recipe cùng nguyên liệu, kỹ thuật và chỉ khác lượng của cùng một khẩu phần có thể quy đổi trên trang, giữ một recipe chuẩn và ghi nhận cỡ phần còn lại; không áp dụng cho món có tỷ lệ thành phần khác. Alias của món cụ thể không được chiếm đúng tên món chung đã có mục chuẩn.
7. Khi có thay đổi dữ liệu, chạy `npm run build`, kiểm tra slug trong `dist/api-foods.json` hoặc `dist/api-recipes.json` tùy loại dữ liệu, xác nhận `public/api/search-index.json` đã được cập nhật, ghi báo cáo trong `reports/`, rồi mới commit/push nếu người dùng đã yêu cầu.

## Nguyên tắc an toàn

- Không dùng regex xóa hàng loạt khi chưa xem từng ứng viên.
- Ưu tiên mục đang được liên kết hoặc có mapping nguồn canonical.
- Nếu chỉ có alias trùng nhưng dữ liệu khác nhau, giữ dữ liệu và đề xuất xử lý ở lớp xếp hạng tìm kiếm.
- Báo cáo rõ mục đã xóa, mục giữ lại và lý do.
