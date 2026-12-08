import { articleBySlug, articles, type ArticleMeta } from "./articles";
import { canonicalAudienceList } from "../utils/audience";
import type { IconName } from "../components/ui/Icon.astro";

export interface DiseaseHubFaqItem {
  q: string;
  a: string;
  href?: string;
}

export interface DiseaseHubConfig {
  id: string;
  name: string;
  shortName: string;
  emoji: string;
  icon?: IconName;
  specialty: string;
  audience: string[];
  monAnProfile?: "diabetes" | "hypertension" | "weight";
  description: string;
  intro: string;
  tldr?: string;
  heroPoints: string[];
  foundationSlugs: string[];
  menuSlugs: string[];
  mythSlugs: string[];
  mythTitle?: string;
  mythDescription?: string;
  faqItems?: DiseaseHubFaqItem[];
  toolLinks: { href: string; label: string }[];
}

export const diseaseHubs: DiseaseHubConfig[] = [
  {
    id: "tieu-duong",
    name: "Đái tháo đường",
    shortName: "Đái tháo đường",
    emoji: "🩸",
    icon: "droplet",
    specialty: "noi-tiet",
    audience: ["diabetes"],
    monAnProfile: "diabetes",
    description: "Lộ trình đọc cho người đái tháo đường: bài nền tảng, hiểu lầm thường gặp, thực đơn mẫu và công cụ áp dụng.",
    intro: "Trang này gom các bài quan trọng nhất về ăn uống với đái tháo đường để người mới chẩn đoán hoặc đang muốn điều chỉnh bữa ăn có thể bắt đầu đúng chỗ.",
    tldr: "Không cần bỏ cơm hay kiêng tuyệt đối trái cây; trọng tâm là chia đều tinh bột theo bữa, ưu tiên rau và đạm nạc, hạn chế đường lỏng và theo dõi đường huyết.",
    heroPoints: [
      "Không cần bỏ hoàn toàn cơm hay trái cây.",
      "Ưu tiên kiểm soát khẩu phần, giờ ăn và chất lượng tinh bột.",
      "Kết hợp bài viết, thực đơn và công cụ theo dõi đường huyết.",
    ],
    foundationSlugs: ["dai-thao-duong", "tien-dai-thao-duong", "tien-dai-thao-duong-di-lam-ban-ron", "tieu-duong-an-com-duoc-khong", "com-trang-tieu-duong", "di-cho-tieu-duong"],
    menuSlugs: ["thuc-don-tieu-duong", "thuc-don-tieu-duong-ban-ron", "thuc-don-tieu-duong-binh-dan", "thuc-don-tieu-duong-nguoi-gia"],
    mythSlugs: ["sai-lam-tieu-duong-bo-com", "canh-bao-hieu-lam-com-tieu-duong", "dung-tin-ngay-gao-lut-tieu-duong", "dung-tin-ngay-mat-ong-tieu-duong"],
    faqItems: [
      { q: "Người đái tháo đường có phải bỏ hoàn toàn cơm trắng không?", a: "Không. Cơm trắng vẫn ăn được nếu kiểm soát lượng mỗi bữa và ăn kèm đủ rau xanh, đạm nạc để làm chậm tăng đường huyết.", href: "/hoi-dap#tieu-duong" },
      { q: "Gạo lứt hay mật ong có dùng thoải mái được không?", a: "Không. Gạo lứt vẫn là tinh bột và mật ong vẫn là đường; đều cần tính vào tổng khẩu phần trong ngày.", href: "/dung-tin-ngay/dung-tin-ngay-gao-lut-tieu-duong" },
    ],
    toolLinks: [
      { href: "/cong-cu/tinh-gl-bua-an?tab=carb", label: "Tính carb" },
      { href: "/cong-cu/tinh-gl-bua-an", label: "Tính GL bữa ăn" },
      { href: "/cong-cu/lap-thuc-don-tuan?mode=day", label: "Lập kế hoạch bữa ăn" },
    ],
  },
  {
    id: "cao-huyet-ap",
    name: "Tăng huyết áp",
    shortName: "Tăng huyết áp",
    emoji: "🫗",
    icon: "heart",
    specialty: "tim-mach",
    audience: ["hypertension"],
    monAnProfile: "hypertension",
    description: "Tập trung vào giảm muối thực tế, nhận diện natri ẩn, thực đơn dễ áp dụng và các mẹo ăn ngoài hàng quán.",
    intro: "Nếu người dùng chỉ nhớ một việc khi bắt đầu, đó là giảm natri từ nước chấm, đồ chế biến sẵn và điều chỉnh khẩu vị dần dần thay vì kiêng cực đoan.",
    tldr: "Giảm tổng lượng natri mỗi ngày bằng cách bớt nước chấm, đồ hộp, mì gói và tăng rau xanh, trái cây tươi theo mô hình DASH.",
    heroPoints: [
      "Giảm muối quan trọng hơn việc chỉ bỏ món mặn nhìn thấy được.",
      "Rau, trái cây và món nấu tại nhà giúp kiểm soát huyết áp tốt hơn.",
      "Có thể dùng thực đơn riêng cho người bận rộn hoặc người lớn tuổi.",
    ],
    foundationSlugs: ["tang-huyet-ap", "tang-huyet-ap-natri-an-trong-mon-viet", "huyet-ap-cao-muoi-an-o-dau", "cao-huyet-ap-dash-diet", "che-do-dash-tang-huyet-ap", "giam-muoi-mon-ngon"],
    menuSlugs: ["thuc-don-tang-huyet-ap", "thuc-don-huyet-ap-ban-ron", "thuc-don-huyet-ap-binh-dan", "thuc-don-huyet-ap-nguoi-gia"],
    mythSlugs: ["sai-lam-an-nhat", "canh-bao-hieu-lam-an-nhat-muoi"],
    faqItems: [
      { q: "Ăn nhạt có phải là bỏ muối hoàn toàn không?", a: "Không. Cơ thể vẫn cần một lượng natri nhất định; mục tiêu là giảm tổng natri từ gia vị, nước chấm và đồ chế biến sẵn.", href: "/hoi-dap#huyet-ap" },
      { q: "Nguồn muối ẩn nào dễ bị bỏ sót trong bữa ăn Việt?", a: "Nước mắm, bột nêm, đồ kho mặn, mì gói, chả lụa, dưa muối và nước dùng phở/bún ăn ngoài quán.", href: "/kien-thuc-dinh-duong/tang-huyet-ap-natri-an-trong-mon-viet" },
    ],
    toolLinks: [
      { href: "/cong-cu/theo-doi-suc-khoe", label: "Theo dõi sức khỏe" },
      { href: "/cong-cu/nuoc-muoi-mon-an", label: "Ước tính muối món ăn" },
      { href: "/cong-cu/lap-thuc-don-tuan?mode=day", label: "Lập kế hoạch bữa ăn" },
      { href: "/cong-cu/danh-sach-di-cho", label: "Danh sách đi chợ" },
    ],
  },
  {
    id: "gout-axit-uric",
    name: "Gout và axit uric cao",
    shortName: "Gout",
    emoji: "🦶",
    icon: "activity",
    specialty: "noi-tiet",
    audience: ["gout"],
    description: "Lối vào cho gout và acid uric cao: nền tảng, hiểu lầm về đạm, thực đơn thấp purin và mẹo áp dụng hằng ngày.",
    intro: "Người bệnh gout thường bị kéo vào hai cực: kiêng quá mức hoặc coi nhẹ bia rượu, nước ngọt. Hub này đưa về các điểm thực hành quan trọng nhất.",
    tldr: "Không cần kiêng sạch mọi nguồn đạm; ưu tiên bỏ bia rượu, giảm nước ngọt đường fructose, uống đủ nước và chọn đạm ít purin như trứng, sữa ít béo, đậu hũ.",
    heroPoints: [
      "Không phải mọi cơn gout đều do ăn quá nhiều thịt.",
      "Kiểm soát bia rượu, nước ngọt và nước uống hằng ngày rất quan trọng.",
      "Có thể chọn đạm phù hợp thay vì bỏ hết thực phẩm giàu đạm.",
    ],
    foundationSlugs: ["gout", "dinh-duong-benh-gout-axit-uric", "tang-acid-uric", "gout-khong-chi-kieng-thit-do"],
    menuSlugs: ["thuc-don-gout", "thuc-don-gout-ban-ron", "thuc-don-gout-binh-dan", "thuc-don-gout-nguoi-gia"],
    mythSlugs: ["sai-lam-gout-chi-do-thit", "canh-bao-hieu-lam-gout-dam"],
    faqItems: [
      { q: "Người bệnh gout có ăn được đậu hũ và rau xanh không?", a: "Có. Thực phẩm thực vật giàu purin vừa phải như đậu hũ và rau xanh không làm tăng nguy cơ cơn gout cấp như thịt đỏ, nội tạng hay bia rượu.", href: "/hoi-dap#gout" },
      { q: "Nước ngọt có đường có làm tăng acid uric không?", a: "Có. Đường fructose trong nước ngọt và nước ép công nghiệp làm tăng tổng hợp acid uric, dễ kích hoạt cơn gout.", href: "/kien-thuc-dinh-duong/gout" },
    ],
    toolLinks: [
      { href: "/cong-cu/lap-thuc-don-tuan?mode=day", label: "Lập kế hoạch bữa ăn" },
      { href: "/cong-cu/danh-gia-bua-an", label: "Đánh giá bữa ăn" },
      { href: "/cong-cu/danh-sach-di-cho", label: "Danh sách đi chợ" },
      { href: "/cong-cu/so-sanh-thuc-pham", label: "So sánh thực phẩm" },
    ],
  },
  {
    id: "gan-nhiem-mo",
    name: "Gan nhiễm mỡ",
    shortName: "Gan nhiễm mỡ",
    emoji: "🫁",
    icon: "liver",
    specialty: "tieu-hoa",
    audience: ["fatty-liver"],
    description: "Dành cho người có gan nhiễm mỡ, men gan cao hoặc rối loạn chuyển hóa muốn bắt đầu từ các thay đổi bền vững.",
    intro: "Điều thường cần sửa trước là nước ngọt, bữa ăn nhiều tinh bột tinh chế, đồ uống có cồn và nhịp sống ít vận động hơn là chỉ chăm chăm vào mỡ động vật.",
    tldr: "Cắt giảm đường lỏng, rượu bia và tinh bột tinh chế quan trọng hơn việc chỉ kiêng mỡ; giảm 5–10% cân nặng bền vững giúp cải thiện mỡ gan rõ rệt.",
    heroPoints: [
      "Giảm đường lỏng và tổng năng lượng thường quan trọng hơn cắt cực đoan một nhóm thực phẩm.",
      "Thực đơn nên thực tế để dùng lâu dài, không phải ăn kiêng ngắn ngày.",
      "Người gầy vẫn có thể bị gan nhiễm mỡ và cần cách tiếp cận khác.",
    ],
    foundationSlugs: ["gan-nhiem-mo", "gan-nhiem-mo-giam-can-vong-eo", "gan-nhiem-mo-an-ngoai-di-lam", "gan-nhiem-mo-nguoi-gay"],
    menuSlugs: ["thuc-don-gan-nhiem-mo", "thuc-don-gan-nhiem-mo-ban-ron", "thuc-don-gan-nhiem-mo-binh-dan", "thuc-don-gan-nhiem-mo-nguoi-gia"],
    mythSlugs: ["sai-lam-gan-nhiem-mo-an-mo"],
    faqItems: [
      { q: "Người gầy có bị gan nhiễm mỡ không?", a: "Có. Người cân nặng bình thường nhưng tích mỡ nội tạng, ít vận động hoặc hay dùng đồ ngọt, rượu bia vẫn có thể bị gan nhiễm mỡ.", href: "/hoi-dap#gan" },
      { q: "Có nên uống thuốc bổ gan để khỏi gan nhiễm mỡ?", a: "Không có thuốc bổ gan nào thay thế được việc điều chỉnh ăn uống, giảm đường, bỏ rượu bia và kiểm soát cân nặng.", href: "/dung-tin-ngay/canh-bao-hieu-lam-gan-bo-gan" },
    ],
    toolLinks: [
      { href: "/cong-cu/muc-tieu-dinh-duong", label: "Mục tiêu dinh dưỡng" },
      { href: "/cong-cu/muc-tieu-dinh-duong?tab=energy", label: "Tính nhu cầu năng lượng" },
      { href: "/cong-cu/lap-thuc-don-tuan", label: "Lập thực đơn tuần" },
      { href: "/cong-cu/danh-gia-bua-an", label: "Đánh giá bữa ăn" },
    ],
  },
  {
    id: "beo-phi-chuyen-hoa",
    name: "Béo phì và hội chứng chuyển hóa",
    shortName: "Béo phì, chuyển hóa",
    emoji: "⚖️",
    icon: "scale",
    specialty: "noi-tiet",
    audience: ["weight-loss", "diabetes"],
    monAnProfile: "weight",
    description: "Lối vào cho béo phì, béo bụng, kháng insulin và hội chứng chuyển hóa, với trọng tâm giảm cân bền vững.",
    intro: "Nhóm này phù hợp khi vòng eo tăng, triglyceride cao, gan nhiễm mỡ hoặc nghi kháng insulin dù chưa được chẩn đoán đái tháo đường.",
    tldr: "Giảm 5–10% cân nặng hiện tại một cách ổn định đã giúp cải thiện rõ vòng eo, đề kháng insulin, huyết áp và mỡ máu mà không cần nhịn ăn cực đoan.",
    heroPoints: [
      "Ưu tiên giảm mỡ nội tạng và cải thiện vòng eo, không chỉ nhìn cân nặng.",
      "Giảm 5-10% cân nặng thường đã có ý nghĩa rõ với đường huyết, mỡ máu và huyết áp.",
      "Nên đi từ nguyên tắc năng lượng, khẩu phần và tính bền vững thay vì nhịn cực đoan.",
    ],
    foundationSlugs: ["beo-phi", "hoi-chung-chuyen-hoa", "giam-can-khoa-hoc", "hieu-dung-ve-calo"],
    menuSlugs: [],
    mythSlugs: ["sai-lam-giam-can", "canh-bao-hieu-lam-giam-can-nhanh", "khang-insulin-resistance"],
    mythTitle: "Điểm dễ làm sai",
    mythDescription: "Nhóm này phù hợp khi người đọc đang muốn giảm cân nhanh, nghi kháng insulin hoặc đã có hội chứng chuyển hóa và cần đi lại từ nền tảng đúng.",
    faqItems: [
      { q: "Giảm cân nhanh 3–5 kg mỗi tuần có tốt không?", a: "Không. Giảm cân quá nhanh chủ yếu làm mất nước, mất cơ và dễ tăng cân lại. Mức an toàn thường là 0,5–1 kg/tuần.", href: "/hoi-dap#beo-phi" },
      { q: "Bỏ bữa sáng có giúp giảm cân tốt hơn không?", a: "Không tự động tốt hơn; quan trọng là tổng năng lượng cả ngày và không ăn bù quá mức vào bữa trưa/tối.", href: "/dung-tin-ngay/dung-tin-ngay-bo-bua-sang" },
    ],
    toolLinks: [
      { href: "/cong-cu/muc-tieu-dinh-duong", label: "Mục tiêu dinh dưỡng" },
      { href: "/cong-cu/bmi#vong-eo", label: "BMI và vòng eo" },
      { href: "/cong-cu/danh-gia-bua-an", label: "Đánh giá bữa ăn" },
      { href: "/cong-cu/lap-thuc-don-tuan?mode=day", label: "Kế hoạch bữa ăn" },
    ],
  },
  {
    id: "da-day-trao-nguoc",
    name: "Dạ dày, tá tràng",
    shortName: "Dạ dày, tá tràng",
    emoji: "😣",
    icon: "stomach",
    specialty: "tieu-hoa",
    audience: ["stomach"],
    description: "Điểm vào cho đau dạ dày, viêm loét dạ dày - tá tràng, trào ngược, khó tiêu và cách sắp bữa dễ chịu hơn.",
    intro: "Ở nhóm bệnh này, thời điểm ăn, độ mềm, lượng mỗi bữa và khả năng dung nạp cá nhân thường quan trọng gần như bản thân món ăn.",
    tldr: "Chia bữa nhỏ, ăn chậm, hạn chế đồ quá béo/cay/chua nếu kích thích triệu chứng và tránh nằm ngay trong 2–3 giờ sau ăn tối.",
    heroPoints: [
      "Không có một danh sách cấm tuyệt đối giống nhau cho mọi người.",
      "Bữa nhỏ, đều, ít dầu mỡ và ít kích thích thường dễ chịu hơn.",
      "Cần tách đau dạ dày, viêm loét tá tràng, trào ngược và nhiễm HP khi chọn bài.",
    ],
    foundationSlugs: ["dau-da-day", "vi-khuan-hp-da-day", "trao-nguoc-da-day", "dinh-duong-benh-da-day-nen-an-gi"],
    menuSlugs: ["thuc-don-da-day", "thuc-don-da-day-ban-ron", "thuc-don-da-day-binh-dan", "thuc-don-da-day-nguoi-gia"],
    mythSlugs: ["dinh-duong-da-day-trao-nguoc", "trao-nguoc-ban-dem", "dau-da-day-hp-ca-phe-thuoc-giam-dau"],
    mythTitle: "Tình huống hay gặp",
    mythDescription: "Nếu triệu chứng thiên về ợ nóng, trào ngược ban đêm, cà phê, thuốc giảm đau hoặc bữa tối muộn, hãy bắt đầu từ các bài thực hành này.",
    faqItems: [
      { q: "Đau dạ dày có phải kiêng sữa và trái cây chua hoàn toàn?", a: "Không hẳn. Tùy mức dung nạp từng người; nhiều người vẫn dùng được sữa ít béo hoặc trái cây ít chua sau bữa ăn.", href: "/hoi-dap#da-day" },
      { q: "Trào ngược ban đêm nên chỉnh giờ ăn tối thế nào?", a: "Nên ăn bữa tối nhẹ, ít dầu mỡ và kết thúc trước giờ đi ngủ ít nhất 2–3 tiếng.", href: "/kien-thuc-dinh-duong/trao-nguoc-ban-dem" },
    ],
    toolLinks: [
      { href: "/cong-cu/lap-thuc-don-tuan?mode=day", label: "Lập kế hoạch bữa ăn" },
      { href: "/cong-cu/danh-gia-bua-an", label: "Đánh giá bữa ăn" },
      { href: "/cong-cu/tim-mon-tu-nguyen-lieu", label: "Tìm món từ nguyên liệu" },
    ],
  },
  {
    id: "benh-than",
    name: "Bệnh thận",
    shortName: "Bệnh thận",
    emoji: "🫘",
    icon: "kidney",
    specialty: "than-tiet-nieu",
    audience: ["kidney"],
    description: "Điểm khởi đầu cho bệnh thận mạn, lọc máu, sỏi thận và các hiểu lầm dễ khiến người bệnh kiêng quá mức.",
    intro: "Nhóm bệnh thận dễ bị tư vấn quá tay. Cần chọn đúng giai đoạn bệnh và cá thể hóa theo xét nghiệm, thuốc, cùng hướng dẫn của bác sĩ.",
    tldr: "Chế độ ăn bệnh thận phụ thuộc chặt chẽ vào giai đoạn (chưa lọc máu hay đang chạy thận) và xét nghiệm kali, phốt pho, natri; không tự ý kiêng cực đoan.",
    heroPoints: [
      "Không phải ai bị bệnh thận cũng phải kiêng toàn bộ đạm, kali và nước.",
      "Cần phân biệt bệnh thận mạn chưa lọc máu, chạy thận, sỏi thận và tăng kali máu.",
      "Bài phù hợp giúp tránh kiêng sai, sụt cân và thiếu dinh dưỡng.",
    ],
    foundationSlugs: ["suy-than", "dinh-duong-loc-mau-chu-ky", "soi-than-dinh-duong"],
    menuSlugs: [],
    mythSlugs: ["canh-bao-hieu-lam-suy-than-kieng", "ckd-kali-phot-pho-muoi-thuc-hanh", "tang-kali-mau-suy-than", "benh-than-iga-dinh-duong"],
    mythTitle: "Tình huống cần tách rõ",
    mythDescription: "Hãy đọc nhóm này khi cần tách bệnh thận mạn chưa lọc máu, chạy thận, tăng kali máu hoặc một bệnh cảnh thận đặc hiệu để tránh áp dụng nhầm cùng một chế độ ăn.",
    faqItems: [
      { q: "Người bệnh thận mạn có phải kiêng đạm tuyệt đối không?", a: "Không. Kiêng đạm quá mức dễ gây suy dinh dưỡng và mất cơ; lượng đạm cần tính theo giai đoạn bệnh và việc có đang lọc máu hay không.", href: "/hoi-dap#than" },
      { q: "Khi nào mới cần hạn chế kali và nước?", a: "Chỉ khi có tăng kali máu, giảm lượng nước tiểu hoặc có chỉ định từ bác sĩ điều trị; tự kiêng sớm quá mức có thể gây thiếu chất.", href: "/dung-tin-ngay/canh-bao-hieu-lam-suy-than-kieng" },
    ],
    toolLinks: [
      { href: "/cong-cu/theo-doi-suc-khoe", label: "Theo dõi sức khỏe" },
      { href: "/cong-cu/doi-don-vi", label: "Đổi đơn vị xét nghiệm" },
      { href: "/cong-cu/loc-thuc-pham", label: "Lọc thực phẩm" },
      { href: "/cong-cu/so-sanh-thuc-pham", label: "So sánh thực phẩm" },
    ],
  },
  {
    id: "mo-mau-tim-mach",
    name: "Mỡ máu và tim mạch",
    shortName: "Mỡ máu, tim mạch",
    emoji: "❤️",
    icon: "heart",
    specialty: "tim-mach",
    audience: ["cardio"],
    description: "Tập hợp bài về mỡ máu cao, nguy cơ tim mạch, suy tim, phục hồi sau biến cố và chế độ ăn bảo vệ mạch máu.",
    intro: "Trang này phù hợp với người xét nghiệm thấy LDL, triglyceride tăng hoặc đã có bệnh tim mạch và cần lối vào dễ hiểu hơn so với đọc từng bài rời.",
    tldr: "Giảm chất béo bão hòa, đồ chiên rán, đường bổ sung và rượu bia; tăng chất xơ hòa tan, cá béo và vận động đều để giảm LDL và triglyceride.",
    heroPoints: [
      "Không phải cứ ăn mỡ mới làm mỡ máu xấu đi.",
      "Cần nhìn đồng thời chất béo, đường, rượu bia và cân nặng.",
      "Ưu tiên mô hình ăn bền vững để giảm nguy cơ lâu dài.",
    ],
    foundationSlugs: ["roi-loan-mo-mau", "benh-tim-mach", "mo-mau-cao-7-mon-an-nguy-hiem"],
    menuSlugs: ["thuc-don-mo-mau"],
    mythSlugs: ["dung-tin-ngay-chanh-giam-mo-mau", "dinh-duong-suy-tim", "suy-tim-can-nang-muoi-dich", "phuc-hoi-nhoi-mau-co-tim-stent"],
    mythTitle: "Tình huống cần lưu ý thêm",
    mythDescription: "Nếu đã có suy tim, từng đặt stent hoặc đang phục hồi sau biến cố tim mạch, hãy đọc nhóm này thay vì áp dụng nguyên xi lời khuyên cho mỡ máu đơn thuần.",
    faqItems: [
      { q: "Uống nước chanh buổi sáng có làm tan mỡ máu không?", a: "Không. Nước chanh không làm giảm LDL-cholesterol hay triglyceride; cần điều chỉnh chế độ ăn tổng thể và dùng thuốc nếu bác sĩ chỉ định.", href: "/dung-tin-ngay/dung-tin-ngay-chanh-giam-mo-mau" },
      { q: "Người mỡ máu cao có ăn được trứng không?", a: "Phần lớn người khỏe mạnh hoặc rối loạn mỡ máu nhẹ vẫn ăn được trứng với lượng vừa phải nếu tổng chất béo bão hòa trong ngày được kiểm soát.", href: "/dung-tin-ngay/dung-tin-ngay-trung-gay-benh-tim" },
    ],
    toolLinks: [
      { href: "/cong-cu/theo-doi-suc-khoe", label: "Theo dõi sức khỏe" },
      { href: "/cong-cu/danh-gia-bua-an", label: "Đánh giá bữa ăn" },
      { href: "/cong-cu/lap-thuc-don-tuan", label: "Lập thực đơn tuần" },
      { href: "/cong-cu/danh-sach-di-cho", label: "Danh sách đi chợ" },
    ],
  },
  {
    id: "ho-hap-man",
    name: "Hô hấp mạn tính",
    shortName: "Hô hấp mạn",
    emoji: "🫁",
    icon: "lungs",
    specialty: "ho-hap",
    audience: ["respiratory"],
    description: "Nhóm cho COPD, hen suyễn, viêm phế quản mạn và các tình huống ăn uống liên quan khó thở, sụt cân hoặc béo phì.",
    intro: "Nếu bệnh hô hấp kéo dài đi cùng mệt khi ăn, sụt cân hoặc thừa cân, nên bắt đầu từ nhóm này thay vì đọc rải rác từng bài.",
    tldr: "Chia nhỏ bữa ăn giàu năng lượng và đạm để tránh đầy bụng gây khó thở (COPD), đồng thời kiểm soát cân nặng nếu có hen suyễn kèm béo phì.",
    heroPoints: [
      "Bữa quá no có thể làm khó thở hơn, nhất là ở COPD.",
      "Người bệnh có thể sụt cân mất cơ hoặc thừa cân kèm hen/ngưng thở khi ngủ.",
      "Nội dung dinh dưỡng hô hấp nên gắn với dung nạp bữa ăn, cân nặng và bệnh kèm theo.",
    ],
    foundationSlugs: ["dinh-duong-benh-copd", "dinh-duong-hen-suyen", "viem-phe-quan-man-tinh"],
    menuSlugs: [],
    mythSlugs: ["hen-suyen-beo-phi-giam-can", "om-sot-cam-cum"],
    mythTitle: "Tình huống nên đọc thêm",
    mythDescription: "Phần này hữu ích khi triệu chứng hô hấp đi cùng béo phì, nhiễm siêu vi hoặc khó chịu sau ăn.",
    faqItems: [
      { q: "Vì sao người bệnh COPD hay bị mệt và khó thở sau khi ăn no?", a: "Bữa ăn quá lớn làm dạ dày căng đầy, đẩy cơ hoành lên cao khiến phổi giãn nở khó hơn; nên chia 5–6 bữa nhỏ trong ngày.", href: "/kien-thuc-dinh-duong/dinh-duong-benh-copd" },
    ],
    toolLinks: [
      { href: "/cong-cu/bmi#vong-eo", label: "BMI và vòng eo" },
      { href: "/cong-cu/muc-tieu-dinh-duong", label: "Mục tiêu dinh dưỡng" },
      { href: "/cong-cu/lap-thuc-don-tuan?mode=day", label: "Kế hoạch bữa ăn" },
    ],
  },
  {
    id: "ung-thu",
    name: "Ung thư và dinh dưỡng",
    shortName: "Ung thư",
    emoji: "🎗️",
    icon: "ribbon",
    specialty: "ung-thu",
    audience: ["cancer", "caregiver"],
    description: "Lộ trình dinh dưỡng theo loại ung thư, giai đoạn điều trị và triệu chứng thường gặp.",
    intro: "Mục tiêu dinh dưỡng thay đổi theo phẫu thuật, hóa trị, xạ trị, miễn dịch và chăm sóc giảm nhẹ; không có một chế độ ăn chung cho mọi người.",
    tldr: "Ưu tiên giữ cân nặng, khối cơ và đủ năng lượng – đạm để theo kịp phác đồ điều trị; tuyệt đối không tự nhịn ăn để 'bỏ đói khối u'.",
    heroPoints: [
      "Ưu tiên đủ năng lượng, đạm và nước theo khả năng dung nạp.",
      "Xử lý sớm chán ăn, buồn nôn, loét miệng, tiêu chảy và sụt cân.",
      "Không dùng nhịn đói, thực phẩm bổ sung hoặc chế độ đặc biệt để thay điều trị.",
    ],
    foundationSlugs: ["ung-thu", "ung-thu-phoi", "ung-thu-da-day", "ung-thu-tuy-duong-mat", "dinh-duong-ung-thu-dai-trang"],
    menuSlugs: ["dinh-duong-truoc-hoa-tri-ke-hoach-bua-an", "sua-y-hoc-ons-ung-thu"],
    mythSlugs: ["tin-don-nhin-doi-ung-thu", "dung-tin-ngay-sua-dau-nanh-ung-thu"],
    mythTitle: "Hiểu đúng để không kiêng sai",
    mythDescription: "Kiểm tra các lời khuyên về nhịn ăn, đường, thực phẩm bổ sung và thuốc nam trước khi áp dụng.",
    faqItems: [
      { q: "Nhịn ăn hay kiêng đường hoàn toàn có làm khối u teo đi không?", a: "Không. Nhịn ăn chỉ làm cơ thể suy kiệt, mất cơ và giảm khả năng chịu đựng hóa/xạ trị.", href: "/hoi-dap#ung-thu" },
      { q: "Sữa đậu nành có gây ung thư vú không?", a: "Không. Thực phẩm từ đậu nành tự nhiên ở mức vừa phải an toàn với người bệnh ung thư vú.", href: "/dung-tin-ngay/dung-tin-ngay-sua-dau-nanh-ung-thu" },
    ],
    toolLinks: [
      { href: "/cong-cu/danh-gia-bua-an", label: "Đánh giá bữa ăn" },
      { href: "/cong-cu/lap-thuc-don-tuan?mode=day", label: "Kế hoạch bữa ăn" },
      { href: "/cong-cu/theo-doi-suc-khoe", label: "Theo dõi cân nặng và triệu chứng" },
    ],
  },
  {
    id: "xo-gan",
    name: "Xơ gan và dinh dưỡng",
    shortName: "Xơ gan",
    emoji: "🧬",
    icon: "liver",
    specialty: "tieu-hoa",
    audience: ["liver", "adult", "caregiver"],
    description: "Lộ trình ăn uống cho xơ gan, cổ trướng, suy mòn cơ và giai đoạn chuẩn bị ghép gan.",
    intro: "Xơ gan có thể gây suy dinh dưỡng và mất cơ; khẩu phần đạm, muối, dịch và thực phẩm bổ sung cần cá thể hóa theo biến chứng và xét nghiệm.",
    tldr: "Không tự cắt đạm hay nhịn đói; bổ sung bữa phụ tối nhẹ giàu tinh bột – đạm để chống mất cơ, giảm muối nếu có cổ trướng và bỏ tuyệt đối rượu bia.",
    heroPoints: [
      "Không tự nhịn đói hoặc cắt đạm khi chưa có chỉ định.",
      "Cổ trướng, phù, lú lẫn, nôn máu hoặc phân đen cần được đánh giá y tế.",
      "Tránh rượu bia và thực phẩm sống có nguy cơ nhiễm khuẩn.",
    ],
    foundationSlugs: ["xo-gan-co-truong-an-uong", "xo-gan-co-truong-muoi-dich-dam", "gan-do-ruou-an-uong", "ung-thu-gan-hcc"],
    menuSlugs: ["thuc-don-gan-nhiem-mo"],
    mythSlugs: ["sai-lam-gan-nhiem-mo-an-mo", "canh-bao-hieu-lam-gan-bo-gan"],
    mythTitle: "Những điểm dễ làm sai",
    mythDescription: "Đọc kỹ trước khi tự hạn chế nước, đạm, trái cây hoặc dùng sản phẩm bổ gan.",
    faqItems: [
      { q: "Người xơ gan có phải kiêng thịt cá hoàn toàn để tránh hôn mê gan?", a: "Không. Cắt đạm kéo dài làm nặng suy mòn cơ; trừ đợt bệnh não gan cấp theo chỉ định bác sĩ, người xơ gan vẫn cần đủ đạm.", href: "/kien-thuc-dinh-duong/xo-gan-co-truong-muoi-dich-dam" },
    ],
    toolLinks: [
      { href: "/cong-cu/danh-gia-bua-an", label: "Đánh giá bữa ăn" },
      { href: "/cong-cu/theo-doi-suc-khoe", label: "Theo dõi cân nặng và phù" },
      { href: "/cong-cu/lap-thuc-don-tuan?mode=day", label: "Kế hoạch bữa ăn" },
    ],
  },
  {
    id: "mang-thai",
    name: "Dinh dưỡng thai kỳ & sau sinh",
    shortName: "Thai kỳ & sau sinh",
    emoji: "🤰",
    icon: "pregnant",
    specialty: "san-khoa",
    audience: ["pregnancy", "caregiver"],
    description: "Lộ trình ăn uống khi mang thai, ốm nghén, đái tháo đường thai kỳ, thiếu máu và giai đoạn cho con bú.",
    intro: "Dinh dưỡng thai kỳ không phải 'ăn cho hai người' mà là đủ năng lượng theo từng tam cá nguyệt, ưu tiên vi chất thiết yếu và theo dõi sớm đái tháo đường thai kỳ.",
    tldr: "Ăn đa dạng, tăng năng lượng vừa phải theo tam cá nguyệt, chú trọng sắt, folate, canxi, vitamin D và tránh đồ sống/chưa tiệt trùng.",
    heroPoints: [
      "Không cần 'ăn gấp đôi'; chất lượng bữa ăn và tăng cân hợp lý mới quan trọng.",
      "Theo dõi sớm đái tháo đường thai kỳ, thiếu máu và tăng huyết áp thai kỳ.",
      "Sau sinh cần đủ nước, đủ bữa và nghỉ ngơi thay vì kiêng khem quá mức.",
    ],
    foundationSlugs: [
      "phu-nu-mang-thai",
      "che-do-an-lanh-manh-khi-mang-thai",
      "vitamin-va-khoang-chat-thai-ky-folate-sat-vitamin-d",
      "tieu-duong-thai-ky-gestational",
      "thieu-mau-thai-ky",
      "dinh-duong-cho-con-bu",
    ],
    menuSlugs: [
      "om-nghen-thai-an-gi",
      "tieu-duong-thai-ky-an-uong-theo-doi-duong-huyet",
      "sau-sinh-thieu-sua-an-uong",
      "dinh-duong-hoi-phuc-sau-mo-lay-thai",
    ],
    mythSlugs: [
      "canh-bao-hieu-lam-nuoc-ham-xuong",
      "canh-bao-hieu-lam-thuc-pham-chuc-nang",
    ],
    mythTitle: "Hiểu lầm thường gặp khi mang thai & sau sinh",
    mythDescription: "Kiểm tra lại các quan niệm về nước hầm xương bổ canxi hay uống nhiều thực phẩm chức năng không theo chỉ định.",
    faqItems: [
      { q: "Mang thai có cần ăn gấp đôi khẩu phần bình thường?", a: "Không. Tam cá nguyệt 1 hầu như chưa cần tăng thêm năng lượng; tam cá nguyệt 2–3 chỉ cần tăng thêm khoảng 300–450 kcal/ngày tùy thể trạng.", href: "/hoi-dap#mang-thai" },
      { q: "Đái tháo đường thai kỳ có nên nhịn tinh bột để đường huyết không tăng?", a: "Không. Nhịn đói hoặc cắt tinh bột quá mức dễ gây hạ đường huyết và sinh thể ceton; nên chia nhỏ bữa và chọn tinh bột chậm.", href: "/kien-thuc-dinh-duong/tieu-duong-thai-ky-gestational" },
    ],
    toolLinks: [
      { href: "/cong-cu/dinh-duong-thai-ky", label: "Dinh dưỡng thai kỳ" },
      { href: "/cong-cu/danh-gia-bua-an", label: "Đánh giá bữa ăn" },
      { href: "/cong-cu/lap-thuc-don-tuan?mode=day", label: "Lập kế hoạch bữa ăn" },
    ],
  },
  {
    id: "nguoi-cao-tuoi",
    name: "Dinh dưỡng người cao tuổi",
    shortName: "Người cao tuổi",
    emoji: "👴",
    icon: "elderly",
    specialty: "lao-khoa",
    audience: ["elderly", "caregiver"],
    description: "Lộ trình phòng ngừa mất cơ, chán ăn, táo bón, loãng xương và sắp bữa khi có nhiều bệnh mạn tính.",
    intro: "Người lớn tuổi dễ ăn ít, thiếu đạm và mất khối cơ dù cân nặng không giảm nhiều. Hub này giúp gia đình sắp bữa mềm, đủ chất và an toàn khi dùng nhiều thuốc.",
    tldr: "Ưu tiên đủ đạm trong từng bữa nhỏ, chế biến mềm dễ nhai nuốt, uống đủ nước và rà soát tương tác thuốc – thực phẩm khi có đa bệnh lý.",
    heroPoints: [
      "Phòng mất cơ (sarcopenia) bằng cách phân bổ đạm đều ở cả 3 bữa.",
      "Không áp dụng máy móc chế độ kiêng khắt khe làm người lớn tuổi suy kiệt.",
      "Chú ý kết cấu thức ăn dễ nuốt, đủ nước và tương tác thuốc.",
    ],
    foundationSlugs: [
      "dinh-duong-nguoi-cao-tuoi",
      "da-benh-man-tinh-nguoi-cao-tuoi",
      "sarcopenia-mat-co-nguoi-gia",
      "nguoi-gia-an-it-mat-co-thuc-hanh",
      "chan-an-nguoi-cao-tuoi",
      "da-thuoc-nguoi-cao-tuoi-ra-soat-thuoc-va-bua-an",
    ],
    menuSlugs: [
      "thuc-don-tieu-duong-nguoi-gia",
      "thuc-don-huyet-ap-nguoi-gia",
      "thuc-don-da-day-nguoi-gia",
      "nguoi-gia-rang-yeu-nau-chao-gi",
    ],
    mythSlugs: [
      "canh-bao-hieu-lam-sua-hat-dam",
      "canh-bao-hieu-lam-nuoc-ham-xuong",
    ],
    mythTitle: "Hiểu lầm dễ gặp khi chăm sóc người lớn tuổi",
    mythDescription: "Sữa hạt hay nước hầm xương không cung cấp đủ đạm và canxi như nhiều gia đình lầm tưởng.",
    faqItems: [
      { q: "Người lớn tuổi răng yếu, ăn ít nên bổ sung đạm thế nào?", a: "Chia 4–5 bữa nhỏ, dùng thực phẩm mềm giàu đạm như trứng, đậu hũ non, cá băm, sữa/sữa chua ít đường hoặc cháo nấu cùng thịt/cá xay.", href: "/hoi-dap#nguoi-gia" },
      { q: "Nước hầm xương có thay thế được sữa và thực phẩm giàu canxi không?", a: "Không. Lượng canxi hòa tan trong nước hầm xương rất thấp trong khi lại chứa nhiều chất béo bão hòa.", href: "/dung-tin-ngay/canh-bao-hieu-lam-nuoc-ham-xuong" },
    ],
    toolLinks: [
      { href: "/cong-cu/tinh-nhu-cau-dam", label: "Tính nhu cầu đạm" },
      { href: "/cong-cu/danh-gia-bua-an", label: "Đánh giá bữa ăn" },
      { href: "/cong-cu/tuong-tac-thuoc-thuc-pham", label: "Tương tác thuốc & thực phẩm" },
      { href: "/cong-cu/lap-thuc-don-tuan?mode=day", label: "Lập kế hoạch bữa ăn" },
    ],
  },
];

export const diseaseHubBySlug = Object.fromEntries(
  diseaseHubs.map((hub) => [hub.id, hub]),
) as Record<string, DiseaseHubConfig>;

export function pickArticles(slugs: string[]): ArticleMeta[] {
  return slugs
    .map((slug) => articleBySlug[slug])
    .filter((item): item is ArticleMeta => Boolean(item));
}

export function getHubSections(hub: DiseaseHubConfig) {
  const hubAudience = canonicalAudienceList(hub.audience);
  const foundation = pickArticles(hub.foundationSlugs);
  const menus = pickArticles(hub.menuSlugs);
  const myths = pickArticles(hub.mythSlugs);
  const listed = new Set([...foundation, ...menus, ...myths].map((item) => item.slug));
  const featuredTitles = new Set(
    [...foundation, ...menus, ...myths]
      .map((item) => item.title.trim().toLowerCase()),
  );
  const isArticleLike = (article: ArticleMeta) =>
    article.displayCategory === "bai-viet" || article.displayCategory === "dung-tin-ngay";
  const isBaseCandidate = (article: ArticleMeta) =>
    !listed.has(article.slug)
    && !featuredTitles.has(article.title.trim().toLowerCase())
    && isArticleLike(article);
  const compareMore = (a: ArticleMeta, b: ArticleMeta) => {
    if (Boolean(a.featured) !== Boolean(b.featured)) return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  };

  const audienceMatches = articles
    .filter((article) => {
      if (!isBaseCandidate(article)) return false;
      const articleAudience = canonicalAudienceList(article.audience);
      return hubAudience.some((tag) => articleAudience.includes(tag));
    })
    .sort(compareMore);

  const audienceSlugs = new Set(audienceMatches.map((article) => article.slug));
  const specialtyFallback = articles
    .filter((article) => {
      if (!isBaseCandidate(article)) return false;
      if (audienceSlugs.has(article.slug)) return false;
      return article.specialty === hub.specialty;
    })
    .sort(compareMore);

  const more = [...audienceMatches, ...specialtyFallback].slice(0, 6);

  return { foundation, menus, myths, more };
}

