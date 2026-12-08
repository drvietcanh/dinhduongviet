export type BmiCategoryId = "underweight" | "normal" | "overweight" | "obese_1" | "obese_2";

export type BmiAlertClass = "status-blue" | "status-green" | "status-orange" | "status-red";

export type BmiResult =
  | {
      ok: false;
      error: string;
    }
  | {
      ok: true;
      bmi: number;
      bmiFormatted: string;
      categoryId: BmiCategoryId;
      classification: string;
      alertClass: BmiAlertClass;
      description: string;
      asianStandardNote: string;
      whoGlobalNote: string;
    };

export const BMI_WEIGHT_MIN_KG = 20;
export const BMI_WEIGHT_MAX_KG = 500;
export const BMI_HEIGHT_MIN_CM = 50;
export const BMI_HEIGHT_MAX_CM = 300;

export const ASIAN_STANDARD_NOTE =
  "*Tiêu chuẩn phân loại theo Hiệp hội Đái tháo đường Tây Thái Bình Dương (IDI/WPRO) dành cho người trưởng thành châu Á.";

export const WHO_GLOBAL_NOTE =
  "Tham chiếu WHO toàn cầu: <18,5 (Gầy), 18,5–24,9 (Bình thường), 25,0–29,9 (Thừa cân), ≥30,0 (Béo phì). Chuẩn châu Á (IDI/WPRO) dùng ngưỡng thấp hơn ở mức thừa cân (≥23,0) và béo phì (≥25,0).";

export function normalizeBmiNumber(rawValue: string): number {
  if (typeof rawValue !== "string") return Number.NaN;
  const normalized = rawValue.trim().replace(",", ".");
  if (!normalized) return Number.NaN;
  return Number.parseFloat(normalized);
}

export function classifyAsianBmi(bmi: number): {
  categoryId: BmiCategoryId;
  classification: string;
  alertClass: BmiAlertClass;
  description: string;
} {
  if (bmi < 18.5) {
    return {
      categoryId: "underweight",
      classification: "Cân nặng thấp (Gầy)",
      alertClass: "status-blue",
      description:
        "Bạn đang ở mức cân nặng thấp hơn khuyến nghị. Bạn nên tham khảo ý kiến bác sĩ hoặc chuyên gia dinh dưỡng để kiểm tra nguy cơ thiếu chất và thiết lập một chế độ ăn uống giúp tăng cân lành mạnh.",
    };
  }
  if (bmi < 23.0) {
    return {
      categoryId: "normal",
      classification: "Bình thường (Đạt)",
      alertClass: "status-green",
      description:
        "Chúc mừng! Cân nặng của bạn nằm trong ngưỡng bình thường và lành mạnh cho người Việt Nam. Hãy tiếp tục duy trì chế độ ăn uống cân đối, giàu rau xanh và duy trì vận động thể chất thường xuyên.",
    };
  }
  if (bmi < 25.0) {
    return {
      categoryId: "overweight",
      classification: "Thừa cân",
      alertClass: "status-orange",
      description:
        "Cân nặng của bạn đang ở ngưỡng thừa cân. Bạn nên điều chỉnh chế độ ăn giảm bớt năng lượng dư thừa, hạn chế đường ngọt, tinh bột tinh chế và tích cực tập thể thao.",
    };
  }
  if (bmi < 30.0) {
    return {
      categoryId: "obese_1",
      classification: "Béo phì (Béo phì độ I)",
      alertClass: "status-red",
      description:
        "Cân nặng của bạn nằm trong phạm vi béo phì, có thể tăng nguy cơ mắc các bệnh mạn tính như tim mạch, đái tháo đường và mỡ máu. Hãy tham khảo ý kiến bác sĩ hoặc chuyên khoa dinh dưỡng để nhận hướng dẫn giảm cân khoa học.",
    };
  }
  return {
    categoryId: "obese_2",
    classification: "Béo phì (Béo phì độ II)",
    alertClass: "status-red",
    description:
      "Cân nặng của bạn nằm trong phạm vi béo phì, có thể tăng nguy cơ mắc các bệnh mạn tính như tim mạch, đái tháo đường và mỡ máu. Hãy tham khảo ý kiến bác sĩ hoặc chuyên khoa dinh dưỡng để nhận hướng dẫn giảm cân khoa học.",
  };
}

export function calculateBmi(weightKg: number, heightCm: number): BmiResult {
  if (!Number.isFinite(weightKg) || !Number.isFinite(heightCm)) {
    return {
      ok: false,
      error: "Vui lòng nhập chiều cao và cân nặng bằng số hợp lệ.",
    };
  }

  if (weightKg <= 0 || heightCm <= 0) {
    return {
      ok: false,
      error: "Chiều cao và cân nặng cần lớn hơn 0.",
    };
  }

  if (weightKg < BMI_WEIGHT_MIN_KG) {
    return {
      ok: false,
      error: `Cân nặng cần từ ${BMI_WEIGHT_MIN_KG} kg trở lên để tính BMI tham khảo cho người lớn.`,
    };
  }

  if (weightKg > BMI_WEIGHT_MAX_KG || heightCm > BMI_HEIGHT_MAX_CM) {
    return {
      ok: false,
      error: "Số liệu đang vượt ngoài phạm vi tham khảo của công cụ.",
    };
  }

  if (heightCm < BMI_HEIGHT_MIN_CM) {
    return {
      ok: false,
      error: "Chiều cao cần nhập theo cm, ví dụ 170 hoặc 170,5.",
    };
  }

  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);

  if (!Number.isFinite(bmi) || bmi <= 0) {
    return {
      ok: false,
      error: "Không thể tính BMI từ số liệu này. Vui lòng kiểm tra lại.",
    };
  }

  const classified = classifyAsianBmi(bmi);

  return {
    ok: true,
    bmi,
    bmiFormatted: bmi.toFixed(1),
    ...classified,
    asianStandardNote: ASIAN_STANDARD_NOTE,
    whoGlobalNote: WHO_GLOBAL_NOTE,
  };
}
