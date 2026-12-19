import type { Food } from "./nutrition";

// Cá và hải sản bổ sung từ Bảng thành phần thực phẩm Việt Nam 2007.
// Tất cả số liệu là trên 100 g phần ăn được, trạng thái tươi/chưa nấu.
const vdd = (code: string, name: string) =>
  `Bảng thành phần thực phẩm Việt Nam 2007, mã ${code}: ${name}; số liệu trên 100g phần ăn được.`;

export const extraFoods23: Food[] = [
  { id: "ca-chay-vdd", slug: "ca-chay-vdd", name: "Cá chày", aliases: ["ca chay"], category: "Cá", state: "raw", basis: "100g phần ăn được", edibleNote: "Cá chày tươi, phần ăn được, chưa nấu.", nutrients: { energyKcal: 113, proteinG: 20.1, carbG: 0, fatG: 3.6, fiberG: 0 }, sourceId: "vn-fct-2007", confidence: "medium", dataQuality: "source_backed", sourceConfidence: "medium", sourceReviewStatus: "source_verified", note: vdd("8002", "Cá chày"), candidateSource: "VDD 2007 mã 8002: Cá chày." },
  { id: "ca-me-vdd", slug: "ca-me-vdd", name: "Cá mè", aliases: ["ca me", "cá mè trắng"], category: "Cá", state: "raw", basis: "100g phần ăn được", edibleNote: "Cá mè tươi, phần ăn được, chưa nấu.", nutrients: { energyKcal: 144, proteinG: 15.4, carbG: 0, fatG: 9.1, fiberG: 0 }, sourceId: "vn-fct-2007", confidence: "medium", dataQuality: "source_backed", sourceConfidence: "medium", sourceReviewStatus: "source_verified", note: vdd("8014", "Cá mè"), candidateSource: "VDD 2007 mã 8014: Cá mè." },
  { id: "ca-diec-vdd", slug: "ca-diec-vdd", name: "Cá diếc", aliases: ["ca diec"], category: "Cá", state: "raw", basis: "100g phần ăn được", edibleNote: "Cá diếc tươi, phần ăn được, chưa nấu.", nutrients: { energyKcal: 87, proteinG: 17.7, carbG: 0, fatG: 1.8, fiberG: 0 }, sourceId: "vn-fct-2007", confidence: "medium", dataQuality: "source_backed", sourceConfidence: "medium", sourceReviewStatus: "source_verified", note: vdd("8006", "Cá diếc"), candidateSource: "VDD 2007 mã 8006: Cá diếc." },
  { id: "ca-lac-vdd", slug: "ca-lac-vdd", name: "Cá lác", aliases: ["ca lac", "cá thác lác"], category: "Cá", state: "raw", basis: "100g phần ăn được", edibleNote: "Cá lác (thác lác) tươi, phần ăn được, chưa nấu.", nutrients: { energyKcal: 71, proteinG: 16.7, carbG: 0, fatG: 0.5, fiberG: 0 }, sourceId: "vn-fct-2007", confidence: "medium", dataQuality: "source_backed", sourceConfidence: "medium", sourceReviewStatus: "source_verified", note: vdd("8013", "Cá lác"), candidateSource: "VDD 2007 mã 8013: Cá lác." },
  { id: "ca-phen-vdd", slug: "ca-phen-vdd", name: "Cá phèn", aliases: ["ca phen", "cá phèn hồng"], category: "Cá", state: "raw", basis: "100g phần ăn được", edibleNote: "Cá phèn tươi, phần ăn được, chưa nấu.", nutrients: { energyKcal: 104, proteinG: 15.9, carbG: 0, fatG: 4.5, fiberG: 0 }, sourceId: "vn-fct-2007", confidence: "medium", dataQuality: "source_backed", sourceConfidence: "medium", sourceReviewStatus: "source_verified", note: vdd("8021", "Cá phèn"), candidateSource: "VDD 2007 mã 8021: Cá phèn." },
  { id: "ca-tre-vdd", slug: "ca-tre-vdd", name: "Cá trê", aliases: ["ca tre", "cá trê đồng"], category: "Cá", state: "raw", basis: "100g phần ăn được", edibleNote: "Cá trê tươi, phần ăn được, chưa nấu.", nutrients: { energyKcal: 173, proteinG: 16.5, carbG: 0, fatG: 11.9, fiberG: 0, sodiumMg: 53 }, sourceId: "vn-fct-2007", confidence: "medium", dataQuality: "source_backed", sourceConfidence: "medium", sourceReviewStatus: "source_verified", note: vdd("8030", "Cá trê"), candidateSource: "VDD 2007 mã 8030: Cá trê." },
  { id: "cua-ghe-vdd", slug: "cua-ghe-vdd", name: "Cua ghẹ", aliases: ["cua ghe", "ghẹ tươi"], category: "Hải sản", state: "raw", basis: "100g phần ăn được", edibleNote: "Cua ghẹ tươi, phần ăn được, chưa nấu.", nutrients: { energyKcal: 54, proteinG: 11.9, carbG: 0, fatG: 0.7, fiberG: 0, sodiumMg: 293 }, sourceId: "vn-fct-2007", confidence: "medium", dataQuality: "source_backed", sourceConfidence: "medium", sourceReviewStatus: "source_verified", note: vdd("8035", "Cua ghẹ"), candidateSource: "VDD 2007 mã 8035: Cua ghẹ." },
  { id: "ca-trach-vdd", slug: "ca-trach-vdd", name: "Cá trạch", aliases: ["ca trach", "lươn trạch"], category: "Cá", state: "raw", basis: "100g phần ăn được", edibleNote: "Cá trạch tươi, phần ăn được, chưa nấu.", nutrients: { energyKcal: 110, proteinG: 20.4, carbG: 0, fatG: 3.2, fiberG: 0 }, sourceId: "vn-fct-2007", confidence: "medium", dataQuality: "source_backed", sourceConfidence: "medium", sourceReviewStatus: "source_verified", note: vdd("8028", "Cá trạch"), candidateSource: "VDD 2007 mã 8028: Cá trạch." },
  { id: "ca-troi-vdd", slug: "ca-troi-vdd", name: "Cá trôi", aliases: ["ca troi"], category: "Cá", state: "raw", basis: "100g phần ăn được", edibleNote: "Cá trôi tươi, phần ăn được, chưa nấu.", nutrients: { energyKcal: 127, proteinG: 18.8, carbG: 0, fatG: 5.7, fiberG: 0 }, sourceId: "vn-fct-2007", confidence: "medium", dataQuality: "source_backed", sourceConfidence: "medium", sourceReviewStatus: "source_verified", note: vdd("8032", "Cá trôi"), candidateSource: "VDD 2007 mã 8032: Cá trôi." },
  { id: "ram-tuoi-vdd", slug: "ram-tuoi-vdd", name: "Rạm tươi", aliases: ["ram tuoi", "cua rạm tươi"], category: "Hải sản", state: "raw", basis: "100g phần ăn được", edibleNote: "Rạm tươi, phần ăn được, chưa nấu.", nutrients: { energyKcal: 77, proteinG: 12.9, carbG: 0, fatG: 2.8, fiberG: 0 }, sourceId: "vn-fct-2007", confidence: "medium", dataQuality: "source_backed", sourceConfidence: "medium", sourceReviewStatus: "source_verified", note: vdd("8046", "Rạm tươi"), candidateSource: "VDD 2007 mã 8046: Rạm tươi." },
  {
    id: "tuong-ban", slug: "tuong-ban", name: "Tương bần",
    aliases: ["tuong ban", "tương Bần Hưng Yên", "tương chấm"],
    category: "Gia vị", state: "processed", basis: "100g phần ăn được",
    servingWeightG: 15, servingLabel: "1 muỗng canh (~15g)",
    edibleNote: "Tương nếp đậu tương lên men truyền thống, dùng chấm rau luộc, thịt luộc hoặc kho cá.",
    nutrients: { energyKcal: 86, proteinG: 4.3, carbG: 15.7, fatG: 0.7, fiberG: 0.8, sugarG: 6.5, cholesterolMg: 0, saturatedFatG: 0.1, sodiumMg: 2450, potassiumMg: 210, calciumMg: 48, ironMg: 1.8, phosphorusMg: 92 },
    sourceId: "vn-fct-2007", confidence: "medium", dataQuality: "source_backed", sourceConfidence: "medium", sourceReviewStatus: "reviewed_keep_current",
    candidateSource: "VDD 2007 mã 13020: Tương nếp (tham chiếu nền tương đậu tương lên men).",
    note: "Giá trị tham khảo theo nhóm tương nếp trong Bảng thành phần thực phẩm Việt Nam 2007; hàm lượng natri/muối cao, người tăng huyết áp hoặc bệnh thận nên dùng lượng nhỏ và pha loãng khi chấm."
  },
  {
    id: "xoi-gac", slug: "xoi-gac", name: "Xôi gấc",
    aliases: ["xoi gac", "xôi gấc đậu xanh", "xôi đỏ"],
    category: "Tinh bột", state: "cooked", basis: "100g phần ăn được",
    servingWeightG: 150, servingLabel: "1 đĩa nhỏ (~150g)",
    edibleNote: "Xôi nếp đồ cùng thịt quả gấc, chút dầu/mỡ và đường.",
    nutrients: { energyKcal: 215, proteinG: 4.2, carbG: 40.5, fatG: 3.8, fiberG: 1.4, sugarG: 6.2, cholesterolMg: 0, saturatedFatG: 0.9, sodiumMg: 110, potassiumMg: 95, calciumMg: 18, ironMg: 0.7, phosphorusMg: 45, vitaminAUg: 280, glycemicIndex: 78 },
    sourceId: "recipe-estimate-v1", confidence: "low", dataQuality: "recipe_estimate", sourceConfidence: "low", sourceReviewStatus: "reviewed_keep_current",
    reviewNote: "Ước tính từ gạo nếp đồ chín (khoảng 75%) phối trộn thịt gấc, một ít dầu ăn và đường; thay đổi tùy công thức gia đình.",
    note: "Giá trị ước tính theo công thức phổ biến; năng lượng, đường và chất béo thay đổi tùy lượng đường, dầu hoặc dừa nạo thêm vào."
  },
  {
    id: "che-dau-xanh-ngot", slug: "che-dau-xanh-ngot", name: "Chè đậu xanh nấu đường",
    aliases: ["che dau xanh nau duong", "chè đậu xanh đánh", "chè đậu xanh đường"],
    category: "Bánh kẹo", state: "cooked", basis: "100g phần ăn được",
    servingWeightG: 200, servingLabel: "1 chén vừa (~200g)",
    edibleNote: "Chè đậu xanh nấu chín với đường (chưa tính thêm nước cốt dừa béo).",
    nutrients: { energyKcal: 118, proteinG: 3.8, carbG: 24.6, fatG: 0.4, fiberG: 1.6, sugarG: 13.5, cholesterolMg: 0, saturatedFatG: 0.1, sodiumMg: 18, potassiumMg: 165, calciumMg: 16, ironMg: 1.0, phosphorusMg: 62, glycemicIndex: 58 },
    sourceId: "recipe-estimate-v1", confidence: "low", dataQuality: "recipe_estimate", sourceConfidence: "low", sourceReviewStatus: "reviewed_keep_current",
    reviewNote: "Ước tính từ đậu xanh nấu mềm với đường; lượng đường và nước cốt dừa quyết định năng lượng thực tế.",
    note: "Giá trị ước tính tham khảo cho 100g chè đậu xanh nấu đường không nước cốt dừa; năng lượng và đường dao động mạnh theo độ ngọt và topping."
  },
];
