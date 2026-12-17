type DriKey =
  | "proteinG"
  | "fiberG"
  | "calciumMg"
  | "ironMg"
  | "vitaminCMg"
  | "vitaminAIu"
  | "sodiumMg"
  | "potassiumMg";

type Gender = "female" | "male";

const ORDER: DriKey[] = [
  "proteinG",
  "fiberG",
  "calciumMg",
  "ironMg",
  "vitaminCMg",
  "vitaminAIu",
  "sodiumMg",
  "potassiumMg",
];

const DRI: Record<Gender, Record<DriKey, number>> = {
  female: {
    proteinG: 60,
    fiberG: 25,
    calciumMg: 600,
    ironMg: 24,
    vitaminCMg: 80,
    vitaminAIu: 2000,
    sodiumMg: 2400,
    potassiumMg: 2000,
  },
  male: {
    proteinG: 68,
    fiberG: 25,
    calciumMg: 600,
    ironMg: 12,
    vitaminCMg: 80,
    vitaminAIu: 2000,
    sodiumMg: 2400,
    potassiumMg: 2000,
  },
};

const LABELS: Record<DriKey, { label: string; unit: string; icon: string }> = {
  proteinG: { label: "Đạm", unit: "g", icon: "🥩" },
  fiberG: { label: "Chất xơ", unit: "g", icon: "🥬" },
  calciumMg: { label: "Canxi", unit: "mg", icon: "🦴" },
  ironMg: { label: "Sắt", unit: "mg", icon: "🩸" },
  vitaminCMg: { label: "Vitamin C", unit: "mg", icon: "🍊" },
  vitaminAIu: { label: "Vitamin A", unit: "IU", icon: "👁️" },
  sodiumMg: { label: "Natri", unit: "mg", icon: "🧂" },
  potassiumMg: { label: "Kali", unit: "mg", icon: "🍌" },
};

export function initDriWidget(): void {
  const dataEl = document.getElementById("driData");
  if (!dataEl || dataEl.dataset.driInit === "true") return;
  dataEl.dataset.driInit = "true";

  const nutrients: Record<DriKey, number | null> = {
    proteinG: null,
    fiberG: null,
    calciumMg: null,
    ironMg: null,
    vitaminCMg: null,
    vitaminAIu: null,
    sodiumMg: null,
    potassiumMg: null,
  };

  ORDER.forEach((k) => {
    const v = dataEl.getAttribute("data-" + k);
    if (v !== null && v !== "") {
      const parsed = Number.parseFloat(v);
      nutrients[k] = Number.isFinite(parsed) ? parsed : null;
    }
  });

  let currentGender: Gender = "female";

  function renderDRI(): void {
    const dri = DRI[currentGender];
    const barsEl = document.getElementById("driBars");
    if (!barsEl) return;

    barsEl.innerHTML = ORDER.map((key) => {
      const val = nutrients[key];
      if (val == null) return "";
      const target = dri[key];
      if (!target) return "";
      const pct = Math.min(100, (val / target) * 100);
      const isOverLimit = key === "sodiumMg" && pct > 30;
      const info = LABELS[key];
      const barColor = isOverLimit
        ? "#fc8181"
        : pct >= 80
          ? "#68d391"
          : pct >= 40
            ? "#ecc94b"
            : "#4299e1";
      return (
        '<div class="dri-row">' +
        `<div class="dri-label"><span>${info.icon} ${info.label}</span><span>${val.toFixed(1)} ${info.unit}</span></div>` +
        `<div class="dri-bar-bg"><div class="dri-bar" style="width:${Math.min(pct, 100)}%;background:${barColor};"></div></div>` +
        `<div class="dri-pct">${pct.toFixed(0)}%</div></div>`
      );
    })
      .filter(Boolean)
      .join("");
  }

  function switchDRIGender(gen: Gender): void {
    currentGender = gen;
    document.querySelectorAll<HTMLButtonElement>(".dri-gen-btn").forEach((b) => {
      const active = b.dataset.gen === gen;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    renderDRI();
  }

  renderDRI();
  document.querySelectorAll<HTMLButtonElement>(".dri-gen-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const next: Gender = button.dataset.gen === "male" ? "male" : "female";
      switchDRIGender(next);
    });
  });
}

initDriWidget();
