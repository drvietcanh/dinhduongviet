export type FreeSugarThreshold = "below_5" | "below_10" | "at_or_above_10";

export type FreeSugarResult =
  | {
      ok: false;
      error: string;
    }
  | {
      ok: true;
      energyKcal: number;
      sugarG: number;
      sugarCalories: number;
      percentOfEnergy: number;
      limit5G: number;
      limit10G: number;
      threshold: FreeSugarThreshold;
      status: string;
      note: string;
    };

export const FREE_SUGAR_MIN_ENERGY_KCAL = 800;
export const DEFAULT_FIBER_GOAL_G = 25;

export function calculateFreeSugarPercentage(
  energyKcal: number,
  sugarG: number
): FreeSugarResult {
  if (
    !Number.isFinite(energyKcal) ||
    energyKcal < FREE_SUGAR_MIN_ENERGY_KCAL ||
    !Number.isFinite(sugarG) ||
    sugarG < 0
  ) {
    return {
      ok: false,
      error: "Vui lòng nhập năng lượng (>= 800 kcal) và lượng đường hợp lệ.",
    };
  }

  const sugarCalories = sugarG * 4;
  const percentOfEnergy = (sugarCalories / energyKcal) * 100;
  const limit10G = (energyKcal * 0.1) / 4;
  const limit5G = (energyKcal * 0.05) / 4;

  let threshold: FreeSugarThreshold;
  let status: string;
  if (percentOfEnergy < 5) {
    threshold = "below_5";
    status = "Thấp hơn mốc 5% năng lượng/ngày";
  } else if (percentOfEnergy < 10) {
    threshold = "below_10";
    status = "Dưới ngưỡng 10% năng lượng/ngày";
  } else {
    threshold = "at_or_above_10";
    status = "Đã đạt hoặc vượt ngưỡng 10% năng lượng/ngày";
  }

  return {
    ok: true,
    energyKcal,
    sugarG,
    sugarCalories,
    percentOfEnergy,
    limit5G,
    limit10G,
    threshold,
    status,
    note: `Với mức ${energyKcal} kcal/ngày, mốc 10% tương đương ~${limit10G.toFixed(0)} g/ngày; mốc 5% tương đương ~${limit5G.toFixed(0)} g/ngày.`,
  };
}

export type FiberIntakeItem = {
  fiberPer100g: number;
  grams: number;
};

export type FiberProgressResult = {
  totalG: number;
  totalFormatted: string;
  goalG: number;
  rawPercent: number;
  progressPercent: number;
  progressFormatted: string;
  goalMet: boolean;
  itemCount: number;
  note: string;
};

export function formatFiberNumber(value: number): string {
  return Number(value).toFixed(1).replace(/\.0$/, "");
}

export function calculateFiberGoalProgress(
  items: FiberIntakeItem[],
  goalG?: number
): FiberProgressResult {
  const effectiveGoal =
    goalG != null && Number.isFinite(goalG) && goalG > 0
      ? Math.max(1, goalG)
      : DEFAULT_FIBER_GOAL_G;

  const validItems = items.filter(
    (item) =>
      Number.isFinite(item.fiberPer100g) &&
      item.fiberPer100g >= 0 &&
      Number.isFinite(item.grams) &&
      item.grams > 0
  );

  const totalG = validItems.reduce(
    (sum, item) => sum + (item.fiberPer100g * item.grams) / 100,
    0
  );

  const rawPercent = (totalG / effectiveGoal) * 100;
  const progressPercent = Math.min(100, rawPercent);
  const progressFormatted = formatFiberNumber(progressPercent);

  return {
    totalG,
    totalFormatted: formatFiberNumber(totalG),
    goalG: effectiveGoal,
    rawPercent,
    progressPercent,
    progressFormatted,
    goalMet: totalG >= effectiveGoal,
    itemCount: validItems.length,
    note:
      validItems.length === 0
        ? "Thêm thực phẩm để xem tiến độ."
        : `${progressFormatted}% mục tiêu tham khảo · ${validItems.length} mục đã chọn.`,
  };
}
