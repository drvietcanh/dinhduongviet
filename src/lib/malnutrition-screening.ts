export type MalnutritionRiskLevel = "high" | "watch" | "low";

export type MalnutritionScreeningInput = {
  age: number;
  heightCm: number;
  currentWeightKg: number;
  previousWeightKg: number;
  hasIntakeOrAbsorptionIssue: boolean;
  hasInflammation: boolean;
};

export type MalnutritionScreeningResult =
  | {
      ok: false;
      error: string;
    }
  | {
      ok: true;
      bmi: number;
      bmiFormatted: string;
      weightLossPercent: number;
      weightLossFormatted: string;
      lowBmi: boolean;
      significantWeightLoss: boolean;
      phenotypicMet: boolean;
      etiologicMet: boolean;
      riskLevel: MalnutritionRiskLevel;
      resultClass: "result-high" | "result-watch" | "result-low";
      title: string;
      summary: string;
      disclaimer: string;
    };

export const GLIM_NON_DIAGNOSTIC_DISCLAIMER =
  "Đây là sàng lọc tham khảo, không phải chẩn đoán GLIM hoàn chỉnh.";

function isInRange(value: number, min: number, max: number): boolean {
  return Number.isFinite(value) && value >= min && value <= max;
}

/**
 * Evaluates adult malnutrition screening cues based on GLIM phenotypic
 * (low BMI by age threshold <18.5 or <20 if age >= 70; weight loss > 5%)
 * and etiologic (reduced intake/absorption; inflammation) criteria.
 * Non-diagnostic educational screening only.
 */
export function evaluateMalnutritionScreening(
  input: MalnutritionScreeningInput
): MalnutritionScreeningResult {
  const { age, heightCm, currentWeightKg, previousWeightKg, hasIntakeOrAbsorptionIssue, hasInflammation } =
    input;

  if (!isInRange(age, 18, 120)) {
    return { ok: false, error: "Vui lòng nhập tuổi người lớn từ 18 đến 120." };
  }
  if (!isInRange(heightCm, 100, 230)) {
    return { ok: false, error: "Vui lòng nhập chiều cao từ 100 đến 230 cm." };
  }
  if (!isInRange(currentWeightKg, 20, 300) || !isInRange(previousWeightKg, 20, 300)) {
    return { ok: false, error: "Vui lòng nhập cân nặng hợp lệ từ 20 đến 300 kg." };
  }

  const heightM = heightCm / 100;
  const bmi = currentWeightKg / (heightM * heightM);
  const rawLoss =
    previousWeightKg > 0 ? ((previousWeightKg - currentWeightKg) / previousWeightKg) * 100 : 0;
  const weightLossPercent = Math.max(0, rawLoss);

  const lowBmi = age >= 70 ? bmi < 20 : bmi < 18.5;
  const significantWeightLoss = rawLoss > 5;
  const phenotypicMet = lowBmi || significantWeightLoss;
  const etiologicMet = Boolean(hasIntakeOrAbsorptionIssue || hasInflammation);

  const needsReview = phenotypicMet && etiologicMet;
  const possibleRisk = phenotypicMet || etiologicMet;

  if (needsReview) {
    return {
      ok: true,
      bmi,
      bmiFormatted: bmi.toFixed(1),
      weightLossPercent,
      weightLossFormatted: weightLossPercent.toFixed(1),
      lowBmi,
      significantWeightLoss,
      phenotypicMet,
      etiologicMet,
      riskLevel: "high",
      resultClass: "result-high",
      title: "Nên được đánh giá dinh dưỡng sớm",
      summary:
        "Bạn có cả dấu hiệu hình thái và yếu tố nguyên nhân. Hãy mang kết quả này đến bác sĩ/chuyên gia dinh dưỡng; không tự dùng sản phẩm bổ sung thay thế đánh giá.",
      disclaimer: GLIM_NON_DIAGNOSTIC_DISCLAIMER,
    };
  }

  if (possibleRisk) {
    return {
      ok: true,
      bmi,
      bmiFormatted: bmi.toFixed(1),
      weightLossPercent,
      weightLossFormatted: weightLossPercent.toFixed(1),
      lowBmi,
      significantWeightLoss,
      phenotypicMet,
      etiologicMet,
      riskLevel: "watch",
      resultClass: "result-watch",
      title: "Có dấu hiệu cần theo dõi",
      summary:
        "Một số dấu hiệu đang hiện diện. Theo dõi cân nặng, lượng ăn và triệu chứng; nên trao đổi chuyên môn nếu kéo dài hoặc nặng lên.",
      disclaimer: GLIM_NON_DIAGNOSTIC_DISCLAIMER,
    };
  }

  return {
    ok: true,
    bmi,
    bmiFormatted: bmi.toFixed(1),
    weightLossPercent,
    weightLossFormatted: weightLossPercent.toFixed(1),
    lowBmi,
    significantWeightLoss,
    phenotypicMet,
    etiologicMet,
    riskLevel: "low",
    resultClass: "result-low",
    title: "Chưa thấy dấu hiệu sàng lọc rõ",
    summary:
      "Kết quả này không loại trừ suy dinh dưỡng. Nếu bạn vẫn sụt cân, yếu cơ hoặc ăn kém, hãy đi đánh giá trực tiếp.",
    disclaimer: GLIM_NON_DIAGNOSTIC_DISCLAIMER,
  };
}
