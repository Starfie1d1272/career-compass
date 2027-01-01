// career-compass DSH host plugin

// src/core/io.ts
import { lstat, readFile, readdir, mkdir, rename, rm, stat, writeFile } from "node:fs/promises";
import { randomBytes } from "node:crypto";
import { basename, dirname, isAbsolute, join, relative, resolve, sep } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { setTimeout as delay } from "node:timers/promises";
function requireId(id) {
  if (typeof id !== "string" || !/^[\p{L}\p{N}_-][\p{L}\p{N}._-]*$/u.test(id)) {
    throw new Error(`\u65E0\u6548\u6807\u8BC6 ${id}`);
  }
  return id;
}
async function workspaceFile(root, path) {
  const target = resolveWithinWorkspace(root, path);
  for (let item = target; item !== resolve(root); item = dirname(item)) {
    const info = await lstat(item).catch((error) => {
      if (error.code !== "ENOENT") throw error;
    });
    if (info?.isSymbolicLink()) throw new Error(`\u8DEF\u5F84\u8D8A\u754C ${path}`);
  }
  return target;
}
async function withWorkspaceLock(workspaceRoot, fn) {
  const path = await workspaceFile(workspaceRoot, "career/.compass/writer.sqlite");
  await mkdir(dirname(path), { recursive: true });
  const db = new DatabaseSync(path);
  try {
    const started = Date.now();
    for (; ; ) {
      try {
        db.exec("BEGIN IMMEDIATE");
        break;
      } catch (error) {
        if (error.errcode !== 5 || Date.now() - started > 15e3) throw error;
        await delay(20);
      }
    }
    return await fn();
  } finally {
    db.close();
  }
}
async function readOptional(path) {
  try {
    return await readFile(path, "utf8");
  } catch (error) {
    if (error.code === "ENOENT") return void 0;
    throw error;
  }
}
async function listEntries(path) {
  try {
    return (await readdir(path, { withFileTypes: true })).sort((a, b) => a.name.localeCompare(b.name));
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
}
async function exists(path) {
  try {
    await stat(path);
    return true;
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    return false;
  }
}
function resolveWithinWorkspace(workspaceRoot, targetPath) {
  const root = resolve(workspaceRoot);
  const resolved = resolve(root, targetPath);
  const rel = relative(root, resolved);
  if (rel === ".." || rel.startsWith(".." + sep) || isAbsolute(rel)) {
    throw new Error(`\u8DEF\u5F84\u8D8A\u754C\uFF1A${targetPath} \u4E0D\u5728\u5F53\u524D\u5DE5\u4F5C\u533A (${root}) \u5185\u3002`);
  }
  return resolved;
}
function stripUndefinedDeep(value) {
  if (Array.isArray(value)) {
    return value.map((item) => stripUndefinedDeep(item));
  }
  if (value !== null && typeof value === "object") {
    const proto = Object.getPrototypeOf(value);
    if (proto === Object.prototype || proto === null) {
      const out = {};
      for (const [k, v] of Object.entries(value)) {
        if (v !== void 0) {
          out[k] = stripUndefinedDeep(v);
        }
      }
      return out;
    }
  }
  return value;
}
async function atomicWriteFile(targetPath, content) {
  const dir = dirname(targetPath);
  await mkdir(dir, { recursive: true });
  const tmpPath = join(dir, `.${randomBytes(6).toString("hex")}.tmp`);
  try {
    await writeFile(tmpPath, content);
    await rename(tmpPath, targetPath);
  } catch (error) {
    await rm(tmpPath, { force: true }).catch(() => void 0);
    throw error;
  }
}
async function atomicMoveDir(tempDir, targetDir) {
  await mkdir(dirname(targetDir), { recursive: true });
  await rename(tempDir, targetDir);
}
var workspaceMarkers = [
  "profile.yml",
  "preferences.md",
  "knowledge.yml",
  "experiences",
  "jobs",
  "resumes",
  "applications",
  "materials",
  "forms",
  "reference",
  "references",
  "campus-knowledge"
];
async function resolveCareerWorkspace(path, allowEmpty = false) {
  const root = resolve(path);
  const entries = await listEntries(root).catch((error) => {
    if (error.code !== "ENOTDIR") throw error;
    throw new Error(`\u8BF7\u9009\u62E9\u5305\u542B career/ \u7684\u76EE\u5F55\u6216\u5DF2\u6709 career/ \u76EE\u5F55\uFF1A${root}`);
  });
  const isCareerRoot = (items) => items.some((entry) => workspaceMarkers.includes(entry.name) && !entry.isSymbolicLink());
  const direct = basename(root) === "career" && isCareerRoot(entries);
  const nested = entries.some((entry) => entry.name === "career" && entry.isDirectory()) && isCareerRoot(await listEntries(join(root, "career")));
  if (direct && nested) throw new Error(`\u53D1\u73B0\u4E24\u5C42 career/ \u8D44\u6599\u3002\u8BF7\u68C0\u67E5\u5E76\u5206\u5F00\u4E24\u4E2A\u8D44\u6599\u5E93\uFF1A${root}`);
  if (direct) return dirname(root);
  if (nested) return root;
  if (allowEmpty && basename(root) !== "career" && await exists(root) && !entries.length) return root;
  throw new Error(`\u627E\u4E0D\u5230 Career Compass \u8D44\u6599\u5E93\uFF1A${root}\u3002\u8BF7\u9009\u62E9\u5305\u542B career/ \u7684\u7236\u76EE\u5F55\u6216\u5DF2\u6709 career/ \u76EE\u5F55\uFF1B\u65B0\u5EFA\u8BF7\u5728\u7A7A\u76EE\u5F55\u4FDD\u5B58\u7B2C\u4E00\u6761\u5C97\u4F4D\u3002`);
}
function careerPaths(workspaceRoot) {
  const root = resolve(workspaceRoot);
  const careerDir = join(root, "career");
  return {
    root,
    careerDir,
    profilePath: join(careerDir, "profile.yml"),
    experiencesDir: join(careerDir, "experiences"),
    preferencesPath: join(careerDir, "preferences.md"),
    campusKnowledgeDir: join(careerDir, "campus-knowledge"),
    jobsDir: join(careerDir, "jobs"),
    jobsCsvPath: join(careerDir, "jobs", "jobs.csv"),
    dossiersDir: join(careerDir, "jobs", "dossiers"),
    knowledgePath: join(careerDir, "knowledge.yml"),
    materialsDir: join(careerDir, "materials"),
    formsDir: join(careerDir, "forms"),
    resumesDir: join(careerDir, "resumes"),
    applicationsDir: join(careerDir, "applications")
  };
}
async function ensureCareerWorkspace(workspaceRoot) {
  const p = careerPaths(workspaceRoot);
  const dirs = [p.experiencesDir, p.dossiersDir, p.resumesDir, p.applicationsDir];
  await Promise.all(dirs.map((dir) => workspaceFile(workspaceRoot, dir)));
  await Promise.all(dirs.map((dir) => mkdir(dir, { recursive: true })));
  return p;
}
function localTodayIso(date = /* @__PURE__ */ new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
function sanitizeSlug(input, fallback = "item") {
  const cleaned = input.trim().toLowerCase().replace(/[^\p{L}\p{N}_-]+/gu, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
  return cleaned.slice(0, 64) || fallback;
}

// src/core/evidence.ts
import { createHash } from "node:crypto";
import { readFile as readFile2 } from "node:fs/promises";
import { basename as basename2, dirname as dirname2, join as join2 } from "node:path";

// src/resume/pointers.ts
function makeBasicsSummaryPointer(rawBulletIndex) {
  return `/basics/summary/${rawBulletIndex}`;
}
function makeBulletPointer(rawSectionIndex, rawItemIndex, rawBulletIndex) {
  return `/sections/${rawSectionIndex}/items/${rawItemIndex}/summary/${rawBulletIndex}`;
}
function getItemLabel(sectionType, item) {
  if (sectionType === "work" || sectionType === "projects" || sectionType === "awards") {
    return typeof item.name === "string" ? item.name : void 0;
  }
  if (sectionType === "education") {
    return typeof item.institution === "string" ? item.institution : void 0;
  }
  return void 0;
}
function enumerateVisibleBullets(doc) {
  const entries = [];
  if (Array.isArray(doc.basics.summary)) {
    doc.basics.summary.forEach((text2, bi) => {
      if (typeof text2 === "string" && text2.length > 0) {
        entries.push({
          pointer: makeBasicsSummaryPointer(bi),
          text: text2,
          sectionId: "basics",
          sectionType: "basics",
          itemName: doc.basics.name,
          rawSectionIndex: -1,
          rawItemIndex: -1,
          rawBulletIndex: bi
        });
      }
    });
  } else if (typeof doc.basics.summary === "string" && doc.basics.summary.length > 0) {
    entries.push({
      pointer: "/basics/summary",
      text: doc.basics.summary,
      sectionId: "basics",
      sectionType: "basics",
      itemName: doc.basics.name,
      rawSectionIndex: -1,
      rawItemIndex: -1,
      rawBulletIndex: 0
    });
  }
  doc.sections.forEach((section, si) => {
    if (section.visible === false) return;
    if (section.type === "langAndInterests" || section.type === "skills" || section.type === "certificates") {
      return;
    }
    section.items.forEach((item, ii) => {
      if (item.visible === false) return;
      const summary = item.summary;
      if (!Array.isArray(summary)) return;
      const itemRecord = item;
      const itemName = getItemLabel(section.type, itemRecord);
      const itemId = typeof item.id === "string" ? item.id : void 0;
      summary.forEach((text2, bi) => {
        if (typeof text2 === "string" && text2.length > 0) {
          entries.push({
            pointer: makeBulletPointer(si, ii, bi),
            text: text2,
            sectionId: section.id,
            sectionType: section.type,
            itemName,
            itemId,
            rawSectionIndex: si,
            rawItemIndex: ii,
            rawBulletIndex: bi
          });
        }
      });
    });
  });
  return entries;
}

// src/resume/schema.ts
import { parseDocument } from "yaml";
var VALID_SECTION_TYPES = /* @__PURE__ */ new Set([
  "work",
  "education",
  "projects",
  "skills",
  "certificates",
  "langAndInterests",
  "awards"
]);
var VALID_LANGUAGES = /* @__PURE__ */ new Set([
  "en",
  "zh-hans",
  "zh-hant-hk",
  "zh-hant-tw",
  "es",
  "fr",
  "no"
]);
function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function validateResumeDocument(data) {
  const issues = [];
  if (!isRecord(data)) {
    return {
      ok: false,
      issues: [{ path: "/", message: "\u7B80\u5386 YAML \u6839\u8282\u70B9\u5FC5\u987B\u662F\u5BF9\u8C61 (mapping)\u3002" }]
    };
  }
  const schema = data.schema;
  if (!isRecord(schema) || String(schema.version) !== "1.0") {
    issues.push({ path: "/schema/version", message: '\u7F3A\u5C11\u6216\u4E0D\u652F\u6301 schema.version\uFF08\u4EC5\u652F\u6301 "1.0"\uFF09\u3002' });
  }
  const docMeta = data.document;
  if (!isRecord(docMeta) || typeof docMeta.language !== "string" || !VALID_LANGUAGES.has(docMeta.language)) {
    issues.push({
      path: "/document/language",
      message: '\u7F3A\u5C11\u6216\u4E0D\u652F\u6301 document.language\uFF08\u4F8B\u5982 "zh-hans" \u6216 "en"\uFF09\u3002'
    });
  }
  const basics = data.basics;
  if (!isRecord(basics) || typeof basics.name !== "string" || !basics.name.trim()) {
    issues.push({ path: "/basics/name", message: "\u7F3A\u5C11\u5FC5\u586B\u5B57\u6BB5 basics.name\u3002" });
  } else if (basics.summary !== void 0 && typeof basics.summary !== "string" && !Array.isArray(basics.summary)) {
    issues.push({ path: "/basics/summary", message: "basics.summary \u5FC5\u987B\u662F\u5B57\u7B26\u4E32\u6216\u5B57\u7B26\u4E32\u6570\u7EC4\u3002" });
  }
  const sections = data.sections;
  if (!Array.isArray(sections)) {
    issues.push({ path: "/sections", message: "\u7F3A\u5C11\u5FC5\u586B\u6570\u7EC4 sections\u3002" });
  } else {
    sections.forEach((sec, si) => {
      if (!isRecord(sec)) {
        issues.push({ path: `/sections/${si}`, message: `sections[${si}] \u5FC5\u987B\u662F\u5BF9\u8C61\u3002` });
        return;
      }
      if (typeof sec.id !== "string" || !sec.id.trim()) {
        issues.push({ path: `/sections/${si}/id`, message: `sections[${si}].id \u5FC5\u987B\u662F\u975E\u7A7A\u5B57\u7B26\u4E32\u3002` });
      }
      if (typeof sec.type !== "string" || !VALID_SECTION_TYPES.has(sec.type)) {
        issues.push({
          path: `/sections/${si}/type`,
          message: `sections[${si}].type \u4E0D\u53D7\u652F\u6301\uFF1A${String(sec.type)}\u3002`
        });
        return;
      }
      if (sec.type === "langAndInterests") {
        if (!Array.isArray(sec.languages) && !Array.isArray(sec.interests)) {
          issues.push({
            path: `/sections/${si}`,
            message: `sections[${si}] (langAndInterests) \u9700\u5305\u542B languages \u6216 interests \u6570\u7EC4\u3002`
          });
        }
      } else if (!Array.isArray(sec.items)) {
        issues.push({
          path: `/sections/${si}/items`,
          message: `sections[${si}].items \u5FC5\u987B\u662F\u6570\u7EC4\u3002`
        });
      } else {
        sec.items.forEach((item, ii) => {
          if (!isRecord(item)) {
            issues.push({ path: `/sections/${si}/items/${ii}`, message: `items[${ii}] \u5FC5\u987B\u662F\u5BF9\u8C61\u3002` });
            return;
          }
          if (item.summary !== void 0 && !Array.isArray(item.summary)) {
            issues.push({
              path: `/sections/${si}/items/${ii}/summary`,
              message: `summary \u5FC5\u987B\u662F\u5B57\u7B26\u4E32\u6570\u7EC4\u3002`
            });
          }
        });
      }
    });
  }
  if (issues.length > 0) {
    return { ok: false, issues };
  }
  return { ok: true, document: data };
}
function parseResumeYaml(rawYaml) {
  if (!rawYaml.trim()) {
    return { ok: false, issues: [{ path: "/", message: "\u7B80\u5386\u6587\u4EF6\u4E3A\u7A7A\u3002" }] };
  }
  const yamlDoc = parseDocument(rawYaml);
  if (yamlDoc.errors.length > 0) {
    return {
      ok: false,
      issues: yamlDoc.errors.map((err) => ({
        path: "/",
        message: err.message,
        line: err.linePos?.[0]?.line
      }))
    };
  }
  return validateResumeDocument(yamlDoc.toJSON());
}

// src/core/knowledge.ts
import { parse, stringify } from "yaml";
var tasks = ["discover_jobs", "tailor_resume", "fill_form", "interview", "explore"];
var kinds = ["fact", "assessment", "preference", "constraint", "expression", "decision"];
var statuses = ["proposed", "confirmed", "disputed", "retracted"];
var authors = ["user", "record", "third_party", "agent"];
var dimensions = ["task", "job", "employment"];
function scopeKey(scope2) {
  return dimensions.map((key) => scope2?.[key] ?? "").join("|");
}
function matchesScope(record, scope2) {
  return dimensions.every((key) => !record.scope?.[key] || record.scope[key] === scope2[key]);
}
function day(date) {
  if (typeof date !== "string" || !/^\d{4}-\d\d-\d\d$/.test(date) || !Number.isFinite(Date.parse(date)) || new Date(date).toISOString().slice(0, 10) !== date) {
    throw new Error(`\u65E5\u671F\u65E0\u6548 ${date}`);
  }
  return date;
}
function pinned(records, pin2) {
  return records.find((r) => r.id === pin2.id && r.revision === pin2.revision);
}
function validateScope(scope2) {
  if (!scope2 || typeof scope2 !== "object" || Array.isArray(scope2) || Object.keys(scope2).some((key) => !dimensions.includes(key))) throw new Error("\u672A\u77E5\u9002\u7528\u8303\u56F4");
  if (scope2.job !== void 0) requireId(scope2.job);
  if (scope2.task !== void 0 && !tasks.includes(scope2.task)) throw new Error("\u672A\u77E5\u4EFB\u52A1");
  if (scope2.employment !== void 0 && !["internship", "full_time"].includes(scope2.employment)) throw new Error("\u672A\u77E5\u5DE5\u4F5C\u7C7B\u578B");
}
function validateRecord(record, previous) {
  const { id, status: status2, kind, author, scope: scope2, slot, cities, valid_from, valid_until, revision } = record;
  requireId(id);
  if (!statuses.includes(status2) || !kinds.includes(kind) || !authors.includes(author) || typeof record.text !== "string" || !record.text.trim() || !Number.isFinite(Date.parse(record.recorded_at))) {
    throw new Error(`\u77E5\u8BC6\u8BB0\u5F55\u65E0\u6548 ${id}`);
  }
  if (scope2 !== void 0) validateScope(scope2);
  if (slot !== void 0) requireId(slot);
  for (const list of [cities, record.tags, record.limits]) {
    if (list !== void 0 && (!Array.isArray(list) || list.some((v) => typeof v !== "string" || !v.trim()))) throw new Error(`\u5217\u8868\u65E0\u6548 ${id}`);
  }
  if (cities !== void 0 && (kind !== "constraint" || slot !== "search.cities" || !cities.length)) throw new Error("\u57CE\u5E02\u9650\u5236\u9700\u8981 search.cities");
  if (slot === "search.cities" && !cities?.length) throw new Error("\u7F3A\u5C11\u57CE\u5E02\u8303\u56F4");
  if (valid_from !== void 0) day(valid_from);
  if (valid_until !== void 0) day(valid_until);
  if (valid_from && valid_until && valid_until < valid_from) throw new Error("\u6709\u6548\u671F\u5012\u7F6E");
  const last = previous.findLast((r) => r.id === id);
  if (revision !== (last?.revision ?? 0) + 1) throw new Error(`\u7248\u672C\u51B2\u7A81 ${id}`);
  if (last && (last.kind !== kind || last.slot !== slot || scopeKey(last.scope) !== scopeKey(scope2))) {
    throw new Error(`\u8303\u56F4\u6216\u7C7B\u578B\u53D8\u5316\uFF0C\u8BF7\u4F7F\u7528\u72EC\u7ACB\u6807\u8BC6 ${id}`);
  }
  if (last && (valid_until !== last.valid_until || valid_from !== last.valid_from)) {
    throw new Error("\u4E34\u65F6\u9650\u5B9A\u8BF7\u65B0\u589E\u72EC\u7ACB\u8BB0\u5F55");
  }
  if (status2 === "confirmed" && (author === "agent" || ["expression", "preference", "assessment", "constraint", "decision"].includes(kind) && author !== "user")) {
    throw new Error(`\u7F3A\u5C11\u672C\u4EBA\u786E\u8BA4 ${id}`);
  }
  if (last && last.author !== "agent" && author === "agent") throw new Error("Agent \u63A8\u6D4B\u987B\u4F7F\u7528\u72EC\u7ACB\u6807\u8BC6");
  if (last && last.status === "confirmed" && status2 === "proposed") throw new Error("\u5019\u9009\u8BB0\u5F55\u987B\u4F7F\u7528\u72EC\u7ACB\u6807\u8BC6");
  if (status2 === "confirmed" && !record.origin?.trim() && !record.sources?.length && !record.supports?.length) {
    throw new Error(`\u7F3A\u5C11\u6765\u6E90 ${id}`);
  }
  if (kind === "expression" && status2 === "confirmed" && !record.supports?.length) throw new Error("\u8BA4\u53EF\u8868\u8FBE\u987B\u56FA\u5B9A\u4E8B\u5B9E\u7248\u672C");
  if (record.sources !== void 0 && !Array.isArray(record.sources) || record.supports !== void 0 && !Array.isArray(record.supports)) throw new Error(`\u5F15\u7528\u683C\u5F0F\u65E0\u6548 ${id}`);
  for (const src of record.sources ?? []) {
    requireId(src.id);
    if (!src.quote?.trim()) throw new Error(`\u7F3A\u5C11\u5F15\u6587 ${id}`);
  }
  for (const pin2 of record.supports ?? []) {
    const fact = pinned(previous, pin2);
    if (!fact || fact.kind !== "fact" || fact.id === id) throw new Error(`\u65E0\u6548\u4E8B\u5B9E\u5F15\u7528 ${pin2.id}@${pin2.revision}`);
    if (status2 === "confirmed" && (fact.status !== "confirmed" || !matchesScope(fact, scope2 ?? {}))) throw new Error(`\u4E8B\u5B9E\u8303\u56F4\u4E0D\u5339\u914D ${pin2.id}`);
  }
}
async function readLibrary(root) {
  const raw = await readOptional(await workspaceFile(root, careerPaths(root).knowledgePath));
  if (raw === void 0) return { version: 1, records: [], reviews: [] };
  const library = parse(raw);
  if (library?.version !== 1 || !Array.isArray(library.records) || !Array.isArray(library.reviews ?? [])) throw new Error("\u77E5\u8BC6\u5E93\u683C\u5F0F\u65E0\u6548");
  const prior = [];
  for (const review of library.reviews ?? []) {
    if (!/^[a-f0-9]{64}$/.test(review.fingerprint) || !["accurate", "rewrite"].includes(review.verdict) || review.reason !== void 0 && typeof review.reason !== "string") throw new Error("\u590D\u6838\u8BB0\u5F55\u65E0\u6548");
  }
  for (const entry of library.records) {
    validateRecord(entry, prior);
    prior.push(entry);
  }
  return { ...library, reviews: library.reviews ?? [] };
}
function currentVersions(records, date = localTodayIso(), knownAt) {
  const latest = /* @__PURE__ */ new Map();
  for (const r of records) {
    if (knownAt && r.recorded_at > knownAt) continue;
    if (r.valid_from && r.valid_from > date) continue;
    latest.set(r.id, r);
  }
  for (const [id, record] of latest) {
    if (record.valid_until && record.valid_until < date) latest.delete(id);
  }
  return latest;
}
function narrower(a, b) {
  if (!matchesScope(b, a.scope ?? {})) return false;
  const contained = (a.valid_from ?? "") >= (b.valid_from ?? "") && (a.valid_until ?? "\u221E") <= (b.valid_until ?? "\u221E");
  return contained && (scopeKey(a.scope) !== scopeKey(b.scope) || a.valid_from !== b.valid_from || a.valid_until !== b.valid_until);
}
function resolveKnowledge(records, scope2, date = localTodayIso(), unavailable) {
  validateScope(scope2);
  const relevant = [...currentVersions(records, day(date)).values()].filter((r) => matchesScope(r, scope2));
  const candidates = relevant.filter((r) => r.status === "confirmed" || r.status === "disputed");
  const effective = candidates.filter((r) => !r.slot || !candidates.some((other) => other.slot === r.slot && narrower(other, r)));
  const conflicts = effective.filter((r) => r.status === "disputed" || r.slot && effective.some((other) => other !== r && other.slot === r.slot));
  const active = new Map(effective.filter((r) => !conflicts.includes(r)).map((r) => [r.id, r]));
  const stale = [];
  for (const record of records) {
    if (active.get(record.id) !== record) continue;
    if (unavailable?.has(`${record.id}@${record.revision}`) || record.supports?.some((pin2) => active.get(pin2.id)?.revision !== pin2.revision)) {
      stale.push(record);
      active.delete(record.id);
    }
  }
  return { active, conflicts, stale, candidates: relevant.filter((r) => r.status === "proposed") };
}
function pinIssues(active, pins = []) {
  return pins.filter((pin2) => active.get(pin2.id)?.revision !== pin2.revision);
}
async function saveLibrary(root, library) {
  const path = await workspaceFile(root, careerPaths(root).knowledgePath);
  await atomicWriteFile(path, stringify(library, { lineWidth: 0, aliasDuplicateObjects: false }));
}
async function reviseKnowledge(root, inputs) {
  return withWorkspaceLock(root, async () => {
    const library = await readLibrary(root);
    if (!inputs.length) throw new Error("\u7F3A\u5C11\u5F85\u8BB0\u5F55\u7684\u77E5\u8BC6");
    const created = [];
    for (const { expected_revision, ...body } of inputs) {
      if (!Number.isInteger(expected_revision)) throw new Error("\u7F3A\u5C11\u9884\u671F\u7248\u672C");
      const entry = { ...body, revision: expected_revision + 1, recorded_at: (/* @__PURE__ */ new Date()).toISOString() };
      validateRecord(entry, library.records);
      if (entry.status === "confirmed") {
        if (entry.supports?.length) {
          const date = entry.valid_from && entry.valid_from > localTodayIso() ? entry.valid_from : localTodayIso();
          const { active } = resolveKnowledge(library.records, entry.scope ?? {}, date);
          if (pinIssues(active, entry.supports).length) throw new Error(`\u4E8B\u5B9E\u5DF2\u53D8\u66F4 ${entry.id}`);
        }
        for (const source of entry.sources ?? []) {
          const text2 = await readOptional(await workspaceFile(root, `career/experiences/${source.id}.md`));
          if (!text2?.replace(/\s+/g, " ").includes(source.quote.trim().replace(/\s+/g, " "))) {
            throw new Error(`\u5F15\u6587\u5931\u914D ${source.id}`);
          }
        }
      }
      library.records.push(entry);
      created.push(entry);
    }
    await saveLibrary(root, library);
    return created;
  });
}

// src/core/evidence.ts
function sha256Hex(data) {
  return createHash("sha256").update(data).digest("hex");
}
function normalizeWhitespace(text2) {
  return text2.replace(/\s+/g, " ").trim();
}
function deriveEvidencePath(resumePath) {
  const name2 = basename2(resumePath);
  if (name2.endsWith(".resume.yml")) {
    return join2(dirname2(resumePath), `${name2.slice(0, -".resume.yml".length)}.evidence.json`);
  }
  if (name2.endsWith(".resume.yaml")) {
    return join2(dirname2(resumePath), `${name2.slice(0, -".resume.yaml".length)}.evidence.json`);
  }
  return join2(dirname2(resumePath), "evidence.json");
}
function claimIssues(claim, records, active) {
  const invalid = pinIssues(active, claim.supports);
  for (const pin2 of claim.supports ?? []) {
    if (active.get(pin2.id)?.kind !== "fact" && !invalid.includes(pin2)) invalid.push(pin2);
  }
  if (claim.expression) {
    const expression = pinned(records, claim.expression);
    if (expression?.kind !== "expression" || expression.status !== "confirmed" || expression.text !== claim.text || !active.has(expression.id)) invalid.push(claim.expression);
    else invalid.push(...pinIssues(active, expression.supports));
  }
  return invalid;
}
async function buildEvidence(workspaceRoot, resumePath, rawBytes, input, records, scope2 = { task: "tailor_resume", job: input.job_key }) {
  const resumeSha256 = sha256Hex(rawBytes);
  const rawYaml = rawBytes.toString("utf8");
  const parsed = parseResumeYaml(rawYaml);
  if (!parsed.ok) {
    return stripUndefinedDeep({ ok: false, resume_path: resumePath, issues: parsed.issues });
  }
  const { active } = resolveKnowledge(records, scope2);
  const visibleBullets = enumerateVisibleBullets(parsed.document);
  const claimsOut = [];
  const needsReview = [];
  const experienceCache = /* @__PURE__ */ new Map();
  const readExperience = async (id) => {
    if (experienceCache.has(id)) return experienceCache.get(id) ?? null;
    let expPath;
    try {
      expPath = await workspaceFile(workspaceRoot, `career/experiences/${requireId(id)}.md`);
    } catch {
      experienceCache.set(id, null);
      return null;
    }
    if (!await exists(expPath)) {
      experienceCache.set(id, null);
      return null;
    }
    const content = await readFile2(expPath, "utf8");
    experienceCache.set(id, content);
    return content;
  };
  for (const claim of input.claims ?? []) {
    const targetText = claim.text;
    let matches = visibleBullets.filter((b) => b.text === targetText);
    if (matches.length > 1 && claim.itemName) {
      matches = matches.filter((b) => b.itemName === claim.itemName);
    }
    if (matches.length > 1 && claim.sectionId) {
      matches = matches.filter((b) => b.sectionId === claim.sectionId);
    }
    let pointer;
    let issue;
    let verified = true;
    if (matches.length === 0) {
      verified = false;
      issue = "\u6B63\u6587\u4E2D\u672A\u7CBE\u786E\u5339\u914D\u5230\u8BE5\u8981\u70B9\uFF08\u53EF\u80FD\u5DF2\u9690\u85CF\u6216\u5DF2\u6539\u5199\uFF09\u3002";
      needsReview.push({
        text: targetText,
        reason: "not_found",
        detail: issue
      });
    } else if (matches.length > 1) {
      verified = false;
      const candidates = matches.map((m) => m.pointer);
      issue = `\u6B63\u6587\u4E2D\u5B58\u5728 ${matches.length} \u5904\u76F8\u540C\u6587\u672C\uFF0C\u672A\u731C\u6D4B\u4F4D\u7F6E\uFF0C\u8BF7\u8865\u5145 itemName \u6216 sectionId\u3002`;
      needsReview.push({
        text: targetText,
        reason: "ambiguous",
        candidates,
        detail: issue
      });
    } else {
      pointer = matches[0].pointer;
    }
    const sources2 = Array.isArray(claim.sources) ? claim.sources : [];
    if (sources2.length === 0) {
      verified = false;
      const detail = "\u672A\u63D0\u4F9B\u7ECF\u5386\u6765\u6E90\uFF0C\u5F52\u4E3A\u5F85\u6838\u5BF9\u3002";
      issue = issue ?? detail;
      needsReview.push({
        text: targetText,
        reason: "missing_source",
        detail
      });
    } else {
      for (const src of sources2) {
        const trimmedQuote = (src.quote ?? "").trim();
        if (!trimmedQuote) {
          verified = false;
          const detail = `\u6765\u6E90 experiences/${src.id}.md \u7684\u6458\u5F55\u4E3A\u7A7A\uFF0C\u65E0\u6CD5\u6838\u9A8C\u51FA\u5904\u3002`;
          issue = issue ?? detail;
          needsReview.push({
            text: targetText,
            reason: "empty_quote",
            detail
          });
          continue;
        }
        const expText = await readExperience(src.id);
        if (expText === null) {
          verified = false;
          const detail = `\u672A\u627E\u5230\u7ECF\u5386\u6E90\u6587\u4EF6 experiences/${src.id}.md\u3002`;
          issue = issue ?? detail;
          needsReview.push({
            text: targetText,
            reason: "missing_source_file",
            detail
          });
        } else if (!normalizeWhitespace(expText).includes(normalizeWhitespace(trimmedQuote))) {
          verified = false;
          const detail = `\u5728 experiences/${src.id}.md \u4E2D\u672A\u627E\u5230\u6458\u5F55\uFF1A\u201C${src.quote}\u201D\u3002`;
          issue = issue ?? detail;
          needsReview.push({
            text: targetText,
            reason: "quote_not_found",
            detail
          });
        }
      }
    }
    const invalid = claimIssues(claim, records, active);
    if (invalid.length) {
      verified = false;
      const detail = `\u4E8B\u5B9E\u5F85\u6838 ${invalid.map((p) => `${p.id}@${p.revision}`).join(", ")}`;
      issue ??= detail;
      needsReview.push({ text: targetText, reason: "stale_fact", detail });
    }
    const resolvedClaim = {
      ...claim.supports && { supports: claim.supports },
      ...claim.expression && { expression: claim.expression },
      ...claim.reason && { reason: claim.reason },
      text: targetText,
      ...pointer !== void 0 ? { pointer } : {},
      ...claim.itemName !== void 0 ? { itemName: claim.itemName } : {},
      ...claim.sectionId !== void 0 ? { sectionId: claim.sectionId } : {},
      sources: sources2,
      verified,
      ...issue !== void 0 ? { issue } : {}
    };
    claimsOut.push(resolvedClaim);
  }
  const covered = new Set(claimsOut.map((claim) => claim.pointer));
  for (const bullet of visibleBullets) {
    if (covered.has(bullet.pointer)) continue;
    needsReview.push({
      text: bullet.text,
      reason: "missing_claim",
      candidates: [bullet.pointer],
      detail: "\u6B64\u8981\u70B9\u7F3A\u5C11\u552F\u4E00\u5BF9\u5E94\u7684\u9648\u8FF0\uFF0C\u8BF7\u8865\u5145\u539F\u53E5\u4E0E\u7ECF\u5386\u6458\u5F55\u3002"
    });
  }
  const evidence = stripUndefinedDeep({
    version: 1,
    resume_sha256: resumeSha256,
    generated_at: (/* @__PURE__ */ new Date()).toISOString(),
    claims: claimsOut,
    excluded: input.excluded ?? [],
    needs_review: needsReview
  });
  return { ok: true, resume_path: resumePath, evidence_path: deriveEvidencePath(resumePath), evidence };
}
async function validateResumeAndWriteEvidence(workspaceRoot, input) {
  return withWorkspaceLock(workspaceRoot, async () => {
    const paths = await ensureCareerWorkspace(workspaceRoot);
    const resumePath = await workspaceFile(
      workspaceRoot,
      input.resume_path || join2(paths.resumesDir, `${requireId(input.job_key)}.resume.yml`)
    );
    resolveWithinWorkspace(paths.resumesDir, resumePath);
    if (!/\.resume\.ya?ml$/.test(resumePath)) throw new Error("\u7B80\u5386\u8DEF\u5F84\u65E0\u6548");
    if (!await exists(resumePath)) {
      return { ok: false, resume_path: resumePath, issues: [{ path: "/", message: "\u672A\u627E\u5230\u7B80\u5386" }] };
    }
    const stem = basename2(resumePath).replace(/\.resume\.ya?ml$/, "");
    if (await exists(join2(paths.materialsDir, `${stem}.yml`))) throw new Error("\u8BF7\u4ECE\u9009\u6750\u6E90\u7A3F\u751F\u6210\u7B80\u5386");
    const evidencePath = await workspaceFile(workspaceRoot, deriveEvidencePath(resumePath));
    const previous = await readOptional(evidencePath);
    const old = previous ? JSON.parse(previous) : null;
    const bytes = await readFile2(resumePath);
    const result = await buildEvidence(workspaceRoot, resumePath, bytes, {
      ...input,
      claims: input.claims ?? old?.claims,
      excluded: input.excluded ?? old?.excluded
    }, (await readLibrary(workspaceRoot)).records);
    if (!result.ok) return result;
    if (old && !input.replace_mappings) {
      const lost = old.claims.some((c) => !result.evidence.claims.some((next) => next.text === c.text && (!c.supports || next.supports) && (!c.expression || next.expression)));
      if (lost || result.evidence.needs_review.some((r) => ["missing_claim", "ambiguous", "not_found"].includes(r.reason))) {
        throw new Error("\u65E7\u6620\u5C04\u5DF2\u4FDD\u7559\u3002\u5B8C\u6574\u66FF\u6362\u987B\u4F20 replace_mappings=true");
      }
    }
    if (sha256Hex(await readFile2(resumePath)) !== result.evidence.resume_sha256) throw new Error("\u7B80\u5386\u5DF2\u53D8\u66F4");
    await atomicWriteFile(evidencePath, `${JSON.stringify(result.evidence, null, 2)}
`);
    return result;
  });
}

// src/core/workspace.ts
import { stat as stat2 } from "node:fs/promises";
import { parse as parse5 } from "yaml";

// src/core/archives.ts
import { readFile as readFile3 } from "node:fs/promises";
import { join as join3 } from "node:path";
import { parse as parse2, stringify as stringify2 } from "yaml";

// src/core/application-types.ts
function outcomeField(text2, name2) {
  const header = text2.split(/^## /m, 1)[0];
  const match = header.match(new RegExp(`^[-*][ \\t]+(?:\\*\\*)?${name2}(?:\\*\\*)?[:\uFF1A][ \\t]*(.*)$`, "m"));
  return match?.[1].trim().replace(/^`(.+)`$/, "$1") ?? "";
}
function parseOutcomeSummary(appId, outcomeText, flags, manifest) {
  const field = (name2) => outcomeField(outcomeText, name2);
  const lines = outcomeText.split(/\r?\n/).filter((line) => /^- (?:\[[^\]]+\]\s+|\d{4}-\d\d-\d\d[：:])/.test(line));
  const files = manifest?.artifacts ?? [];
  const submitted = files.some((a) => ["resume", "pdf"].includes(a.kind) && a.state === "submitted");
  const draft = files.some((a) => ["resume", "pdf"].includes(a.kind) && a.state === "draft");
  const source = submitted ? "\u5B9E\u9645\u63D0\u4EA4\u4EF6" : draft ? "\u5F53\u65F6\u8349\u7A3F" : flags.has_pdf || flags.has_resume ? "\u9644\u4EF6\u5F85\u6838" : "\u65E0\u7B80\u5386\u5FEB\u7167";
  const applied = field("applied_at");
  return {
    application_id: appId,
    job_key: manifest?.job_key ?? field("job_key"),
    applied_at: manifest?.applied_at ?? (applied.startsWith("\u672A\u6307\u5B9A") ? "" : applied),
    recorded_at: manifest?.recorded_at ?? field("recorded_at"),
    material_source: manifest ? source : field("material_source") || source,
    ...flags,
    resume_rel_path: `career/applications/${appId}/${files.find((a) => a.kind === "resume")?.file ?? "resume.yml"}`,
    outcome_rel_path: `career/applications/${appId}/outcome.md`,
    latest_note: lines.at(-1)?.slice(2).trim() ?? "",
    ...manifest && {
      confirmation: manifest.confirmation,
      artifacts: files,
      ...manifest.title && { title: manifest.title },
      ...manifest.channel && { channel: manifest.channel },
      ...manifest.cities && { cities: manifest.cities }
    }
  };
}

// src/core/archives.ts
var filenames = {
  jd: "jd.md",
  resume: "resume.yml",
  evidence: "evidence.json",
  pdf: "resume.pdf",
  web_form: "web-form.md",
  receipt: "receipt.md",
  rules: "rules.md",
  plan: "plan.yml",
  form_evidence: "web-form.evidence.json",
  form_plan: "web-form.plan.yml"
};
async function readArchive(root, id, onJob) {
  const dir = await workspaceFile(root, join3(careerPaths(root).applicationsDir, requireId(id)));
  const outcome = await readOptional(await workspaceFile(root, join3(dir, "outcome.md"))) ?? "";
  const outcomeJob = outcomeField(outcome, "job_key") || void 0;
  onJob?.(outcomeJob);
  const raw = await readOptional(await workspaceFile(root, join3(dir, "manifest.yml")));
  const files = new Set((await listEntries(dir)).filter((e) => e.isFile()).map((e) => e.name));
  const legacy = raw === void 0;
  let manifest;
  if (legacy) {
    const header = parseOutcomeSummary(id, outcome, { has_resume: false, has_evidence: false, has_pdf: false });
    const recordedId = outcomeField(outcome, "application_id");
    if (recordedId && recordedId !== id) throw new Error(`\u6295\u9012\u6807\u8BC6\u51B2\u7A81 ${id}`);
    manifest = {
      version: 1,
      job_key: header.job_key ?? "",
      application_id: id,
      recorded_at: header.recorded_at,
      applied_at: header.applied_at,
      confirmation: "legacy",
      artifacts: []
    };
    for (const [key, name2] of Object.entries(filenames)) {
      const kind = key;
      const file = name2 === "resume.yml" && !files.has(name2) ? "resume.yaml" : name2;
      if (!files.has(file)) continue;
      const actual = header.material_source === "\u5B9E\u9645\u63D0\u4EA4\u4EF6";
      const state = kind === "pdf" && actual ? "submitted" : kind === "resume" && header.material_source.startsWith("\u5F53\u65F6\u8349\u7A3F") ? "draft" : ["jd", "rules", "evidence", "plan", "receipt", "form_evidence", "form_plan"].includes(kind) ? "snapshot" : "unconfirmed";
      manifest.artifacts.push({
        kind,
        file,
        state,
        sha256: sha256Hex(await readFile3(join3(dir, file))),
        ...kind === "web_form" && { coverage: "unknown" }
      });
    }
  } else {
    manifest = parse2(raw);
    if (manifest?.application_id === id && typeof manifest.job_key === "string") {
      onJob?.(outcomeJob && outcomeJob !== manifest.job_key ? void 0 : manifest.job_key);
    }
    if (manifest?.version !== 1 || manifest.application_id !== id || !Array.isArray(manifest.artifacts)) {
      throw new Error(`\u6295\u9012\u6E05\u5355\u65E0\u6548 ${id}`);
    }
    requireId(manifest.job_key);
    if (!["user", "legacy"].includes(manifest.confirmation) || typeof manifest.recorded_at !== "string" || typeof manifest.applied_at !== "string") throw new Error(`\u6295\u9012\u5143\u6570\u636E\u65E0\u6548 ${id}`);
    const seen = /* @__PURE__ */ new Set();
    for (const a of manifest.artifacts) {
      requireId(a.file);
      const states = a.kind === "web_form" ? ["submitted", "draft", "unconfirmed", "read_back"] : a.kind === "resume" || a.kind === "pdf" ? ["submitted", "draft", "unconfirmed"] : ["snapshot"];
      if (!Object.hasOwn(filenames, a.kind) || !/^[a-f0-9]{64}$/.test(a.sha256) || !states.includes(a.state) || seen.has(a.file) || a.file === "manifest.yml" || a.file === "outcome.md") throw new Error(`\u9644\u4EF6\u6E05\u5355\u65E0\u6548 ${id}`);
      if (a.for_file) {
        const kind = a.kind.startsWith("form_") ? "web_form" : "resume";
        if (!manifest.artifacts.some((target) => target.kind === kind && target.file === a.for_file)) {
          throw new Error(`\u9644\u4EF6\u5173\u8054\u65E0\u6548 ${id}`);
        }
      }
      seen.add(a.file);
    }
  }
  const has = (kind) => manifest.artifacts.some((a) => a.kind === kind && files.has(a.file));
  const summary = parseOutcomeSummary(id, outcome, {
    has_resume: has("resume"),
    has_evidence: has("evidence"),
    has_pdf: has("pdf")
  }, manifest);
  return { dir, legacy, manifest, outcome, summary, files };
}
async function saveManifest(dir, manifest) {
  requireId(manifest.job_key);
  await atomicWriteFile(join3(dir, "manifest.yml"), stringify2(manifest, { lineWidth: 0 }));
}
async function listArchives(root, onError) {
  const entries = await listEntries(await workspaceFile(root, careerPaths(root).applicationsDir));
  const dirs = entries.filter((e) => e.isDirectory() && !e.name.startsWith("."));
  const archives = await Promise.all(dirs.map(async (e) => {
    let job;
    try {
      return await readArchive(root, e.name, (key) => {
        job = key;
      });
    } catch (error) {
      if (!onError) throw error;
      onError(e.name, error, job);
    }
  }));
  return archives.filter((a) => a !== void 0).sort((a, b) => b.manifest.recorded_at.localeCompare(a.manifest.recorded_at) || b.manifest.applied_at.localeCompare(a.manifest.applied_at) || b.manifest.application_id.localeCompare(a.manifest.application_id));
}
async function listJobApplications(root, jobKey) {
  return (await listArchives(root, (id, error, job) => {
    if (job === jobKey) throw new Error(`\u65E0\u6CD5\u8BFB\u53D6 career/applications/${id}/manifest.yml\uFF1A${String(error)}`);
  })).filter((a) => a.manifest.job_key === jobKey).map((a) => a.summary);
}
async function getLatestJobApplication(root, jobKey) {
  return (await listJobApplications(root, jobKey))[0] ?? null;
}
async function archiveErrors(root, manifest) {
  const errors = [];
  for (const a of manifest.artifacts) {
    try {
      const path = await workspaceFile(root, join3(careerPaths(root).applicationsDir, manifest.application_id, a.file));
      if (sha256Hex(await readFile3(path)) !== a.sha256) errors.push(a.file);
    } catch {
      errors.push(a.file);
    }
  }
  return errors;
}

// src/core/dossier.ts
var JD_LABELS = { original: "\u62DB\u8058\u539F\u6587", summary: "\u8981\u70B9\u8F6C\u8FF0", unknown: "\u6765\u6E90\u5F85\u6838" };
var fields = {
  \u6279\u6B21: "batch",
  \u5730\u70B9: "location",
  \u6765\u6E90\u94FE\u63A5: "source_url",
  \u4E0A\u6B21\u6838\u9A8C\u65E5: "verified_at"
};
function dossierField(markdown, label) {
  const header = markdown.split(/^## (?!基本信息)/m, 1)[0];
  return header.match(new RegExp(`^- ${label}[:\uFF1A][ \\t]*(.+)$`, "m"))?.[1].trim() ?? "";
}
function metadataDrift(job, markdown) {
  return Object.entries(fields).flatMap(([label, key]) => {
    const old = dossierField(markdown, label);
    return old && old !== job[key] ? [{ label, old, current: job[key] }] : [];
  });
}
function separateHistory(markdown) {
  const header = markdown.split(/^## (?!基本信息)/m, 1)[0];
  const old = [];
  const cleaned = header.replace(/^- (批次|地点|来源链接|上次核验日)[:：].*$(?:\r?\n)?/gm, (line) => {
    old.push(line.trim());
    return "";
  });
  if (!old.length) return markdown;
  return `${cleaned}${markdown.slice(header.length).trimEnd()}

## \u5EFA\u6863\u8BB0\u5F55\uFF08\u5386\u53F2\uFF09
${old.join("\n")}
`;
}
var marker = /^## JD · (招聘原文|要点转述|来源待核) · ([^\n]+)\r?\n([\s\S]*?)^<!-- end:jd -->/gm;
function readJobText(md) {
  const current = Array.from(md.matchAll(marker)).at(-1);
  if (current) {
    const kind2 = current[1] === "\u62DB\u8058\u539F\u6587" ? "original" : current[1] === "\u8981\u70B9\u8F6C\u8FF0" ? "summary" : "unknown";
    return { kind: kind2, text: current[3].trim(), date: current[2].trim() === "\u5F85\u6838" ? "" : current[2].trim() };
  }
  const snapshot = md.match(/^## (招聘原文|要点转述|来源待核)[ \t]*\r?\n(\d{4}-\d\d-\d\d)?[ \t]*\r?\n([\s\S]*?)(?=^## 当批规则与门槛[ \t]*$|(?![\s\S]))/m);
  if (snapshot) {
    const kind2 = snapshot[1] === "\u62DB\u8058\u539F\u6587" ? "original" : snapshot[1] === "\u8981\u70B9\u8F6C\u8FF0" ? "summary" : "unknown";
    return { kind: kind2, date: snapshot[2] || "", text: snapshot[3].trim() };
  }
  const sections = md.split(/^##\s+(?=\S)/m).slice(1);
  const updated = md.split(/^### 更新的 JD 原文[^\n]*\n/m);
  const bodies = updated.length > 1 ? [updated.at(-1).split(/^#{2,3} /m)[0]] : sections.filter((s) => /^(?:JD 原文|招聘资料留档|职位描述|职位要求|工作职责|任职要求|职位简介|职位吸引点)\s*(?:\n|$)/.test(s)).map((s) => s.slice(s.indexOf("\n") + 1));
  const content = bodies.join("\n").trim();
  const date = content.match(/^> 来源日期[:：]\s*(\d{4}-\d\d-\d\d)/m)?.[1] ?? "";
  const text2 = content.replace(/^> 来源日期[:：].*$/gm, "").trim();
  const kind = /归纳|转述|非逐字|摘要|概述/.test(text2.slice(0, 100)) ? "summary" : "unknown";
  return { kind, text: /^待补充/.test(text2) ? "" : text2, date };
}
var ruleHeader = /^## 当批规则与门槛[ \t]*\r?$/gm;
function readDescription(md) {
  const jd = readJobText(md);
  const rules = md.replace(marker, "").split(ruleHeader).slice(1).at(-1)?.split(/^## /m)[0].trim();
  return rules ? { ...jd, rules } : jd;
}
function updateRules(md, rules, batchChanged) {
  const text2 = rules?.trim();
  if (!batchChanged && (!text2 || readDescription(md).rules === text2)) return md;
  const past = md.replace(
    new RegExp(`${marker.source}|${ruleHeader.source}`, "gm"),
    (section) => section.startsWith("## JD \xB7 ") ? section : "## \u5386\u53F2\u89C4\u5219"
  );
  return text2 ? `${past.trimEnd()}

## \u5F53\u6279\u89C4\u5219\u4E0E\u95E8\u69DB
${text2}
` : past;
}
function appendDescription(md, jd) {
  const current = readDescription(md);
  if (current.text === jd.text && current.kind === jd.kind && current.date === jd.date) return md;
  if (!Object.hasOwn(JD_LABELS, jd.kind) || /[\r\n]/.test(jd.date) || jd.text.includes("<!-- end:jd -->")) {
    throw new Error("JD \u683C\u5F0F\u65E0\u6548");
  }
  return `${md.trimEnd()}

## JD \xB7 ${JD_LABELS[jd.kind]} \xB7 ${jd.date || "\u5F85\u6838"}
${jd.text}
<!-- end:jd -->
`;
}
function dossierSummary(markdown) {
  const jd = readDescription(markdown);
  const cleaned = jd.text.replace(/^>.*$/gm, "").replace(/\s+/g, " ").trim();
  return {
    department: dossierField(markdown, "\u90E8\u95E8/\u56E2\u961F"),
    channel: dossierField(markdown, "\u6295\u9012\u6E20\u9053"),
    channelSource: dossierField(markdown, "\u6E20\u9053\u51FA\u5904"),
    jdKind: jd.kind,
    rules: jd.rules,
    jdExcerpt: cleaned.length > 180 ? `${cleaned.slice(0, 180)}\u2026` : cleaned
  };
}
function snapshotDescription(job, md) {
  const jd = readDescription(md);
  const rules = jd.rules;
  return [
    `# ${job.company} \xB7 ${job.role}`,
    ...Object.entries(fields).map(([label, key]) => `- ${label}: ${job[key] || "\u5F85\u6838"}`),
    "",
    `## ${JD_LABELS[jd.kind]}`,
    jd.date,
    jd.text,
    ...rules ? ["", "## \u5F53\u6279\u89C4\u5219\u4E0E\u95E8\u69DB", rules] : [],
    ""
  ].join("\n");
}
function normalizeCity(s) {
  return s.trim().replace(/市$/, "");
}
function locationOptions(raw) {
  const exclude = [];
  const split = (s) => s.split(/[、，,；;\/|\s]+/).map(normalizeCity).filter(Boolean);
  const included = raw.replace(/(?:不含|不包括|排除|除外|不支持|不在|不考虑)\s*([^）)；;]+)/g, (_, list) => {
    exclude.push(...split(list));
    return " ";
  }).replace(/[（()）]|亦含|可选[:：]?/g, " ");
  return { cities: split(included).filter((city) => !exclude.includes(city)), excluded_cities: exclude };
}
function jobCities(job) {
  const parsed = locationOptions(job.location);
  const forbidden = new Set([...job.excluded_cities ?? [], ...parsed.excluded_cities].map(normalizeCity));
  return (job.cities ?? parsed.cities).map(normalizeCity).filter((c) => c && !forbidden.has(c));
}

// src/core/csv.ts
var JOBS_CSV_HEADERS = [
  "job_key",
  "company",
  "batch",
  "role",
  "location",
  "source_url",
  "verified_at",
  "availability",
  "assessment",
  "stage",
  "followed",
  "deadline",
  "follow_up_on",
  "next_action",
  "cities",
  "excluded_cities",
  "employment"
];
function parseCsvRows(raw) {
  const text2 = raw.replace(/^\uFEFF/, "");
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;
  for (let i = 0; i < text2.length; i++) {
    const ch = text2[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text2[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(field);
      field = "";
    } else if (ch === "\r") {
      if (text2[i + 1] === "\n") i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else if (ch === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else {
      field += ch;
    }
  }
  if (inQuotes) throw new Error("CSV \u5F15\u53F7\u672A\u95ED\u5408");
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows.filter((r) => r.some((cell) => cell.length > 0));
}
function parseCsvObjects(raw) {
  return csvObjects(parseCsvRows(raw));
}
function csvObjects(rows) {
  if (rows.length === 0) return [];
  const headers = rows[0].map((h) => h.trim());
  return rows.slice(1).map((cells) => {
    const record = /* @__PURE__ */ Object.create(null);
    headers.forEach((header, idx) => {
      if (header) {
        record[header] = cells[idx] ?? "";
      }
    });
    return record;
  });
}
function escapeCsvCell(value) {
  if (/[",\r\n]/.test(value)) {
    return `"${value.replaceAll('"', '""')}"`;
  }
  return value;
}
function serializeCsvObjects(headers, rows) {
  const lines = [headers.map(escapeCsvCell).join(",")];
  for (const row of rows) {
    lines.push(headers.map((h) => escapeCsvCell(row[h] ?? "")).join(","));
  }
  return `${lines.join("\n")}
`;
}

// src/core/job-types.ts
var TERMINAL_STAGES = /* @__PURE__ */ new Set([
  "offer",
  "rejected",
  "withdrawn"
]);
var STAGE_RANK = {
  exploring: 0,
  preparing: 1,
  applied: 2,
  interview: 3,
  offer: 4,
  rejected: 4,
  withdrawn: 4
};
var VALID_AVAILABILITIES = /* @__PURE__ */ new Set(["unknown", "open", "closed"]);
var VALID_STAGES = /* @__PURE__ */ new Set([
  "exploring",
  "preparing",
  "applied",
  "interview",
  "offer",
  "rejected",
  "withdrawn"
]);
function jobFromCsvRow(row) {
  const availRaw = (row.availability ?? "").trim().toLowerCase();
  const stageRaw = (row.stage ?? "").trim().toLowerCase();
  const followedRaw = (row.followed ?? "").trim().toLowerCase();
  return {
    job_key: (row.job_key ?? "").trim(),
    company: (row.company ?? "").trim(),
    batch: (row.batch ?? "").trim(),
    role: (row.role ?? "").trim(),
    ...row.cities ? { cities: row.cities.split("|").map((c) => c.trim()) } : {},
    ...row.excluded_cities ? { excluded_cities: row.excluded_cities.split("|").map((c) => c.trim()) } : {},
    ...row.employment === "internship" || row.employment === "full_time" ? { employment: row.employment } : {},
    location: (row.location ?? "").trim(),
    source_url: (row.source_url ?? "").trim(),
    verified_at: (row.verified_at ?? "").trim(),
    availability: VALID_AVAILABILITIES.has(availRaw) ? availRaw : "unknown",
    assessment: (row.assessment ?? "").trim(),
    stage: VALID_STAGES.has(stageRaw) ? stageRaw : "exploring",
    followed: followedRaw === "true" || followedRaw === "1" || followedRaw === "yes",
    deadline: (row.deadline ?? "").trim(),
    follow_up_on: (row.follow_up_on ?? "").trim(),
    next_action: (row.next_action ?? "").trim()
  };
}
function jobToCsvRow(job) {
  return {
    job_key: job.job_key,
    company: job.company,
    batch: job.batch,
    role: job.role,
    location: job.location,
    cities: job.cities?.join("|") ?? "",
    excluded_cities: job.excluded_cities?.join("|") ?? "",
    employment: job.employment ?? "",
    source_url: job.source_url,
    verified_at: job.verified_at,
    availability: job.availability,
    assessment: job.assessment,
    stage: job.stage,
    followed: job.followed ? "true" : "false",
    deadline: job.deadline,
    follow_up_on: job.follow_up_on,
    next_action: job.next_action
  };
}

// src/core/job-store.ts
async function readTable(root) {
  const path = await workspaceFile(root, "career/jobs/jobs.csv");
  const rows = parseCsvRows(await readOptional(path) ?? "");
  const headers = rows[0]?.map((s) => s.trim()) ?? [];
  if (rows.length && (!headers.includes("job_key") || headers.includes("") || new Set(headers).size !== headers.length || rows.some((row) => row.length > headers.length))) throw new Error("\u5C97\u4F4D\u7D22\u5F15\u5217\u5F02\u5E38");
  const table = csvObjects(rows);
  const seen = /* @__PURE__ */ new Set();
  const jobs = table.map((row) => {
    const job = jobFromCsvRow(row);
    const id = requireId(job.job_key);
    if (seen.has(id)) throw new Error(`\u91CD\u590D\u5C97\u4F4D\u6807\u8BC6 ${id}`);
    seen.add(id);
    for (const field of ["stage", "availability", "employment"]) {
      const cell = row[field]?.trim().toLowerCase();
      if (cell && job[field] !== cell) throw new Error(`\u5C97\u4F4D\u5B57\u6BB5\u65E0\u6548 ${id} \xB7 ${field}`);
    }
    return job;
  });
  return { path, headers, table, jobs };
}
async function readJobs(root) {
  return (await readTable(root)).jobs;
}
async function writeJobsUnlocked(root, jobs) {
  const { path, headers, table } = await readTable(root);
  const existing = new Map(table.map((row) => [row.job_key.trim(), row]));
  const known = new Set(JOBS_CSV_HEADERS);
  const columns = [...JOBS_CSV_HEADERS, ...headers.filter((field) => !known.has(field))];
  const rows = jobs.map((job) => ({ ...existing.get(job.job_key), ...jobToCsvRow(job) }));
  await atomicWriteFile(path, serializeCsvObjects(columns, rows));
}

// src/core/materials.ts
import { parse as parse3, parseDocument as parseDocument2, stringify as stringify3 } from "yaml";
import { isDeepStrictEqual } from "node:util";
import { readFile as readFile4 } from "node:fs/promises";
function materialPaths(id, kind) {
  requireId(id);
  if (kind !== "resume" && kind !== "form") throw new Error("\u672A\u77E5\u6750\u6599\u7C7B\u578B");
  return kind === "resume" ? {
    source: `career/materials/${id}.yml`,
    output: `career/resumes/${id}.resume.yml`,
    evidence: `career/resumes/${id}.evidence.json`
  } : {
    source: `career/forms/${id}.yml`,
    output: `career/forms/${id}.md`,
    evidence: `career/forms/${id}.evidence.json`
  };
}
function planDigest({ rendered: _, ...source }) {
  return sha256Hex(JSON.stringify(source));
}
function parsePlan(raw) {
  const plan = parse3(raw);
  if (plan?.version !== 1 || !plan.document || typeof plan.document !== "object" || Array.isArray(plan.document)) throw new Error("\u9009\u6750\u6E90\u7A3F\u65E0\u6548");
  if (plan.job_key !== void 0) requireId(plan.job_key);
  if (plan.employment !== void 0) validateScope({ employment: plan.employment });
  if (plan.focus !== void 0 && (!Array.isArray(plan.focus) || plan.focus.some((s) => typeof s !== "string"))) {
    throw new Error("\u9009\u6750\u91CD\u70B9\u683C\u5F0F\u65E0\u6548");
  }
  if (plan.reason !== void 0 && typeof plan.reason !== "string") throw new Error("\u9009\u6750\u7406\u7531\u683C\u5F0F\u65E0\u6548");
  return plan;
}
function serialize(value) {
  return stringify3(value, { lineWidth: 0, aliasDuplicateObjects: false });
}
function expandPlan(plan, kind, records) {
  const scope2 = { task: kind === "form" ? "fill_form" : "tailor_resume" };
  if (plan.job_key) scope2.job = plan.job_key;
  if (plan.employment) scope2.employment = plan.employment;
  const { active } = resolveKnowledge(records, scope2);
  const claims = [];
  const resolveSlot = (value, pointer) => {
    if (Array.isArray(value)) return value.map((v, i) => resolveSlot(v, `${pointer}/${i}`));
    if (!value || typeof value !== "object") return value;
    const slot = value;
    if (slot.use || typeof slot.text === "string" && (slot.sources || slot.supports)) {
      const expression = slot.use ? pinned(records, slot.use) : void 0;
      if (slot.use && expression?.kind !== "expression") throw new Error(`\u8868\u8FBE\u4E0D\u5B58\u5728 ${pointer}`);
      const text2 = expression?.text ?? String(slot.text);
      const supports = expression?.supports ?? slot.supports;
      const sources2 = expression?.sources ?? slot.sources ?? (supports ?? []).flatMap((pin2) => pinned(records, pin2)?.sources ?? []);
      const claim = {
        text: text2,
        sources: sources2,
        ...supports && { supports },
        ...expression && { expression: slot.use },
        ...typeof slot.reason === "string" && { reason: slot.reason },
        ...typeof slot.itemName === "string" && { itemName: slot.itemName },
        ...typeof slot.sectionId === "string" && { sectionId: slot.sectionId }
      };
      const invalid = claimIssues(claim, records, active);
      if (invalid.length) throw new Error(`\u4E8B\u5B9E\u5F85\u6838 ${invalid.map((p) => p.id).join(", ")}`);
      claims.push({ ...claim, pointer, verified: true });
      return text2;
    }
    return Object.fromEntries(Object.entries(slot).map(([key, v]) => [
      key,
      resolveSlot(v, `${pointer}/${key.replaceAll("~", "~0").replaceAll("/", "~1")}`)
    ]));
  };
  const document = resolveSlot(plan.document, "");
  if (kind === "form" && Object.values(document).some((v) => typeof v !== "string")) throw new Error("\u7F51\u7533\u5B57\u6BB5\u987B\u4E3A\u6587\u672C");
  return { document, claims, scope: scope2 };
}
function toSlot(claim) {
  const { verified, issue, pointer, expression, ...rest } = claim;
  return expression ? { use: expression, ...claim.reason && { reason: claim.reason } } : rest;
}
async function captureResume(root, id, jobKey) {
  const paths = materialPaths(id, "resume");
  const source = await workspaceFile(root, paths.source);
  if (await exists(source)) throw new Error(`\u5DF2\u6709\u6E90\u7A3F ${id}`);
  const raw = await readFile4(await workspaceFile(root, paths.output), "utf8");
  const sidecar = await readFile4(await workspaceFile(root, paths.evidence), "utf8");
  const evidence = JSON.parse(sidecar);
  if (sha256Hex(raw) !== evidence.resume_sha256 || evidence.needs_review.length) throw new Error(`\u8BC1\u636E\u5F85\u6838 ${id}`);
  const plan = {
    version: 1,
    ...jobKey && { job_key: requireId(jobKey) },
    document: parse3(raw),
    excluded: evidence.excluded ?? []
  };
  for (const claim of evidence.claims) {
    if (!claim.verified || !claim.pointer || !/^\/(?:sections\/\d+\/items\/\d+|basics)\/summary(?:\/\d+)?$/.test(claim.pointer)) {
      throw new Error(`\u9648\u8FF0\u5F85\u6838 ${id}`);
    }
    const parts = claim.pointer.split("/").slice(1);
    const key = parts.pop();
    const parent = parts.reduce((target, part) => target[part], plan.document);
    if (parent[key] !== claim.text) throw new Error(`\u9648\u8FF0\u5DF2\u53D8\u5316 ${claim.pointer}`);
    parent[key] = toSlot(claim);
  }
  const { records } = await readLibrary(root);
  const expanded = expandPlan(parsePlan(serialize(plan)), "resume", records);
  const replay = await buildEvidence(
    root,
    paths.output,
    Buffer.from(raw),
    { job_key: jobKey ?? id, claims: expanded.claims },
    records,
    expanded.scope
  );
  if (!isDeepStrictEqual(expanded.document, parse3(raw)) || !replay.ok || replay.evidence.needs_review.length || !isDeepStrictEqual([...replay.evidence.claims].sort(byPointer), [...evidence.claims].sort(byPointer))) {
    throw new Error(`\u9009\u6750\u8F6C\u6362\u4E0D\u5B8C\u6574 ${id}`);
  }
  plan.rendered = { source: planDigest(plan), output: sha256Hex(raw), evidence: sha256Hex(sidecar) };
  await atomicWriteFile(source, serialize(plan));
  return paths;
}
function byPointer(a, b) {
  return (a.pointer ?? "").localeCompare(b.pointer ?? "");
}
async function renderMaterial(root, id, kind, preview = false) {
  const paths = materialPaths(id, kind);
  const source = await workspaceFile(root, paths.source);
  const raw = await readFile4(source, "utf8");
  const plan = parsePlan(raw);
  const { records } = await readLibrary(root);
  const { document, claims, scope: scope2 } = expandPlan(plan, kind, records);
  const output = kind === "form" ? Object.entries(document).map(([name2, value]) => `## ${name2}

${value}
`).join("\n") : serialize(document);
  let evidence;
  if (kind === "resume") {
    const result = await buildEvidence(root, paths.output, Buffer.from(output), {
      job_key: plan.job_key ?? id,
      claims,
      excluded: plan.excluded
    }, records, scope2);
    if (!result.ok) throw new Error(JSON.stringify(result.issues));
    if (result.evidence.needs_review.length) throw new Error(JSON.stringify(result.evidence.needs_review));
    evidence = result.evidence;
  } else {
    for (const claim of claims) {
      for (const src of claim.sources) {
        const text2 = await readOptional(await workspaceFile(root, `career/experiences/${requireId(src.id)}.md`));
        if (!text2 || !src.quote.trim() || !normalizeWhitespace(text2).includes(normalizeWhitespace(src.quote))) {
          throw new Error(`\u5F15\u6587\u5931\u914D ${src.id}`);
        }
      }
    }
    evidence = { version: 1, resume_sha256: sha256Hex(output), generated_at: (/* @__PURE__ */ new Date()).toISOString(), claims, needs_review: [] };
  }
  const digest = planDigest(plan);
  const sidecar = `${JSON.stringify({ ...evidence, plan_sha256: digest }, null, 2)}
`;
  if (preview) return { ...paths, text: output, claims };
  const target = await workspaceFile(root, paths.output);
  const mapping = await workspaceFile(root, paths.evidence);
  const old = await readOptional(target);
  const oldSide = await readOptional(mapping);
  const unchanged = oldSide !== void 0 && isDeepStrictEqual({ ...JSON.parse(oldSide), generated_at: null }, { ...JSON.parse(sidecar), generated_at: null });
  if (old !== void 0 && old !== output && sha256Hex(old) !== plan.rendered?.output || oldSide !== void 0 && !unchanged && sha256Hex(oldSide) !== plan.rendered?.evidence) {
    throw new Error(`\u751F\u6210\u7A3F\u6709\u624B\u5DE5\u6539\u52A8 ${id}`);
  }
  if (await readFile4(source, "utf8") !== raw) throw new Error("\u9009\u6750\u6E90\u7A3F\u5DF2\u53D8\u5316");
  const rendered = { source: digest, output: sha256Hex(output), evidence: sha256Hex(unchanged ? oldSide : sidecar) };
  const yaml = parseDocument2(raw);
  yaml.set("rendered", rendered);
  const next = yaml.toString({ lineWidth: 0 });
  if (planDigest(parsePlan(next)) !== digest) throw new Error("\u9009\u6750\u6E90\u7A3F\u65E0\u6CD5\u65E0\u635F\u66F4\u65B0");
  if (output !== old) await atomicWriteFile(target, output);
  if (!unchanged) await atomicWriteFile(mapping, sidecar);
  if (!isDeepStrictEqual(rendered, plan.rendered)) await atomicWriteFile(source, next);
  return { ...paths, claims: claims.length, sha256: rendered.output };
}
function materialCommand(root, input) {
  const { action, kind, id, job_key } = input;
  if (action === "preview") return renderMaterial(root, id, kind, true);
  if (action === "capture" && kind === "resume") return withWorkspaceLock(root, () => captureResume(root, id, job_key));
  if (action === "render") return withWorkspaceLock(root, () => renderMaterial(root, id, kind));
  throw new Error("\u6750\u6599\u64CD\u4F5C\u65E0\u6548");
}

// src/core/originals.ts
import { parse as parse4 } from "yaml";
var profilePath = "career/profile.yml";
var preferencesPath = "career/preferences.md";
var referenceDirs = ["career/reference", "career/references", "career/campus-knowledge"];
var legacyCitiesId = "legacy.search.cities";
async function referenceFiles(root, dir) {
  const entries = await listEntries(await workspaceFile(root, dir));
  const paths = await Promise.all(entries.filter((e) => !e.name.startsWith(".")).map((e) => {
    const path = `${dir}/${e.name}`;
    return e.isDirectory() ? referenceFiles(root, path) : e.isFile() ? [path] : [];
  }));
  return paths.flat();
}
function legacyCityConstraint(rawProfile, preferences) {
  const profile = parse4(rawProfile);
  if (!Array.isArray(profile?.location_preferences)) return;
  const cities = profile.location_preferences.filter((city) => typeof city === "string" && !!city.trim());
  const sections = preferences.split(/^##\s+/m).slice(1);
  const declarations = sections.filter((section) => /^已确认[ \t]*\r?\n/.test(section)).flatMap((section) => section.split(/\r?\n/).filter((line) => /^[-*]\s+/.test(line)).flatMap((line) => line.slice(2).split(/[。；]/))).map((text2) => text2.trim()).flatMap((text2) => {
    const match = text2.match(/^(?:现阶段|当前|目前)?(?:正式工作和实习的)?(?:岗位发现、筛选及投递建议|求职城市|投递城市|目标城市)\s*[:：]?\s*(?:仅考虑|只考虑|仅限于?|只限于?)\s*(.+?)\s*[（(](\d{4}-\d\d-\d\d)\s*本人(?:再次)?(?:明确|确认)[）)]$/);
    if (!match) return [];
    const selected = match[1].split(/[、，,／/]|(?:或|和)/).map((name2) => cities.find((city) => normalizeCity(city) === normalizeCity(name2.trim())));
    if (!selected.length || selected.some((city) => city === void 0)) return [];
    try {
      day(match[2]);
    } catch {
      return [];
    }
    return [{ text: text2, date: match[2], cities: [...new Set(selected)] }];
  });
  if (!declarations.length) return;
  const [confirmed, ...other] = declarations.sort((a, b) => b.date.localeCompare(a.date));
  if (other.some((d) => d.date === confirmed.date && [...d.cities].sort().join("|") !== [...confirmed.cities].sort().join("|"))) return;
  return {
    id: legacyCitiesId,
    revision: 1,
    kind: "constraint",
    author: "user",
    status: "confirmed",
    slot: "search.cities",
    cities: confirmed.cities,
    text: confirmed.text,
    origin: `${preferencesPath}#\u5DF2\u786E\u8BA4`,
    valid_from: confirmed.date,
    recorded_at: `${confirmed.date}T00:00:00.000Z`
  };
}
async function readOriginals(root) {
  const paths = await Promise.all([profilePath, preferencesPath].map((path) => workspaceFile(root, path)));
  return Promise.all(paths.map(readOptional));
}

// src/core/workspace.ts
function resolveCurrent(data, scope2, day2) {
  const unavailable = new Set(data.issues.filter((i) => i.code === "source_changed").map((i) => i.detail));
  const records = data.legacyConstraint ? [...data.records, data.legacyConstraint] : data.records;
  return resolveKnowledge(records, scope2, day2, unavailable);
}
async function inspectWorkspace(root, { audit = false, allowEmpty = false, discoverOnly = false } = {}) {
  root = await resolveCareerWorkspace(root, allowEmpty);
  const issues = [];
  const report = (code, path, detail = "", severity = "error") => issues.push({ code, path, detail, severity });
  const read = async (path) => readOptional(await workspaceFile(root, path));
  const names = async (dir) => (await listEntries(await workspaceFile(root, dir))).filter((entry) => entry.isFile()).map((entry) => entry.name);
  const library = await readLibrary(root).catch((error) => {
    if (!audit) throw new Error(`\u65E0\u6CD5\u8BFB\u53D6 career/knowledge.yml\uFF1A${error instanceof Error ? error.message : String(error)}`);
    report("invalid_library", "career/knowledge.yml", String(error));
    return { version: 1, records: [], reviews: [] };
  });
  const [profile, preferences] = await readOriginals(root);
  const originals = {
    ...profile !== void 0 && { profile: profilePath },
    ...preferences !== void 0 && { preferences: preferencesPath }
  };
  let legacyConstraint;
  if (profile && preferences) {
    try {
      const legacy = legacyCityConstraint(profile, preferences);
      const base = library.records.findLast((record) => record.slot === "search.cities" && record.status !== "proposed" && (record.id === legacyCitiesId || !record.scope?.job && !record.scope?.employment && (!record.scope?.task || record.scope.task === "discover_jobs") && !record.valid_from && !record.valid_until));
      if (legacy && !base) legacyConstraint = legacy;
      else if (legacy && base && (base.status !== "confirmed" || [...base.cities].sort().join("|") !== [...legacy.cities].sort().join("|"))) {
        originals.prior_search_scope = { text: legacy.text, origin: legacy.origin };
      }
    } catch (error) {
      report("invalid_profile", profilePath, String(error), "review");
    }
  }
  const jobs = await readJobs(root).catch((error) => {
    if (!audit) throw new Error(`\u65E0\u6CD5\u8BFB\u53D6 career/jobs/jobs.csv\uFF1A${error instanceof Error ? error.message : String(error)}`);
    report("invalid_jobs", "career/jobs/jobs.csv", String(error));
    return [];
  });
  const byJob = new Map(jobs.map((j) => [j.job_key, j]));
  const descriptions = /* @__PURE__ */ Object.create(null);
  const dossiers = await names("career/jobs/dossiers");
  for (const name2 of dossiers) {
    if (name2.endsWith(".md") && !byJob.has(name2.slice(0, -3))) report("orphan_dossier", `career/jobs/dossiers/${name2}`);
  }
  for (const job of jobs) {
    const path = `career/jobs/dossiers/${job.job_key}.md`;
    const md = await read(path);
    if (md === void 0) {
      report("missing_dossier", path);
      continue;
    }
    for (const { label, old, current } of metadataDrift(job, md)) {
      report("metadata_drift", path, `${label} \xB7 ${old} \u2192 ${current}`, "review");
    }
    const jd = readDescription(md);
    if (!jd.text) report("missing_jd", path, "", "review");
    descriptions[job.job_key] = jd;
  }
  const experiences = [];
  const experienceText = /* @__PURE__ */ new Map();
  for (const name2 of await names("career/experiences")) {
    if (!name2.endsWith(".md")) continue;
    const path = `career/experiences/${name2}`;
    const md = await read(path) ?? "";
    const header = md.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
    let meta = {};
    try {
      if (header) meta = parse5(header[1]) ?? {};
    } catch {
      report("invalid_frontmatter", path);
    }
    const id = name2.slice(0, -3);
    if (meta.id && meta.id !== id) report("identity_mismatch", path, meta.id);
    experiences.push({
      id,
      path,
      title: meta.title || md.match(/^# (.+)$/m)?.[1] || id,
      tags: Array.isArray(meta.keywords) ? meta.keywords.map(String) : []
    });
    experienceText.set(id, normalizeWhitespace(md));
  }
  const quoteExists = (source) => source.quote?.trim() && experienceText.get(source.id)?.includes(normalizeWhitespace(source.quote));
  for (const record of library.records) {
    if (record.scope?.job && !byJob.has(record.scope.job)) report("unknown_job", "career/knowledge.yml", record.id);
    for (const src of record.sources ?? []) {
      if (!quoteExists(src)) report("source_changed", "career/knowledge.yml", `${record.id}@${record.revision}`, "review");
    }
  }
  const materials = [];
  const add = async (path, id, kind, mapping, job, application, plan, frozenTitle) => {
    const raw = await read(path);
    if (raw === void 0) {
      report("missing_output", path);
      return;
    }
    const hash = sha256Hex(raw);
    const side = mapping && await read(mapping);
    let evidence;
    if (side && mapping) {
      try {
        const data = JSON.parse(side);
        if (!Array.isArray(data.claims) || !data.claims.every((c) => typeof c.text === "string" && Array.isArray(c.sources) && c.sources.every((s) => typeof s.id === "string" && typeof s.quote === "string") && (!c.supports || Array.isArray(c.supports) && c.supports.every((p) => p?.id && Number.isInteger(p.revision))))) {
          throw new Error("claims");
        }
        if (data.resume_sha256 !== hash) report("evidence_drift", mapping);
        else evidence = data;
      } catch {
        report("invalid_evidence", mapping);
      }
    } else if (kind === "resume" || plan) report("missing_evidence", path, "", application ? "review" : "error");
    if (plan?.rendered && (hash !== plan.rendered.output || !side || sha256Hex(side) !== plan.rendered.evidence)) {
      report("edited_output", path);
    }
    const claims = [...evidence?.claims ?? []];
    const order = [];
    let title = "";
    if (kind === "resume") {
      const parsed = parseResumeYaml(raw);
      if (parsed.ok) {
        title = parsed.document.document.title || "";
        const visible = enumerateVisibleBullets(parsed.document);
        for (const bullet of visible) {
          if (bullet.itemName && bullet.sectionId !== "basics" && !order.includes(bullet.itemName)) order.push(bullet.itemName);
          if (!evidence) claims.push({ text: bullet.text, pointer: bullet.pointer, sources: [], verified: false });
          if (evidence && claims.filter((c) => c.pointer === bullet.pointer && c.text === bullet.text).length !== 1) {
            report("unmapped_claim", path, bullet.pointer);
          }
        }
        const positions = new Map(visible.map((b, index) => [b.pointer, index]));
        for (const claim of claims) {
          if (!claim.pointer || !positions.has(claim.pointer)) report("orphan_claim", path, claim.text);
        }
        claims.sort((a, b) => (positions.get(a.pointer) ?? Infinity) - (positions.get(b.pointer) ?? Infinity));
      } else {
        report("invalid_resume", path, parsed.issues[0]?.message, application ? "review" : "error");
        try {
          title = parse5(raw)?.document?.title ?? "";
        } catch {
        }
      }
    } else {
      title = raw.match(/^# (.+)$/m)?.[1] || "";
      if (!evidence) {
        raw.split(/\r?\n/).forEach((text2, i) => {
          if (text2.trim().length > 1 && !text2.startsWith("#")) claims.push({
            text: text2,
            pointer: `/lines/${i + 1}`,
            sources: [],
            verified: false
          });
        });
      }
    }
    if (!application && evidence) {
      for (const claim of claims) {
        if (claim.sources.some((src) => !quoteExists(src))) report("quote_changed", path, claim.pointer);
        if (kind === "resume" && !claim.sources.length) report("missing_source", path, claim.pointer);
        if (!claim.verified) report("unverified", path, claim.pointer, "review");
      }
    }
    const position = job && byJob.get(job);
    const label = frozenTitle || (position ? `${position.company} \xB7 ${position.role}` : title || (kind === "resume" ? "\u7B80\u5386" : "\u7F51\u7533"));
    materials.push({
      id,
      path,
      kind,
      title: label,
      updatedAt: (await stat2(await workspaceFile(root, path))).mtimeMs,
      claims,
      order,
      ...job && { job },
      ...application && { application },
      ...mapping && { mapping },
      ...plan && { focus: plan.focus, reason: plan.reason, employment: plan.employment, source: materialPaths(id, kind).source }
    });
  };
  const plans = /* @__PURE__ */ new Map();
  for (const kind of discoverOnly ? [] : ["resume", "form"]) {
    const dir = kind === "resume" ? "career/materials" : "career/forms";
    for (const name2 of await names(dir)) {
      if (!name2.endsWith(".yml")) continue;
      const id = name2.slice(0, -4);
      const paths = materialPaths(id, kind);
      try {
        const plan = parsePlan(await read(paths.source) ?? "");
        if (plan.job_key && !byJob.has(plan.job_key)) report("unknown_job", paths.source, plan.job_key);
        if (plan.rendered?.source !== planDigest(plan)) report("pending_render", paths.source, "", "review");
        if (await read(paths.output) === void 0) report("missing_output", paths.output, "", "review");
        plans.set(paths.output, plan);
      } catch (error) {
        report("invalid_plan", paths.source, String(error));
      }
    }
  }
  for (const dir of discoverOnly ? [] : ["career/resumes", "career/forms"]) {
    const files = await names(dir);
    const mappings = new Set(files.filter((n) => n.endsWith(".evidence.json")));
    for (const name2 of files) {
      const resume = dir === "career/resumes" && /\.resume\.ya?ml$/.test(name2);
      if (!resume && !(name2.endsWith(".md") && (dir === "career/forms" || name2 === "online-application-base.md"))) continue;
      const path = `${dir}/${name2}`;
      const id = name2.replace(/(?:\.resume\.ya?ml|\.md)$/, "");
      const plan = plans.get(path);
      const job = plan ? plan.job_key : byJob.get(id)?.job_key;
      const side = `${id}.evidence.json`;
      mappings.delete(side);
      await add(path, id, resume ? "resume" : "form", `${dir}/${side}`, job, void 0, plan);
    }
    for (const name2 of mappings) report("orphan_evidence", `${dir}/${name2}`);
  }
  const applications = [];
  const archives = await listArchives(root, (id, error, job_key) => issues.push({
    code: "invalid_archive",
    path: `career/applications/${id}/manifest.yml`,
    detail: String(error),
    severity: "error",
    ...job_key && byJob.has(job_key) && { job_key }
  }));
  for (const { summary, manifest, files } of archives) {
    applications.push(summary);
    const { application_id: id, job_key: job } = manifest;
    const path = `career/applications/${id}`;
    if (!byJob.has(job)) report("unknown_job", path, job);
    if (!files.has("outcome.md")) report("missing_log", path, "", "review");
    const damaged = new Set(audit ? await archiveErrors(root, manifest) : []);
    if (audit) {
      for (const name2 of damaged) report("archive_drift", `${path}/${name2}`);
      for (const name2 of files) {
        if (!name2.startsWith(".") && !["manifest.yml", "outcome.md"].includes(name2) && !manifest.artifacts.some((a) => a.file === name2)) {
          report("unlisted_artifact", `${path}/${name2}`, "", "review");
        }
      }
    }
    if (discoverOnly) continue;
    for (const artifact of manifest.artifacts) {
      if (artifact.kind === "resume" || artifact.kind === "web_form") {
        if (damaged.has(artifact.file)) continue;
        const resume = artifact.kind === "resume";
        const mapping = manifest.artifacts.find((a) => a.kind === (resume ? "evidence" : "form_evidence") && (a.for_file ? a.for_file === artifact.file : /^(?:resume\.ya?ml|web-form\.md)$/.test(artifact.file)));
        const mapped = mapping && !damaged.has(mapping.file) ? `${path}/${mapping.file}` : void 0;
        try {
          await add(`${path}/${artifact.file}`, id, resume ? "resume" : "form", mapped, job, id, void 0, manifest.title);
        } catch (error) {
          report("archive_drift", `${path}/${artifact.file}`, String(error));
        }
      }
    }
  }
  for (const job of jobs) {
    const submitted = applications.some((a) => a.job_key === job.job_key);
    if (submitted && ["preparing", "exploring"].includes(job.stage)) report("stage_drift", "career/jobs/jobs.csv", job.job_key);
    if (!submitted && job.stage === "applied") report("missing_application", "career/jobs/jobs.csv", job.job_key);
  }
  materials.sort((a, b) => Number(!!a.application) - Number(!!b.application) || b.updatedAt - a.updatedAt || a.path.localeCompare(b.path));
  for (const material of materials) {
    if (!material.application && material.job) {
      const employment = byJob.get(material.job)?.employment;
      if (employment && material.employment && material.employment !== employment) {
        report("employment_conflict", material.source || material.path, material.job);
      }
      material.employment ??= employment;
    }
  }
  return { ...library, jobs, descriptions, materials, applications, experiences, issues, originals, legacyConstraint };
}

// src/core/impact.ts
function materialScope(material) {
  const scope2 = { task: material.kind === "resume" ? "tailor_resume" : "fill_form" };
  if (material.job) scope2.job = material.job;
  if (material.employment) scope2.employment = material.employment;
  return scope2;
}
function relatedSources(a, b) {
  if (a.id !== b.id) return false;
  const x = normalizeWhitespace(a.quote);
  const y = normalizeWhitespace(b.quote);
  return x && y && (x.includes(y) || y.includes(x));
}
function dependencies(records, claim) {
  const queue = [...claim.supports ?? [], ...claim.expression ? [claim.expression] : []];
  const pins = /* @__PURE__ */ new Map();
  for (const pin2 of queue) {
    const key = `${pin2.id}@${pin2.revision}`;
    if (pins.has(key)) continue;
    pins.set(key, pin2);
    queue.push(...pinned(records, pin2)?.supports ?? []);
  }
  return [...pins.values()];
}
function impacts(data, target) {
  if (target && !data.records.some((r) => r.id === requireId(target))) throw new Error(`\u672A\u77E5\u8BB0\u5F55 ${target}`);
  const results = [];
  const latest = currentVersions(data.records);
  const groups = Object.groupBy(data.records, (r) => r.id);
  const changed = Object.keys(groups).filter((id) => {
    const current = latest.get(id);
    return target ? id === target : !current || current.revision > 1 || ["retracted", "disputed"].includes(current.status);
  });
  const verdicts = new Map(data.reviews.map((r) => [r.fingerprint, r]));
  for (const material of data.materials) {
    const scope2 = materialScope(material);
    const { active } = resolveCurrent(data, scope2);
    for (const claim of material.claims) {
      const deps = dependencies(data.records, claim);
      const invalid = claimIssues(claim, data.records, active);
      const ids = target ? [target] : [.../* @__PURE__ */ new Set([...changed, ...invalid.map((p) => p.id)])];
      for (const id of ids) {
        const current = latest.get(id);
        const versions = groups[id] ?? [];
        const linked = deps.filter((p) => p.id === id);
        const direct = linked.length > 0;
        if (!direct) {
          if (current && (current.kind !== "fact" || !matchesScope(current, scope2))) continue;
          const sources2 = versions.flatMap((v) => v.sources ?? []);
          const attributed = deps.flatMap((pin2) => pinned(data.records, pin2)?.sources ?? []);
          const sharedQuote = claim.sources.some((s) => sources2.some((other) => relatedSources(s, other)) && !attributed.some((other) => relatedSources(s, other)));
          const mentioned = material.kind === "form" && versions.some((v) => [v.text, ...v.tags ?? []].some((token) => token.length >= 2 && claim.text.includes(token)));
          if (!sharedQuote && !mentioned) continue;
        }
        const revision = current?.revision ?? 0;
        const valid = direct && !invalid.some((pin2) => pin2.id === id) && linked.every((pin2) => active.get(id)?.revision === pin2.revision || current?.kind === "expression" && active.has(id));
        if (!target && valid) continue;
        const fingerprint = sha256Hex(JSON.stringify([
          material.path,
          claim.pointer,
          claim.text,
          claim.sources,
          deps,
          id,
          revision,
          current?.status,
          current?.text,
          scope2
        ]));
        const review = verdicts.get(fingerprint);
        const state = material.application ? "frozen" : valid ? "current" : review?.verdict ?? "review";
        results.push({
          id,
          revision,
          path: material.path,
          pointer: claim.pointer ?? "",
          text: claim.text,
          state,
          relation: direct ? "direct" : "possible",
          fingerprint,
          ...review && { reason: review.reason }
        });
      }
    }
  }
  return results;
}
async function reviewImpact(root, input) {
  if (!["accurate", "rewrite"].includes(input.verdict)) throw new Error("\u590D\u6838\u7ED3\u8BBA\u65E0\u6548");
  root = await resolveCareerWorkspace(root);
  return withWorkspaceLock(root, async () => {
    const data = await inspectWorkspace(root);
    const item = impacts(data).find((i) => i.fingerprint === input.fingerprint);
    if (!item || item.state === "frozen") throw new Error("\u5185\u5BB9\u5DF2\u53D8\u5316\u6216\u5C5E\u4E8E\u51BB\u7ED3\u6750\u6599");
    const library = await readLibrary(root);
    const reason = input.reason?.trim();
    const review = {
      fingerprint: input.fingerprint,
      verdict: input.verdict,
      recorded_at: (/* @__PURE__ */ new Date()).toISOString(),
      ...reason && { reason }
    };
    library.reviews.push(review);
    await saveLibrary(root, library);
    return review;
  });
}
function checkResult(data) {
  const drafts = data.materials.filter((m) => !m.application && m.kind === "resume");
  const claims = drafts.flatMap((m) => m.claims);
  const review = impacts(data).filter((i) => i.state === "review" || i.state === "rewrite");
  const counts = {
    jobs: data.jobs.length,
    experiences: data.experiences.length,
    applications: data.applications.length,
    drafts: drafts.length,
    claims: claims.length,
    citations: claims.reduce((n, c) => n + c.sources.length, 0),
    forms: data.materials.filter((m) => !m.application && m.kind === "form").length,
    revisions: data.records.length,
    pending: review.length
  };
  return { ok: !data.issues.some((i) => i.severity === "error"), counts, issues: data.issues, review };
}

// src/core/context.ts
import { DatabaseSync as DatabaseSync2 } from "node:sqlite";
function cityMatch(job, rule) {
  if (!rule?.cities) return "match";
  const places = jobCities(job);
  if (rule.cities.some((city) => places.includes(normalizeCity(city)))) return "match";
  return !places.length || places.some((city) => /远程|不限|待定|待核|待确认|未知|未定|remote/i.test(city) && !/不支持|不可|非远程|无远程|非remote/i.test(city)) ? "location_review" : "excluded";
}
function discovery(data, scope2, date = localTodayIso()) {
  const applied = new Set(data.applications.map((a) => a.job_key));
  const eligible = [];
  const unresolved = /* @__PURE__ */ new Set();
  const conditional = [];
  const recheck = [];
  const broken = data.issues.some((i) => ["invalid_library", "invalid_jobs"].includes(i.code));
  const unsafeArchive = new Set(data.issues.filter((i) => i.code === "invalid_archive").map((i) => i.job_key));
  for (const job of data.jobs) {
    if (broken || applied.has(job.job_key) || !["exploring", "preparing"].includes(job.stage) || job.availability === "closed") continue;
    if (scope2.job && job.job_key !== scope2.job) continue;
    if (scope2.employment && job.employment && scope2.employment !== job.employment) continue;
    const known = scope2.employment ?? job.employment;
    const options = known ? [known] : ["full_time", "internship"];
    const decisions = options.map((employment) => {
      const { active, conflicts, stale } = resolveCurrent(data, { ...scope2, employment, job: job.job_key }, date);
      const blocked = [...conflicts, ...stale].filter((c) => c.kind === "constraint");
      if (blocked.length) {
        blocked.forEach((c) => unresolved.add(c.id));
        return "excluded";
      }
      const rule = [...active.values()].find((r) => r.slot === "search.cities");
      return cityMatch(job, rule);
    });
    if (decisions.every((value) => value === "excluded")) continue;
    const past = /^\d{4}-\d\d-\d\d$/.test(job.deadline) && job.deadline < date;
    if (unsafeArchive.has(job.job_key)) recheck.push({ job, reason: "archive_unverified" });
    else if (past) recheck.push({ job, reason: "deadline_passed" });
    else if (decisions.every((value) => value === "match")) eligible.push(job);
    else if (decisions.some((value) => value === "location_review")) recheck.push({ job, reason: "location_review" });
    else conditional.push(job.job_key);
  }
  return { eligible, unresolved: [...unresolved], conditional, recheck };
}
async function findDocuments(root, data, referencePaths, query, linked) {
  const docs = new Map(data.experiences.map((doc) => [doc.path, { ...doc, kind: "experience" }]));
  const refs = new Map(referencePaths.map((path) => [path, { path, title: path.split("/").at(-1), kind: "reference" }]));
  const hits = /* @__PURE__ */ new Set();
  const terms = [...new Set(query.toLowerCase().split(/[^\p{L}\p{N}_.-]+/u).filter(Boolean))].slice(0, 24);
  if (terms.length) {
    const db = new DatabaseSync2(":memory:");
    try {
      db.exec("CREATE VIRTUAL TABLE docs USING fts5(id UNINDEXED, body, tokenize='trigram')");
      const insert = db.prepare("INSERT INTO docs VALUES(?, ?)");
      for (const doc of [...docs.values(), ...refs.values()]) {
        const body = /\.(md|txt|ya?ml|json|csv)$/i.test(doc.path) ? await readOptional(await workspaceFile(root, doc.path)) : void 0;
        insert.run(doc.path, `${doc.path} ${body ?? ""}`.toLowerCase());
      }
      const long = terms.filter((t) => [...t].length >= 3);
      if (long.length) {
        const rows = db.prepare("SELECT id FROM docs WHERE docs MATCH ? ORDER BY rank").all(long.map((t) => `"${t}"`).join(" OR "));
        rows.forEach((row) => hits.add(String(row.id)));
      }
      const short = db.prepare("SELECT id FROM docs WHERE instr(body, ?) > 0");
      for (const term of terms.filter((t) => [...t].length < 3)) {
        short.all(term).forEach((row) => hits.add(String(row.id)));
      }
    } finally {
      db.close();
    }
  }
  const cited = [...docs.values()].filter((doc) => linked.has(doc.id)).map((doc) => doc.path);
  return [.../* @__PURE__ */ new Set([...cited, ...hits])].map((path) => {
    const doc = docs.get(path) ?? refs.get(path);
    return { ...doc, via: docs.has(path) && linked.has(docs.get(path).id) ? "citation" : "search" };
  });
}
async function careerContext(root, input) {
  root = await resolveCareerWorkspace(root);
  if (!tasks.includes(input.task)) throw new Error("\u672A\u77E5\u4EFB\u52A1");
  const date = day(input.date ?? localTodayIso());
  const data = await inspectWorkspace(root, { audit: input.task === "interview", discoverOnly: input.task === "discover_jobs" });
  if (input.application && input.task !== "interview") throw new Error("\u6295\u9012\u6807\u8BC6\u4EC5\u7528\u4E8E\u9762\u8BD5");
  const application = input.application && data.applications.find((a) => a.application_id === input.application);
  const brokenArchive = input.application && data.issues.find((i) => i.code === "invalid_archive" && i.path === `career/applications/${input.application}/manifest.yml`);
  if (brokenArchive) throw new Error(`\u65E0\u6CD5\u8BFB\u53D6 ${brokenArchive.path}\uFF1A${brokenArchive.detail}`);
  if ((input.application || input.task === "interview") && !application) throw new Error("\u8BF7\u9009\u62E9\u5B9E\u9645\u6295\u9012\u8BB0\u5F55");
  if (application && input.job && input.job !== application.job_key) throw new Error("\u6295\u9012\u4E0E\u5C97\u4F4D\u4E0D\u4E00\u81F4");
  const jobId = application ? application.job_key : input.job;
  const job = data.jobs.find((j) => j.job_key === jobId);
  if (!application && (jobId || ["tailor_resume", "fill_form"].includes(input.task)) && !job) throw new Error("\u672A\u77E5\u5C97\u4F4D");
  const scope2 = { task: input.task };
  if (jobId) scope2.job = jobId;
  if (!application && job?.employment && input.employment && job.employment !== input.employment) {
    throw new Error("\u5C97\u4F4D\u5DE5\u4F5C\u7C7B\u578B\u51B2\u7A81");
  }
  const employment = input.employment ?? (!application ? job?.employment : void 0);
  if (employment) scope2.employment = employment;
  const resolved = resolveCurrent(data, scope2, date);
  const active = [...resolved.active.values()];
  const constraints = active.filter((r) => r.kind === "constraint" || r.kind === "preference");
  const uncertainty = {
    conflicts: resolved.conflicts.map((r) => r.id),
    pending: resolved.candidates.map((r) => r.id),
    outdated: resolved.stale.map((r) => r.id)
  };
  const references = (await Promise.all(referenceDirs.map((dir) => referenceFiles(root, dir)))).flat();
  const sources2 = { ...data.originals, ...references.length && {
    reference_directories: referenceDirs.filter((dir) => references.some((path) => path.startsWith(dir + "/"))),
    ...input.task === "explore" && !input.query && { references }
  } };
  if (input.task === "discover_jobs") {
    const { eligible, unresolved, conditional, recheck } = discovery(data, scope2, date);
    const summary = (j) => ({
      job_key: j.job_key,
      role: j.role,
      company: j.company,
      location: j.location,
      stage: j.stage,
      source_url: j.source_url,
      employment: j.employment,
      rules: data.descriptions[j.job_key]?.rules,
      verified_at: j.verified_at,
      deadline: j.deadline,
      availability: j.availability,
      dossier: `career/jobs/dossiers/${j.job_key}.md`
    });
    const archive_warnings = data.issues.filter((i) => i.code === "invalid_archive").map(({ path, job_key }) => ({
      path,
      job_key,
      message: job_key ? "\u8BE5\u5C97\u4F4D\u7684\u6295\u9012\u5F52\u6863\u5F85\u6838\u5BF9" : "\u6709\u4E00\u4EFD\u5F52\u5C5E\u672A\u660E\u7684\u5386\u53F2\u6295\u9012\uFF0C\u7533\u8BF7\u524D\u8BF7\u6838\u5BF9"
    }));
    return stripUndefinedDeep({
      scope: scope2,
      constraints,
      ...uncertainty,
      unresolved,
      conditional,
      candidates: eligible.map(summary),
      recheck: recheck.map(({ job: job2, reason }) => ({ ...summary(job2), reason })),
      archive_warnings,
      sources: sources2,
      ...input.query && { documents: await findDocuments(root, data, references, input.query, /* @__PURE__ */ new Set()) },
      applications: data.applications.map((a) => ({ job_key: a.job_key, application_id: a.application_id, applied_at: a.applied_at }))
    });
  }
  const materialKind = input.task === "fill_form" ? "form" : input.task === "tailor_resume" ? "resume" : void 0;
  const selected = data.materials.filter((m) => application ? m.application === application.application_id : !m.application && job && m.job === job.job_key && (!materialKind || m.kind === materialKind));
  const linked = new Set(selected.flatMap((m) => m.claims.flatMap((c) => c.sources.map((s) => s.id))));
  const documents = await findDocuments(root, data, references, input.query ?? (application ? "" : job?.role ?? ""), linked);
  const ids = new Set(documents.flatMap((doc) => doc.kind === "experience" ? [doc.id] : []));
  const matches = (r) => r.scope?.job === jobId && !!jobId || r.sources?.some((s) => ids.has(s.id)) || input.query && [r.id, r.text, ...r.tags ?? []].some((v) => v.toLowerCase().includes(input.query.toLowerCase()));
  const relevant = active.filter((r) => matches(r));
  const included = new Set(relevant.map((r) => r.id));
  const related = active.filter((r) => included.has(r.id) || r.supports?.some((p) => included.has(p.id)));
  const current = { documents, sources: sources2, knowledge: related, ...uncertainty };
  if (application) {
    const issues = data.issues.filter((i) => i.path.startsWith(`career/applications/${application.application_id}/`));
    const artifacts = [];
    for (const file of application.artifacts ?? []) {
      const path = `career/applications/${application.application_id}/${file.file}`;
      const damaged = issues.some((i) => i.path === path && i.code === "archive_drift");
      const text2 = !damaged && /\.(md|txt)$/.test(file.file) ? await readOptional(await workspaceFile(root, path)) : void 0;
      artifacts.push({ ...file, path, text: text2, ...damaged && { damaged } });
    }
    const resumes = selected.filter((m) => m.kind === "resume").map((m) => ({
      path: m.path,
      state: artifacts.find((a) => a.path === m.path)?.state,
      claims: m.claims.map((c) => c.text)
    }));
    return stripUndefinedDeep({
      scope: scope2,
      snapshot: { application, artifacts, resumes, issues, claims: resumes.length === 1 ? resumes[0].claims : [] },
      current,
      later: related.filter((r) => application.recorded_at && r.recorded_at > application.recorded_at)
    });
  }
  const review = impacts(data).filter((i) => selected.some((m) => m.path === i.path) && ["review", "rewrite"].includes(i.state));
  return stripUndefinedDeep({
    scope: scope2,
    job,
    jd: job && data.descriptions[job.job_key],
    constraints,
    ...current,
    decisions: selected.map((m) => ({ path: m.path, source: m.source, order: m.order, focus: m.focus, reason: m.reason })),
    review: review.map(({ id, pointer, path, state, fingerprint }) => ({ id, pointer, path, state, fingerprint })),
    issues: data.issues.filter((i) => selected.some((m) => i.path === m.path || i.path === m.source)),
    ...input.task === "fill_form" && { bases: data.materials.filter((m) => m.kind === "form" && !m.job && !m.application).map((m) => m.path) }
  });
}

// src/core/workbench.ts
function resumeItems(data) {
  const jobs = new Map(data.jobs.map((job) => [job.job_key, job]));
  return data.materials.filter((m) => m.kind === "resume").map((m) => {
    const position = m.job && jobs.get(m.job);
    return {
      path: m.path,
      kind: m.application ? "archived" : "draft",
      label: m.title,
      updatedAt: m.updatedAt,
      sublabel: m.application ? data.applications.find((a) => a.application_id === m.application)?.applied_at || "\u65E5\u671F\u5F85\u6838" : position ? [position.batch, position.location].filter(Boolean).join(" \xB7 ") : new Date(m.updatedAt).toLocaleDateString("zh-CN")
    };
  });
}
async function workbench(root) {
  root = await resolveCareerWorkspace(root, true);
  const data = await inspectWorkspace(root, { audit: true, allowEmpty: true });
  const references = (await Promise.all(referenceDirs.map((dir) => referenceFiles(root, dir)))).flat();
  const { eligible, unresolved, conditional, recheck } = discovery(data, { task: "discover_jobs" });
  const current = [...currentVersions(data.records).values()];
  const search = resolveCurrent(data, { task: "discover_jobs" });
  return stripUndefinedDeep({
    jobs: data.jobs,
    descriptions: data.descriptions,
    materials: data.materials,
    applications: data.applications,
    experiences: data.experiences,
    records: data.records,
    issues: data.issues,
    originals: data.originals,
    references,
    impacts: impacts(data),
    current: current.map((r) => `${r.id}@${r.revision}`),
    resumeItems: resumeItems(data),
    eligible: eligible.map((j) => j.job_key),
    unresolved,
    conditional,
    recheck,
    constraints: [...search.active.values()].filter((r) => r.kind === "constraint")
  });
}

// src/core/jobs.ts
import { readFile as readFile6 } from "node:fs/promises";
import { createHash as createHash2 } from "node:crypto";
import { dirname as dirname4, join as join5, resolve as resolve2 } from "node:path";

// src/core/applications.ts
import { mkdir as mkdir2, readFile as readFile5, rm as rm2 } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import { basename as basename3, dirname as dirname3, extname, join as join4 } from "node:path";
function addNote(outcome, text2) {
  const note = text2?.trim().replace(/[\r\n]+/g, " ");
  if (!note || outcome.split(/\r?\n/).some((line) => line.endsWith(`] ${note}`))) return outcome;
  return `${outcome.trimEnd()}
- [${(/* @__PURE__ */ new Date()).toISOString()}] ${note}
`;
}
async function collectArtifacts(root, input, first) {
  const key = input.job_key;
  const files = [];
  const read = async (path2) => readFile5(await workspaceFile(root, path2));
  async function collectMaterial(path2, kind, state) {
    const bytes = await read(path2);
    files.push({ kind, bytes, state });
    const resume = kind === "resume";
    const digest = sha256Hex(bytes);
    const stem = basename3(path2).replace(resume ? /\.resume\.ya?ml$/ : /\.md$/, "");
    const mapping = resume ? deriveEvidencePath(path2) : join4(dirname3(path2), `${stem}.evidence.json`);
    const evidence = await readOptional(await workspaceFile(root, mapping));
    if (evidence) {
      let matching = false;
      try {
        matching = JSON.parse(evidence).resume_sha256 === digest;
      } catch {
      }
      if (matching) files.push({
        kind: resume ? "evidence" : "form_evidence",
        bytes: Buffer.from(evidence),
        state: "snapshot",
        forKind: kind
      });
    }
    const raw = await readOptional(await workspaceFile(root, `career/${resume ? "materials" : "forms"}/${stem}.yml`));
    if (raw) {
      let plan;
      try {
        plan = parsePlan(raw);
      } catch {
        return;
      }
      if (plan.rendered?.output === digest && plan.rendered.source === planDigest(plan)) {
        files.push({ kind: resume ? "plan" : "form_plan", bytes: Buffer.from(raw), state: "snapshot", forKind: kind });
      }
    }
  }
  const path = input.resume_path || `career/resumes/${key}.resume.yml`;
  if (input.is_submitted_artifact && !input.resume_path) throw new Error("\u7F3A\u5C11\u5B9E\u9645\u63D0\u4EA4\u4EF6\u8DEF\u5F84");
  if ((first || input.resume_path) && (input.resume_path || await exists(await workspaceFile(root, path)))) {
    await collectMaterial(path, "resume", input.is_submitted_artifact ? "submitted" : "draft");
  }
  if (input.pdf_path) {
    files.push({ kind: "pdf", bytes: await read(input.pdf_path), state: input.pdf_state ?? "unconfirmed" });
  }
  if (input.web_form_path) {
    await collectMaterial(input.web_form_path, "web_form", input.web_form_state ?? "unconfirmed");
  }
  if (input.receipt_path) {
    const extension = extname(input.receipt_path).toLowerCase();
    if (!/^\.(?:pdf|png|jpe?g|webp|md|txt)$/.test(extension)) throw new Error("\u56DE\u6267\u6587\u4EF6\u7C7B\u578B\u65E0\u6548");
    files.push({ kind: "receipt", bytes: await read(input.receipt_path), state: "snapshot", extension });
  }
  if (input.rules_path) files.push({ kind: "rules", bytes: await read(input.rules_path), state: "snapshot" });
  return files;
}
async function recordApplicationUnlocked(root, input, hooks) {
  const key = requireId(input.job_key);
  const paths = await ensureCareerWorkspace(root);
  const jobs = await readJobs(root);
  const job = jobs.find((j) => j.job_key === key);
  if (!job) throw new Error(`\u672A\u77E5\u5C97\u4F4D ${key}`);
  const provided = input.application_id === void 0 ? void 0 : requireId(input.application_id);
  const latest = !provided && !input.reapply ? await getLatestJobApplication(root, key) : null;
  const id = provided ?? latest?.application_id ?? `app-${randomUUID()}`;
  const dir = await workspaceFile(root, join4(paths.applicationsDir, id));
  const prior = await exists(dir) ? await readArchive(root, id) : void 0;
  if (prior && prior.manifest.job_key !== key) throw new Error(`\u6295\u9012\u4E0E\u5C97\u4F4D\u4E0D\u4E00\u81F4 ${id}`);
  if (prior && (await archiveErrors(root, prior.manifest)).length) throw new Error(`\u5F52\u6863\u9644\u4EF6\u5DF2\u53D8\u5316 ${id}`);
  const now = (/* @__PURE__ */ new Date()).toISOString();
  const manifest = prior?.manifest ?? {
    version: 1,
    job_key: key,
    application_id: id,
    recorded_at: now,
    applied_at: input.applied_at?.trim() ?? "",
    confirmation: "user",
    title: `${job.company} \xB7 ${job.role}`,
    ...input.channel && { channel: input.channel },
    ...input.cities && { cities: input.cities },
    artifacts: []
  };
  const originalManifest = JSON.stringify(manifest);
  if (input.channel && manifest.channel && input.channel !== manifest.channel) throw new Error("\u6295\u9012\u6E20\u9053\u51B2\u7A81");
  if (input.cities && manifest.cities && JSON.stringify(input.cities) !== JSON.stringify(manifest.cities)) {
    throw new Error("\u6295\u9012\u57CE\u5E02\u51B2\u7A81");
  }
  if (input.channel) manifest.channel = input.channel;
  if (input.cities) manifest.cities = input.cities;
  if (input.applied_at && !manifest.applied_at) manifest.applied_at = input.applied_at.trim();
  if (input.applied_at && manifest.applied_at !== input.applied_at.trim()) throw new Error("\u6295\u9012\u65E5\u671F\u51B2\u7A81");
  const files = await collectArtifacts(root, input, !prior);
  if (!prior) {
    const md = await readOptional(await workspaceFile(root, join4(paths.dossiersDir, `${key}.md`)));
    if (md) files.push({ kind: "jd", state: "snapshot", bytes: Buffer.from(snapshotDescription(job, md)) });
  }
  const dest = prior ? dir : join4(paths.applicationsDir, `.tmp-${randomUUID()}`);
  if (!prior) await mkdir2(dest);
  let pdfUpdated = false;
  let noteAppended = false;
  let material = "no_resume";
  const has = (kind) => manifest.artifacts.some((a) => a.kind === kind);
  try {
    const names = /* @__PURE__ */ new Map();
    for (const { kind, state, bytes, extension, forKind } of files) {
      const sha256 = sha256Hex(bytes);
      const coverage = kind === "web_form" ? input.web_form_coverage ?? "unknown" : void 0;
      const parent = forKind && names.get(forKind);
      const duplicate = manifest.artifacts.find((a) => a.kind === kind && a.sha256 === sha256 && a.state === state && a.coverage === coverage && a.for_file === parent);
      if (duplicate) {
        names.set(kind, duplicate.file);
        continue;
      }
      const name2 = extension ? `receipt${extension}` : filenames[kind];
      const ext = extname(name2);
      const file = has(kind) ? `${name2.slice(0, -ext.length)}-${manifest.artifacts.length + 1}-${sha256.slice(0, 12)}${ext}` : name2;
      const target = await workspaceFile(root, join4(dest, file));
      if (await exists(target)) {
        if (sha256Hex(await readFile5(target)) !== sha256) throw new Error(`\u9644\u4EF6\u5DF2\u5B58\u5728 ${file}`);
      } else await atomicWriteFile(target, bytes);
      names.set(kind, file);
      manifest.artifacts.push({
        kind,
        file,
        state,
        sha256,
        recorded_at: now,
        ...coverage && { coverage },
        ...parent && { for_file: parent }
      });
      if (kind === "pdf") pdfUpdated = true;
    }
    const copies = manifest.artifacts.filter((a) => ["resume", "pdf"].includes(a.kind));
    if (copies.some((a) => a.state === "submitted")) material = "actual_submission";
    else if (copies.some((a) => a.state === "draft")) material = "workspace_draft";
    else if (copies.length) material = "unconfirmed";
    const original = prior?.outcome ?? `# \u6295\u9012\u8BB0\u5F55

## \u8DDF\u8FDB\u4E0E\u53CD\u9988\u65E5\u5FD7
`;
    const next = addNote(original, input.note);
    noteAppended = next !== original;
    if (!prior || prior.legacy || JSON.stringify(manifest) !== originalManifest) await saveManifest(dest, manifest);
    if (!prior || noteAppended) await atomicWriteFile(join4(dest, "outcome.md"), next);
    if (!prior) await atomicMoveDir(dest, dir);
  } catch (error) {
    if (!prior) await rm2(dest, { recursive: true, force: true });
    throw error;
  }
  await hooks?.beforeIndexUpdate?.(id);
  if (STAGE_RANK[job.stage] < STAGE_RANK.applied) {
    job.stage = "applied";
    await writeJobsUnlocked(root, jobs);
  }
  return {
    status: prior ? "reused" : "created",
    application_id: id,
    application_dir: dir,
    job_stage: job.stage,
    material_source: material,
    evidence_frozen: has("evidence"),
    pdf_frozen: has("pdf"),
    pdf_updated: pdfUpdated,
    note_appended: noteAppended,
    artifacts: manifest.artifacts
  };
}
async function recordApplication(root, input, hooks) {
  return withWorkspaceLock(root, () => recordApplicationUnlocked(root, input, hooks));
}
async function appendApplicationOutcome(root, id, entry) {
  return withWorkspaceLock(root, async () => {
    const { dir, outcome, manifest } = await readArchive(root, id);
    if (!manifest.job_key) throw new Error(`\u672A\u77E5\u6295\u9012 ${id}`);
    const path = join4(dir, "outcome.md");
    const next = addNote(outcome, entry);
    if (next !== outcome) await atomicWriteFile(path, next);
    return path;
  });
}

// src/core/jobs.ts
var TRACKING_QUERY_PARAMS = /* @__PURE__ */ new Set([
  "spread",
  "hidemokabrand",
  "custombrand",
  "from",
  "ref",
  "source",
  "spm"
]);
function normalizeJobUrl(raw) {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  try {
    const parsed = new URL(trimmed);
    const kept = new URLSearchParams();
    const keys = [...parsed.searchParams.keys()].sort();
    for (const key of keys) {
      const lower = key.toLowerCase();
      if (lower.startsWith("utm_") || TRACKING_QUERY_PARAMS.has(lower)) continue;
      for (const value of parsed.searchParams.getAll(key)) {
        kept.append(key, value);
      }
    }
    parsed.search = kept.toString();
    if (parsed.hash.includes("?")) {
      const qIdx = parsed.hash.indexOf("?");
      const hashPath = parsed.hash.slice(0, qIdx);
      const hashParams = new URLSearchParams(parsed.hash.slice(qIdx + 1));
      const keptHash = new URLSearchParams();
      const hashKeys = [...hashParams.keys()].sort();
      for (const key of hashKeys) {
        const lower = key.toLowerCase();
        if (lower.startsWith("utm_") || TRACKING_QUERY_PARAMS.has(lower)) continue;
        for (const value of hashParams.getAll(key)) {
          keptHash.append(key, value);
        }
      }
      const nextHashQuery = keptHash.toString();
      parsed.hash = nextHashQuery ? `${hashPath}?${nextHashQuery}` : hashPath;
    }
    if (parsed.pathname.length > 1 && parsed.pathname.endsWith("/")) {
      parsed.pathname = parsed.pathname.slice(0, -1);
    }
    parsed.hostname = parsed.hostname.toLowerCase();
    return parsed.toString();
  } catch {
    return trimmed;
  }
}
function generateJobKey(company, batch, role, identity) {
  const base = [
    sanitizeSlug(company, "co"),
    sanitizeSlug(batch || "general", "batch"),
    sanitizeSlug(role, "role")
  ].join("-");
  const hash = createHash2("sha256").update(`${company}\0${batch}\0${role}\0${identity ?? ""}`).digest("hex").slice(0, 6);
  return `${base.slice(0, 48)}-${hash}`;
}
function dossierPath(workspaceRoot, jobKey) {
  return resolveWithinWorkspace(careerPaths(workspaceRoot).dossiersDir, `${jobKey}.md`);
}
function buildDossierMarkdown(job, input, existing, prior) {
  let md = separateHistory(existing || `# ${job.company} \xB7 ${job.role}

## \u57FA\u672C\u4FE1\u606F
- job_key: ${job.job_key}
`);
  if (prior && (prior.company !== job.company || prior.role !== job.role) && md.split(/\r?\n/, 1)[0] === `# ${prior.company} \xB7 ${prior.role}`) {
    md = md.replace(/^#.*/, () => `# ${job.company} \xB7 ${job.role}`);
  }
  const today = localTodayIso();
  const previous = readDescription(md);
  const date = input.source_date || input.verified_at || "";
  const failed = input.verification_failed;
  const observed = input.verified_at || input.source_date;
  const stale = Boolean(prior?.verified_at && observed && observed < prior.verified_at || previous.date && date && date < previous.date);
  const meta = {
    "\u804C\u4F4DID": input.external_job_id,
    "\u90E8\u95E8/\u56E2\u961F": input.department,
    "\u6295\u9012\u6E20\u9053": input.channel,
    "\u6E20\u9053\u51FA\u5904": input.channel_source,
    "\u90AE\u7BB1/\u5185\u63A8\u5165\u53E3": input.referral_entry,
    "\u6295\u9012\u65E5\u671F": input.applied_at,
    "\u5386\u53F2\u7B80\u5386": input.historical_resume_note
  };
  if (!failed && !stale) {
    for (const [label, raw] of Object.entries(meta)) {
      const value = raw?.trim();
      if (!value || dossierField(md, label) === value) continue;
      const old = dossierField(md, label);
      const line = `- ${label}: ${value.replace(/[\r\n]+/g, " ")}`;
      if (old) {
        md = md.replace(new RegExp(`^- ${label}[:\uFF1A].*$`, "m"), () => line);
        md += `
## \u53D8\u66F4\u8BB0\u5F55\uFF08${today}\uFF09
- ${label}\uFF08\u5386\u53F2\uFF09: ${old}
`;
      } else if (/^## 基本信息$/m.test(md)) {
        md = md.replace(/^## 基本信息$/m, (heading) => `${heading}
${line}`);
      } else {
        md = `## \u57FA\u672C\u4FE1\u606F
${line}

${md}`;
      }
    }
  }
  const add = (heading, text2) => {
    const body = text2?.trim();
    if (!body) return;
    const block = `## ${heading}
${body}`;
    if (!md.includes(block)) md = `${md.trimEnd()}

${block}
`;
  };
  if (failed) {
    add(`\u590D\u67E5\u672A\u6838\u5B9E\uFF08${today}\uFF09`, input.failure_note || "\u9875\u9762\u4E0D\u53EF\u8FBE");
  } else if (input.jd_text?.trim()) {
    if (stale) add(`\u5386\u53F2 JD\uFF08${date}\uFF09`, input.jd_text);
    else md = appendDescription(md, { text: input.jd_text.trim(), kind: input.jd_kind ?? "unknown", date });
  }
  if (stale || failed) add("\u5386\u53F2\u89C4\u5219", input.rules);
  else md = updateRules(md, input.rules, !!prior && prior.batch !== job.batch);
  add("\u5DE5\u4F5C\u63A8\u6F14\u4E0E\u7F3A\u53E3", input.deduction);
  add("\u5BF9\u7167\u4E0E\u53CD\u9988", input.comparison);
  add("\u56DE\u6267\u4E0E\u53CD\u9988", input.receipt_note);
  return md;
}
async function readAllDossierIds(workspaceRoot, jobs) {
  const map = /* @__PURE__ */ new Map();
  for (const j of jobs) {
    const dp = await workspaceFile(workspaceRoot, dossierPath(workspaceRoot, j.job_key));
    if (await exists(dp)) {
      const content = await readFile6(dp, "utf8");
      const extId = dossierField(content, "\u804C\u4F4DID");
      if (extId) map.set(j.job_key, extId);
    }
  }
  return map;
}
async function upsertJob(workspaceRoot, input) {
  return withWorkspaceLock(workspaceRoot, async () => {
    await ensureCareerWorkspace(workspaceRoot);
    const jobs = await readJobs(workspaceRoot);
    for (const cities of [input.cities, input.excluded_cities]) {
      if (cities?.some((city) => !city.trim() || city.includes("|"))) throw new Error("\u57CE\u5E02\u683C\u5F0F\u65E0\u6548");
    }
    const batch = (input.batch ?? "").trim();
    const company = input.company.trim();
    const role = input.role.trim();
    const normUrl = normalizeJobUrl(input.source_url ?? "");
    const extId = (input.external_job_id ?? "").trim();
    let existingIdx = -1;
    if (input.job_key) {
      requireId(input.job_key);
      existingIdx = jobs.findIndex((j) => j.job_key === input.job_key);
    }
    if (!input.job_key && existingIdx < 0 && extId) {
      const dossierIds = await readAllDossierIds(workspaceRoot, jobs);
      existingIdx = jobs.findIndex(
        (j) => j.company === company && j.batch === batch && dossierIds.get(j.job_key) === extId
      );
    }
    if (!input.job_key && existingIdx < 0 && normUrl) {
      existingIdx = jobs.findIndex(
        (j) => j.batch === batch && j.source_url.length > 0 && normalizeJobUrl(j.source_url) === normUrl
      );
    }
    if (existingIdx < 0 && !input.allow_duplicate) {
      const sameName = jobs.filter(
        (j) => j.company === company && j.batch === batch && j.role === role
      );
      if (sameName.length > 0) {
        return stripUndefinedDeep({
          status: "possible_duplicate",
          message: `\u53D1\u73B0\u540C\u6279\u6B21\u540C\u540D\u5C97\u4F4D\u300C${company} \xB7 ${role}\u300D\uFF08\u5171 ${sameName.length} \u6761\uFF09\uFF0C\u7F3A\u4E4F\u53EF\u9760\u804C\u4F4D ID \u6216\u94FE\u63A5\u5339\u914D\uFF0C\u672A\u81EA\u52A8\u5408\u5E76\u3002\u8BF7\u786E\u8BA4\u662F\u5426\u4E3A\u540C\u4E00\u5C97\u4F4D\u6216\u4F20\u5165 job_key / external_job_id / source_url\u3002`,
          candidates: sameName
        });
      }
    }
    const previousStage = jobs[existingIdx]?.stage;
    let status2;
    let savedJob;
    let dp;
    if (existingIdx >= 0) {
      const prev = jobs[existingIdx];
      const observed = input.verified_at || input.source_date;
      const stale = Boolean(observed && prev.verified_at && observed < prev.verified_at);
      const keep = input.verification_failed || stale;
      const changed = input.location?.trim() && prev.location !== input.location.trim();
      savedJob = {
        ...prev,
        company: keep ? prev.company : company || prev.company,
        batch: keep ? prev.batch : batch || prev.batch,
        role: keep ? prev.role : role || prev.role,
        location: keep ? prev.location : input.location?.trim() || prev.location,
        source_url: keep ? prev.source_url : input.source_url?.trim() || prev.source_url,
        employment: keep ? prev.employment : input.employment ?? prev.employment,
        cities: keep ? prev.cities : input.cities ?? (changed ? void 0 : prev.cities),
        excluded_cities: keep ? prev.excluded_cities : input.excluded_cities ?? (changed ? void 0 : prev.excluded_cities),
        verified_at: keep ? prev.verified_at : input.verified_at?.trim() || prev.verified_at,
        availability: keep ? prev.availability : input.availability ?? prev.availability,
        assessment: input.preserve_manual ? prev.assessment || input.assessment?.trim() || "" : input.assessment?.trim() ?? prev.assessment,
        stage: input.preserve_manual || input.stage === "applied" && STAGE_RANK[prev.stage] >= STAGE_RANK.applied ? prev.stage : input.stage ?? prev.stage,
        followed: input.preserve_manual ? prev.followed : input.followed ?? prev.followed,
        deadline: keep ? prev.deadline : input.preserve_manual ? prev.deadline || input.deadline?.trim() || "" : input.deadline?.trim() ?? prev.deadline,
        follow_up_on: input.preserve_manual ? prev.follow_up_on || input.follow_up_on?.trim() || "" : input.follow_up_on?.trim() ?? prev.follow_up_on,
        next_action: input.preserve_manual ? prev.next_action || input.next_action?.trim() || "" : input.next_action?.trim() ?? prev.next_action
      };
      jobs[existingIdx] = savedJob;
      dp = await workspaceFile(workspaceRoot, dossierPath(workspaceRoot, savedJob.job_key));
      const prevDossier = await exists(dp) ? await readFile6(dp, "utf8") : void 0;
      await atomicWriteFile(dp, buildDossierMarkdown(savedJob, input, prevDossier, prev));
      status2 = "updated";
    } else {
      const jobKey = input.job_key?.trim() || generateJobKey(company, batch, role, extId || normUrl || `${jobs.length}`);
      savedJob = {
        job_key: jobKey,
        company,
        batch,
        role,
        location: input.location?.trim() ?? "",
        employment: input.employment,
        cities: input.cities,
        excluded_cities: input.excluded_cities,
        source_url: input.source_url?.trim() ?? "",
        verified_at: input.verification_failed ? "" : input.verified_at?.trim() ?? "",
        availability: input.verification_failed ? "unknown" : input.availability ?? "unknown",
        assessment: input.assessment?.trim() ?? "",
        stage: input.stage ?? "exploring",
        followed: input.followed ?? false,
        deadline: input.deadline?.trim() ?? "",
        follow_up_on: input.follow_up_on?.trim() ?? "",
        next_action: input.next_action?.trim() ?? ""
      };
      jobs.push(savedJob);
      dp = await workspaceFile(workspaceRoot, dossierPath(workspaceRoot, jobKey));
      if (await exists(dp)) throw new Error(`\u6863\u6848\u5DF2\u5B58\u5728 ${jobKey}`);
      await atomicWriteFile(dp, buildDossierMarkdown(savedJob, input));
      status2 = "created";
    }
    if (input.stage === "applied" && !input.preserve_manual && savedJob.stage === "applied") {
      jobs[jobs.indexOf(savedJob)] = { ...savedJob, stage: previousStage ?? "exploring" };
    }
    await writeJobsUnlocked(workspaceRoot, jobs);
    let applicationId;
    if (input.stage === "applied" && !input.preserve_manual) {
      const appRes = await recordApplicationUnlocked(workspaceRoot, {
        job_key: savedJob.job_key,
        applied_at: input.applied_at,
        note: input.receipt_note
      });
      applicationId = appRes.application_id;
    }
    return stripUndefinedDeep({
      status: status2,
      job: savedJob,
      dossier_path: dp,
      ...applicationId ? { application_id: applicationId } : {}
    });
  });
}
async function updateJobStatus(workspaceRoot, input) {
  return withWorkspaceLock(workspaceRoot, async () => {
    await ensureCareerWorkspace(workspaceRoot);
    const jobs = await readJobs(workspaceRoot);
    const idx = jobs.findIndex((j) => j.job_key === input.job_key);
    if (idx < 0) {
      return { status: "not_found", message: `\u672A\u627E\u5230\u5C97\u4F4D job_key="${input.job_key}"\u3002` };
    }
    const current = jobs[idx];
    if (input.expected) {
      const conflicts = [];
      for (const [key, expectedVal] of Object.entries(input.expected)) {
        const field = key;
        const actualVal = current[field];
        if (String(actualVal) !== String(expectedVal)) {
          conflicts.push({
            field,
            expected: String(expectedVal),
            actual: String(actualVal)
          });
        }
      }
      if (conflicts.length > 0) {
        return { status: "conflict", job: current, conflicts };
      }
    }
    const application = input.stage === "applied" ? await recordApplicationUnlocked(workspaceRoot, { job_key: current.job_key, applied_at: input.applied_at }) : void 0;
    const next = {
      ...current,
      followed: input.toggle_follow ? !current.followed : input.followed ?? current.followed,
      stage: application?.job_stage ?? input.stage ?? current.stage,
      availability: input.availability ?? current.availability,
      assessment: input.assessment !== void 0 ? input.assessment : current.assessment,
      deadline: input.deadline !== void 0 ? input.deadline : current.deadline,
      follow_up_on: input.follow_up_on !== void 0 ? input.follow_up_on : current.follow_up_on,
      next_action: input.next_action !== void 0 ? input.next_action : current.next_action
    };
    jobs[idx] = next;
    await writeJobsUnlocked(workspaceRoot, jobs);
    return { status: "updated", job: next, ...application && { application } };
  });
}
function mapLegacyStage(raw) {
  const s = raw.trim();
  if (!s) return "exploring";
  if (s.includes("offer") || s.includes("\u5F55\u7528") || s.includes("Offer")) return "offer";
  if (s.includes("\u62D2") || s.includes("\u6302") || s.includes("\u672A\u901A\u8FC7") || s.includes("\u6DD8\u6C70")) return "rejected";
  if (s.includes("\u64A4\u56DE") || s.includes("\u653E\u5F03")) return "withdrawn";
  if (s.includes("\u9762")) return "interview";
  if (s.includes("\u5DF2\u6295") || s.includes("\u7B14\u8BD5") || s.includes("\u6D4B\u8BC4") || s.includes("\u6295\u9012\u4E2D")) return "applied";
  if (s.includes("\u51C6\u5907")) return "preparing";
  return "exploring";
}
function mapLegacyAvailability(raw) {
  const s = raw.trim();
  if (s.includes("\u5173\u95ED") || s.includes("\u622A\u6B62") || s.includes("\u7ED3\u675F")) return "closed";
  if (s.includes("\u6295\u9012\u5165\u53E3") || s.includes("\u5F00\u653E") || s.includes("\u70ED\u62DB") || s.includes("\u62DB\u8058\u4E2D")) return "open";
  return "unknown";
}
function formatBatchRuleLine(row) {
  const parts = [];
  const label = [row["\u5C4A\u522B"], row["\u62DB\u8058\u7C7B\u578B"]].filter(Boolean).join("");
  if (row["\u5F00\u653E\u72B6\u6001"]) parts.push(`\u5F00\u653E\u72B6\u6001=${row["\u5F00\u653E\u72B6\u6001"]}`);
  if (row["\u5F00\u59CB\u65E5"]) parts.push(`\u5F00\u59CB=${row["\u5F00\u59CB\u65E5"]}`);
  if (row["\u622A\u6B62\u65E5"]) parts.push(`\u622A\u6B62=${row["\u622A\u6B62\u65E5"]}`);
  if (row["\u5FD7\u613F\u53CA\u8DE8\u6279\u6B21\u89C4\u5219"]) parts.push(`\u89C4\u5219=${row["\u5FD7\u613F\u53CA\u8DE8\u6279\u6B21\u89C4\u5219"]}`);
  if (row["\u5F80\u5E74\u53C2\u8003"]) parts.push(`\u5F80\u5E74\u53C2\u8003=${row["\u5F80\u5E74\u53C2\u8003"]}`);
  if (row["\u5B98\u65B9\u6765\u6E90"]) parts.push(`\u6765\u6E90=${row["\u5B98\u65B9\u6765\u6E90"]}`);
  if (parts.length === 0) return "";
  return `- \u6279\u6B21\u300C${label || "\u901A\u7528"}\u300D\uFF1A${parts.join("\uFF1B")}`;
}
async function importLegacyJobsCsv(workspaceRoot, csvPath) {
  const absCsvPath = resolve2(csvPath);
  const raw = await readFile6(absCsvPath, "utf8");
  const rows = parseCsvObjects(raw);
  const csvDir = dirname4(absCsvPath);
  const batchCsvPath = join5(csvDir, "\u6279\u6B21.csv");
  const batchRows = await exists(batchCsvPath) ? parseCsvObjects(await readFile6(batchCsvPath, "utf8")) : [];
  let imported = 0;
  let updated = 0;
  let skipped_duplicates = 0;
  let batch_rules_merged = 0;
  for (const row of rows) {
    const company = (row["\u4F01\u4E1A"] ?? row.company ?? "").trim();
    const role = (row["\u5C97\u4F4D"] ?? row.role ?? "").trim();
    if (!company || !role) continue;
    const batch = (row["\u6279\u6B21"] ?? row.batch ?? "").trim();
    const department = (row["\u90E8\u95E8\u6216\u56E2\u961F"] ?? row.department ?? "").trim();
    const extId = (row["\u804C\u4F4DID"] ?? row.external_job_id ?? "").trim();
    const location = (row["\u5DE5\u4F5C\u5730"] ?? row.location ?? "").trim();
    const sourceUrl = (row["\u5C97\u4F4D\u94FE\u63A5"] ?? row.source_url ?? "").trim();
    const verifiedAt = (row["\u6838\u5BF9\u65E5\u671F"] ?? row.verified_at ?? "").trim();
    const sourceDate = (row["\u6765\u6E90\u65E5\u671F"] ?? "").trim();
    const deadline = (row["\u622A\u6B62\u65E5"] ?? row.deadline ?? "").trim();
    const followUpOn = (row["\u8DDF\u8FDB\u65E5"] ?? row.follow_up_on ?? "").trim();
    const nextAction = (row["\u4E0B\u4E00\u6B65"] ?? row.next_action ?? "").trim();
    const appliedAt = (row["\u6295\u9012\u65E5\u671F"] ?? row.applied_at ?? "").trim();
    const stageRaw = (row["\u6295\u9012\u8FDB\u5EA6"] ?? row.stage ?? "").trim();
    const stage = mapLegacyStage(stageRaw);
    const availability = mapLegacyAvailability(row["\u5F53\u524D\u72B6\u6001"] ?? row.availability ?? "");
    const assessment = (row["\u5339\u914D\u70B9\u4E0E\u7F3A\u53E3"] ?? row.assessment ?? "").trim();
    const receipt = (row["\u56DE\u6267\u6216\u53CD\u9988"] ?? "").trim();
    const channel = (row["\u9996\u9009\u6295\u9012\u65B9\u5F0F"] ?? "").trim();
    const channelSource = (row["\u6E20\u9053\u51FA\u5904"] ?? row.channel_source ?? "").trim();
    const referralEntry = (row["\u56E2\u961F\u516C\u5F00\u90AE\u7BB1\u6216\u5185\u63A8\u5165\u53E3"] ?? row.referral_entry ?? "").trim();
    const relJd = (row["\u5386\u53F2JD"] ?? "").trim();
    const resumeField = (row["\u7B80\u5386\u4E0E\u4F5C\u54C1"] ?? "").trim();
    let jdText;
    if (relJd) {
      const candidatePath = resolve2(csvDir, relJd);
      if (await exists(candidatePath)) {
        jdText = await readFile6(candidatePath, "utf8");
      }
    }
    const ruleParts = [];
    if (row["\u6BD5\u4E1A\u53CA\u4E13\u4E1A\u8981\u6C42"]) ruleParts.push(`- \u6BD5\u4E1A\u53CA\u4E13\u4E1A\u8981\u6C42\uFF1A${row["\u6BD5\u4E1A\u53CA\u4E13\u4E1A\u8981\u6C42"]}`);
    if (row["\u5230\u5C97\u4E0E\u51FA\u52E4"]) ruleParts.push(`- \u5230\u5C97\u4E0E\u51FA\u52E4\uFF1A${row["\u5230\u5C97\u4E0E\u51FA\u52E4"]}`);
    if (row["\u8F6C\u6B63\u6761\u4EF6"]) ruleParts.push(`- \u8F6C\u6B63\u6761\u4EF6\uFF1A${row["\u8F6C\u6B63\u6761\u4EF6"]}`);
    if (row["\u6807\u9898\u9644\u4EF6\u53CA\u6295\u9012\u987A\u5E8F"]) ruleParts.push(`- \u6807\u9898\u9644\u4EF6\u53CA\u6295\u9012\u987A\u5E8F\uFF1A${row["\u6807\u9898\u9644\u4EF6\u53CA\u6295\u9012\u987A\u5E8F"]}`);
    const matchingBatchLines = batchRows.filter((b) => (b["\u4F01\u4E1A"] ?? "").trim() === company).filter((b) => {
      const year = (b["\u5C4A\u522B"] ?? "").trim();
      return !year || year === "\u5F85\u6838\u5B9E" || !batch || batch.includes(year);
    }).map(formatBatchRuleLine).filter(Boolean);
    if (matchingBatchLines.length > 0) {
      ruleParts.push(...matchingBatchLines);
      batch_rules_merged += matchingBatchLines.length;
    }
    const res = await upsertJob(workspaceRoot, {
      company,
      batch,
      department,
      role,
      location,
      source_url: sourceUrl,
      external_job_id: extId,
      verified_at: verifiedAt,
      availability,
      assessment,
      stage,
      deadline,
      follow_up_on: followUpOn,
      next_action: nextAction,
      channel,
      channel_source: channelSource,
      referral_entry: referralEntry,
      applied_at: appliedAt,
      jd_text: jdText,
      source_date: sourceDate || verifiedAt || void 0,
      rules: ruleParts.length > 0 ? ruleParts.join("\n") : void 0,
      historical_resume_note: stage !== "exploring" && stage !== "preparing" && !resumeField ? "\u672A\u77E5\uFF08\u5BFC\u5165\u8BB0\u5F55\u672A\u9644\u5386\u53F2\u63D0\u4EA4\u7248\u7B80\u5386\uFF0C\u4E0D\u53EF\u7528\u5F53\u524D\u8349\u7A3F\u8865\u9020\uFF09" : resumeField || void 0,
      receipt_note: receipt || void 0,
      preserve_manual: true
    });
    if (res.status === "created") imported++;
    else if (res.status === "updated") updated++;
    else skipped_duplicates++;
  }
  return { imported, updated, skipped_duplicates, total_rows: rows.length, batch_rules_merged };
}

// src/core/commands.ts
var VALID_STAGES2 = /* @__PURE__ */ new Set([
  "exploring",
  "preparing",
  "applied",
  "interview",
  "offer",
  "rejected",
  "withdrawn"
]);
async function executeCareerCommand(workspaceRoot, rawInput) {
  const parts = rawInput.trim().split(/\s+/).filter(Boolean);
  const sub = parts[0];
  if (!sub) {
    return {
      kind: "error",
      text: "Usage: /career <toggle-follow|mark-applied|update-status|import-csv> <args>"
    };
  }
  try {
    workspaceRoot = await resolveCareerWorkspace(workspaceRoot, sub === "workspace" || sub === "import-csv");
    switch (sub) {
      case "review": {
        const [, fingerprint, verdict, ...note] = parts;
        if (verdict !== "accurate" && verdict !== "rewrite") throw new Error("\u590D\u6838\u7ED3\u8BBA\u65E0\u6548");
        await reviewImpact(workspaceRoot, { fingerprint, verdict, reason: note.join(" ") });
        return { kind: "success", text: "\u5DF2\u590D\u6838" };
      }
      case "workspace":
        return { kind: "success", text: JSON.stringify(await workbench(workspaceRoot)) };
      case "applications":
        return { kind: "success", text: JSON.stringify(await listJobApplications(workspaceRoot, parts[1])) };
      case "toggle-follow": {
        const jobKey = parts[1];
        if (!jobKey) return { kind: "error", text: "Missing job_key for toggle-follow." };
        const res = await updateJobStatus(workspaceRoot, { job_key: jobKey, toggle_follow: true });
        if (res.status !== "updated") {
          return {
            kind: "error",
            text: res.status === "not_found" ? res.message : "Status conflict detected."
          };
        }
        return {
          kind: "success",
          text: `${res.job.job_key}: followed=${String(res.job.followed)}`
        };
      }
      case "mark-applied": {
        const jobKey = parts[1];
        if (!jobKey) return { kind: "error", text: "Missing job_key for mark-applied." };
        const appliedAt = parts[2];
        const res = await recordApplication(workspaceRoot, {
          job_key: jobKey,
          applied_at: appliedAt
        });
        return {
          kind: "success",
          text: `${jobKey}: ${res.status} application ${res.application_id} (stage=${res.job_stage})`
        };
      }
      case "update-status": {
        const jobKey = parts[1];
        const stageRaw = parts[2];
        if (!jobKey || !stageRaw || !VALID_STAGES2.has(stageRaw)) {
          return {
            kind: "error",
            text: "Usage: /career update-status <job_key> <exploring|preparing|applied|interview|offer|rejected|withdrawn>"
          };
        }
        if (stageRaw === "applied") {
          const app = await recordApplication(workspaceRoot, { job_key: jobKey });
          return {
            kind: "success",
            text: `${jobKey}: ${app.status} application ${app.application_id} (stage=${app.job_stage})`
          };
        }
        const res = await updateJobStatus(workspaceRoot, { job_key: jobKey, stage: stageRaw });
        if (res.status !== "updated") {
          return {
            kind: "error",
            text: res.status === "not_found" ? res.message : "Status conflict detected."
          };
        }
        return {
          kind: "success",
          text: `${res.job.job_key}: stage=${res.job.stage}`
        };
      }
      case "import-csv": {
        const csvPath = rawInput.trim().slice("import-csv".length).trim();
        if (!csvPath) return { kind: "error", text: "Missing CSV path for import-csv." };
        const res = await importLegacyJobsCsv(workspaceRoot, csvPath);
        return {
          kind: "success",
          text: `Imported ${res.imported}, updated ${res.updated}, skipped ${res.skipped_duplicates} (total ${res.total_rows}, batch rules ${res.batch_rules_merged}).`
        };
      }
      default:
        return {
          kind: "error",
          text: `Unknown /career subcommand: ${sub}`
        };
    }
  } catch (error) {
    return {
      kind: "error",
      text: error instanceof Error ? error.message : String(error)
    };
  }
}

// src/dsh/host/workspace.ts
import { resolve as resolve3 } from "node:path";
function resolveSessionWorkspaceRoot(ctx) {
  const fromHost = ctx && "host" in ctx ? ctx.host?.cwd : void 0;
  const fromAgent = ctx?.agent?.cwd ?? ctx?.agent?.session?.meta?.cwd ?? ctx?.agent?.session?.cwd;
  return resolve3(fromHost || fromAgent || process.cwd());
}

// src/dsh/host/commands.ts
function registerCareerCommands(ctx) {
  return ctx.commands.register({
    name: "career",
    description: "Direct career board mutations (no model turn): toggle-follow, mark-applied, update-status, import-csv",
    input: { hint: "<toggle-follow|mark-applied|update-status|import-csv> <args>" },
    handler: ({ agent, rawInput }) => {
      const workspaceRoot = resolveSessionWorkspaceRoot({ agent });
      return executeCareerCommand(workspaceRoot, rawInput);
    }
  });
}

// src/dsh/host/skill-provider.ts
import { readFile as readFile7 } from "node:fs/promises";
import { dirname as dirname5, join as join6, sep as sep2 } from "node:path";
import { fileURLToPath } from "node:url";
import { parseDocument as parseDocument3 } from "yaml";
var PROVIDER_NAME = "career-compass";
var SKILL_NAME = "career";
var BUNDLED_RANK = 100;
function parseSkillMarkdown(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    return {
      description: "Career exploration, campus recruitment tracking, evidence-linked resume tailoring, and interview preparation.",
      content: raw.trim()
    };
  }
  const frontmatter = parseDocument3(match[1]).toJSON();
  const description = frontmatter && typeof frontmatter.description === "string" && frontmatter.description.trim() ? frontmatter.description.trim() : "Career exploration, campus recruitment tracking, evidence-linked resume tailoring, and interview preparation.";
  return { description, content: match[2].trim() };
}
function resolveBundledSkillDir() {
  if (typeof import.meta.url === "string" && import.meta.url.startsWith("file:")) {
    const here = dirname5(fileURLToPath(import.meta.url));
    if (here.includes(`${sep2}src${sep2}dsh${sep2}host`)) {
      return join6(here, "..", "..", "..", "skills", SKILL_NAME);
    }
    return join6(here, "..", "skills", SKILL_NAME);
  }
  return join6(process.cwd(), "skills", SKILL_NAME);
}
function registerCareerSkillProvider(ctx, skillDir = resolveBundledSkillDir()) {
  const skillFilePath = join6(skillDir, "SKILL.md");
  const resourceBasePath = skillDir.split(sep2).join("/");
  return ctx.skills.registerProvider((control) => ({
    name: PROVIDER_NAME,
    async list(options) {
      try {
        const raw = await readFile7(skillFilePath, { encoding: "utf8", signal: options.signal });
        const parsed = parseSkillMarkdown(raw);
        const candidate = {
          name: SKILL_NAME,
          description: parsed.description,
          invocation: { modelInvocable: true, userInvocable: true },
          provider: PROVIDER_NAME,
          source: "bundled",
          rank: BUNDLED_RANK,
          resourceBase: { kind: "directory", path: resourceBasePath },
          locator: skillFilePath
        };
        return { candidates: [candidate], complete: true };
      } catch (error) {
        if (options.signal?.aborted) throw error;
        ctx.logger?.warn?.(`[career-compass] failed to list bundled skill: ${String(error)}`);
        return { candidates: [], complete: false };
      }
    },
    async get(candidate, options) {
      try {
        const raw = await readFile7(candidate.locator, { encoding: "utf8", signal: options.signal });
        const parsed = parseSkillMarkdown(raw);
        return {
          name: candidate.name,
          description: parsed.description,
          invocation: candidate.invocation,
          provider: candidate.provider,
          source: candidate.source,
          resourceBase: candidate.resourceBase,
          content: parsed.content
        };
      } catch (error) {
        if (options.signal?.aborted) throw error;
        control.invalidate();
        return void 0;
      }
    }
  }));
}

// src/core/migrate.ts
import { join as join7 } from "node:path";
import { readFile as readFile8 } from "node:fs/promises";
async function migrate(root, options = {}) {
  root = await resolveCareerWorkspace(root);
  const run = async () => {
    const before = await inspectWorkspace(root, { audit: true });
    const check = checkResult(before);
    const actions = [];
    const writes = [];
    if (before.legacyConstraint) {
      const { version, records, reviews, legacyConstraint } = before;
      actions.push({ action: "confirmed_search_scope", path: "career/knowledge.yml" });
      writes.push(() => saveLibrary(root, { version, records: [...records, legacyConstraint], reviews }));
    }
    for (const job of before.jobs) {
      const path = `career/jobs/dossiers/${job.job_key}.md`;
      const file = await workspaceFile(root, path);
      const old = await readOptional(file);
      if (!old) continue;
      const next = separateHistory(old);
      if (old === next) continue;
      actions.push({ action: "archive_header", path });
      writes.push(async () => {
        if (await readFile8(file, "utf8") !== old) throw new Error(`\u6863\u6848\u5DF2\u53D8\u5316 ${path}`);
        await atomicWriteFile(file, next);
      });
    }
    for (const { legacy, manifest, dir } of check.ok ? await listArchives(root) : []) {
      if (!legacy) continue;
      actions.push({ action: "manifest", path: `career/applications/${manifest.application_id}/manifest.yml` });
      writes.push(async () => {
        if (await readOptional(join7(dir, "manifest.yml")) !== void 0) throw new Error("\u6E05\u5355\u5DF2\u53D8\u5316");
        await saveManifest(dir, manifest);
      });
    }
    if (options.capture_resumes === true) {
      for (const m of before.materials) {
        if (m.kind !== "resume" || m.application || m.source || !m.path.endsWith(".resume.yml")) continue;
        actions.push({ action: "capture", path: m.path });
        writes.push(() => captureResume(root, m.id, m.job));
      }
    }
    if (options.apply !== true || !check.ok) return { applied: false, actions, ...check };
    for (const write of writes) await write();
    return { applied: true, actions, ...checkResult(await inspectWorkspace(root, { audit: true })) };
  };
  return options.apply === true ? withWorkspaceLock(root, run) : run();
}

// src/core/tool-specs.ts
var text = (description) => ({ type: "string", ...description && { description } });
var flag = (description) => ({ type: "boolean", description });
var choice = (values) => ({ type: "string", enum: values });
var array = (items) => ({ type: "array", items });
var object = (properties, required = []) => ({ type: "object", properties, required, additionalProperties: false });
var strings = array(text());
var pin = object({ id: text(), revision: { type: "integer" } }, ["id", "revision"]);
var sources = array(object({ id: text("\u7ECF\u5386 ID"), quote: text("\u539F\u6587\u6458\u5F55") }, ["id", "quote"]));
var scope = { task: choice(tasks), job: text("\u5C97\u4F4D\u952E"), employment: choice(["internship", "full_time"]) };
var status = {
  job_key: text("\u5C97\u4F4D\u952E"),
  followed: flag("\u5173\u6CE8"),
  stage: choice(Object.keys(STAGE_RANK)),
  availability: choice(["unknown", "open", "closed"]),
  assessment: text("\u5339\u914D\u5224\u65AD"),
  deadline: text("\u622A\u6B62\u65E5\u671F"),
  follow_up_on: text("\u8DDF\u8FDB\u65E5\u671F"),
  next_action: text("\u4E0B\u4E00\u6B65"),
  applied_at: text("\u5B9E\u9645\u6295\u9012\u65E5\u671F")
};
var knowledge = object({
  id: text("\u7A33\u5B9A\u6807\u8BC6"),
  kind: choice(kinds),
  status: choice(statuses),
  author: choice(authors),
  expected_revision: { type: "integer", description: "\u65B0\u589E\u4F20 0\uFF0C\u4FEE\u8BA2\u4F20\u539F\u7248\u672C" },
  text: text(),
  valid_from: text("YYYY-MM-DD"),
  valid_until: text("YYYY-MM-DD"),
  scope: object(scope),
  slot: text("\u540C\u4E00\u53D6\u503C\u4F4D\u7F6E\uFF0C\u4F8B\u5982 search.cities"),
  cities: strings,
  reason: text("\u5BA1\u6838\u7406\u7531"),
  limits: strings,
  tags: strings,
  origin: text("\u6765\u6E90\u8BF4\u660E\u6216\u8DEF\u5F84"),
  sources,
  supports: array(pin)
}, ["id", "kind", "status", "author", "expected_revision", "text"]);
function validate(field, value, path) {
  if (field.type === "array" && Array.isArray(value)) {
    if (field.items) value.forEach((item, i) => validate(field.items, item, `${path}[${i}]`));
    return;
  }
  if (field.type === "object" && value && typeof value === "object" && !Array.isArray(value)) {
    for (const name2 of field.required ?? []) {
      if (!Object.hasOwn(value, name2)) throw new Error(`\u7F3A\u5C11\u53C2\u6570 ${path}.${name2}`);
    }
    if (field.properties) {
      for (const [key, item] of Object.entries(value)) {
        if (!Object.hasOwn(field.properties, key)) throw new Error(`\u672A\u77E5\u53C2\u6570 ${path}.${key}`);
        validate(field.properties[key], item, `${path}.${key}`);
      }
    }
    return;
  }
  if (field.type === "integer" ? Number.isInteger(value) : typeof value === field.type && value !== null && !Array.isArray(value) && (!field.enum || field.enum.includes(String(value)))) return;
  throw new Error(`\u53C2\u6570\u65E0\u6548 ${path}`);
}
function tool(name2, description, schema, run) {
  const dshParameters = Object.fromEntries(Object.entries(schema.properties).map(([key, field]) => [key, { ...field, ...schema.required?.includes(key) && { required: true } }]));
  return {
    name: name2,
    description,
    inputSchema: schema,
    dshParameters,
    async execute(root, args) {
      validate(schema, args, name2);
      const workspace = await resolveCareerWorkspace(root, name2 === "career_upsert_job" || name2 === "career_revise");
      return stripUndefinedDeep(await run(workspace, args));
    }
  };
}
var CORE_TOOL_SPECS = [
  tool("career_upsert_job", "\u4FDD\u5B58\u5C97\u4F4D\u5F53\u524D\u503C\u548C\u8C03\u67E5\u8BB0\u5F55\u3002JD \u539F\u6587\u987B\u660E\u786E\u6807\u8BB0 original\u3002\u590D\u67E5\u5931\u8D25\u65F6\u4FDD\u7559\u5DF2\u6838\u5B9E\u8D44\u6599\u3002", object({
    ...status,
    company: text(),
    role: text(),
    batch: text(),
    location: text("\u5730\u70B9\u539F\u6587"),
    cities: strings,
    employment: scope.employment,
    excluded_cities: strings,
    department: text(),
    source_url: text(),
    external_job_id: text(),
    verified_at: text("\u6700\u8FD1\u6210\u529F\u6838\u9A8C\u65E5\u671F"),
    channel: text(),
    channel_source: text(),
    referral_entry: text(),
    jd_text: text(),
    jd_kind: choice(["original", "summary", "unknown"]),
    rules: text(),
    deduction: text("\u5DE5\u4F5C\u63A8\u6F14"),
    comparison: text(),
    source_date: text(),
    verification_failed: flag("\u672A\u80FD\u6838\u5B9E"),
    failure_note: text(),
    receipt_note: text(),
    allow_duplicate: flag("\u660E\u786E\u4E3A\u4E0D\u540C\u5C97\u4F4D")
  }, ["company", "role"]), upsertJob),
  tool(
    "career_update_status",
    "\u66F4\u65B0\u5173\u6CE8\u3001\u8FDB\u5EA6\u548C\u8DDF\u8FDB\u3002\u672C\u4EBA\u786E\u8BA4\u5DF2\u6295\u65F6 stage=applied \u6216 mark_applied=true\u3002",
    object({
      ...status,
      mark_applied: flag("\u672C\u4EBA\u786E\u8BA4\u5DF2\u6295"),
      expected: { type: "object" }
    }, ["job_key"]),
    async (root, input) => {
      const result = await updateJobStatus(root, input.mark_applied ? { ...input, stage: "applied" } : input);
      if (result.status !== "updated" || !result.application) return result;
      const { application, ...status2 } = result;
      return { application, status: status2 };
    }
  ),
  tool("career_validate_resume", "\u6838\u5BF9\u65E0\u9009\u6750\u6E90\u7A3F\u7684\u73B0\u5F79\u7B80\u5386\u3001\u7ECF\u5386\u6458\u5F55\u53CA\u4E8B\u5B9E\u7248\u672C\uFF1B\u6709\u6E90\u7A3F\u7684\u4F7F\u7528 career_material\u3002", object({
    job_key: text(),
    resume_path: text(),
    replace_mappings: flag("\u5B8C\u6574\u66FF\u6362\u65E7\u6620\u5C04"),
    claims: array(object({
      text: text(),
      itemName: text(),
      sectionId: text(),
      sources,
      supports: array(pin),
      expression: pin,
      reason: text()
    }, ["text", "sources"])),
    excluded: array(object({ text: text(), reason: text() }, ["text", "reason"]))
  }, ["job_key"]), validateResumeAndWriteEvidence),
  tool("career_record_application", "\u672C\u4EBA\u786E\u8BA4\u5DF2\u6295\u540E\u51BB\u7ED3\u5FEB\u7167\u3002\u9644\u4EF6\u4E0E\u7F51\u9875\u5206\u522B\u6807\u660E\u8BC1\u636E\u7A0B\u5EA6\uFF0C\u540C\u4E00\u6B21\u8865\u4EF6\u53EA\u8FFD\u52A0\u3002", object({
    job_key: text(),
    application_id: text(),
    applied_at: text(),
    resume_path: text(),
    is_submitted_artifact: flag("\u4EC5\u6307\u660E\u786E\u63D0\u4EA4\u7684 YAML"),
    pdf_path: text(),
    pdf_state: choice(["submitted", "draft", "unconfirmed"]),
    web_form_path: text("\u5DF2\u8BB0\u5F55\u7684\u7F51\u9875\u6587\u672C"),
    web_form_state: choice(["draft", "read_back", "submitted", "unconfirmed"]),
    web_form_coverage: choice(["partial", "complete", "unknown"]),
    receipt_path: text(),
    rules_path: text(),
    channel: text(),
    cities: strings,
    note: text(),
    reapply: flag("\u672C\u4EBA\u660E\u786E\u518D\u6B21\u6295\u9012")
  }, ["job_key"]), recordApplication),
  tool("career_context", "\u6309\u4EFB\u52A1\u8BFB\u53D6\u5F53\u524D\u7EA6\u675F\u3001\u9009\u6750\u3001\u6765\u6E90\u548C\u5F85\u6838\u9879\u3002\u9762\u8BD5\u987B\u6307\u5B9A application\u3002", object({
    ...scope,
    application: text(),
    query: text("\u7ECF\u5386\u6216\u53C2\u8003\u8D44\u6599\u5173\u952E\u8BCD"),
    date: text("\u9002\u7528\u65E5 YYYY-MM-DD")
  }, ["task"]), careerContext),
  tool(
    "career_check",
    "\u53EA\u8BFB\u6838\u5BF9\u5C97\u4F4D\u3001\u6750\u6599\u3001\u8BC1\u636E\u3001\u7248\u672C\u3001\u9644\u4EF6\u6458\u8981\u548C\u5F85\u590D\u6838\u9879\u3002",
    object({}),
    async (root) => checkResult(await inspectWorkspace(root, { audit: true }))
  ),
  tool("career_migrate", "\u9884\u6F14\u65E7\u8D44\u6599\u8F6C\u6362\u3002apply=true \u624D\u5199\u5165\uFF0Ccapture_resumes \u53EF\u9010\u7A3F\u65E0\u635F\u63D0\u53D6\u9009\u6750\u6E90\u7A3F\u3002", object({
    apply: flag("\u6267\u884C\u8F6C\u6362"),
    capture_resumes: flag("\u8F6C\u4E3A\u9009\u6750\u6E90\u7A3F")
  }), migrate),
  tool("career_revise", "\u6309\u539F\u7248\u672C\u4FEE\u8BA2\u4E8B\u5B9E\u3001\u8868\u8FBE\u3001\u7EA6\u675F\u548C\u5224\u65AD\uFF0C\u5217\u51FA\u53D7\u5F71\u54CD\u6750\u6599\u3002\u9650\u5B9A\u8303\u56F4\u53E6\u5EFA\u6807\u8BC6\u3002", object({
    records: array(knowledge)
  }, ["records"]), async (root, args) => {
    const records = await reviseKnowledge(root, args.records);
    const data = await inspectWorkspace(root);
    return { records, affected: [...new Set(records.map((r) => r.id))].flatMap((id) => impacts(data, id)) };
  }),
  tool(
    "career_impact",
    "\u6309\u7A33\u5B9A\u6807\u8BC6\u8FFD\u8E2A\u76F4\u63A5\u4F9D\u8D56\u3001\u5019\u9009\u5F15\u6587\u548C\u5386\u53F2\u5FEB\u7167\u3002",
    object({ id: text() }, ["id"]),
    async (root, { id }) => {
      const data = await inspectWorkspace(root);
      return { revisions: data.records.filter((r) => r.id === id), affected: impacts(data, id) };
    }
  ),
  tool("career_review", "\u8BB0\u5F55\u672C\u6B21\u5F71\u54CD\u590D\u6838\u7ED3\u8BBA\uFF0C\u53EF\u9644\u7406\u7531\uFF1B\u6750\u6599\u6216\u4E8B\u5B9E\u53D8\u5316\u540E\u91CD\u65B0\u6838\u5BF9\u3002", object({
    fingerprint: text(),
    verdict: choice(["accurate", "rewrite"]),
    reason: text()
  }, ["fingerprint", "verdict"]), reviewImpact),
  tool("career_material", "\u4ECE\u73B0\u5F79\u7B80\u5386\u63D0\u53D6\u9009\u6750\u6E90\u7A3F\uFF0C\u9884\u89C8\u6216\u751F\u6210\u7B80\u5386\u3001\u7F51\u7533\u5B57\u6BB5\u53CA\u8BC1\u636E\u3002", object({
    action: choice(["capture", "preview", "render"]),
    kind: choice(["resume", "form"]),
    id: text(),
    job_key: text()
  }, ["action", "kind", "id"]), materialCommand)
];

// src/dsh/host/tools.ts
function registerCareerTools(ctx) {
  return CORE_TOOL_SPECS.map((spec) => {
    const def = {
      name: spec.name,
      description: spec.description,
      parameters: spec.dshParameters,
      output: {
        schema: { type: "object" },
        render: (_args, value) => [{ type: "text", text: JSON.stringify(value, null, 2) }]
      },
      async execute(args, exec) {
        const workspaceRoot = resolveSessionWorkspaceRoot(exec);
        return spec.execute(workspaceRoot, args);
      }
    };
    return ctx.tools.register(def);
  });
}

// src/dsh/host/index.ts
var name = "career-compass";
var inject = ["tools", "commands", "skills"];
function apply(ctx) {
  const disposers = [
    ...registerCareerTools(ctx),
    registerCareerCommands(ctx),
    registerCareerSkillProvider(ctx)
  ];
  if (typeof ctx.effect === "function") {
    ctx.effect(
      () => () => {
        for (const dispose of disposers) {
          try {
            dispose();
          } catch {
          }
        }
      },
      "career-compass: host registrations"
    );
  }
}
export {
  CORE_TOOL_SPECS,
  JD_LABELS,
  JOBS_CSV_HEADERS,
  STAGE_RANK,
  TERMINAL_STAGES,
  appendApplicationOutcome,
  appendDescription,
  apply,
  atomicMoveDir,
  atomicWriteFile,
  authors,
  buildEvidence,
  captureResume,
  careerContext,
  careerPaths,
  checkResult,
  claimIssues,
  csvObjects,
  currentVersions,
  day,
  deriveEvidencePath,
  dimensions,
  discovery,
  dossierField,
  dossierSummary,
  ensureCareerWorkspace,
  escapeCsvCell,
  executeCareerCommand,
  exists,
  expandPlan,
  generateJobKey,
  getLatestJobApplication,
  impacts,
  importLegacyJobsCsv,
  inject,
  inspectWorkspace,
  jobCities,
  jobFromCsvRow,
  jobToCsvRow,
  kinds,
  listEntries,
  listJobApplications,
  localTodayIso,
  locationOptions,
  matchesScope,
  materialCommand,
  materialPaths,
  materialScope,
  metadataDrift,
  migrate,
  name,
  normalizeCity,
  normalizeJobUrl,
  normalizeWhitespace,
  parseCsvObjects,
  parseCsvRows,
  parseOutcomeSummary,
  parsePlan,
  pinIssues,
  pinned,
  planDigest,
  readDescription,
  readJobs,
  readLibrary,
  readOptional,
  recordApplication,
  recordApplicationUnlocked,
  registerCareerSkillProvider,
  renderMaterial,
  requireId,
  resolveBundledSkillDir,
  resolveCareerWorkspace,
  resolveCurrent,
  resolveKnowledge,
  resolveSessionWorkspaceRoot,
  resolveWithinWorkspace,
  reviewImpact,
  reviseKnowledge,
  sanitizeSlug,
  saveLibrary,
  separateHistory,
  serializeCsvObjects,
  sha256Hex,
  snapshotDescription,
  statuses,
  stripUndefinedDeep,
  tasks,
  updateJobStatus,
  updateRules,
  upsertJob,
  validateResumeAndWriteEvidence,
  validateScope,
  withWorkspaceLock,
  workspaceFile,
  writeJobsUnlocked
};
//# sourceMappingURL=index.js.map
