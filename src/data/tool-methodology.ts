export type ToolSourceLink = {
  label: string;
  url: string;
};

export type ToolMethodology = {
  slug: string;
  status: string;
  summary: string;
  formulas?: Array<{
    label: string;
    value: string;
  }>;
  guidance?: string[];
  notFor?: string[];
  sources: ToolSourceLink[];
};

export const TOOL_METHODOLOGY_BY_SLUG: Record<string, ToolMethodology> = {
  bmi: {
    slug: "bmi",
    status: "BMI người lớn · có nguồn",
    summary:
      "BMI là chỉ số sàng lọc cho người lớn, dùng để đọc cùng vòng eo, thành phần cơ thể và bối cảnh lâm sàng, không dùng như chẩn đoán độc lập.",
    formulas: [
      {
        label: "Công thức BMI",
        value: "BMI = cân nặng (kg) / [chiều cao (m)]²",
      },
      {
        label: "Ngưỡng BMI châu Á (IDI/WPRO)",
        value: "<18.5 gầy, 18.5–22.9 bình thường, 23–24.9 thừa cân, 25–29.9 béo phì độ I, >=30 béo phì độ II",
      },
      {
        label: "Tỷ lệ vòng eo/chiều cao (#vong-eo)",
        value: "WHtR = vòng eo (cm) ÷ chiều cao (cm); chỉ số sàng lọc chu vi cơ thể, không quy đổi % mỡ",
      },
    ],
    guidance: [
      "Ưu tiên dùng cho người lớn; trẻ em và vị thành niên cần biểu đồ theo tuổi và giới.",
      "Kết quả nên đọc cùng vòng eo nếu nghi ngờ béo bụng hoặc nguy cơ chuyển hóa.",
    ],
    notFor: [
      "Không tự dùng để đặt mục tiêu điều trị cho thai kỳ, trẻ em, vận động viên, người phù hoặc mất cơ.",
    ],
    sources: [
      { label: "WHO/WPRO (2000) - The Asia-Pacific Perspective: Redefining Obesity", url: "https://iris.who.int/handle/10665/206936" },
      { label: "CDC - Adult BMI Categories", url: "https://www.cdc.gov/bmi/adult-calculator/bmi-categories.html" },
      { label: "NHLBI - Calculate Your BMI", url: "https://www.nhlbi.nih.gov/calculate-your-bmi" },
    ],
  },
  "chi-so-gi": {
    slug: "chi-so-gi",
    status: "Tra cứu GI · có nguồn",
    summary:
      "Trang này giải thích GI như một chỉ dấu tham khảo cho thực phẩm chứa carbohydrate. Nó không phải công cụ chấm điểm cá nhân hay thay thế tư vấn điều trị.",
    formulas: [
      {
        label: "Logic tra cứu",
        value: "GI được đọc từ giá trị đã có trong hồ sơ thực phẩm; không tự suy ra GI từ calo, carb hoặc màu sắc món ăn.",
      },
    ],
    guidance: [
      "GI chỉ nên được đọc cùng khẩu phần, lượng carb, cách chế biến và bối cảnh ăn uống thực tế.",
      "Với trẻ em, thai kỳ, bệnh nền hoặc đang dùng thuốc hạ đường huyết, cần ưu tiên câu hỏi lâm sàng hơn là con số GI đơn lẻ.",
    ],
    notFor: [
      "Không dùng GI đơn độc để kết luận món nào 'tốt' hay 'xấu' cho mọi người.",
    ],
    sources: [
      { label: "CDC - Diabetes and Carb Counting", url: "https://www.cdc.gov/diabetes/managing/eat-well/carb-counting.html" },
      { label: "NIDDK - Eating, Diet, & Nutrition for Diabetes", url: "https://www.niddk.nih.gov/health-information/diabetes/overview/eating-diet-nutrition" },
    ],
  },
  "tinh-gl-bua-an": {
    slug: "tinh-gl-bua-an",
    status: "Công thức tham khảo (GL & Carb)",
    summary:
      "Công cụ ước tính tải lượng đường huyết (GL) từ GI và carbohydrate khả dụng, đồng thời hỗ trợ đếm phần carb (15g/phần) cho bữa ăn.",
    formulas: [
      {
        label: "Công thức GL",
        value: "GL = GI × carbohydrate khả dụng trong khẩu phần (g) ÷ 100",
      },
      {
        label: "Phân loại GL giáo dục",
        value: "GL thấp ≤ 10, trung bình > 10 đến < 20, cao ≥ 20",
      },
      {
        label: "Đếm Carb (?tab=carb)",
        value: "carb món = carb/100g × khối lượng (g) ÷ 100; 1 phần carb ≈ 15 g",
      },
    ],
    guidance: [
      "Chỉ tính từ GI và carbohydrate khả dụng khi quy ước của nguồn dữ liệu được xác định; nguồn chưa công bố rõ quy ước sẽ được báo thiếu thay vì tự suy đoán.",
      "Tổng GL của bữa chỉ hiện khi các thành phần có carbohydrate đều đủ dữ liệu cần thiết.",
      "Cách nấu, khẩu phần, chất béo, chất đạm và đáp ứng cá nhân có thể làm đường huyết thực tế khác với ước tính.",
    ],
    notFor: [
      "Không dùng GL để tự đổi thuốc, tự tính ăn bù hoặc thay thế đo đường huyết cá nhân.",
    ],
    sources: [
      { label: "NIDDK - Diabetes and Carb Counting", url: "https://www.niddk.nih.gov/health-information/diabetes/overview/eating-diet-nutrition" },
      { label: "Harvard T.H. Chan - Glycemic Index and Glycemic Load", url: "https://nutritionsource.hsph.harvard.edu/carbohydrates/glycemic-index/" },
      { label: "FAO - Food Composition Data: carbohydrate and fibre", url: "https://www.fao.org/4/y4705e/y4705e14.htm" },
      { label: "Bảng thành phần thực phẩm Việt Nam 2007", url: "https://www.fao.org/fileadmin/templates/food_composition/documents/pdf/VTN_FCT_2007.pdf" },
      { label: "International Tables of GI and GL Values 2021", url: "https://ajcn.nutrition.org/article/S0002-9165%2822%2900494-4/fulltext" },
    ],
  },
  "tinh-nhu-cau-dam": {
    slug: "tinh-nhu-cau-dam",
    status: "Ước tính đạm · có nguồn",
    summary:
      "Trang này ước tính nhu cầu protein ban đầu theo cân nặng và tình huống phổ thông. Nó chỉ là mốc giáo dục, chưa thay thế chỉ định theo bệnh nền hoặc mục tiêu điều trị.",
    formulas: [
      {
        label: "Quy đổi tham khảo",
        value: "protein/ngày = cân nặng (kg) x mức g/kg theo profile",
      },
    ],
    guidance: [
      "Mức đạm chỉ có ý nghĩa khi đi cùng profile và bối cảnh lâm sàng đúng.",
      "Để đọc thực phẩm, nên tách rõ protein trong khẩu phần với gram thịt/cá/đậu thực tế.",
    ],
    notFor: [
      "Không dùng để tự áp dụng cho suy thận, lọc máu, thai kỳ, bệnh cấp hoặc nuôi ăn y học mà chưa được cá thể hóa.",
    ],
    sources: [
      { label: "NIH/NCBI - Dietary Reference Intakes", url: "https://www.ncbi.nlm.nih.gov/books/NBK610333/" },
      { label: "WHO - Healthy Diet", url: "https://www.who.int/news-room/fact-sheets/detail/healthy-diet" },
    ],
  },
  "doi-don-vi": {
    slug: "doi-don-vi",
    status: "Quy đổi đơn vị · có nguồn",
    summary:
      "Trang này quy đổi các đơn vị thông dụng theo giá trị chuẩn tham khảo. Nó hữu ích để đổi nhanh, nhưng không thay thế việc cân đo thực phẩm thật khi cần độ chính xác cao.",
    formulas: [
      {
        label: "Khối lượng / thể tích / năng lượng",
        value: "Dùng hệ số quy đổi chuẩn giữa g, kg, mg, ml, L, kcal, kJ và các đơn vị U.S. customary",
      },
    ],
    guidance: [
      "Một số quy đổi trong nấu ăn chỉ là xấp xỉ vì độ đầy muỗng/cốc và mật độ thực phẩm khác nhau.",
      "Nếu quy đổi sang kcal, cần phân biệt kcal, Calorie viết hoa C và kJ.",
    ],
    notFor: [
      "Không dùng bộ đổi đơn vị để kết luận dinh dưỡng cá nhân, liều thuốc hay khẩu phần điều trị.",
    ],
    sources: [
      { label: "NIST - Appendix B Conversion Factors", url: "https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors" },
      { label: "NIST - Metric Conversion Card", url: "https://www.nist.gov/pml/owm/metric-si/metric-conversion-card-sp-365" },
    ],
  },
  "nuoc-uong": {
    slug: "nuoc-uong",
    status: "Ước tính nước · có nguồn",
    summary:
      "Trang này ước tính nhu cầu nước uống cho người lớn tương đối ổn định, rồi tự dừng lại khi gặp nhóm cần cá thể hóa. Đây không phải chỉ định dịch hay mục tiêu điều trị.",
    formulas: [
      {
        label: "Logic đang dùng",
        value: "Tổng nước ước tính = 30–35 ml/kg/ngày; phần nước uống ước tính = 80% tổng nước (khoảng 20% còn lại từ thực phẩm); vận động, thời tiết nóng, thai kỳ/cho con bú và thuốc lợi tiểu hiển thị cảnh báo định tính để cá thể hóa, không cộng/trừ hệ số số học tự động",
      },
    ],
    guidance: [
      "Kết quả chỉ là mốc để hình dung nhu cầu chung, không phải mục tiêu bắt buộc.",
      "Nhóm có bệnh tim, thận, gan hoặc đang dùng lợi tiểu cần đọc như cảnh báo để hỏi chuyên môn.",
    ],
    notFor: [
      "Không dùng để tự mở rộng hoặc siết dịch ở người bệnh mà chưa có chỉ định.",
    ],
    sources: [
      { label: "NASEM - Dietary Reference Intakes for Water", url: "https://nap.nationalacademies.org/catalog/10925/dietary-reference-intakes-for-water-potassium-sodium-chloride-and-sulfate" },
      { label: "WHO - Healthy Diet", url: "https://www.who.int/news-room/fact-sheets/detail/healthy-diet" },
    ],
  },
  "tinh-calo-tieu-thu": {
    slug: "tinh-calo-tieu-thu",
    status: "Ước tính calo vận động · có công thức",
    summary:
      "Kcal vận động đang được ước tính theo mức MET tham khảo của từng hoạt động và cân nặng cơ thể; sai số tăng khi cường độ thực tế khác mô tả trong danh sách.",
    formulas: [
      {
        label: "Công thức đang dùng",
        value: "kcal ≈ MET x 3.5 x cân nặng (kg) / 200 x số phút",
      },
      {
        label: "Ý nghĩa MET",
        value: "1 MET là mức tiêu hao tương đối khi nghỉ; hoạt động càng nặng thì MET càng cao",
      },
    ],
    guidance: [
      "Phù hợp để so sánh tương đối giữa các buổi vận động hoặc để hiểu cường độ gần đúng.",
      "Không nên coi đây là số 'ăn bù' sau tập hoặc mục tiêu đốt mỡ chính xác.",
    ],
    notFor: [
      "Không dùng thay cho đơn tập luyện cá thể hóa ở người có bệnh tim mạch, hô hấp, cơ xương khớp hoặc triệu chứng khi gắng sức.",
    ],
    sources: [
      { label: "CDC - Physical Activity Guidelines for Adults", url: "https://www.cdc.gov/physical-activity-basics/guidelines/adults.html" },
      { label: "Compendium of Physical Activities", url: "https://pacompendium.com/" },
    ],
  },
  "so-sanh-thuc-pham": {
    slug: "so-sanh-thuc-pham",
    status: "So sánh theo khẩu phần",
    summary:
      "Trang này đặt 2-4 thực phẩm cạnh nhau theo 100 g để xem khác biệt dinh dưỡng. Nó giúp đọc dữ liệu chứ không xếp hạng tốt-xấu tuyệt đối cho mọi người.",
    formulas: [
      {
        label: "Cơ sở so sánh",
        value: "Mỗi chỉ số được đọc trên cùng cơ sở 100 g phần ăn được; không cộng dồn các thực phẩm.",
      },
      {
        label: "Tải lượng đường huyết (nếu có GI)",
        value: "GL tham khảo = GI × glucid (g/100 g) / 100",
      },
      {
        label: "Đánh dấu cao/thấp",
        value: "Cao/thấp = giá trị lớn nhất/nhỏ nhất trong nhóm đang chọn; không phải ngưỡng bệnh lý.",
      },
    ],
    guidance: [
      "Nên so cùng đơn vị và cùng mức dữ liệu gốc, đặc biệt khi một bên là thực phẩm sống còn một bên là món chế biến.",
      "Các vi chất có thể thay đổi mạnh theo nguồn, chế biến và độ ẩm của thực phẩm.",
    ],
    notFor: [
      "Không dùng bảng so sánh này để tự chỉnh thuốc, tự đặt chế độ điều trị hoặc quy đổi sang khẩu phần lâm sàng mà chưa cá thể hóa.",
    ],
    sources: [
      { label: "USDA FoodData Central", url: "https://fdc.nal.usda.gov/" },
      { label: "WHO - Healthy Diet", url: "https://www.who.int/news-room/fact-sheets/detail/healthy-diet" },
    ],
  },
  "nhat-ky": {
    slug: "nhat-ky",
    status: "Ghi nhật ký ăn uống",
    summary:
      "Trang này chỉ ghi lại bữa ăn và tổng hợp dữ liệu đã nhập theo ngày để người dùng mang đi đối chiếu hoặc trao đổi chuyên môn. Nó không tự diễn giải thành mục tiêu hay phác đồ.",
    formulas: [
      {
        label: "Quy đổi khẩu phần",
        value: "dưỡng chất khẩu phần = giá trị/100 g × lượng ăn thực tế (g) / 100",
      },
      {
        label: "Tổng theo ngày",
        value: "tổng ngày = Σ dưỡng chất của các món/thực phẩm đã ghi",
      },
    ],
    guidance: [
      "Nên đọc nhật ký theo xu hướng nhiều ngày thay vì chốt từ một bữa đơn lẻ.",
      "Khi có bệnh nền hoặc thuốc đang dùng, nhật ký chỉ là dữ liệu thô cần người có chuyên môn đọc cùng bối cảnh.",
    ],
    notFor: [
      "Không dùng nhật ký để tự đổi thuốc, tự kết luận khẩu phần an toàn hoặc thay thế hỏi bác sĩ.",
    ],
    sources: [
      { label: "CDC - Healthy Eating", url: "https://www.cdc.gov/healthy-weight-growth/healthy-eating/index.html" },
      { label: "WHO - Healthy Diet", url: "https://www.who.int/news-room/fact-sheets/detail/healthy-diet" },
    ],
  },
  "loc-thuc-pham": {
    slug: "loc-thuc-pham",
    status: "Lọc dữ liệu thực phẩm",
    summary:
      "Trang này lọc thực phẩm theo nhóm, trạng thái và chỉ số dinh dưỡng để người dùng tìm dữ liệu nhanh hơn. Nó là công cụ tra cứu, không phải công cụ kết luận phù hợp bệnh lý.",
    formulas: [
      {
        label: "Logic lọc",
        value: "Mỗi điều kiện chỉ áp dụng khi bản ghi có số liệu tương ứng; giá trị thiếu không được coi là 0 hoặc đạt ngưỡng.",
      },
    ],
    guidance: [
      "Nên dùng bộ lọc như một cách thu hẹp danh sách, sau đó mở trang chi tiết nếu cần đọc kỹ hơn.",
      "Các ngưỡng nhập vào chỉ là điều kiện lọc dữ liệu chứ không phải ngưỡng khuyến cáo lâm sàng.",
    ],
    notFor: [
      "Không dùng kết quả lọc để tự kết luận thực phẩm 'an toàn' hay 'nguy hiểm' cho một bệnh nền cụ thể.",
    ],
    sources: [
      { label: "USDA FoodData Central", url: "https://fdc.nal.usda.gov/" },
      { label: "WHO - Healthy Diet", url: "https://www.who.int/news-room/fact-sheets/detail/healthy-diet" },
    ],
  },
  "tim-mon-tu-nguyen-lieu": {
    slug: "tim-mon-tu-nguyen-lieu",
    status: "Tìm món theo nguyên liệu",
    summary:
      "Trang này gợi ý ý tưởng món ăn từ nguyên liệu đã chọn để hỗ trợ lên bữa ăn tại nhà. Kết quả chỉ là độ khớp nguyên liệu, không phải thực đơn điều trị hay công thức hoàn chỉnh.",
    formulas: [
      {
        label: "Điểm khớp",
        value: "điểm khớp = số nguyên liệu đã chọn xuất hiện trong món; tỷ lệ khớp = điểm khớp / tổng nguyên liệu món",
      },
      {
        label: "Thứ tự gợi ý",
        value: "xếp điểm khớp giảm dần, sau đó ưu tiên tỷ lệ khớp cao hơn và tên món theo thứ tự chữ cái",
      },
    ],
    guidance: [
      "Nên kiểm tra lại dị ứng, cách nấu, độ chín và nguyên liệu phụ trước khi áp dụng ý tưởng món.",
      "Cùng một nguyên liệu có thể cho nhiều món khác nhau, nên kết quả chỉ là gợi mở ban đầu.",
    ],
    notFor: [
      "Không dùng để tự xây thực đơn bệnh lý hoặc thay thế hướng dẫn chuyên môn về an toàn thực phẩm.",
    ],
    sources: [
      { label: "FDA - Food Safety", url: "https://www.fda.gov/food/buy-store-serve-safe-food/food-safety-home" },
      { label: "USDA FoodKeeper", url: "https://www.foodkeeperapp.com/" },
    ],
  },
  "muc-tieu-dinh-duong": {
    slug: "muc-tieu-dinh-duong",
    status: "Bộ lọc an toàn, BMR/TDEE & Macro",
    summary:
      "Công cụ ưu tiên phân tầng an toàn, ước tính năng lượng nghỉ (Mifflin-St Jeor), TDEE và quy đổi khoảng carbohydrate/chất béo/đạm theo AMDR và preset phổ thông.",
    formulas: [
      { label: "REE Mifflin-St Jeor nam", value: "10 × kg + 6,25 × cm − 5 × tuổi + 5" },
      { label: "REE Mifflin-St Jeor nữ", value: "10 × kg + 6,25 × cm − 5 × tuổi − 161" },
      { label: "Mức duy trì (TDEE)", value: "REE × hệ số hoạt động (thấp 1,20; vừa 1,55; cao 1,725)" },
      { label: "Quy đổi Macro (Atwater)", value: "1 g protein = 4 kcal; 1 g carb = 4 kcal; 1 g fat = 9 kcal (AMDR Carb 45–65% năng lượng, Fat 20–35% năng lượng)" },
    ],
    guidance: [
      "Mục tiêu hiện tại là chặn bớt các tình huống dễ bị hiểu quá tay, nhất là khi có CKD, lọc máu, thai kỳ, sụt cân nhanh hoặc thuốc phức tạp.",
      "Nếu mục tiêu là ăn lành mạnh hoặc duy trì, các con số là điểm khởi đầu để theo dõi; không phải kế hoạch điều trị hoặc macro tối ưu cho mọi người.",
    ],
    notFor: [
      "Không dùng tool này như hệ thống kê đơn kcal, macro, dịch hay muối cho người bệnh.",
    ],
    sources: [
      { label: "Mifflin et al. - Phương trình ước tính năng lượng nghỉ", url: "https://pubmed.ncbi.nlm.nih.gov/2305711/" },
      { label: "National Academies - AMDR", url: "https://www.nationalacademies.org/read/10872/chapter/12" },
      { label: "WHO - Healthy Diet", url: "https://www.who.int/news-room/fact-sheets/detail/healthy-diet" },
      { label: "NIDDK - Body Weight Planner", url: "https://www.niddk.nih.gov/health-information/weight-management/body-weight-planner" },
    ],
  },
  "nuoc-muoi-mon-an": {
    slug: "nuoc-muoi-mon-an",
    status: "Tra cứu món ăn · có nguồn",
    summary:
      "Các con số trên trang là khoảng muối ước tính theo món, nước dùng, nước chấm và khẩu phần phổ biến. Trang không thay thế nhật ký natri cá nhân hoặc tư vấn bệnh lý.",
    formulas: [
      {
        label: "Quy đổi đang dùng",
        value: "5 g muối tương đương khoảng 2000 mg natri; 1 g muối tương đương khoảng 400 mg natri",
      },
    ],
    guidance: [
      "Phù hợp để nhận diện nhanh món nào thường đội muối lên vì nước dùng, nước mắm, đồ kho hoặc thực phẩm chế biến sẵn.",
      "Món cùng tên vẫn có thể lệch nhiều nếu khác quán, khác cách nêm hoặc ăn kèm nhiều nước chấm.",
    ],
    notFor: [
      "Không dùng tool này để tự đặt mức natri, kali, phospho hoặc lượng nước cho CKD, suy tim, xơ gan và các bệnh cần theo dõi dịch.",
    ],
    sources: [
      { label: "WHO - Sodium Reduction", url: "https://www.who.int/news-room/fact-sheets/detail/sodium-reduction" },
      { label: "WHO - Healthy Diet", url: "https://www.who.int/news-room/fact-sheets/detail/healthy-diet" },
    ],
  },
  "duong-do-uong": {
    slug: "duong-do-uong",
    status: "Tra cứu đồ uống & Đường tự do WHO",
    summary:
      "Trang kết hợp tra cứu gram đường trong đồ uống phổ biến và quy đổi tỷ lệ đường tự do theo khuyến nghị WHO (<10% và <5% năng lượng/ngày).",
    formulas: [
      {
        label: "Tra cứu đồ uống",
        value: "Tra cứu trực tiếp số gram đường theo khẩu phần tham khảo cố định của 26 đồ uống phổ biến.",
      },
      {
        label: "Tỷ lệ đường tự do WHO (#duong-tu-do)",
        value: "Năng lượng đường (kcal) = đường tự do (g) × 4; Tỷ lệ (%) = (năng lượng đường / kcal ngày) × 100 (mốc WHO <10%, <5%)",
      },
    ],
    guidance: [
      "Ưu tiên đọc cùng dung tích thật, topping, đá, mức đường chọn thêm và Nutrition Facts khi có.",
      "Hữu ích nhất khi dùng để so sánh cùng một nhóm đồ uống, ví dụ trà sữa với nước ngọt hoặc cà phê sữa.",
    ],
    notFor: [
      "Không dùng tool này để tự kết luận kiểm soát đường huyết cá nhân hoặc thay đổi thuốc chỉ dựa trên một đồ uống.",
    ],
    sources: [
      { label: "WHO - Sugars intake for adults and children", url: "https://www.who.int/publications/i/item/9789241549028" },
      { label: "WHO - Healthy Diet", url: "https://www.who.int/news-room/fact-sheets/detail/healthy-diet" },
      { label: "MedlinePlus - Food Labeling", url: "https://medlineplus.gov/foodlabeling.html" },
    ],
  },
  "tra-cuu-nhu-cau-dinh-duong": {
    slug: "tra-cuu-nhu-cau-dinh-duong",
    status: "Có bảng RNI Việt Nam 2026",
    summary:
      "Công cụ tra cứu snapshot từ bảng nhu cầu dinh dưỡng khuyến nghị của Viện Dinh dưỡng Quốc gia, lọc theo nhóm tuổi, giới, mức lao động và tình trạng sinh lý.",
    formulas: [
      {
        label: "Logic tra cứu",
        value: "Khóa theo nhóm tuổi × giới × mức lao động × tình trạng sinh lý; hiển thị nguyên giá trị RNI và đơn vị từ nguồn, không nội suy thành mục tiêu cá nhân.",
      },
      {
        label: "Phạm vi",
        value: "15 nhóm tuổi từ 0–5 tháng đến ≥75 tuổi; năng lượng, đạm, béo, bột đường, vitamin, khoáng chất, natri và muối tương đương khi nguồn có công bố.",
      },
    ],
    guidance: [
      "Dùng để tham khảo và đối chiếu khẩu phần của người khỏe mạnh; dấu “–” là nguồn không công bố, không phải giá trị bằng 0.",
      "Khi cần BMR/TDEE, macro theo cân nặng hoặc khẩu phần điều trị, chuyển sang công cụ chuyên biệt và trao đổi với chuyên gia.",
    ],
    notFor: [
      "Không dùng bảng RNI để tự ép ăn, giảm cân, đổi sữa/thuốc hoặc điều trị bệnh nền.",
      "Trẻ nhỏ, thai kỳ nguy cơ cao, đa thai, suy dinh dưỡng, bệnh thận/tim và rối loạn chuyển hóa cần cá thể hóa lâm sàng.",
    ],
    sources: [
      { label: "Viện Dinh dưỡng Quốc gia - Tra cứu nhu cầu dinh dưỡng", url: "https://viendinhduong.vn/vi/cong-cu-va-tien-ich/nhu-cau-dinh-duong" },
      { label: "Viện Dinh dưỡng Quốc gia - Cập nhật khuyến nghị 2026", url: "https://viendinhduong.vn/vi/article/tin-tuc/6a70094d06fb0c475f0ac123" },
    ],
  },
  "dinh-duong-thai-ky": {
    slug: "dinh-duong-thai-ky",
    status: "Có công thức tham khảo và cổng an toàn",
    summary:
      "Trang thai kỳ tính BMI trước thai kỳ, khoảng tăng cân theo nhóm BMI, mốc năng lượng bổ sung cho một thai và DRI vi chất; đa thai, tuổi vị thành niên và yếu tố nguy cơ được chuyển sang cá thể hóa.",
    formulas: [
      { label: "BMI trước thai kỳ", value: "BMI = cân nặng trước thai kỳ (kg) / [chiều cao (m)]²" },
      { label: "Khoảng tăng cân", value: "Tra theo BMI trước thai kỳ và loại thai; thai đôi dùng bảng riêng, không nội suy thành mục tiêu cá nhân." },
      { label: "Năng lượng bổ sung", value: "Một thai: tam cá nguyệt 1 = 0 kcal/ngày; tam cá nguyệt 2 = +340 kcal/ngày; tam cá nguyệt 3 = +450 kcal/ngày." },
      { label: "Tăng cân theo tuần", value: "Mốc tuần 14 trở đi = 0,5–2 kg trong tam cá nguyệt 1 + số tuần sau tuần 13 × tốc độ theo nhóm BMI; chỉ hiển thị cho người lớn, thai đơn không có cờ lâm sàng." },
    ],
    guidance: [
      "Dùng khoảng tăng cân và năng lượng như mốc giáo dục, không coi là mục tiêu bắt buộc hay đơn thuốc.",
      "Các quyết định về tăng cân thai kỳ, bổ sung sắt, acid folic, canxi hoặc kiểm soát đường huyết phải bám hồ sơ thai và xét nghiệm.",
    ],
    notFor: [
      "Không tự dùng tool này để tăng giảm ăn mạnh, tự bổ sung liều cao hoặc thay đổi thuốc trong thai kỳ.",
    ],
    sources: [
      { label: "CDC - Weight Gain During Pregnancy", url: "https://www.cdc.gov/maternal-infant-health/pregnancy-weight/index.html" },
      { label: "ACOG - How much weight should I gain during pregnancy?", url: "https://www.acog.org/womens-health/experts-and-stories/ask-acog/how-much-weight-should-i-gain-during-pregnancy" },
      { label: "NIH ODS - Pregnancy fact sheet for health professionals", url: "https://ods.od.nih.gov/factsheets/Pregnancy-HealthProfessional/" },
      { label: "WHO - Healthy Diet", url: "https://www.who.int/news-room/fact-sheets/detail/healthy-diet" },
      { label: "WHO - Breastfeeding", url: "https://www.who.int/health-topics/breastfeeding" },
    ],
  },
  "nhu-cau-dinh-duong-tre-em": {
    slug: "nhu-cau-dinh-duong-tre-em",
    status: "Có bảng kcal tham khảo và cổng an toàn",
    summary:
      "Trang trẻ em đưa khoảng năng lượng theo nhóm tuổi 2–18, giới và mức vận động; trẻ dưới 2 tuổi hoặc có yếu tố lâm sàng không bị gán một con số tự động.",
    formulas: [
      { label: "Khoảng năng lượng", value: "Tra bảng NHLBI/NIH theo nhóm tuổi × giới × mức vận động (ít, vừa, năng động); đây là khoảng tham khảo, không phải phép nội suy cá nhân." },
      { label: "BMI thô (nếu nhập đủ số đo)", value: "BMI thô = cân nặng (kg) / [chiều cao (m)]²; chỉ hiển thị để đối chiếu, không phân loại bằng ngưỡng BMI người lớn." },
      { label: "Cổng an toàn", value: "Trẻ dưới 2 tuổi hoặc có cờ tăng trưởng/bệnh lý được chuyển sang theo dõi biểu đồ WHO và chuyên gia, không tự gán kcal." },
    ],
    guidance: [
      "Đọc khoảng kcal cùng biểu đồ tăng trưởng, tiền sử ăn uống và mốc phát triển của trẻ.",
      "Trẻ 6-23 tháng cần tiếp cận theo nguyên tắc ăn bổ sung, đa dạng thực phẩm và tần suất bữa phù hợp tuổi.",
    ],
    notFor: [
      "Không dùng như bảng số cá nhân hóa cho trẻ suy dinh dưỡng, dị ứng, bệnh mạn, sinh non hoặc đang điều trị nội trú.",
    ],
    sources: [
      { label: "NHLBI/NIH - Integrated Guidelines (energy needs table)", url: "https://www.nhlbi.nih.gov/health-topics/integrated-guidelines-for-cardiovascular-health-and-risk-reduction-in-children-and-adolescents/integrated-guidelines-for-cardiovascular-health-and-risk-reduction-in-children-and-adolescents-full-report" },
      { label: "WHO - Child Growth Standards", url: "https://www.who.int/tools/child-growth-standards" },
      { label: "WHO - Infant and Young Child Feeding", url: "https://www.who.int/news-room/fact-sheets/detail/infant-and-young-child-feeding" },
      { label: "NIH/NCBI - Dietary Reference Intakes Reference Tables", url: "https://www.ncbi.nlm.nih.gov/books/NBK208874/" },
    ],
  },
  "theo-doi-suc-khoe": {
    slug: "theo-doi-suc-khoe",
    status: "Ghi và xuất dữ liệu",
    summary:
      "Trang ghi và xuất lại số liệu do người dùng nhập; không phân tầng nguy cơ hoặc diễn giải chỉ số thay cho bác sĩ.",
    formulas: [
      {
        label: "Logic ghi nhận",
        value: "Mỗi bản ghi = thời điểm + chỉ số + đơn vị + ghi chú; dữ liệu được giữ nguyên để theo dõi xu hướng, không tự suy diễn chẩn đoán.",
      },
    ],
    guidance: [
      "Phù hợp để gom dữ liệu trước buổi khám hoặc theo dõi xu hướng cá nhân theo hướng dẫn sẵn có.",
      "Khi chỉ số bất thường lặp lại hoặc kèm triệu chứng, nên liên hệ cơ sở y tế thay vì chờ đủ nhiều lần nhập.",
    ],
    notFor: [
      "Không dùng nhật ký này như hệ thống chẩn đoán, cảnh báo cấp cứu hoặc quyết định đổi thuốc.",
    ],
    sources: [
      { label: "CDC - About High Blood Pressure", url: "https://www.cdc.gov/high-blood-pressure/about/index.html" },
      { label: "NIDDK - Diabetes Tests and Diagnosis", url: "https://www.niddk.nih.gov/health-information/diabetes/overview/tests-diagnosis" },
    ],
  },
  "tuong-tac-thuoc-thuc-pham": {
    slug: "tuong-tac-thuoc-thuc-pham",
    status: "Bảng tra cứu có nguồn, không cá thể hóa",
    summary:
      "Tra 10 nhóm tương tác thuốc - thực phẩm thường gặp bằng từ khóa; nội dung giúp chuẩn bị câu hỏi, không chấm mức độ nguy cơ cho một đơn thuốc cụ thể.",
    formulas: [
      {
        label: "Công thức nguy cơ",
        value: "Không chấm điểm nguy cơ; hệ thống chỉ lọc theo từ khóa trên 10 thẻ tương tác đã được rà soát nguồn.",
      },
      {
        label: "Khoảng cách dùng",
        value: "Chỉ nêu khoảng cách uống hoặc lượng thực phẩm khi nguồn chính thức có hướng dẫn; nhãn chế phẩm và dược sĩ là ưu tiên cuối cùng.",
      },
    ],
    guidance: [
      "Tìm theo hoạt chất và thực phẩm, sau đó đối chiếu đúng tên thuốc, hàm lượng và dạng bào chế trên toa.",
      "Đặc biệt thận trọng khi có warfarin, insulin, thuốc hạ đường huyết, statin, thuốc tuyến giáp, thuốc ghép tạng hoặc bệnh thận.",
      "Nếu có triệu chứng bất thường như chảy máu, ngất, đau ngực, đau đầu dữ dội hoặc khó thở, cần liên hệ y tế khẩn cấp.",
    ],
    notFor: [
      "Không dùng trang này để tự ngừng thuốc, đổi liều, tự áp dụng khoảng cách uống cho một thuốc khác hoặc tự điều trị bệnh mạn tính.",
    ],
    sources: [
      { label: "MedlinePlus - Medicines", url: "https://medlineplus.gov/medicines.html" },
      { label: "MedlinePlus - Warfarin instructions", url: "https://medlineplus.gov/ency/patientinstructions/000292.htm" },
      { label: "MedlinePlus - Levothyroxine", url: "https://medlineplus.gov/druginfo/meds/a682461.html" },
      { label: "NHS - Statins", url: "https://www.nhs.uk/medicines/statins/" },
      { label: "FDA - Potassium chloride food labeling", url: "https://www.fda.gov/food/hfp-constituent-updates/fda-issues-final-guidance-potassium-chloride-food-labeling" },
    ],
  },
  "danh-gia-bua-an": {
    slug: "danh-gia-bua-an",
    status: "Đánh giá khẩu phần Việt",
    summary:
      "Trang này cộng năng lượng và đa lượng của bữa ăn Việt theo khối lượng gram nhập vào, đồng thời áp dụng bộ lọc cờ lâm sàng để nhận diện trường hợp cần cá thể hóa.",
    formulas: [
      {
        label: "Quy đổi lõi",
        value: "chỉ số khẩu phần = dữ liệu/100g × gram thực ăn ÷ 100",
      },
    ],
    guidance: [
      "Giá trị hiển thị phụ thuộc dữ liệu món, công thức và khối lượng đã nhập.",
      "Nên xem cùng cờ cần cá thể hóa, nhất là khi có bệnh nền hoặc thuốc đang dùng.",
    ],
    notFor: [
      "Không dùng để tự ra phác đồ ăn điều trị hoặc tự chỉnh thuốc, insulin hay lợi tiểu.",
    ],
    sources: [
      { label: "USDA FoodData Central", url: "https://fdc.nal.usda.gov/" },
      { label: "NIH/NCBI - Dietary Reference Intakes", url: "https://www.ncbi.nlm.nih.gov/books/NBK610333/" },
    ],
  },
  "danh-sach-di-cho": {
    slug: "danh-sach-di-cho",
    status: "Lập danh sách theo lựa chọn",
    summary: "Trang tổng hợp danh sách mua sắm từ món hoặc thực phẩm người dùng chọn; không tính nhu cầu dinh dưỡng hay khẩu phần điều trị.",
    formulas: [
      {
        label: "Khối lượng cần mua",
        value: "tổng cần mua = Σ khối lượng nguyên liệu của các món đã chọn, gộp theo foodId",
      },
    ],
    guidance: ["Cần kiểm tra lại dị ứng, nhãn thực phẩm, lượng dùng thực tế và an toàn bảo quản trước khi mua."],
    notFor: ["Không dùng danh sách này để thay thế thực đơn điều trị hoặc hướng dẫn dị ứng cá thể."],
    sources: [
      { label: "FDA - Food Safety", url: "https://www.fda.gov/food/buy-store-serve-safe-food/food-safety-home" },
    ],
  },
  "dia-an-lanh-manh": {
    slug: "dia-an-lanh-manh",
    status: "Khung bữa ăn giáo dục",
    summary: "Trang minh họa cách cân đối nhóm thực phẩm trong bữa ăn; không tạo tỷ lệ macro hoặc khẩu phần bắt buộc theo bệnh lý.",
    formulas: [
      {
        label: "Logic mô hình đĩa",
        value: "Bữa ăn được mô tả theo nhóm thực phẩm và tỷ lệ minh họa; không quy đổi thành gram hoặc mục tiêu năng lượng cá nhân.",
      },
    ],
    guidance: ["Nên điều chỉnh món, lượng ăn, văn hóa ẩm thực và tình trạng sức khỏe theo từng người."],
    notFor: ["Không dùng sơ đồ đĩa ăn như đơn điều trị cho bệnh thận, đái tháo đường, thai kỳ hoặc trẻ em."],
    sources: [
      { label: "WHO - Healthy Diet", url: "https://www.who.int/news-room/fact-sheets/detail/healthy-diet" },
    ],
  },
  "lap-thuc-don-tuan": {
    slug: "lap-thuc-don-tuan",
    status: "Gợi ý thực đơn tuần",
    summary: "Trang sắp xếp gợi ý món theo ngày; không suy diễn thành nhu cầu kcal, macro hoặc chỉ định bệnh lý cá nhân.",
    formulas: [
      {
        label: "Phân bổ năng lượng ngày",
        value: "sáng 25%, trưa 35%, chiều 10%, tối 30% mục tiêu kcal đã chọn",
      },
      {
        label: "Tổng tuần",
        value: "trung bình/ngày = tổng dinh dưỡng của kế hoạch / 7 ngày",
      },
    ],
    guidance: ["Nên xem thực đơn như điểm khởi đầu và điều chỉnh theo khẩu phần, ngân sách, mùa vụ, dị ứng và tình trạng sức khỏe."],
    notFor: ["Không dùng thực đơn tuần như phác đồ giảm cân hay dinh dưỡng điều trị."],
    sources: [
      { label: "WHO - Healthy Diet", url: "https://www.who.int/news-room/fact-sheets/detail/healthy-diet" },
    ],
  },
  "them-thuc-pham-dong-goi": {
    slug: "them-thuc-pham-dong-goi",
    status: "Nhập nhãn thực phẩm có kiểm soát",
    summary: "Trang hỗ trợ ghi thực phẩm đóng gói từ nhãn; không thay đổi số liệu dinh dưỡng bằng công thức suy diễn.",
    formulas: [
      {
        label: "Quy đổi theo nhãn",
        value: "Dưỡng chất khẩu phần = giá trị trên nhãn × số khẩu phần người dùng nhập; không nội suy trường bị bỏ trống.",
      },
    ],
    guidance: ["Cần ưu tiên thông tin trên nhãn, khẩu phần ghi bởi nhà sản xuất và ngày cập nhật sản phẩm."],
    notFor: ["Không dùng dữ liệu tự nhập thay cho thông tin sản phẩm khi nhãn đã thay đổi hoặc có yêu cầu dị ứng."],
    sources: [
      { label: "FDA - Nutrition Facts Label", url: "https://www.fda.gov/food/nutrition-facts-label/how-understand-and-use-nutrition-facts-label" },
    ],
  },
  "tra-cuu-thuc-pham-viet": {
    slug: "tra-cuu-thuc-pham-viet",
    status: "Tra cứu dữ liệu thực phẩm",
    summary: "Trang tra cứu thực phẩm theo dữ liệu thư viện, tên gọi và alias đã kiểm duyệt; không tính khẩu phần hoặc đưa ra kết luận bệnh lý.",
    formulas: [
      {
        label: "Quy đổi khẩu phần",
        value: "Dưỡng chất khẩu phần = giá trị trên 100 g × khối lượng nhập (g) / 100",
      },
      {
        label: "Làm tròn hiển thị",
        value: "Số nguyên giữ nguyên; số thập phân hiển thị tối đa 1 chữ số để đọc nhanh.",
      },
    ],
    guidance: ["Cần đối chiếu trạng thái tươi, luộc, khô hoặc chế biến và phần ăn trước khi dùng số liệu."],
    notFor: ["Không dùng kết quả tìm kiếm thay cho khuyến nghị điều trị hoặc nhãn của một sản phẩm thương mại cụ thể."],
    sources: [
      { label: "Viện Dinh dưỡng - Giá trị dinh dưỡng thực phẩm", url: "https://viendinhduong.vn/vi/cong-cu-va-tien-ich/gia-tri-dinh-duong-thuc-pham" },
    ],
  },
  "tinh-chat-xo": {
    slug: "tinh-chat-xo",
    status: "Ước tính chất xơ · có nguồn",
    summary:
      "Công cụ cộng lượng chất xơ từ dữ liệu thực phẩm Việt Nam theo khẩu phần nhập vào và đối chiếu với mốc giáo dục mặc định (25 g/ngày), không thay thế chỉ định điều trị.",
    formulas: [
      {
        label: "Quy đổi khẩu phần",
        value: "Chất xơ món = chất xơ/100 g × khối lượng ăn vào (g) / 100; tổng ngày = tổng các món đã chọn",
      },
      {
        label: "Mốc đối chiếu mặc định",
        value: "25 g chất xơ tự nhiên/ngày (có thể tùy chỉnh 1–100 g/ngày để tham khảo)",
      },
    ],
    guidance: [
      "Nên tăng chất xơ từ từ qua rau, đậu, trái cây nguyên quả và ngũ cốc nguyên hạt kèm uống đủ nước.",
      "Nhu cầu cá nhân có thể thay đổi theo tuổi, mức năng lượng và khả năng dung nạp tiêu hóa.",
    ],
    notFor: [
      "Không tự áp dụng cho người đang tắc ruột, hẹp ruột, tiêu chảy cấp, đợt cấp bệnh viêm ruột hoặc đang được bác sĩ dặn chế độ ăn ít chất xơ.",
    ],
    sources: [
      { label: "WHO - Carbohydrate intake for adults and children", url: "https://www.who.int/publications/i/item/9789240073593" },
      { label: "WHO - Healthy Diet", url: "https://www.who.int/news-room/fact-sheets/detail/healthy-diet" },
    ],
  },
  "sang-loc-suy-dinh-duong": {
    slug: "sang-loc-suy-dinh-duong",
    status: "Sàng lọc giáo dục · khung GLIM/ESPEN",
    summary:
      "Công cụ sàng lọc giáo dục cho người lớn dựa trên các dấu hiệu hình thái (BMI thấp, sụt cân) và yếu tố nguyên nhân (giảm ăn/hấp thu, viêm) theo khung GLIM, giúp nhận diện khi nào nên đi đánh giá dinh dưỡng chuyên môn.",
    formulas: [
      {
        label: "Dấu hiệu hình thái đang kiểm tra",
        value: "BMI thấp (<18.5 nếu <70 tuổi hoặc <20 nếu >=70 tuổi) hoặc sụt cân >5% so với cân nặng 6 tháng trước",
      },
      {
        label: "Ngưỡng gợi ý trao đổi chuyên môn",
        value: "Có đồng thời ít nhất 1 dấu hiệu hình thái và 1 yếu tố nguyên nhân (ăn giảm/kém hấp thu hoặc bệnh cấp/viêm) -> nên đánh giá sớm",
      },
    ],
    guidance: [
      "Kết quả chỉ hỗ trợ chuẩn bị thông tin khi đi khám; kết quả âm tính cũng không loại trừ suy dinh dưỡng nếu vẫn sụt cân hoặc ăn kém.",
      "Chẩn đoán suy dinh dưỡng lâm sàng cần đánh giá đầy đủ thêm khối cơ, xét nghiệm và bệnh sử bởi bác sĩ hoặc chuyên gia dinh dưỡng.",
    ],
    notFor: [
      "Không dùng để tự chẩn đoán suy dinh dưỡng, không áp dụng cho trẻ em, thai kỳ hoặc người phù/cổ trướng làm sai lệch cân nặng.",
      "Không tự ý dùng sản phẩm bổ sung dinh dưỡng đường uống hoặc nuôi ăn y học thay cho thăm khám khi có sụt cân nhanh, khó nuốt hoặc nôn kéo dài.",
    ],
    sources: [
      { label: "GLIM Criteria for the Diagnosis of Malnutrition (Cederholm et al., 2019)", url: "https://www.clinicalnutritionjournal.com/article/S0261-5614(18)31344-X/fulltext" },
      { label: "ESPEN Guidelines on Clinical Nutrition", url: "https://www.espen.org/guidelines-home/espen-guidelines" },
    ],
  },
};

export function getToolMethodology(pathname: string) {
  if (!pathname.startsWith("/cong-cu/")) return null;
  const slug = pathname.split("/").filter(Boolean)[1];
  if (!slug) return null;
  return TOOL_METHODOLOGY_BY_SLUG[slug] ?? null;
}
