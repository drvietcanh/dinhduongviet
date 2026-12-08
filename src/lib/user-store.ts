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

function finiteNumber(value: unknown): number | undefined {
  return typeof value === "number" && Number.isFinite(value) ? value : undefined;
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
    ? raw.flags.filter((item): item is string => typeof item === "string" && item.trim().length > 0)
    : [];

  const profile: UserProfile = {
    v: 1,
    flags,
    updatedAt: typeof raw.updatedAt === "string" && raw.updatedAt ? raw.updatedAt : new Date().toISOString(),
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

function sanitizeTargets(raw: unknown): UserTargets | null {
  if (!isPlainObject(raw) || raw.v !== 1) return null;

  const targets: UserTargets = {
    v: 1,
    source: typeof raw.source === "string" && raw.source ? raw.source : "user",
    basis: typeof raw.basis === "string" && raw.basis ? raw.basis : "Mục tiêu cá nhân",
    updatedAt: typeof raw.updatedAt === "string" && raw.updatedAt ? raw.updatedAt : new Date().toISOString(),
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
    source: typeof raw.source === "string" && raw.source ? raw.source : LEGACY_TARGET_KEY,
    basis: typeof raw.basis === "string" && raw.basis ? raw.basis : "Chuyển đổi từ mục tiêu cũ",
    updatedAt: typeof raw.updatedAt === "string" && raw.updatedAt ? raw.updatedAt : new Date().toISOString(),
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
      key === "__proto__" ||
      key === "constructor" ||
      key === "prototype" ||
      !ALLOWED_KEY_SET.has(key) ||
      value === undefined
    ) {
      skippedKeys.push(key);
      continue;
    }

    if (key === PROFILE_KEY && !sanitizeProfile(value)) {
      skippedKeys.push(key);
      continue;
    }

    if (key === TARGETS_KEY && !sanitizeTargets(value)) {
      skippedKeys.push(key);
      continue;
    }

    try {
      const serialized = JSON.stringify(value);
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
