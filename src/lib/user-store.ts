export const PROFILE_KEY = "ddv_profile_v1";
export const TARGETS_KEY = "ddv_targets_v1";
export const LEGACY_TARGET_KEY = "mt-target-v2";

export const DIARY_KEY = "mt-diary-v2";
export const HEALTH_TRACK_KEY = "health-track-v1";
export const WEEK_PLAN_KEY = "ddv_week_plan_v1";
export const SHOPPING_CHECKS_KEY = "ddv_shopping_checks_v1";
export const PACKAGED_FOODS_KEY = "ddv_packaged_foods_v1";
export const FAVORITES_KEY = "ddv-favs-v1";

export const ALLOWED_USER_DATA_KEYS = [
  PROFILE_KEY,
  TARGETS_KEY,
  LEGACY_TARGET_KEY,
  DIARY_KEY,
  HEALTH_TRACK_KEY,
  WEEK_PLAN_KEY,
  SHOPPING_CHECKS_KEY,
  PACKAGED_FOODS_KEY,
  FAVORITES_KEY,
] as const;

const ALLOWED_KEY_SET = new Set<string>(ALLOWED_USER_DATA_KEYS);

export type ActivityLevel = "low" | "moderate" | "high";
export type PregnancyStage = "none" | "t1" | "t2" | "t3" | "lactation";

export interface UserProfile {
  v: 1;
  birthYear?: number;
  age?: number;
  sex?: "male" | "female";
  heightCm?: number;
  weightKg?: number;
  waistCm?: number;
  activity?: ActivityLevel;
  pregnancy?: PregnancyStage;
  flags: string[];
  vegetarian?: boolean;
  updatedAt: string;
}

export interface UserTargets {
  v: 1;
  kcal?: number;
  proteinG?: number;
  carbG?: number;
  fatG?: number;
  fiberG?: number;
  freeSugarMaxG?: number;
  sodiumMaxMg?: number;
  waterMl?: number;
  source: string;
  basis: string;
  updatedAt: string;
}

export interface UserDataPresence {
  hasProfile: boolean;
  hasTargets: boolean;
  hasDiary: boolean;
  hasHealthTrack: boolean;
  hasWeekPlan: boolean;
  hasPackaged: boolean;
}

export interface UserDataBundle {
  exportedAt: string;
  app: "dinh-duong-viet";
  version: 1;
  data: Record<string, unknown>;
}

export interface ImportResult {
  importedKeys: string[];
  skippedKeys: string[];
}

function getStorage(): Storage | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage ?? null;
  } catch {
    return null;
  }
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function safeParseJson(raw: string | null): unknown {
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const ID_REGEX = /^[a-zA-Z0-9_-]{1,64}$/;
const ISO_TS_REGEX = /^\d{4}-\d{2}-\d{2}T[\d:.+-Z]+$/;
const POISON_KEYS = new Set(["__proto__", "constructor", "prototype"]);

const CLINICAL_RED_FLAG_SET = new Set([
  "pregnancyLactation",
  "rapidUnintentionalWeightLoss",
  "eatingDisorder",
  "chronicKidneyDisease",
  "dialysis",
  "heartFailureOrFluidRestriction",
  "cirrhosisAscites",
  "diabetesInsulinOrSulfonylurea",
  "cancerMalnutrition",
  "acuteIllness",
  "complexMedication",
  "diabetes",
  "ckd",
  "heart_failure",
  "cirrhosis",
  "pregnancy",
  "lactation",
]);

function finiteNumber(value: unknown): number | undefined {
  return typeof value === "number" && Number.isFinite(value) ? value : undefined;
}

function sanitizeText(value: unknown, maxLen = 500): string | undefined {
  if (typeof value !== "string") return undefined;
  return value
    .replace(/[<>]/g, "")
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .trim()
    .slice(0, maxLen);
}

function sanitizeDateStr(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  return DATE_REGEX.test(trimmed) ? trimmed : undefined;
}

function sanitizeIdStr(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  return ID_REGEX.test(trimmed) ? trimmed : undefined;
}

function sanitizeIsoTimestamp(value: unknown): string {
  if (typeof value === "string") {
    const trimmed = value.trim();
    if (ISO_TS_REGEX.test(trimmed) && !/[<>]/.test(trimmed)) {
      return trimmed.slice(0, 64);
    }
  }
  return new Date().toISOString();
}

function sanitizeJsonValue(value: unknown, depth = 0): unknown {
  if (depth > 8) return undefined;
  if (value === null || typeof value === "boolean") return value;
  if (typeof value === "number") return Number.isFinite(value) ? value : undefined;
  if (typeof value === "string") return sanitizeText(value, 500);
  if (Array.isArray(value)) {
    const out: unknown[] = [];
    for (const item of value) {
      const cleaned = sanitizeJsonValue(item, depth + 1);
      if (cleaned !== undefined) out.push(cleaned);
    }
    return out;
  }
  if (isPlainObject(value)) {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      if (POISON_KEYS.has(k)) continue;
      const safeKey = sanitizeText(k, 100);
      if (!safeKey || POISON_KEYS.has(safeKey)) continue;
      const cleaned = sanitizeJsonValue(v, depth + 1);
      if (cleaned !== undefined) out[safeKey] = cleaned;
    }
    return out;
  }
  return undefined;
}

function sanitizeProfile(raw: unknown): UserProfile | null {
  if (!isPlainObject(raw) || raw.v !== 1) return null;

  const sex = raw.sex === "male" || raw.sex === "female" ? raw.sex : undefined;
  const activity =
    raw.activity === "low" || raw.activity === "moderate" || raw.activity === "high"
      ? raw.activity
      : undefined;
  const pregnancy =
    raw.pregnancy === "none" ||
    raw.pregnancy === "t1" ||
    raw.pregnancy === "t2" ||
    raw.pregnancy === "t3" ||
    raw.pregnancy === "lactation"
      ? raw.pregnancy
      : undefined;

  const flags = Array.isArray(raw.flags)
    ? raw.flags
        .map((item) => sanitizeIdStr(item))
        .filter((item): item is string => item !== undefined)
    : [];

  const profile: UserProfile = {
    v: 1,
    flags,
    updatedAt: sanitizeIsoTimestamp(raw.updatedAt),
  };

  const birthYear = finiteNumber(raw.birthYear);
  const age = finiteNumber(raw.age);
  const heightCm = finiteNumber(raw.heightCm);
  const weightKg = finiteNumber(raw.weightKg);
  const waistCm = finiteNumber(raw.waistCm);

  if (birthYear !== undefined) profile.birthYear = birthYear;
  if (age !== undefined) profile.age = age;
  if (sex !== undefined) profile.sex = sex;
  if (heightCm !== undefined) profile.heightCm = heightCm;
  if (weightKg !== undefined) profile.weightKg = weightKg;
  if (waistCm !== undefined) profile.waistCm = waistCm;
  if (activity !== undefined) profile.activity = activity;
  if (pregnancy !== undefined) profile.pregnancy = pregnancy;
  if (typeof raw.vegetarian === "boolean") profile.vegetarian = raw.vegetarian;

  return profile;
}

export function hasClinicalRedFlags(profile: UserProfile | null | undefined): boolean {
  if (!profile) return false;
  if (profile.flags.some((f) => CLINICAL_RED_FLAG_SET.has(f))) return true;
  if (profile.pregnancy !== undefined && profile.pregnancy !== "none") return true;
  if (profile.age !== undefined && profile.age < 18) return true;
  if (
    profile.weightKg !== undefined &&
    profile.heightCm !== undefined &&
    profile.heightCm > 0
  ) {
    const heightM = profile.heightCm / 100;
    const bmi = profile.weightKg / (heightM * heightM);
    if (Number.isFinite(bmi) && bmi < 18.5) return true;
  }
  return false;
}

function sanitizeTargets(raw: unknown): UserTargets | null {
  if (!isPlainObject(raw) || raw.v !== 1) return null;

  const targets: UserTargets = {
    v: 1,
    source: sanitizeText(raw.source, 100) || "user",
    basis: sanitizeText(raw.basis, 200) || "Mục tiêu cá nhân",
    updatedAt: sanitizeIsoTimestamp(raw.updatedAt),
  };

  const kcal = finiteNumber(raw.kcal);
  const proteinG = finiteNumber(raw.proteinG);
  const carbG = finiteNumber(raw.carbG);
  const fatG = finiteNumber(raw.fatG);
  const fiberG = finiteNumber(raw.fiberG);
  const freeSugarMaxG = finiteNumber(raw.freeSugarMaxG);
  const sodiumMaxMg = finiteNumber(raw.sodiumMaxMg);
  const waterMl = finiteNumber(raw.waterMl);

  if (kcal !== undefined) targets.kcal = kcal;
  if (proteinG !== undefined) targets.proteinG = proteinG;
  if (carbG !== undefined) targets.carbG = carbG;
  if (fatG !== undefined) targets.fatG = fatG;
  if (fiberG !== undefined) targets.fiberG = fiberG;
  if (freeSugarMaxG !== undefined) targets.freeSugarMaxG = freeSugarMaxG;
  if (sodiumMaxMg !== undefined) targets.sodiumMaxMg = sodiumMaxMg;
  if (waterMl !== undefined) targets.waterMl = waterMl;

  return targets;
}

function migrateLegacyTarget(raw: unknown): UserTargets | null {
  if (!isPlainObject(raw)) return null;

  const kcal = finiteNumber(raw.kcal);
  const proteinG = finiteNumber(raw.proteinG ?? raw.protein);
  const carbG = finiteNumber(raw.carbG ?? raw.carb);
  const fatG = finiteNumber(raw.fatG ?? raw.fat);
  const fiberG = finiteNumber(raw.fiberG ?? raw.fiber);
  const freeSugarMaxG = finiteNumber(raw.freeSugarMaxG);
  const sodiumMaxMg = finiteNumber(raw.sodiumMaxMg);
  const waterMl = finiteNumber(raw.waterMl);

  const hasAnyMetric = [kcal, proteinG, carbG, fatG, fiberG, freeSugarMaxG, sodiumMaxMg, waterMl].some(
    (value) => value !== undefined && value > 0
  );
  if (!hasAnyMetric) return null;

  const migrated: UserTargets = {
    v: 1,
    source: sanitizeText(raw.source, 100) || LEGACY_TARGET_KEY,
    basis: sanitizeText(raw.basis, 200) || "Chuyển đổi từ mục tiêu cũ",
    updatedAt: sanitizeIsoTimestamp(raw.updatedAt),
  };

  if (kcal !== undefined) migrated.kcal = kcal;
  if (proteinG !== undefined) migrated.proteinG = proteinG;
  if (carbG !== undefined) migrated.carbG = carbG;
  if (fatG !== undefined) migrated.fatG = fatG;
  if (fiberG !== undefined) migrated.fiberG = fiberG;
  if (freeSugarMaxG !== undefined) migrated.freeSugarMaxG = freeSugarMaxG;
  if (sodiumMaxMg !== undefined) migrated.sodiumMaxMg = sodiumMaxMg;
  if (waterMl !== undefined) migrated.waterMl = waterMl;

  return migrated;
}

export function readProfile(): UserProfile | null {
  const storage = getStorage();
  if (!storage) return null;
  const parsed = safeParseJson(storage.getItem(PROFILE_KEY));
  return sanitizeProfile(parsed);
}

export function writeProfile(patch: Partial<Omit<UserProfile, "v" | "updatedAt">>): UserProfile {
  const existing = readProfile();
  const mergedRaw: Record<string, unknown> = {
    ...(existing ?? { flags: [] }),
    ...patch,
    v: 1,
    updatedAt: new Date().toISOString(),
  };

  const next = sanitizeProfile(mergedRaw) ?? {
    v: 1,
    flags: [],
    updatedAt: new Date().toISOString(),
  };

  const storage = getStorage();
  if (storage) {
    try {
      storage.setItem(PROFILE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }
  if (hasClinicalRedFlags(next)) {
    clearTargets();
  }
  return next;
}

export function clearProfile(): void {
  const storage = getStorage();
  if (!storage) return;
  try {
    storage.removeItem(PROFILE_KEY);
  } catch {
    // Ignore
  }
}

export function readTargets(): UserTargets | null {
  const storage = getStorage();
  if (!storage) return null;

  const current = sanitizeTargets(safeParseJson(storage.getItem(TARGETS_KEY)));
  if (current) return current;

  const legacy = migrateLegacyTarget(safeParseJson(storage.getItem(LEGACY_TARGET_KEY)));
  if (!legacy) return null;

  try {
    storage.setItem(TARGETS_KEY, JSON.stringify(legacy));
  } catch {
    // Ignore
  }
  return legacy;
}

export function writeTargets(input: Omit<UserTargets, "v" | "updatedAt">): UserTargets {
  const next = sanitizeTargets({
    ...input,
    v: 1,
    updatedAt: new Date().toISOString(),
  }) ?? {
    v: 1,
    source: input.source || "user",
    basis: input.basis || "Mục tiêu cá nhân",
    updatedAt: new Date().toISOString(),
  };

  const storage = getStorage();
  if (storage) {
    try {
      storage.setItem(TARGETS_KEY, JSON.stringify(next));
      const legacyMirror: Record<string, unknown> = {
        updatedAt: next.updatedAt,
      };
      if (next.kcal !== undefined) legacyMirror.kcal = next.kcal;
      if (next.proteinG !== undefined) legacyMirror.protein = next.proteinG;
      if (next.carbG !== undefined) legacyMirror.carb = next.carbG;
      if (next.fatG !== undefined) legacyMirror.fat = next.fatG;
      storage.setItem(LEGACY_TARGET_KEY, JSON.stringify(legacyMirror));
    } catch {
      // Ignore
    }
  }

  return next;
}

export function clearTargets(): void {
  const storage = getStorage();
  if (!storage) return;
  try {
    storage.removeItem(TARGETS_KEY);
    storage.removeItem(LEGACY_TARGET_KEY);
  } catch {
    // Ignore
  }
}

function hasDiaryEntries(raw: unknown): boolean {
  if (!isPlainObject(raw)) return false;
  return Object.values(raw).some((day) => {
    if (!isPlainObject(day)) return false;
    return Object.values(day).some((slot) => Array.isArray(slot) && slot.length > 0);
  });
}

export function hasAnyUserData(): UserDataPresence {
  const storage = getStorage();
  if (!storage) {
    return {
      hasProfile: false,
      hasTargets: false,
      hasDiary: false,
      hasHealthTrack: false,
      hasWeekPlan: false,
      hasPackaged: false,
    };
  }

  const diary = safeParseJson(storage.getItem(DIARY_KEY));
  const healthTrack = safeParseJson(storage.getItem(HEALTH_TRACK_KEY));
  const weekPlan = safeParseJson(storage.getItem(WEEK_PLAN_KEY));
  const packaged = safeParseJson(storage.getItem(PACKAGED_FOODS_KEY));

  return {
    hasProfile: readProfile() !== null,
    hasTargets: readTargets() !== null,
    hasDiary: hasDiaryEntries(diary),
    hasHealthTrack:
      (Array.isArray(healthTrack) && healthTrack.length > 0) ||
      (isPlainObject(healthTrack) && Object.keys(healthTrack).length > 0),
    hasWeekPlan:
      (Array.isArray(weekPlan) && weekPlan.length > 0) ||
      (isPlainObject(weekPlan) && Object.keys(weekPlan).length > 0),
    hasPackaged: Array.isArray(packaged) && packaged.length > 0,
  };
}

export function exportAllUserData(): UserDataBundle {
  const storage = getStorage();
  const data: Record<string, unknown> = {};

  if (storage) {
    for (const key of ALLOWED_USER_DATA_KEYS) {
      const raw = storage.getItem(key);
      if (raw === null) continue;
      const parsed = safeParseJson(raw);
      if (parsed !== null) {
        data[key] = parsed;
      }
    }
  }

  return {
    exportedAt: new Date().toISOString(),
    app: "dinh-duong-viet",
    version: 1,
    data,
  };
}

function sanitizeHealthTrack(raw: unknown): unknown[] | null {
  if (!Array.isArray(raw)) return null;
  const cleaned: Record<string, unknown>[] = [];
  for (const item of raw) {
    if (!isPlainObject(item)) continue;
    const date = sanitizeDateStr(item.date);
    if (!date) continue;
    const id = item.id !== undefined ? sanitizeIdStr(item.id) : String(cleaned.length + 1);
    if (!id) continue;
    const entry: Record<string, unknown> = {
      id,
      date,
      note: sanitizeText(item.note, 500) ?? "",
    };
    for (const [k, v] of Object.entries(item)) {
      if (POISON_KEYS.has(k) || k === "id" || k === "date" || k === "note") continue;
      if (!ID_REGEX.test(k)) continue;
      if (v === null || (typeof v === "number" && Number.isFinite(v))) {
        entry[k] = v;
      }
    }
    cleaned.push(entry);
  }
  return cleaned;
}

function sanitizeDiary(raw: unknown): Record<string, unknown> | null {
  if (!isPlainObject(raw)) return null;
  const out: Record<string, unknown> = {};
  for (const [dateKey, dayVal] of Object.entries(raw)) {
    if (POISON_KEYS.has(dateKey) || !DATE_REGEX.test(dateKey) || !isPlainObject(dayVal)) continue;
    const cleanDay: Record<string, unknown[]> = {};
    for (const [slotKey, slotVal] of Object.entries(dayVal)) {
      if (POISON_KEYS.has(slotKey) || !ID_REGEX.test(slotKey) || !Array.isArray(slotVal)) continue;
      const cleanItems: Record<string, unknown>[] = [];
      for (const item of slotVal) {
        if (!isPlainObject(item)) continue;
        const id = sanitizeIdStr(item.id);
        if (!id) continue;
        const cleanItem: Record<string, unknown> = { id };
        if (item.type !== undefined) {
          const typeStr = sanitizeIdStr(item.type);
          if (!typeStr) continue;
          cleanItem.type = typeStr;
        }
        for (const [k, v] of Object.entries(item)) {
          if (POISON_KEYS.has(k) || k === "id" || k === "type") continue;
          if (!ID_REGEX.test(k)) continue;
          if (typeof v === "number" && Number.isFinite(v)) {
            cleanItem[k] = v;
          } else if (typeof v === "string") {
            const safeStr = sanitizeText(v, 200);
            if (safeStr !== undefined) cleanItem[k] = safeStr;
          } else if (typeof v === "boolean") {
            cleanItem[k] = v;
          }
        }
        cleanItems.push(cleanItem);
      }
      cleanDay[slotKey] = cleanItems;
    }
    out[dateKey] = cleanDay;
  }
  return out;
}

function sanitizePackagedFoods(raw: unknown): unknown[] | null {
  if (!Array.isArray(raw)) return null;
  const out: Record<string, unknown>[] = [];
  for (const item of raw) {
    if (!isPlainObject(item)) continue;
    if (item.id !== undefined && !sanitizeIdStr(item.id)) continue;
    const cleaned = sanitizeJsonValue(item);
    if (isPlainObject(cleaned)) {
      if (item.id !== undefined) cleaned.id = sanitizeIdStr(item.id);
      out.push(cleaned);
    }
  }
  return out;
}

function sanitizeFavorites(raw: unknown): unknown[] | null {
  if (!Array.isArray(raw)) return null;
  const out: unknown[] = [];
  for (const item of raw) {
    if (typeof item === "string") {
      const id = sanitizeIdStr(item);
      if (id) out.push(id);
    } else if (isPlainObject(item)) {
      const id = sanitizeIdStr(item.id);
      if (!id) continue;
      const cleaned = sanitizeJsonValue(item);
      if (isPlainObject(cleaned)) {
        cleaned.id = id;
        out.push(cleaned);
      }
    }
  }
  return out;
}

function sanitizeImportedEntry(key: string, value: unknown): unknown | null {
  switch (key) {
    case PROFILE_KEY:
      return sanitizeProfile(value);
    case TARGETS_KEY:
      return sanitizeTargets(value);
    case LEGACY_TARGET_KEY:
      return migrateLegacyTarget(value);
    case HEALTH_TRACK_KEY:
      return sanitizeHealthTrack(value);
    case DIARY_KEY:
      return sanitizeDiary(value);
    case PACKAGED_FOODS_KEY:
      return sanitizePackagedFoods(value);
    case FAVORITES_KEY:
      return sanitizeFavorites(value);
    case WEEK_PLAN_KEY:
    case SHOPPING_CHECKS_KEY: {
      if (!isPlainObject(value) && !Array.isArray(value)) return null;
      return sanitizeJsonValue(value) ?? null;
    }
    default:
      return null;
  }
}

export function importAllUserData(raw: unknown): ImportResult {
  const parsed = typeof raw === "string" ? safeParseJson(raw) : raw;
  if (
    !isPlainObject(parsed) ||
    parsed.app !== "dinh-duong-viet" ||
    parsed.version !== 1 ||
    !isPlainObject(parsed.data)
  ) {
    return { importedKeys: [], skippedKeys: [] };
  }

  const storage = getStorage();
  const importedKeys: string[] = [];
  const skippedKeys: string[] = [];

  for (const [key, value] of Object.entries(parsed.data)) {
    if (
      POISON_KEYS.has(key) ||
      !ALLOWED_KEY_SET.has(key) ||
      value === undefined
    ) {
      skippedKeys.push(key);
      continue;
    }

    const sanitized = sanitizeImportedEntry(key, value);
    if (sanitized === null) {
      skippedKeys.push(key);
      continue;
    }

    try {
      const serialized = JSON.stringify(sanitized);
      if (serialized === undefined) {
        skippedKeys.push(key);
        continue;
      }
      storage?.setItem(key, serialized);
      importedKeys.push(key);
    } catch {
      skippedKeys.push(key);
    }
  }

  return { importedKeys, skippedKeys };
}

export function clearUserDataKey(key: string): void {
  if (!ALLOWED_KEY_SET.has(key)) return;
  if (key === PROFILE_KEY) {
    clearProfile();
    return;
  }
  if (key === TARGETS_KEY) {
    clearTargets();
    return;
  }
  const storage = getStorage();
  if (!storage) return;
  try {
    storage.removeItem(key);
  } catch {
    // Ignore
  }
}
