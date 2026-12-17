interface PortionPayload {
  nutrients: Record<string, number | undefined>;
  labels: Record<string, { label: string; unit: string }>;
  keys: string[];
  baseAmountG: number;
  foodId?: string;
}

function formatNutritionValue(value: number | undefined): string {
  if (value === undefined || Number.isNaN(value)) return "—";
  if (value >= 100) return Math.round(value).toLocaleString("vi-VN");
  if (value >= 10) return value.toFixed(1).replace(".0", "");
  return value.toFixed(2).replace(/\.?0+$/, "");
}

function todayKey(): string {
  const d = new Date();
  return (
    d.getFullYear() +
    "-" +
    String(d.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(d.getDate()).padStart(2, "0")
  );
}

function defaultSlotForHour(): "sang" | "trua" | "chieu" | "toi" {
  const h = new Date().getHours();
  if (h < 11) return "sang";
  if (h < 14) return "trua";
  if (h < 18) return "chieu";
  return "toi";
}

function emitPortionChange(grams: number): void {
  window.dispatchEvent(new CustomEvent("ddv:portion-change", { detail: { grams } }));
}

export function initPortionCalculators(): void {
  document.querySelectorAll<HTMLElement>(".portion-calculator").forEach((root) => {
    if (root.dataset.portionInit === "true") return;
    root.dataset.portionInit = "true";

    const payloadEl = root.querySelector<HTMLScriptElement>("[data-portion-payload]");
    const input = root.querySelector<HTMLInputElement>("[data-portion-input]");
    const reset = root.querySelector<HTMLButtonElement>("[data-reset]");
    const addDiaryBtn = root.querySelector<HTMLButtonElement>("[data-add-diary]");
    const diaryStatus = root.querySelector<HTMLElement>("[data-diary-status]");
    const presetBtns = root.querySelectorAll<HTMLButtonElement>("[data-serving-grams]");
    const current = root.querySelector<HTMLElement>("[data-current-amount]");
    const body = root.querySelector<HTMLTableSectionElement>("[data-portion-body]");
    if (!payloadEl || !input || !reset || !current || !body) return;

    let payload: PortionPayload;
    try {
      payload = JSON.parse(payloadEl.textContent || "{}") as PortionPayload;
    } catch {
      return;
    }
    const defaultValue = Number(input.value) || payload.baseAmountG || 100;

    function render(shouldEmit = false): void {
      if (!input || !current || !body) return;
      const amount = Math.max(1, Number(input.value) || defaultValue);
      current.textContent = amount.toLocaleString("vi-VN");
      body.innerHTML = (payload.keys || [])
        .map((key) => {
          const meta = payload.labels?.[key];
          if (!meta) return "";
          const raw = payload.nutrients?.[key];
          const scaled = raw === undefined ? undefined : (raw * amount) / payload.baseAmountG;
          const unit = scaled === undefined ? "" : ` ${meta.unit}`;
          return `<tr><td>${meta.label}</td><td><strong>${formatNutritionValue(scaled)}</strong>${unit}</td></tr>`;
        })
        .join("");
      if (shouldEmit) emitPortionChange(amount);
    }

    input.addEventListener("input", () => render(true));
    reset.addEventListener("click", () => {
      input.value = String(defaultValue);
      render(true);
    });
    presetBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const g = Number(btn.getAttribute("data-serving-grams"));
        if (Number.isFinite(g) && g > 0) {
          input.value = String(g);
          render(true);
        }
      });
    });

    if (addDiaryBtn && payload.foodId) {
      const foodId = payload.foodId;
      addDiaryBtn.addEventListener("click", () => {
        const amount = Math.max(1, Number(input.value) || defaultValue);
        const SK = "mt-diary-v2";
        let log: Record<string, Record<string, Array<{ type: string; id: string; amount: number }>>> = {};
        try {
          const raw = localStorage.getItem(SK);
          if (raw) {
            const parsed: unknown = JSON.parse(raw);
            if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
              log = parsed as typeof log;
            }
          }
        } catch {
          log = {};
        }
        const key = todayKey();
        if (!log[key] || typeof log[key] !== "object") {
          log[key] = { sang: [], trua: [], chieu: [], toi: [], phu: [] };
        }
        const slot = defaultSlotForHour();
        if (!Array.isArray(log[key][slot])) log[key][slot] = [];
        log[key][slot].push({ type: "food", id: foodId, amount });
        try {
          localStorage.setItem(SK, JSON.stringify(log));
        } catch {
          // ignore storage errors
        }
        if (diaryStatus) {
          diaryStatus.innerHTML = `Đã lưu <strong>${amount.toLocaleString("vi-VN")}g</strong> vào nhật ký hôm nay. <a href="/cong-cu/nhat-ky">Xem nhật ký →</a>`;
          diaryStatus.hidden = false;
        }
      });
    }

    render(false);
  });
}

initPortionCalculators();
