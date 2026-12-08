import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import ts from "typescript";

const rootDir = process.cwd();
const sourcePath = join(rootDir, "src", "lib", "user-store.ts");
const source = await readFile(sourcePath, "utf8");
const transpiled = ts.transpileModule(source, {
  compilerOptions: {
    module: ts.ModuleKind.ES2022,
    target: ts.ScriptTarget.ES2022,
  },
});

const moduleUrl = `data:text/javascript;base64,${Buffer.from(transpiled.outputText).toString("base64")}`;
const store = await import(moduleUrl);

function createMockStorage() {
  const map = new Map();
  return {
    getItem(key) {
      return map.has(key) ? map.get(key) : null;
    },
    setItem(key, value) {
      map.set(String(key), String(value));
    },
    removeItem(key) {
      map.delete(String(key));
    },
    clear() {
      map.clear();
    },
    _dump() {
      return Object.fromEntries(map.entries());
    },
  };
}

// 1. SSR safety when window is undefined
assert.equal(store.readProfile(), null, "SSR readProfile should return null");
assert.equal(store.readTargets(), null, "SSR readTargets should return null");
assert.deepEqual(store.hasAnyUserData(), {
  hasProfile: false,
  hasTargets: false,
  hasDiary: false,
  hasHealthTrack: false,
  hasWeekPlan: false,
  hasPackaged: false,
});

// Install mock window + localStorage
const mockStorage = createMockStorage();
globalThis.window = { localStorage: mockStorage };
globalThis.localStorage = mockStorage;

// 2. Profile read/write/patch/clear
assert.equal(store.readProfile(), null, "initial profile should be null");
const p1 = store.writeProfile({
  sex: "female",
  age: 32,
  heightCm: 158,
  weightKg: 54,
  activity: "moderate",
  flags: ["diabetes"],
});
assert.equal(p1.v, 1);
assert.equal(p1.sex, "female");
assert.deepEqual(p1.flags, ["diabetes"]);
assert.ok(p1.updatedAt.length > 0);

const p2 = store.writeProfile({ waistCm: 72, vegetarian: true });
assert.equal(p2.heightCm, 158, "patch should preserve existing heightCm");
assert.equal(p2.waistCm, 72);
assert.equal(p2.vegetarian, true);
assert.deepEqual(store.readProfile()?.flags, ["diabetes"]);

store.clearProfile();
assert.equal(store.readProfile(), null, "clearProfile should remove profile");

// 3. Targets write, legacy mirror, and clear
const t1 = store.writeTargets({
  kcal: 1850,
  proteinG: 85,
  carbG: 220,
  fatG: 62,
  fiberG: 28,
  waterMl: 2000,
  source: "nutrition-goal-planner",
  basis: "Mifflin-St Jeor",
});
assert.equal(t1.v, 1);
assert.equal(t1.kcal, 1850);
assert.equal(store.readTargets()?.proteinG, 85);

const mirrored = JSON.parse(mockStorage.getItem(store.LEGACY_TARGET_KEY));
assert.deepEqual(
  { kcal: mirrored.kcal, protein: mirrored.protein, carb: mirrored.carb, fat: mirrored.fat },
  { kcal: 1850, protein: 85, carb: 220, fat: 62 },
  "writeTargets should mirror to mt-target-v2"
);

store.clearTargets();
assert.equal(mockStorage.getItem(store.TARGETS_KEY), null);
assert.equal(mockStorage.getItem(store.LEGACY_TARGET_KEY), null);
assert.equal(store.readTargets(), null);

// 4. Legacy mt-target-v2 auto-migration
mockStorage.setItem(
  store.LEGACY_TARGET_KEY,
  JSON.stringify({ kcal: 2100, protein: 100, carb: 250, fat: 70 })
);
const migrated = store.readTargets();
assert.ok(migrated, "readTargets should auto-migrate mt-target-v2");
assert.equal(migrated.v, 1);
assert.equal(migrated.kcal, 2100);
assert.equal(migrated.proteinG, 100);
assert.equal(migrated.carbG, 250);
assert.equal(migrated.fatG, 70);
assert.ok(mockStorage.getItem(store.TARGETS_KEY), "migrated targets should be persisted to ddv_targets_v1");

// 5. hasAnyUserData + export/import round-trip + invalid JSON rejection
store.writeProfile({ age: 29, weightKg: 60, flags: [] });
mockStorage.setItem(store.DIARY_KEY, JSON.stringify({ "2026-12-08": { sang: [{ type: "food", id: "1", amount: 100 }] } }));
mockStorage.setItem(store.HEALTH_TRACK_KEY, JSON.stringify([{ date: "2026-12-08", weight: 60 }]));
mockStorage.setItem(store.WEEK_PLAN_KEY, JSON.stringify({ days: [] }));
mockStorage.setItem(store.PACKAGED_FOODS_KEY, JSON.stringify([{ name: "Sữa tươi" }]));

assert.deepEqual(store.hasAnyUserData(), {
  hasProfile: true,
  hasTargets: true,
  hasDiary: true,
  hasHealthTrack: true,
  hasWeekPlan: true,
  hasPackaged: true,
});

const bundle = store.exportAllUserData();
assert.equal(bundle.app, "dinh-duong-viet");
assert.equal(bundle.version, 1);
assert.ok(bundle.data[store.PROFILE_KEY]);
assert.ok(bundle.data[store.TARGETS_KEY]);

mockStorage.clear();
assert.equal(store.readProfile(), null);

// Inject an unallowlisted key into bundle copy
const bundleWithExtra = {
  ...bundle,
  data: {
    ...bundle.data,
    evil_untrusted_key: { hacked: true },
  },
};
const importRes = store.importAllUserData(JSON.stringify(bundleWithExtra));
assert.ok(importRes.importedKeys.includes(store.PROFILE_KEY));
assert.ok(importRes.importedKeys.includes(store.TARGETS_KEY));
assert.deepEqual(importRes.skippedKeys, ["evil_untrusted_key"]);
assert.equal(mockStorage.getItem("evil_untrusted_key"), null);
assert.equal(store.readProfile()?.age, 29);
assert.equal(store.readTargets()?.kcal, 2100);

// Invalid JSON / wrong schema rejection
mockStorage.clear();
assert.deepEqual(store.importAllUserData("{bad json"), { importedKeys: [], skippedKeys: [] });
assert.deepEqual(store.importAllUserData({ app: "other", version: 1, data: { [store.PROFILE_KEY]: { v: 1, flags: [] } } }), {
  importedKeys: [],
  skippedKeys: [],
});
assert.equal(store.readProfile(), null, "invalid bundle must not write anything");

// clearUserDataKey
store.writeTargets({ kcal: 1600, source: "test", basis: "test" });
store.clearUserDataKey(store.TARGETS_KEY);
assert.equal(store.readTargets(), null);

// 6. P0-01: writeProfile auto-clears targets when red flags, age < 18, bmi < 18.5, or pregnancy
store.writeProfile({ age: 30, weightKg: 60, heightCm: 165, pregnancy: "none", flags: [] });
store.writeTargets({ kcal: 1900, source: "test", basis: "test" });
assert.equal(store.readTargets()?.kcal, 1900);

store.writeProfile({ flags: ["chronicKidneyDisease"] });
assert.equal(store.readTargets(), null, "red flag should clear targets");
assert.equal(mockStorage.getItem(store.LEGACY_TARGET_KEY), null, "red flag should clear mt-target-v2");

store.writeProfile({ flags: [] });
store.writeTargets({ kcal: 1900, source: "test", basis: "test" });
store.writeProfile({ age: 16 });
assert.equal(store.readTargets(), null, "age < 18 should clear targets");

store.writeProfile({ age: 25, weightKg: 42, heightCm: 165, flags: [] }); // BMI ~15.4
store.writeTargets({ kcal: 1900, source: "test", basis: "test" });
// Trigger writeProfile with low BMI
store.writeProfile({ weightKg: 42 });
assert.equal(store.readTargets(), null, "BMI < 18.5 should clear targets");

store.writeProfile({ weightKg: 60, heightCm: 165, flags: [] });
store.writeTargets({ kcal: 1900, source: "test", basis: "test" });
store.writeProfile({ pregnancy: "t2" });
assert.equal(store.readTargets(), null, "pregnancy should clear targets");

// 7. P1-01: Stored DOM-XSS & prototype pollution sanitization in importAllUserData
mockStorage.clear();
const xssPayload = '"><img src=x onerror=alert(1)>';
const poisonedBundleJson = `{"exportedAt":"${new Date().toISOString()}","app":"dinh-duong-viet","version":1,"data":{"__proto__":{"polluted":true},"constructor":{"polluted":true},"prototype":{"polluted":true},${JSON.stringify(store.PROFILE_KEY)}:${JSON.stringify({
  v: 1,
  age: 30,
  flags: ["diabetes", xssPayload],
  updatedAt: xssPayload,
})},${JSON.stringify(store.HEALTH_TRACK_KEY)}:${JSON.stringify([
  { id: xssPayload, date: "2026-12-08", weight: 60, note: "ok" },
  { id: "12345", date: xssPayload, weight: 60, note: "ok" },
  { id: "valid-1", date: "2026-12-08", weight: 60, note: `note ${xssPayload}` },
])},${JSON.stringify(store.DIARY_KEY)}:${JSON.stringify({
  [xssPayload]: { sang: [{ type: "food", id: "1", amount: 100 }] },
  "2026-12-08": {
    sang: [
      { type: "food", id: xssPayload, amount: 100 },
      { type: "food", id: "food_1", name: `Cơm ${xssPayload}`, amount: 150 },
    ],
  },
})}}}`;

const xssImportRes = store.importAllUserData(poisonedBundleJson);
assert.ok(xssImportRes.skippedKeys.includes("__proto__"));
assert.ok(xssImportRes.skippedKeys.includes("constructor"));
assert.ok(xssImportRes.skippedKeys.includes("prototype"));
assert.equal(({}).polluted, undefined, "prototype must not be polluted");

const importedProfile = store.readProfile();
assert.deepEqual(importedProfile?.flags, ["diabetes"], "XSS flag must be dropped");
assert.ok(!importedProfile?.updatedAt.includes("<"), "XSS updatedAt must be sanitized");

const importedHealth = JSON.parse(mockStorage.getItem(store.HEALTH_TRACK_KEY));
assert.equal(importedHealth.length, 1, "entries with XSS id or date must be dropped");
assert.equal(importedHealth[0].id, "valid-1");
assert.ok(!importedHealth[0].note.includes("<") && !importedHealth[0].note.includes(">"), "note must strip < and >");

const importedDiary = JSON.parse(mockStorage.getItem(store.DIARY_KEY));
assert.equal(importedDiary[xssPayload], undefined, "XSS date key in diary must be dropped");
assert.equal(importedDiary["2026-12-08"].sang.length, 1, "XSS item id in diary must be dropped");
assert.ok(!importedDiary["2026-12-08"].sang[0].name.includes("<"));

console.log("User store tests passed.");
