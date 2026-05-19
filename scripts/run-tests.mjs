import assert from "node:assert/strict";
import { mkdir, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "esbuild";

const outdir = join(process.cwd(), ".test-tmp");
const outfile = join(outdir, "progress.mjs");

await rm(outdir, { recursive: true, force: true });
await mkdir(outdir, { recursive: true });

await build({
  entryPoints: ["src/lib/progress.ts"],
  outfile,
  bundle: true,
  platform: "node",
  format: "esm",
  external: ["react", "sonner"],
  logLevel: "silent",
});

const progress = await import(pathToFileURL(outfile));

assert.equal(progress.getPlacementLevel(0, 12), 0);
assert.equal(progress.getPlacementLevel(3, 12), 1);
assert.equal(progress.getPlacementLevel(6, 12), 2);
assert.equal(progress.getPlacementLevel(9, 12), 3);
assert.equal(progress.getPlacementLevel(11, 12), 4);

assert.deepEqual(progress.buildPlacementStatuses(2), [
  "completed",
  "completed",
  "unlocked",
  "locked",
  "locked",
]);

const emptyUnits = Array.from({ length: 5 }, () => [0, 0, 0, 0, 0]);
const firstModule = progress.completeModuleProgress(emptyUnits, 0, 0);
assert.equal(firstModule.wasNewCompletion, true);
assert.equal(firstModule.unitsCompleted[0][0], 1);

const completedUnits = [[3, 0, 0, 0, 0], ...Array.from({ length: 4 }, () => [0, 0, 0, 0, 0])];
const repeatedModule = progress.completeModuleProgress(completedUnits, 0, 0);
assert.equal(repeatedModule.wasNewCompletion, false);
assert.equal(repeatedModule.unitsCompleted[0][0], 3);

const levelResult = progress.completeLevelStatus(
  ["completed", "unlocked", "locked", "locked", "locked"],
  1,
);
assert.equal(levelResult.wasNewCompletion, true);
assert.deepEqual(levelResult.levelStatuses, [
  "completed",
  "completed",
  "unlocked",
  "locked",
  "locked",
]);

const repeatedLevel = progress.completeLevelStatus(levelResult.levelStatuses, 1);
assert.equal(repeatedLevel.wasNewCompletion, false);

const demoUser = progress.createDemoUser();
assert.equal(demoUser.loggedIn, true);
assert.equal(demoUser.totalStudyMinutes > demoUser.studyMinutes, true);
assert.equal(demoUser.levelStatuses[0], "completed");
assert.equal(progress.getCompletedModules(demoUser.unitsCompleted), 21);
assert.equal(progress.getCurrentLevel(demoUser.levelStatuses), 2);
assert.equal(progress.getStudyStreak(demoUser.studyDays) >= 7, true);
assert.equal(
  progress.getAchievements(demoUser).some((item) => item.unlocked),
  true,
);
assert.match(progress.getNextRecommendedLesson(demoUser), /Level 2, Unit 2/);

await writeFile(join(outdir, "ok.txt"), "progress tests passed\n");
console.log("Progress logic tests passed.");
