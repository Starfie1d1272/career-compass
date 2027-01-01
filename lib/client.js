window.__ModuleLoader__.load({ id: "career-compass", factory: (require) => {
var module = { exports: {} }; var exports = module.exports;
"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __export = (target, all2) => {
  for (var name2 in all2)
    __defProp(target, name2, { get: all2[name2], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// node_modules/.pnpm/extend@3.0.2/node_modules/extend/index.js
var require_extend = __commonJS({
  "node_modules/.pnpm/extend@3.0.2/node_modules/extend/index.js"(exports, module2) {
    "use strict";
    var hasOwn = Object.prototype.hasOwnProperty;
    var toStr = Object.prototype.toString;
    var defineProperty2 = Object.defineProperty;
    var gOPD = Object.getOwnPropertyDescriptor;
    var isArray = function isArray2(arr) {
      if (typeof Array.isArray === "function") {
        return Array.isArray(arr);
      }
      return toStr.call(arr) === "[object Array]";
    };
    var isPlainObject2 = function isPlainObject3(obj) {
      if (!obj || toStr.call(obj) !== "[object Object]") {
        return false;
      }
      var hasOwnConstructor = hasOwn.call(obj, "constructor");
      var hasIsPrototypeOf = obj.constructor && obj.constructor.prototype && hasOwn.call(obj.constructor.prototype, "isPrototypeOf");
      if (obj.constructor && !hasOwnConstructor && !hasIsPrototypeOf) {
        return false;
      }
      var key;
      for (key in obj) {
      }
      return typeof key === "undefined" || hasOwn.call(obj, key);
    };
    var setProperty = function setProperty2(target, options) {
      if (defineProperty2 && options.name === "__proto__") {
        defineProperty2(target, options.name, {
          enumerable: true,
          configurable: true,
          value: options.newValue,
          writable: true
        });
      } else {
        target[options.name] = options.newValue;
      }
    };
    var getProperty = function getProperty2(obj, name2) {
      if (name2 === "__proto__") {
        if (!hasOwn.call(obj, name2)) {
          return void 0;
        } else if (gOPD) {
          return gOPD(obj, name2).value;
        }
      }
      return obj[name2];
    };
    module2.exports = function extend2() {
      var options, name2, src, copy, copyIsArray, clone;
      var target = arguments[0];
      var i = 1;
      var length = arguments.length;
      var deep = false;
      if (typeof target === "boolean") {
        deep = target;
        target = arguments[1] || {};
        i = 2;
      }
      if (target == null || typeof target !== "object" && typeof target !== "function") {
        target = {};
      }
      for (; i < length; ++i) {
        options = arguments[i];
        if (options != null) {
          for (name2 in options) {
            src = getProperty(target, name2);
            copy = getProperty(options, name2);
            if (target !== copy) {
              if (deep && copy && (isPlainObject2(copy) || (copyIsArray = isArray(copy)))) {
                if (copyIsArray) {
                  copyIsArray = false;
                  clone = src && isArray(src) ? src : [];
                } else {
                  clone = src && isPlainObject2(src) ? src : {};
                }
                setProperty(target, { name: name2, newValue: extend2(deep, clone, copy) });
              } else if (typeof copy !== "undefined") {
                setProperty(target, { name: name2, newValue: copy });
              }
            }
          }
        }
      }
      return target;
    };
  }
});

// src/dsh/client/index.ts
var index_exports = {};
__export(index_exports, {
  ARCHIVED_RESUME_TAB_ID: () => ARCHIVED_RESUME_TAB_ID,
  ARCHIVED_RESUME_TAB_KIND: () => ARCHIVED_RESUME_TAB_KIND,
  CAREER_PANEL_ID: () => CAREER_PANEL_ID,
  CareerMainPage: () => CareerMainPage,
  CareerNavIcon: () => CareerNavIcon,
  JOBS_TAB_ID: () => JOBS_TAB_ID,
  JOBS_TAB_KIND: () => JOBS_TAB_KIND,
  JobsTab: () => JobsTab,
  RESUME_PREVIEW_ID: () => RESUME_PREVIEW_ID,
  ResumePreview: () => ResumePreview,
  STAGE_LABELS: () => STAGE_LABELS,
  apply: () => apply,
  createDshCareerAdapter: () => createDshCareerAdapter,
  decorateAndSortJobs: () => decorateAndSortJobs,
  deriveEvidenceResourceAddress: () => deriveEvidenceRelPath,
  derivePrimaryAction: () => derivePrimaryAction,
  getLocalTodayIso: () => getLocalTodayIso,
  inject: () => inject,
  sha256HexClient: () => sha256HexClient
});
module.exports = __toCommonJS(index_exports);
var import_react11 = require("react");

// src/ui/JobsBoard.tsx
var import_react = require("react");

// src/core/csv.ts
function parseCsvRows(raw) {
  const text7 = raw.replace(/^\uFEFF/, "");
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;
  for (let i = 0; i < text7.length; i++) {
    const ch = text7[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text7[i + 1] === '"') {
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
      if (text7[i + 1] === "\n") i++;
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

// src/core/dossier.ts
var JD_LABELS = { original: "\u62DB\u8058\u539F\u6587", summary: "\u8981\u70B9\u8F6C\u8FF0", unknown: "\u6765\u6E90\u5F85\u6838" };
function dossierField(markdown, label) {
  const header = markdown.split(/^## (?!基本信息)/m, 1)[0];
  return header.match(new RegExp(`^- ${label}[:\uFF1A][ \\t]*(.+)$`, "m"))?.[1].trim() ?? "";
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
  const content3 = bodies.join("\n").trim();
  const date = content3.match(/^> 来源日期[:：]\s*(\d{4}-\d\d-\d\d)/m)?.[1] ?? "";
  const text7 = content3.replace(/^> 来源日期[:：].*$/gm, "").trim();
  const kind = /归纳|转述|非逐字|摘要|概述/.test(text7.slice(0, 100)) ? "summary" : "unknown";
  return { kind, text: /^待补充/.test(text7) ? "" : text7, date };
}
var ruleHeader = /^## 当批规则与门槛[ \t]*\r?$/gm;
function readDescription(md) {
  const jd = readJobText(md);
  const rules = md.replace(marker, "").split(ruleHeader).slice(1).at(-1)?.split(/^## /m)[0].trim();
  return rules ? { ...jd, rules } : jd;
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
function normalizeCity(s) {
  return s.trim().replace(/市$/, "");
}
function locationOptions(raw) {
  const exclude = [];
  const split = (s) => s.split(/[、，,；;\/|\s]+/).map(normalizeCity).filter(Boolean);
  const included = raw.replace(/(?:不含|不包括|排除|除外|不支持|不在|不考虑)\s*([^）)；;]+)/g, (_, list4) => {
    exclude.push(...split(list4));
    return " ";
  }).replace(/[（()）]|亦含|可选[:：]?/g, " ");
  return { cities: split(included).filter((city) => !exclude.includes(city)), excluded_cities: exclude };
}
function jobCities(job) {
  const parsed = locationOptions(job.location);
  const forbidden = new Set([...job.excluded_cities ?? [], ...parsed.excluded_cities].map(normalizeCity));
  return (job.cities ?? parsed.cities).map(normalizeCity).filter((c) => c && !forbidden.has(c));
}

// src/core/job-types.ts
var TERMINAL_STAGES = /* @__PURE__ */ new Set([
  "offer",
  "rejected",
  "withdrawn"
]);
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

// src/ui/labels.ts
function jobTitle(data, key) {
  const job = data.jobs.find((j) => j.job_key === key);
  return job ? `${job.company} \xB7 ${job.role}` : void 0;
}
function applicationTitle(data, app) {
  return app.title || jobTitle(data, app.job_key) || "\u5386\u53F2\u6295\u9012";
}
function materialSubtitle(data, material) {
  if (material.application) {
    const app = data.applications.find((a) => a.application_id === material.application);
    return [app?.applied_at || "\u65E5\u671F\u5F85\u6838", "\u5386\u53F2\u6295\u9012"].join(" \xB7 ");
  }
  const job = data.jobs.find((j) => j.job_key === material.job);
  return [job?.batch, job?.location].filter(Boolean).join(" \xB7 ") || new Date(material.updatedAt).toLocaleDateString("zh-CN");
}
function experienceTitle(data, id) {
  return data.experiences.find((e) => e.id === id)?.title || "\u7ECF\u5386\u539F\u6587";
}
function recordText(data, id, revision) {
  return data.records.find((r) => r.id === id && r.revision === revision)?.text || "\u8BB0\u5F55\u5F85\u6838";
}
var artifactLabels = {
  jd: "\u5C97\u4F4D\u63CF\u8FF0",
  pdf: "\u7B80\u5386 PDF",
  resume: "\u7B80\u5386\u4E0E\u51FA\u5904",
  web_form: "\u7F51\u7533\u5B57\u6BB5",
  rules: "\u62DB\u8058\u89C4\u5219",
  receipt: "\u6295\u9012\u56DE\u6267"
};
function documentTitle(data, path2) {
  const material = data.materials.find((m) => m.path === path2 || m.mapping === path2 || m.source === path2);
  if (material) return material.title;
  const experience = data.experiences.find((e) => e.path === path2);
  if (experience) return experience.title;
  const app = data.applications.find((a) => path2.startsWith(`career/applications/${a.application_id}/`));
  if (app) {
    const artifact = app.artifacts?.find((a) => path2.endsWith("/" + a.file));
    const name2 = artifact && artifactLabels[artifact.kind];
    return [applicationTitle(data, app), name2 || (path2 === app.outcome_rel_path ? "\u8DDF\u8FDB\u8BB0\u5F55" : "\u6295\u9012\u8D44\u6599")].join(" \xB7 ");
  }
  const job = data.jobs.find((j) => path2 === `career/jobs/dossiers/${j.job_key}.md`);
  if (job) return `${job.company} \xB7 ${job.role}`;
  if (path2 === data.originals.profile) return "\u4E2A\u4EBA\u8D44\u6599";
  if (path2 === data.originals.preferences) return "\u4E2A\u4EBA\u504F\u597D";
  if (path2 === "career/knowledge.yml") return "\u77E5\u8BC6\u5E93";
  if (path2 === "career/jobs/jobs.csv") return "\u5C97\u4F4D\u5217\u8868";
  return path2.split("/").at(-1) || "\u539F\u4EF6";
}
function journalText(text7) {
  return text7.replace(/^(\s*(?:- )?)\[(\d{4}-\d{2}-\d{2})T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z\] /gm, "$1$2 \xB7 ");
}

// src/ui/board-logic.ts
var STAGE_LABELS = {
  exploring: "\u63A2\u7D22\u4E2D",
  preparing: "\u51C6\u5907\u4E2D",
  applied: "\u5DF2\u6295\u9012",
  interview: "\u9762\u8BD5\u4E2D",
  offer: "Offer",
  rejected: "\u672A\u901A\u8FC7",
  withdrawn: "\u5DF2\u64A4\u56DE"
};
var AVAILABILITY_LABELS = {
  open: "\u5F00\u653E\u4E2D",
  closed: "\u5DF2\u5173\u95ED",
  unknown: "\u5F85\u6838\u5B9E"
};
function parseIsoDay(value) {
  const m = value.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return null;
  return Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
}
function getLocalTodayIso(now = /* @__PURE__ */ new Date()) {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
function derivePrimaryAction(job) {
  if (TERMINAL_STAGES.has(job.stage)) {
    return { kind: "view_progress", label: "\u67E5\u770B\u590D\u76D8" };
  }
  if (job.stage === "applied" || job.stage === "interview") {
    return { kind: "mock_interview", label: "\u6A21\u62DF\u9762\u8BD5" };
  }
  if (job.availability === "closed") {
    return { kind: "view_progress", label: "\u67E5\u770B\u8BE6\u60C5" };
  }
  if (job.stage === "preparing") {
    return { kind: "mark_applied", label: "\u6807\u8BB0\u5DF2\u6295" };
  }
  return { kind: "tailor_resume", label: "\u5B9A\u5236\u7B80\u5386" };
}
function decorateAndSortJobs(jobs, todayIso = getLocalTodayIso(), sortMode = "priority") {
  const todayMs = parseIsoDay(todayIso) ?? Date.UTC(2026, 0, 1);
  const sevenDaysMs = todayMs + 7 * 864e5;
  const seen = /* @__PURE__ */ new Set();
  const unique = [];
  for (const job of jobs) {
    if (!job.job_key || seen.has(job.job_key)) continue;
    seen.add(job.job_key);
    unique.push(job);
  }
  const decorated = unique.map((job) => {
    const isTerminal = TERMINAL_STAGES.has(job.stage);
    const isUnapplied = job.stage === "exploring" || job.stage === "preparing";
    const isClosed = job.availability === "closed";
    const followUpMs = parseIsoDay(job.follow_up_on);
    const deadlineMs = parseIsoDay(job.deadline);
    let badge = null;
    let badgeLabel = null;
    let priorityRank = isTerminal ? 5 : isClosed ? 6 : job.followed ? 3 : 4;
    if (!isTerminal && !isClosed) {
      if (isUnapplied && deadlineMs !== null && deadlineMs >= todayMs && deadlineMs <= sevenDaysMs) {
        badge = "closing_soon";
        badgeLabel = "7\u5929\u5185\u622A\u6B62";
        priorityRank = 0;
      } else if (followUpMs !== null && followUpMs <= todayMs) {
        badge = "due_follow_up";
        badgeLabel = "\u8DDF\u8FDB\u5230\u671F";
        priorityRank = 1;
      } else if (isUnapplied && deadlineMs !== null && deadlineMs < todayMs) {
        badge = "overdue_review";
        badgeLabel = "\u5F85\u590D\u6838";
        priorityRank = 2;
      }
    }
    return {
      job,
      badge,
      badgeLabel,
      priorityRank,
      primaryAction: derivePrimaryAction(job)
    };
  });
  return decorated.sort((a, b) => {
    if (sortMode === "verified_at") {
      const av = a.job.verified_at || "";
      const bv = b.job.verified_at || "";
      if (av !== bv) return bv.localeCompare(av);
      if (a.priorityRank !== b.priorityRank) return a.priorityRank - b.priorityRank;
      return a.job.company.localeCompare(b.job.company) || a.job.role.localeCompare(b.job.role);
    }
    if (a.priorityRank !== b.priorityRank) return a.priorityRank - b.priorityRank;
    const ad = a.job.deadline || "9999-99-99";
    const bd = b.job.deadline || "9999-99-99";
    if (ad !== bd) return ad.localeCompare(bd);
    return a.job.company.localeCompare(b.job.company) || a.job.role.localeCompare(b.job.role);
  });
}

// src/ui/JobsBoard.tsx
var import_jsx_runtime = require("react/jsx-runtime");
function JobsBoard({ adapter, data, initialJob, refresh }) {
  const [standalone, setStandalone] = (0, import_react.useState)([]);
  const [error, setError] = (0, import_react.useState)("");
  const [expanded, setExpanded] = (0, import_react.useState)(initialJob ?? "");
  const [details, setDetails] = (0, import_react.useState)();
  const [revision, setRevision] = (0, import_react.useState)(0);
  const [followed, setFollowed] = (0, import_react.useState)(false);
  const [hideClosed, setHideClosed] = (0, import_react.useState)(false);
  const [inScope, setInScope] = (0, import_react.useState)(false);
  const [sort, setSort] = (0, import_react.useState)("priority");
  const [stage, setStage] = (0, import_react.useState)("all");
  const [filter, setFilter] = (0, import_react.useState)("");
  const [busy, setBusy] = (0, import_react.useState)("");
  const [notice, setNotice] = (0, import_react.useState)("");
  const [prompt, setPrompt] = (0, import_react.useState)("");
  const request = (0, import_react.useRef)(0);
  const jobs = data?.jobs ?? standalone;
  const reload = (0, import_react.useCallback)(async () => {
    if (refresh) return refresh();
    const seq2 = ++request.current;
    const raw = await adapter.readText("career/jobs/jobs.csv");
    if (seq2 !== request.current) return;
    setStandalone(parseCsvObjects(raw ?? "").map(jobFromCsvRow).filter((j) => j.job_key));
    setRevision((n) => n + 1);
  }, [adapter, refresh]);
  (0, import_react.useEffect)(() => {
    if (data) return;
    const fetch = () => {
      void reload().catch((e) => setError(String(e)));
    };
    fetch();
    return adapter.watchPath("career/jobs/jobs.csv", fetch);
  }, [adapter, reload, data]);
  (0, import_react.useEffect)(() => {
    if (!expanded) return;
    let live = true;
    const applications = data ? data.applications.filter((a) => a.job_key === expanded) : adapter.listApplications(expanded);
    void Promise.all([adapter.readText(`career/jobs/dossiers/${expanded}.md`), applications]).then(([md, apps]) => {
      if (live) setDetails({ key: expanded, summary: dossierSummary(md ?? ""), latest: apps[0] });
    }).catch((e) => {
      if (live) setError(String(e));
    });
    return () => {
      live = false;
    };
  }, [adapter, expanded, data, revision]);
  async function run(id, action, reloadAfter = false) {
    setBusy(id);
    setPrompt("");
    setNotice("");
    setError("");
    try {
      const result = await action();
      if (!result.ok) setError(result.message || "\u64CD\u4F5C\u5931\u8D25");
      else if (reloadAfter) await reload();
      else {
        setNotice(result.message || "");
        setPrompt(result.prompt ?? "");
      }
    } catch (e) {
      setError(String(e));
    } finally {
      setBusy("");
    }
  }
  function ask(kind, text7, jobKey) {
    void run(jobKey ?? kind, () => adapter.triggerAgent({ kind, prompt: text7, jobKey }));
  }
  const rows = (0, import_react.useMemo)(() => {
    const query = filter.trim().toLowerCase();
    return decorateAndSortJobs(jobs, void 0, sort).filter(({ job }) => {
      if (followed && !job.followed || hideClosed && job.availability === "closed") return false;
      if (stage !== "all" && job.stage !== stage) return false;
      if (inScope && !data?.eligible.includes(job.job_key)) return false;
      const cities = jobCities(job);
      return !query || [job.company, job.role, job.job_key, job.batch, ...cities].join(" ").toLowerCase().includes(query);
    });
  }, [jobs, filter, followed, hideClosed, inScope, stage, sort, data]);
  const feedback = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: "alert", className: "cc-warn", children: error }),
    notice && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { className: "cc-notice", onClick: () => {
      setNotice("");
      setPrompt("");
    }, children: [
      notice,
      " \xD7"
    ] }),
    prompt && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", { readOnly: true, "aria-label": "\u6307\u4EE4", value: prompt, onFocus: (e) => e.currentTarget.select() })
  ] });
  if (jobs.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "cc-empty", "data-testid": "career-empty-state", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "cc-action", onClick: () => ask("onboarding", "\u5E2E\u6211\u68B3\u7406\u7ECF\u5386\u5E76\u63A2\u7D22\u9002\u5408\u7684\u771F\u5B9E\u5C97\u4F4D\u3002"), children: "\u804A\u7ECF\u5386\u627E\u65B9\u5411" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "cc-action", onClick: () => ask("jd_tailor", "\u6211\u6709\u4E00\u4EFD\u76EE\u6807 JD\uFF0C\u8BF7\u5E2E\u6211\u5BF9\u7167\u7ECF\u5386\u5E76\u5B9A\u5236\u7B80\u5386\u3002"), children: "\u7C98\u8D34 JD \u6539\u7B80\u5386" }),
    feedback
  ] });
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "cc-board", "data-testid": "career-jobs-board", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "cc-bar", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { type: "search", "aria-label": "\u641C\u7D22\u5C97\u4F4D", placeholder: "\u5C97\u4F4D\u3001\u516C\u53F8\u3001\u57CE\u5E02", value: filter, onChange: (e) => setFilter(e.target.value) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", { "aria-label": "\u6309\u9636\u6BB5\u7B5B\u9009", value: stage, onChange: (e) => setStage(e.target.value), children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "all", children: "\u5168\u90E8\u9636\u6BB5" }),
        Object.entries(STAGE_LABELS).map(([key, name2]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: key, children: name2 }, key))
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", { "aria-label": "\u6392\u5E8F\u65B9\u5F0F", "data-testid": "jobs-sort-select", value: sort, onChange: (e) => setSort(e.target.value), children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "priority", children: "\u4F18\u5148\u7EA7" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "verified_at", children: "\u6700\u8FD1\u6838\u9A8C" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { "aria-pressed": followed, onClick: () => setFollowed(!followed), children: "\u5DF2\u5173\u6CE8" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { "data-testid": "toggle-hide-closed", "aria-pressed": hideClosed, onClick: () => setHideClosed(!hideClosed), children: "\u9690\u85CF\u5DF2\u5173\u95ED" }),
      data && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { "aria-pressed": inScope, onClick: () => setInScope(!inScope), children: "\u5F53\u524D\u5019\u9009" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "cc-count", children: [
        rows.length,
        " / ",
        jobs.length
      ] }),
      jobs.some((j) => j.followed) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { disabled: !!busy, onClick: () => ask(
        "recheck_followed",
        "\u590D\u67E5\u6211\u5173\u6CE8\u7684\u5C97\u4F4D\uFF0C\u6C47\u603B\u53D8\u5316\u548C\u672A\u6838\u5B9E\u9879\u3002\u4FDD\u7559\u4E0A\u6B21\u6210\u529F\u6838\u9A8C\u65E5\u3002"
      ), children: "\u590D\u67E5\u5173\u6CE8\u5C97\u4F4D" }),
      !data && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => void reload(), children: "\u5237\u65B0" })
    ] }),
    feedback,
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "cc-scroll cc-job-list", children: [
      rows.map(({ job, badgeLabel, primaryAction }) => {
        const key = job.job_key;
        const isOpen = expanded === key;
        const toggle = () => setExpanded(isOpen ? "" : key);
        const detail = isOpen && details?.key === key ? details : null;
        const latest = detail?.latest;
        const action = () => {
          if (primaryAction.kind === "view_progress") return toggle();
          if (primaryAction.kind === "mark_applied") return void run(key, () => adapter.markApplied(key), true);
          if (primaryAction.kind === "tailor_resume") return ask(
            "tailor_resume",
            `\u7528 career_context \u8BFB\u53D6\u5C97\u4F4D ${key}\uFF0C\u5B9A\u5236\u7B80\u5386\uFF0C\u6838\u5BF9\u8BC1\u636E\u540E\u6253\u5F00\u9884\u89C8\u3002`,
            key
          );
          ask("mock_interview", `\u51C6\u5907 ${key} \u6A21\u62DF\u9762\u8BD5\uFF0C\u5148\u8BFB\u53D6\u6700\u8FD1\u4E00\u6B21\u6295\u9012\u7684 career_context\u3002`, key);
        };
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-career-row", "data-job-key": key, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "cc-job-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                className: "cc-star",
                "aria-label": job.followed ? "\u53D6\u6D88\u5173\u6CE8" : "\u5173\u6CE8\u5C97\u4F4D",
                "aria-pressed": job.followed,
                onClick: () => void run(key, () => adapter.toggleFollow(key), true),
                disabled: !!busy,
                children: job.followed ? "\u2605" : "\u2606"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { className: "cc-job-summary", onClick: toggle, "aria-expanded": isOpen, children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: job.company }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
                job.role,
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: job.location })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "cc-stage", children: STAGE_LABELS[job.stage] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "cc-job-date", children: job.availability === "closed" ? "\u5DF2\u5173\u95ED" : badgeLabel || job.deadline || job.verified_at })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "cc-action", disabled: !!busy, onClick: action, children: primaryAction.label })
          ] }),
          isOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "cc-job-detail", "data-testid": `job-detail-${key}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "cc-bar", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", { "aria-label": "\u8FDB\u5EA6", value: job.stage, disabled: !!busy, onChange: (e) => {
                const value = e.target.value;
                void run(key, () => adapter.updateStage(key, value), true);
              }, children: Object.entries(STAGE_LABELS).map(([name2, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: name2, children: label }, name2)) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => adapter.openDocument(`career/jobs/dossiers/${key}.md`), children: "\u5C97\u4F4D\u6863\u6848" }),
              data?.materials.filter((m) => m.job === key && !m.application).map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => adapter.openDocument(m.path), children: m.kind === "form" ? "\u7F51\u7533" : "\u7B80\u5386" }, m.path)),
              /^https?:\/\//i.test(job.source_url) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: job.source_url, target: "_blank", rel: "noreferrer", children: "\u62DB\u8058\u9875 \u2197" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: [
                job.batch,
                detail?.summary.department,
                detail?.summary.channel,
                AVAILABILITY_LABELS[job.availability],
                job.verified_at && `\u6838\u9A8C ${job.verified_at}`,
                job.deadline && `\u622A\u6B62 ${job.deadline}`
              ].filter(Boolean).join(" \xB7 ") })
            ] }),
            detail?.summary.jdExcerpt && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: JD_LABELS[detail.summary.jdKind] }),
              "\u3000",
              detail.summary.jdExcerpt
            ] }),
            detail?.summary.rules && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "\u89C4\u5219" }),
              "\u3000",
              detail.summary.rules
            ] }),
            job.assessment && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: job.assessment }),
            job.next_action && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: job.next_action }),
            latest && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { "data-testid": `latest-app-${key}`, children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { onClick: () => adapter.openDocument(latest.outcome_rel_path), children: [
                latest.applied_at || "\u65E5\u671F\u5F85\u6838",
                " \xB7 \u6295\u9012\u8BB0\u5F55"
              ] }),
              latest.has_resume && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => adapter.openDocument(latest.resume_rel_path), children: "\u5F52\u6863\u7B80\u5386" }),
              latest.latest_note && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: journalText(latest.latest_note) })
            ] })
          ] })
        ] }, key);
      }),
      !rows.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "cc-empty", children: "\u65E0\u5339\u914D" })
    ] })
  ] });
}

// src/ui/ResumePreviewView.tsx
var import_react3 = require("react");

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/nodes/identity.js
var ALIAS = /* @__PURE__ */ Symbol.for("yaml.alias");
var DOC = /* @__PURE__ */ Symbol.for("yaml.document");
var MAP = /* @__PURE__ */ Symbol.for("yaml.map");
var PAIR = /* @__PURE__ */ Symbol.for("yaml.pair");
var SCALAR = /* @__PURE__ */ Symbol.for("yaml.scalar");
var SEQ = /* @__PURE__ */ Symbol.for("yaml.seq");
var NODE_TYPE = /* @__PURE__ */ Symbol.for("yaml.node.type");
var isAlias = (node2) => !!node2 && typeof node2 === "object" && node2[NODE_TYPE] === ALIAS;
var isDocument = (node2) => !!node2 && typeof node2 === "object" && node2[NODE_TYPE] === DOC;
var isMap = (node2) => !!node2 && typeof node2 === "object" && node2[NODE_TYPE] === MAP;
var isPair = (node2) => !!node2 && typeof node2 === "object" && node2[NODE_TYPE] === PAIR;
var isScalar = (node2) => !!node2 && typeof node2 === "object" && node2[NODE_TYPE] === SCALAR;
var isSeq = (node2) => !!node2 && typeof node2 === "object" && node2[NODE_TYPE] === SEQ;
function isCollection(node2) {
  if (node2 && typeof node2 === "object")
    switch (node2[NODE_TYPE]) {
      case MAP:
      case SEQ:
        return true;
    }
  return false;
}
function isNode(node2) {
  if (node2 && typeof node2 === "object")
    switch (node2[NODE_TYPE]) {
      case ALIAS:
      case MAP:
      case SCALAR:
      case SEQ:
        return true;
    }
  return false;
}
var hasAnchor = (node2) => (isScalar(node2) || isCollection(node2)) && !!node2.anchor;

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/visit.js
var BREAK = /* @__PURE__ */ Symbol("break visit");
var SKIP = /* @__PURE__ */ Symbol("skip children");
var REMOVE = /* @__PURE__ */ Symbol("remove node");
function visit(node2, visitor) {
  const visitor_ = initVisitor(visitor);
  if (isDocument(node2)) {
    const cd = visit_(null, node2.contents, visitor_, Object.freeze([node2]));
    if (cd === REMOVE)
      node2.contents = null;
  } else
    visit_(null, node2, visitor_, Object.freeze([]));
}
visit.BREAK = BREAK;
visit.SKIP = SKIP;
visit.REMOVE = REMOVE;
function visit_(key, node2, visitor, path2) {
  const ctrl = callVisitor(key, node2, visitor, path2);
  if (isNode(ctrl) || isPair(ctrl)) {
    replaceNode(key, path2, ctrl);
    return visit_(key, ctrl, visitor, path2);
  }
  if (typeof ctrl !== "symbol") {
    if (isCollection(node2)) {
      path2 = Object.freeze(path2.concat(node2));
      for (let i = 0; i < node2.items.length; ++i) {
        const ci = visit_(i, node2.items[i], visitor, path2);
        if (typeof ci === "number")
          i = ci - 1;
        else if (ci === BREAK)
          return BREAK;
        else if (ci === REMOVE) {
          node2.items.splice(i, 1);
          i -= 1;
        }
      }
    } else if (isPair(node2)) {
      path2 = Object.freeze(path2.concat(node2));
      const ck = visit_("key", node2.key, visitor, path2);
      if (ck === BREAK)
        return BREAK;
      else if (ck === REMOVE)
        node2.key = null;
      const cv = visit_("value", node2.value, visitor, path2);
      if (cv === BREAK)
        return BREAK;
      else if (cv === REMOVE)
        node2.value = null;
    }
  }
  return ctrl;
}
async function visitAsync(node2, visitor) {
  const visitor_ = initVisitor(visitor);
  if (isDocument(node2)) {
    const cd = await visitAsync_(null, node2.contents, visitor_, Object.freeze([node2]));
    if (cd === REMOVE)
      node2.contents = null;
  } else
    await visitAsync_(null, node2, visitor_, Object.freeze([]));
}
visitAsync.BREAK = BREAK;
visitAsync.SKIP = SKIP;
visitAsync.REMOVE = REMOVE;
async function visitAsync_(key, node2, visitor, path2) {
  const ctrl = await callVisitor(key, node2, visitor, path2);
  if (isNode(ctrl) || isPair(ctrl)) {
    replaceNode(key, path2, ctrl);
    return visitAsync_(key, ctrl, visitor, path2);
  }
  if (typeof ctrl !== "symbol") {
    if (isCollection(node2)) {
      path2 = Object.freeze(path2.concat(node2));
      for (let i = 0; i < node2.items.length; ++i) {
        const ci = await visitAsync_(i, node2.items[i], visitor, path2);
        if (typeof ci === "number")
          i = ci - 1;
        else if (ci === BREAK)
          return BREAK;
        else if (ci === REMOVE) {
          node2.items.splice(i, 1);
          i -= 1;
        }
      }
    } else if (isPair(node2)) {
      path2 = Object.freeze(path2.concat(node2));
      const ck = await visitAsync_("key", node2.key, visitor, path2);
      if (ck === BREAK)
        return BREAK;
      else if (ck === REMOVE)
        node2.key = null;
      const cv = await visitAsync_("value", node2.value, visitor, path2);
      if (cv === BREAK)
        return BREAK;
      else if (cv === REMOVE)
        node2.value = null;
    }
  }
  return ctrl;
}
function initVisitor(visitor) {
  if (typeof visitor === "object" && (visitor.Collection || visitor.Node || visitor.Value)) {
    return Object.assign({
      Alias: visitor.Node,
      Map: visitor.Node,
      Scalar: visitor.Node,
      Seq: visitor.Node
    }, visitor.Value && {
      Map: visitor.Value,
      Scalar: visitor.Value,
      Seq: visitor.Value
    }, visitor.Collection && {
      Map: visitor.Collection,
      Seq: visitor.Collection
    }, visitor);
  }
  return visitor;
}
function callVisitor(key, node2, visitor, path2) {
  if (typeof visitor === "function")
    return visitor(key, node2, path2);
  if (isMap(node2))
    return visitor.Map?.(key, node2, path2);
  if (isSeq(node2))
    return visitor.Seq?.(key, node2, path2);
  if (isPair(node2))
    return visitor.Pair?.(key, node2, path2);
  if (isScalar(node2))
    return visitor.Scalar?.(key, node2, path2);
  if (isAlias(node2))
    return visitor.Alias?.(key, node2, path2);
  return void 0;
}
function replaceNode(key, path2, node2) {
  const parent = path2[path2.length - 1];
  if (isCollection(parent)) {
    parent.items[key] = node2;
  } else if (isPair(parent)) {
    if (key === "key")
      parent.key = node2;
    else
      parent.value = node2;
  } else if (isDocument(parent)) {
    parent.contents = node2;
  } else {
    const pt = isAlias(parent) ? "alias" : "scalar";
    throw new Error(`Cannot replace node with ${pt} parent`);
  }
}

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/doc/directives.js
var escapeChars = {
  "!": "%21",
  ",": "%2C",
  "[": "%5B",
  "]": "%5D",
  "{": "%7B",
  "}": "%7D"
};
var escapeTagName = (tn) => tn.replace(/[!,[\]{}]/g, (ch) => escapeChars[ch]);
var Directives = class _Directives {
  constructor(yaml, tags) {
    this.docStart = null;
    this.docEnd = false;
    this.yaml = Object.assign({}, _Directives.defaultYaml, yaml);
    this.tags = Object.assign({}, _Directives.defaultTags, tags);
  }
  clone() {
    const copy = new _Directives(this.yaml, this.tags);
    copy.docStart = this.docStart;
    return copy;
  }
  /**
   * During parsing, get a Directives instance for the current document and
   * update the stream state according to the current version's spec.
   */
  atDocument() {
    const res = new _Directives(this.yaml, this.tags);
    switch (this.yaml.version) {
      case "1.1":
        this.atNextDocument = true;
        break;
      case "1.2":
        this.atNextDocument = false;
        this.yaml = {
          explicit: _Directives.defaultYaml.explicit,
          version: "1.2"
        };
        this.tags = Object.assign({}, _Directives.defaultTags);
        break;
    }
    return res;
  }
  /**
   * @param onError - May be called even if the action was successful
   * @returns `true` on success
   */
  add(line, onError) {
    if (this.atNextDocument) {
      this.yaml = { explicit: _Directives.defaultYaml.explicit, version: "1.1" };
      this.tags = Object.assign({}, _Directives.defaultTags);
      this.atNextDocument = false;
    }
    const parts = line.trim().split(/[ \t]+/);
    const name2 = parts.shift();
    switch (name2) {
      case "%TAG": {
        if (parts.length !== 2) {
          onError(0, "%TAG directive should contain exactly two parts");
          if (parts.length < 2)
            return false;
        }
        const [handle2, prefix] = parts;
        this.tags[handle2] = prefix;
        return true;
      }
      case "%YAML": {
        this.yaml.explicit = true;
        if (parts.length !== 1) {
          onError(0, "%YAML directive should contain exactly one part");
          return false;
        }
        const [version] = parts;
        if (version === "1.1" || version === "1.2") {
          this.yaml.version = version;
          return true;
        } else {
          const isValid = /^\d+\.\d+$/.test(version);
          onError(6, `Unsupported YAML version ${version}`, isValid);
          return false;
        }
      }
      default:
        onError(0, `Unknown directive ${name2}`, true);
        return false;
    }
  }
  /**
   * Resolves a tag, matching handles to those defined in %TAG directives.
   *
   * @returns Resolved tag, which may also be the non-specific tag `'!'` or a
   *   `'!local'` tag, or `null` if unresolvable.
   */
  tagName(source, onError) {
    if (source === "!")
      return "!";
    if (source[0] !== "!") {
      onError(`Not a valid tag: ${source}`);
      return null;
    }
    if (source[1] === "<") {
      const verbatim = source.slice(2, -1);
      if (verbatim === "!" || verbatim === "!!") {
        onError(`Verbatim tags aren't resolved, so ${source} is invalid.`);
        return null;
      }
      if (source[source.length - 1] !== ">")
        onError("Verbatim tags must end with a >");
      return verbatim;
    }
    const [, handle2, suffix] = source.match(/^(.*!)([^!]*)$/s);
    if (!suffix)
      onError(`The ${source} tag has no suffix`);
    const prefix = this.tags[handle2];
    if (prefix) {
      try {
        return prefix + decodeURIComponent(suffix);
      } catch (error) {
        onError(String(error));
        return null;
      }
    }
    if (handle2 === "!")
      return source;
    onError(`Could not resolve tag: ${source}`);
    return null;
  }
  /**
   * Given a fully resolved tag, returns its printable string form,
   * taking into account current tag prefixes and defaults.
   */
  tagString(tag) {
    for (const [handle2, prefix] of Object.entries(this.tags)) {
      if (tag.startsWith(prefix))
        return handle2 + escapeTagName(tag.substring(prefix.length));
    }
    return tag[0] === "!" ? tag : `!<${tag}>`;
  }
  toString(doc) {
    const lines = this.yaml.explicit ? [`%YAML ${this.yaml.version || "1.2"}`] : [];
    const tagEntries = Object.entries(this.tags);
    let tagNames;
    if (doc && tagEntries.length > 0 && isNode(doc.contents)) {
      const tags = {};
      visit(doc.contents, (_key, node2) => {
        if (isNode(node2) && node2.tag)
          tags[node2.tag] = true;
      });
      tagNames = Object.keys(tags);
    } else
      tagNames = [];
    for (const [handle2, prefix] of tagEntries) {
      if (handle2 === "!!" && prefix === "tag:yaml.org,2002:")
        continue;
      if (!doc || tagNames.some((tn) => tn.startsWith(prefix)))
        lines.push(`%TAG ${handle2} ${prefix}`);
    }
    return lines.join("\n");
  }
};
Directives.defaultYaml = { explicit: false, version: "1.2" };
Directives.defaultTags = { "!!": "tag:yaml.org,2002:" };

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/doc/anchors.js
function anchorIsValid(anchor) {
  if (/[\x00-\x19\s,[\]{}]/.test(anchor)) {
    const sa = JSON.stringify(anchor);
    const msg = `Anchor must not contain whitespace or control characters: ${sa}`;
    throw new Error(msg);
  }
  return true;
}
function anchorNames(root4) {
  const anchors = /* @__PURE__ */ new Set();
  visit(root4, {
    Value(_key, node2) {
      if (node2.anchor)
        anchors.add(node2.anchor);
    }
  });
  return anchors;
}
function findNewAnchor(prefix, exclude) {
  for (let i = 1; true; ++i) {
    const name2 = `${prefix}${i}`;
    if (!exclude.has(name2))
      return name2;
  }
}
function createNodeAnchors(doc, prefix) {
  const aliasObjects = [];
  const sourceObjects = /* @__PURE__ */ new Map();
  let prevAnchors = null;
  return {
    onAnchor: (source) => {
      aliasObjects.push(source);
      prevAnchors ?? (prevAnchors = anchorNames(doc));
      const anchor = findNewAnchor(prefix, prevAnchors);
      prevAnchors.add(anchor);
      return anchor;
    },
    /**
     * With circular references, the source node is only resolved after all
     * of its child nodes are. This is why anchors are set only after all of
     * the nodes have been created.
     */
    setAnchors: () => {
      for (const source of aliasObjects) {
        const ref = sourceObjects.get(source);
        if (typeof ref === "object" && ref.anchor && (isScalar(ref.node) || isCollection(ref.node))) {
          ref.node.anchor = ref.anchor;
        } else {
          const error = new Error("Failed to resolve repeated object (this should not happen)");
          error.source = source;
          throw error;
        }
      }
    },
    sourceObjects
  };
}

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/doc/applyReviver.js
function applyReviver(reviver, obj, key, val) {
  if (val && typeof val === "object") {
    if (Array.isArray(val)) {
      for (let i = 0, len = val.length; i < len; ++i) {
        const v0 = val[i];
        const v1 = applyReviver(reviver, val, String(i), v0);
        if (v1 === void 0)
          delete val[i];
        else if (v1 !== v0)
          val[i] = v1;
      }
    } else if (val instanceof Map) {
      for (const k of Array.from(val.keys())) {
        const v0 = val.get(k);
        const v1 = applyReviver(reviver, val, k, v0);
        if (v1 === void 0)
          val.delete(k);
        else if (v1 !== v0)
          val.set(k, v1);
      }
    } else if (val instanceof Set) {
      for (const v0 of Array.from(val)) {
        const v1 = applyReviver(reviver, val, v0, v0);
        if (v1 === void 0)
          val.delete(v0);
        else if (v1 !== v0) {
          val.delete(v0);
          val.add(v1);
        }
      }
    } else {
      for (const [k, v0] of Object.entries(val)) {
        const v1 = applyReviver(reviver, val, k, v0);
        if (v1 === void 0)
          delete val[k];
        else if (v1 !== v0)
          val[k] = v1;
      }
    }
  }
  return reviver.call(obj, key, val);
}

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/nodes/toJS.js
function toJS(value, arg, ctx) {
  if (Array.isArray(value))
    return value.map((v, i) => toJS(v, String(i), ctx));
  if (value && typeof value.toJSON === "function") {
    if (!ctx || !hasAnchor(value))
      return value.toJSON(arg, ctx);
    const data = { aliasCount: 0, count: 1, res: void 0 };
    ctx.anchors.set(value, data);
    ctx.onCreate = (res2) => {
      data.res = res2;
      delete ctx.onCreate;
    };
    const res = value.toJSON(arg, ctx);
    if (ctx.onCreate)
      ctx.onCreate(res);
    return res;
  }
  if (typeof value === "bigint" && !ctx?.keep)
    return Number(value);
  return value;
}

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/nodes/Node.js
var NodeBase = class {
  constructor(type) {
    Object.defineProperty(this, NODE_TYPE, { value: type });
  }
  /** Create a copy of this node.  */
  clone() {
    const copy = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
    if (this.range)
      copy.range = this.range.slice();
    return copy;
  }
  /** A plain JavaScript representation of this node. */
  toJS(doc, { mapAsMap, maxAliasCount, onAnchor, reviver } = {}) {
    if (!isDocument(doc))
      throw new TypeError("A document argument is required");
    const ctx = {
      anchors: /* @__PURE__ */ new Map(),
      doc,
      keep: true,
      mapAsMap: mapAsMap === true,
      mapKeyWarned: false,
      maxAliasCount: typeof maxAliasCount === "number" ? maxAliasCount : 100
    };
    const res = toJS(this, "", ctx);
    if (typeof onAnchor === "function")
      for (const { count, res: res2 } of ctx.anchors.values())
        onAnchor(res2, count);
    return typeof reviver === "function" ? applyReviver(reviver, { "": res }, "", res) : res;
  }
};

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/nodes/Alias.js
var Alias = class extends NodeBase {
  constructor(source) {
    super(ALIAS);
    this.source = source;
    Object.defineProperty(this, "tag", {
      set() {
        throw new Error("Alias nodes cannot have tags");
      }
    });
  }
  /**
   * Resolve the value of this alias within `doc`, finding the last
   * instance of the `source` anchor before this node.
   */
  resolve(doc, ctx) {
    if (ctx?.maxAliasCount === 0)
      throw new ReferenceError("Alias resolution is disabled");
    let nodes;
    if (ctx?.aliasResolveCache) {
      nodes = ctx.aliasResolveCache;
    } else {
      nodes = [];
      visit(doc, {
        Node: (_key, node2) => {
          if (isAlias(node2) || hasAnchor(node2))
            nodes.push(node2);
        }
      });
      if (ctx)
        ctx.aliasResolveCache = nodes;
    }
    let found = void 0;
    for (const node2 of nodes) {
      if (node2 === this)
        break;
      if (node2.anchor === this.source)
        found = node2;
    }
    if (found && ctx) {
      const { anchors, doc: doc2, maxAliasCount } = ctx;
      let data = anchors.get(found);
      if (!data) {
        toJS(found, null, ctx);
        data = anchors.get(found);
      }
      if (data?.res === void 0) {
        const msg = "This should not happen: Alias anchor was not resolved?";
        throw new ReferenceError(msg);
      }
      if (maxAliasCount >= 0) {
        data.count += 1;
        if (data.aliasCount === 0)
          data.aliasCount = getAliasCount(doc2, found, anchors);
        if (data.count * data.aliasCount > maxAliasCount) {
          const msg = "Excessive alias count indicates a resource exhaustion attack";
          throw new ReferenceError(msg);
        }
      }
    }
    return found;
  }
  toJSON(_arg, ctx) {
    if (!ctx)
      return { source: this.source };
    const source = this.resolve(ctx.doc, ctx);
    if (!source) {
      const msg = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
      throw new ReferenceError(msg);
    }
    return ctx.anchors.get(source).res;
  }
  toString(ctx, _onComment, _onChompKeep) {
    const src = `*${this.source}`;
    if (ctx) {
      anchorIsValid(this.source);
      if (ctx.options.verifyAliasOrder && !ctx.anchors.has(this.source)) {
        const msg = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
        throw new Error(msg);
      }
      if (ctx.implicitKey)
        return `${src} `;
    }
    return src;
  }
};
function getAliasCount(doc, node2, anchors) {
  if (isAlias(node2)) {
    const source = node2.resolve(doc);
    const anchor = anchors && source && anchors.get(source);
    return anchor ? anchor.count * anchor.aliasCount : 0;
  } else if (isCollection(node2)) {
    let count = 0;
    for (const item of node2.items) {
      const c = getAliasCount(doc, item, anchors);
      if (c > count)
        count = c;
    }
    return count;
  } else if (isPair(node2)) {
    const kc = getAliasCount(doc, node2.key, anchors);
    const vc = getAliasCount(doc, node2.value, anchors);
    return Math.max(kc, vc);
  }
  return 1;
}

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/nodes/Scalar.js
var isScalarValue = (value) => !value || typeof value !== "function" && typeof value !== "object";
var Scalar = class extends NodeBase {
  constructor(value) {
    super(SCALAR);
    this.value = value;
  }
  toJSON(arg, ctx) {
    return ctx?.keep ? this.value : toJS(this.value, arg, ctx);
  }
  toString() {
    return String(this.value);
  }
};
Scalar.BLOCK_FOLDED = "BLOCK_FOLDED";
Scalar.BLOCK_LITERAL = "BLOCK_LITERAL";
Scalar.PLAIN = "PLAIN";
Scalar.QUOTE_DOUBLE = "QUOTE_DOUBLE";
Scalar.QUOTE_SINGLE = "QUOTE_SINGLE";

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/doc/createNode.js
var defaultTagPrefix = "tag:yaml.org,2002:";
function findTagObject(value, tagName, tags) {
  if (tagName) {
    const match = tags.filter((t) => t.tag === tagName);
    const tagObj = match.find((t) => !t.format) ?? match[0];
    if (!tagObj)
      throw new Error(`Tag ${tagName} not found`);
    return tagObj;
  }
  return tags.find((t) => t.identify?.(value) && !t.format);
}
function createNode(value, tagName, ctx) {
  if (isDocument(value))
    value = value.contents;
  if (isNode(value))
    return value;
  if (isPair(value)) {
    const map4 = ctx.schema[MAP].createNode?.(ctx.schema, null, ctx);
    map4.items.push(value);
    return map4;
  }
  if (value instanceof String || value instanceof Number || value instanceof Boolean || typeof BigInt !== "undefined" && value instanceof BigInt) {
    value = value.valueOf();
  }
  const { aliasDuplicateObjects, onAnchor, onTagObj, schema: schema4, sourceObjects } = ctx;
  let ref = void 0;
  if (aliasDuplicateObjects && value && typeof value === "object") {
    ref = sourceObjects.get(value);
    if (ref) {
      ref.anchor ?? (ref.anchor = onAnchor(value));
      return new Alias(ref.anchor);
    } else {
      ref = { anchor: null, node: null };
      sourceObjects.set(value, ref);
    }
  }
  if (tagName?.startsWith("!!"))
    tagName = defaultTagPrefix + tagName.slice(2);
  let tagObj = findTagObject(value, tagName, schema4.tags);
  if (!tagObj) {
    if (value && typeof value.toJSON === "function") {
      value = value.toJSON();
    }
    if (!value || typeof value !== "object") {
      const node3 = new Scalar(value);
      if (ref)
        ref.node = node3;
      return node3;
    }
    tagObj = value instanceof Map ? schema4[MAP] : Symbol.iterator in Object(value) ? schema4[SEQ] : schema4[MAP];
  }
  if (onTagObj) {
    onTagObj(tagObj);
    delete ctx.onTagObj;
  }
  const node2 = tagObj?.createNode ? tagObj.createNode(ctx.schema, value, ctx) : typeof tagObj?.nodeClass?.from === "function" ? tagObj.nodeClass.from(ctx.schema, value, ctx) : new Scalar(value);
  if (tagName)
    node2.tag = tagName;
  else if (!tagObj.default)
    node2.tag = tagObj.tag;
  if (ref)
    ref.node = node2;
  return node2;
}

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/nodes/Collection.js
function collectionFromPath(schema4, path2, value) {
  let v = value;
  for (let i = path2.length - 1; i >= 0; --i) {
    const k = path2[i];
    if (typeof k === "number" && Number.isInteger(k) && k >= 0) {
      const a = [];
      a[k] = v;
      v = a;
    } else {
      v = /* @__PURE__ */ new Map([[k, v]]);
    }
  }
  return createNode(v, void 0, {
    aliasDuplicateObjects: false,
    keepUndefined: false,
    onAnchor: () => {
      throw new Error("This should not happen, please report a bug.");
    },
    schema: schema4,
    sourceObjects: /* @__PURE__ */ new Map()
  });
}
var isEmptyPath = (path2) => path2 == null || typeof path2 === "object" && !!path2[Symbol.iterator]().next().done;
var Collection = class extends NodeBase {
  constructor(type, schema4) {
    super(type);
    Object.defineProperty(this, "schema", {
      value: schema4,
      configurable: true,
      enumerable: false,
      writable: true
    });
  }
  /**
   * Create a copy of this collection.
   *
   * @param schema - If defined, overwrites the original's schema
   */
  clone(schema4) {
    const copy = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
    if (schema4)
      copy.schema = schema4;
    copy.items = copy.items.map((it) => isNode(it) || isPair(it) ? it.clone(schema4) : it);
    if (this.range)
      copy.range = this.range.slice();
    return copy;
  }
  /**
   * Adds a value to the collection. For `!!map` and `!!omap` the value must
   * be a Pair instance or a `{ key, value }` object, which may not have a key
   * that already exists in the map.
   */
  addIn(path2, value) {
    if (isEmptyPath(path2))
      this.add(value);
    else {
      const [key, ...rest] = path2;
      const node2 = this.get(key, true);
      if (isCollection(node2))
        node2.addIn(rest, value);
      else if (node2 === void 0 && this.schema)
        this.set(key, collectionFromPath(this.schema, rest, value));
      else
        throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
    }
  }
  /**
   * Removes a value from the collection.
   * @returns `true` if the item was found and removed.
   */
  deleteIn(path2) {
    const [key, ...rest] = path2;
    if (rest.length === 0)
      return this.delete(key);
    const node2 = this.get(key, true);
    if (isCollection(node2))
      return node2.deleteIn(rest);
    else
      throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
  }
  /**
   * Returns item at `key`, or `undefined` if not found. By default unwraps
   * scalar values from their surrounding node; to disable set `keepScalar` to
   * `true` (collections are always returned intact).
   */
  getIn(path2, keepScalar) {
    const [key, ...rest] = path2;
    const node2 = this.get(key, true);
    if (rest.length === 0)
      return !keepScalar && isScalar(node2) ? node2.value : node2;
    else
      return isCollection(node2) ? node2.getIn(rest, keepScalar) : void 0;
  }
  hasAllNullValues(allowScalar) {
    return this.items.every((node2) => {
      if (!isPair(node2))
        return false;
      const n = node2.value;
      return n == null || allowScalar && isScalar(n) && n.value == null && !n.commentBefore && !n.comment && !n.tag;
    });
  }
  /**
   * Checks if the collection includes a value with the key `key`.
   */
  hasIn(path2) {
    const [key, ...rest] = path2;
    if (rest.length === 0)
      return this.has(key);
    const node2 = this.get(key, true);
    return isCollection(node2) ? node2.hasIn(rest) : false;
  }
  /**
   * Sets a value in this collection. For `!!set`, `value` needs to be a
   * boolean to add/remove the item from the set.
   */
  setIn(path2, value) {
    const [key, ...rest] = path2;
    if (rest.length === 0) {
      this.set(key, value);
    } else {
      const node2 = this.get(key, true);
      if (isCollection(node2))
        node2.setIn(rest, value);
      else if (node2 === void 0 && this.schema)
        this.set(key, collectionFromPath(this.schema, rest, value));
      else
        throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
    }
  }
};

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/stringify/stringifyComment.js
var stringifyComment = (str) => str.replace(/^(?!$)(?: $)?/gm, "#");
function indentComment(comment, indent2) {
  if (/^\n+$/.test(comment))
    return comment.substring(1);
  return indent2 ? comment.replace(/^(?! *$)/gm, indent2) : comment;
}
var lineComment = (str, indent2, comment) => str.endsWith("\n") ? indentComment(comment, indent2) : comment.includes("\n") ? "\n" + indentComment(comment, indent2) : (str.endsWith(" ") ? "" : " ") + comment;

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/stringify/foldFlowLines.js
var FOLD_FLOW = "flow";
var FOLD_BLOCK = "block";
var FOLD_QUOTED = "quoted";
function foldFlowLines(text7, indent2, mode = "flow", { indentAtStart, lineWidth = 80, minContentWidth = 20, onFold, onOverflow } = {}) {
  if (!lineWidth || lineWidth < 0)
    return text7;
  if (lineWidth < minContentWidth)
    minContentWidth = 0;
  const endStep = Math.max(1 + minContentWidth, 1 + lineWidth - indent2.length);
  if (text7.length <= endStep)
    return text7;
  const folds = [];
  const escapedFolds = {};
  let end = lineWidth - indent2.length;
  if (typeof indentAtStart === "number") {
    if (indentAtStart > lineWidth - Math.max(2, minContentWidth))
      folds.push(0);
    else
      end = lineWidth - indentAtStart;
  }
  let split = void 0;
  let prev = void 0;
  let overflow = false;
  let i = -1;
  let escStart = -1;
  let escEnd = -1;
  if (mode === FOLD_BLOCK) {
    i = consumeMoreIndentedLines(text7, i, indent2.length);
    if (i !== -1)
      end = i + endStep;
  }
  for (let ch; ch = text7[i += 1]; ) {
    if (mode === FOLD_QUOTED && ch === "\\") {
      escStart = i;
      switch (text7[i + 1]) {
        case "x":
          i += 3;
          break;
        case "u":
          i += 5;
          break;
        case "U":
          i += 9;
          break;
        default:
          i += 1;
      }
      escEnd = i;
    }
    if (ch === "\n") {
      if (mode === FOLD_BLOCK)
        i = consumeMoreIndentedLines(text7, i, indent2.length);
      end = i + indent2.length + endStep;
      split = void 0;
    } else {
      if (ch === " " && prev && prev !== " " && prev !== "\n" && prev !== "	") {
        const next = text7[i + 1];
        if (next && next !== " " && next !== "\n" && next !== "	")
          split = i;
      }
      if (i >= end) {
        if (split) {
          folds.push(split);
          end = split + endStep;
          split = void 0;
        } else if (mode === FOLD_QUOTED) {
          while (prev === " " || prev === "	") {
            prev = ch;
            ch = text7[i += 1];
            overflow = true;
          }
          const j = i > escEnd + 1 ? i - 2 : escStart - 1;
          if (escapedFolds[j])
            return text7;
          folds.push(j);
          escapedFolds[j] = true;
          end = j + endStep;
          split = void 0;
        } else {
          overflow = true;
        }
      }
    }
    prev = ch;
  }
  if (overflow && onOverflow)
    onOverflow();
  if (folds.length === 0)
    return text7;
  if (onFold)
    onFold();
  let res = text7.slice(0, folds[0]);
  for (let i2 = 0; i2 < folds.length; ++i2) {
    const fold = folds[i2];
    const end2 = folds[i2 + 1] || text7.length;
    if (fold === 0)
      res = `
${indent2}${text7.slice(0, end2)}`;
    else {
      if (mode === FOLD_QUOTED && escapedFolds[fold])
        res += `${text7[fold]}\\`;
      res += `
${indent2}${text7.slice(fold + 1, end2)}`;
    }
  }
  return res;
}
function consumeMoreIndentedLines(text7, i, indent2) {
  let end = i;
  let start2 = i + 1;
  let ch = text7[start2];
  while (ch === " " || ch === "	") {
    if (i < start2 + indent2) {
      ch = text7[++i];
    } else {
      do {
        ch = text7[++i];
      } while (ch && ch !== "\n");
      end = i;
      start2 = i + 1;
      ch = text7[start2];
    }
  }
  return end;
}

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/stringify/stringifyString.js
var getFoldOptions = (ctx, isBlock2) => ({
  indentAtStart: isBlock2 ? ctx.indent.length : ctx.indentAtStart,
  lineWidth: ctx.options.lineWidth,
  minContentWidth: ctx.options.minContentWidth
});
var containsDocumentMarker = (str) => /^(%|---|\.\.\.)/m.test(str);
function lineLengthOverLimit(str, lineWidth, indentLength) {
  if (!lineWidth || lineWidth < 0)
    return false;
  const limit = lineWidth - indentLength;
  const strLen = str.length;
  if (strLen <= limit)
    return false;
  for (let i = 0, start2 = 0; i < strLen; ++i) {
    if (str[i] === "\n") {
      if (i - start2 > limit)
        return true;
      start2 = i + 1;
      if (strLen - start2 <= limit)
        return false;
    }
  }
  return true;
}
function doubleQuotedString(value, ctx) {
  const json = JSON.stringify(value);
  if (ctx.options.doubleQuotedAsJSON)
    return json;
  const { implicitKey } = ctx;
  const minMultiLineLength = ctx.options.doubleQuotedMinMultiLineLength;
  const indent2 = ctx.indent || (containsDocumentMarker(value) ? "  " : "");
  let str = "";
  let start2 = 0;
  for (let i = 0, ch = json[i]; ch; ch = json[++i]) {
    if (ch === " " && json[i + 1] === "\\" && json[i + 2] === "n") {
      str += json.slice(start2, i) + "\\ ";
      i += 1;
      start2 = i;
      ch = "\\";
    }
    if (ch === "\\")
      switch (json[i + 1]) {
        case "u":
          {
            str += json.slice(start2, i);
            const code4 = json.substr(i + 2, 4);
            switch (code4) {
              case "0000":
                str += "\\0";
                break;
              case "0007":
                str += "\\a";
                break;
              case "000b":
                str += "\\v";
                break;
              case "001b":
                str += "\\e";
                break;
              case "0085":
                str += "\\N";
                break;
              case "00a0":
                str += "\\_";
                break;
              case "2028":
                str += "\\L";
                break;
              case "2029":
                str += "\\P";
                break;
              default:
                if (code4.substr(0, 2) === "00")
                  str += "\\x" + code4.substr(2);
                else
                  str += json.substr(i, 6);
            }
            i += 5;
            start2 = i + 1;
          }
          break;
        case "n":
          if (implicitKey || json[i + 2] === '"' || json.length < minMultiLineLength) {
            i += 1;
          } else {
            str += json.slice(start2, i) + "\n\n";
            while (json[i + 2] === "\\" && json[i + 3] === "n" && json[i + 4] !== '"') {
              str += "\n";
              i += 2;
            }
            str += indent2;
            if (json[i + 2] === " ")
              str += "\\";
            i += 1;
            start2 = i + 1;
          }
          break;
        default:
          i += 1;
      }
  }
  str = start2 ? str + json.slice(start2) : json;
  return implicitKey ? str : foldFlowLines(str, indent2, FOLD_QUOTED, getFoldOptions(ctx, false));
}
function singleQuotedString(value, ctx) {
  if (ctx.options.singleQuote === false || ctx.implicitKey && value.includes("\n") || /[ \t]\n|\n[ \t]/.test(value))
    return doubleQuotedString(value, ctx);
  const indent2 = ctx.indent || (containsDocumentMarker(value) ? "  " : "");
  const res = "'" + value.replace(/'/g, "''").replace(/\n+/g, `$&
${indent2}`) + "'";
  return ctx.implicitKey ? res : foldFlowLines(res, indent2, FOLD_FLOW, getFoldOptions(ctx, false));
}
function quotedString(value, ctx) {
  const { singleQuote } = ctx.options;
  let qs;
  if (singleQuote === false)
    qs = doubleQuotedString;
  else {
    const hasDouble = value.includes('"');
    const hasSingle = value.includes("'");
    if (hasDouble && !hasSingle)
      qs = singleQuotedString;
    else if (hasSingle && !hasDouble)
      qs = doubleQuotedString;
    else
      qs = singleQuote ? singleQuotedString : doubleQuotedString;
  }
  return qs(value, ctx);
}
var blockEndNewlines;
try {
  blockEndNewlines = new RegExp("(^|(?<!\n))\n+(?!\n|$)", "g");
} catch {
  blockEndNewlines = /\n+(?!\n|$)/g;
}
function blockString({ comment, type, value }, ctx, onComment, onChompKeep) {
  const { blockQuote: blockQuote2, commentString, lineWidth } = ctx.options;
  if (!blockQuote2 || /\n[\t ]+$/.test(value)) {
    return quotedString(value, ctx);
  }
  const indent2 = ctx.indent || (ctx.forceBlockIndent || containsDocumentMarker(value) ? "  " : "");
  const literal = blockQuote2 === "literal" ? true : blockQuote2 === "folded" || type === Scalar.BLOCK_FOLDED ? false : type === Scalar.BLOCK_LITERAL ? true : !lineLengthOverLimit(value, lineWidth, indent2.length);
  if (!value)
    return literal ? "|\n" : ">\n";
  let chomp;
  let endStart;
  for (endStart = value.length; endStart > 0; --endStart) {
    const ch = value[endStart - 1];
    if (ch !== "\n" && ch !== "	" && ch !== " ")
      break;
  }
  let end = value.substring(endStart);
  const endNlPos = end.indexOf("\n");
  if (endNlPos === -1) {
    chomp = "-";
  } else if (value === end || endNlPos !== end.length - 1) {
    chomp = "+";
    if (onChompKeep)
      onChompKeep();
  } else {
    chomp = "";
  }
  if (end) {
    value = value.slice(0, -end.length);
    if (end[end.length - 1] === "\n")
      end = end.slice(0, -1);
    end = end.replace(blockEndNewlines, `$&${indent2}`);
  }
  let startWithSpace = false;
  let startEnd;
  let startNlPos = -1;
  for (startEnd = 0; startEnd < value.length; ++startEnd) {
    const ch = value[startEnd];
    if (ch === " ")
      startWithSpace = true;
    else if (ch === "\n")
      startNlPos = startEnd;
    else
      break;
  }
  let start2 = value.substring(0, startNlPos < startEnd ? startNlPos + 1 : startEnd);
  if (start2) {
    value = value.substring(start2.length);
    start2 = start2.replace(/\n+/g, `$&${indent2}`);
  }
  const indentSize = indent2 ? "2" : "1";
  let header = (startWithSpace ? indentSize : "") + chomp;
  if (comment) {
    header += " " + commentString(comment.replace(/ ?[\r\n]+/g, " "));
    if (onComment)
      onComment();
  }
  if (!literal) {
    const foldedValue = value.replace(/\n+/g, "\n$&").replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2").replace(/\n+/g, `$&${indent2}`);
    let literalFallback = false;
    const foldOptions = getFoldOptions(ctx, true);
    if (blockQuote2 !== "folded" && type !== Scalar.BLOCK_FOLDED) {
      foldOptions.onOverflow = () => {
        literalFallback = true;
      };
    }
    const body = foldFlowLines(`${start2}${foldedValue}${end}`, indent2, FOLD_BLOCK, foldOptions);
    if (!literalFallback)
      return `>${header}
${indent2}${body}`;
  }
  value = value.replace(/\n+/g, `$&${indent2}`);
  return `|${header}
${indent2}${start2}${value}${end}`;
}
function plainString(item, ctx, onComment, onChompKeep) {
  const { type, value } = item;
  const { actualString, implicitKey, indent: indent2, indentStep, inFlow } = ctx;
  if (implicitKey && value.includes("\n") || inFlow && /[[\]{},]/.test(value)) {
    return quotedString(value, ctx);
  }
  if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(value)) {
    return implicitKey || inFlow || !value.includes("\n") ? quotedString(value, ctx) : blockString(item, ctx, onComment, onChompKeep);
  }
  if (!implicitKey && !inFlow && type !== Scalar.PLAIN && value.includes("\n")) {
    return blockString(item, ctx, onComment, onChompKeep);
  }
  if (containsDocumentMarker(value)) {
    if (indent2 === "") {
      ctx.forceBlockIndent = true;
      return blockString(item, ctx, onComment, onChompKeep);
    } else if (implicitKey && indent2 === indentStep) {
      return quotedString(value, ctx);
    }
  }
  const str = value.replace(/\n+/g, `$&
${indent2}`);
  if (actualString) {
    const test = (tag) => tag.default && tag.tag !== "tag:yaml.org,2002:str" && tag.test?.test(str);
    const { compat, tags } = ctx.doc.schema;
    if (tags.some(test) || compat?.some(test))
      return quotedString(value, ctx);
  }
  return implicitKey ? str : foldFlowLines(str, indent2, FOLD_FLOW, getFoldOptions(ctx, false));
}
function stringifyString(item, ctx, onComment, onChompKeep) {
  const { implicitKey, inFlow } = ctx;
  const ss = typeof item.value === "string" ? item : Object.assign({}, item, { value: String(item.value) });
  let { type } = item;
  if (type !== Scalar.QUOTE_DOUBLE) {
    if (/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(ss.value))
      type = Scalar.QUOTE_DOUBLE;
  }
  const _stringify = (_type) => {
    switch (_type) {
      case Scalar.BLOCK_FOLDED:
      case Scalar.BLOCK_LITERAL:
        return implicitKey || inFlow ? quotedString(ss.value, ctx) : blockString(ss, ctx, onComment, onChompKeep);
      case Scalar.QUOTE_DOUBLE:
        return doubleQuotedString(ss.value, ctx);
      case Scalar.QUOTE_SINGLE:
        return singleQuotedString(ss.value, ctx);
      case Scalar.PLAIN:
        return plainString(ss, ctx, onComment, onChompKeep);
      default:
        return null;
    }
  };
  let res = _stringify(type);
  if (res === null) {
    const { defaultKeyType, defaultStringType } = ctx.options;
    const t = implicitKey && defaultKeyType || defaultStringType;
    res = _stringify(t);
    if (res === null)
      throw new Error(`Unsupported default string type ${t}`);
  }
  return res;
}

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/stringify/stringify.js
function createStringifyContext(doc, options) {
  const opt = Object.assign({
    blockQuote: true,
    commentString: stringifyComment,
    defaultKeyType: null,
    defaultStringType: "PLAIN",
    directives: null,
    doubleQuotedAsJSON: false,
    doubleQuotedMinMultiLineLength: 40,
    falseStr: "false",
    flowCollectionPadding: true,
    indentSeq: true,
    lineWidth: 80,
    minContentWidth: 20,
    nullStr: "null",
    simpleKeys: false,
    singleQuote: null,
    trailingComma: false,
    trueStr: "true",
    verifyAliasOrder: true
  }, doc.schema.toStringOptions, options);
  let inFlow;
  switch (opt.collectionStyle) {
    case "block":
      inFlow = false;
      break;
    case "flow":
      inFlow = true;
      break;
    default:
      inFlow = null;
  }
  return {
    anchors: /* @__PURE__ */ new Set(),
    doc,
    flowCollectionPadding: opt.flowCollectionPadding ? " " : "",
    indent: "",
    indentStep: typeof opt.indent === "number" ? " ".repeat(opt.indent) : "  ",
    inFlow,
    options: opt
  };
}
function getTagObject(tags, item) {
  if (item.tag) {
    const match = tags.filter((t) => t.tag === item.tag);
    if (match.length > 0)
      return match.find((t) => t.format === item.format) ?? match[0];
  }
  let tagObj = void 0;
  let obj;
  if (isScalar(item)) {
    obj = item.value;
    let match = tags.filter((t) => t.identify?.(obj));
    if (match.length > 1) {
      const testMatch = match.filter((t) => t.test);
      if (testMatch.length > 0)
        match = testMatch;
    }
    tagObj = match.find((t) => t.format === item.format) ?? match.find((t) => !t.format);
  } else {
    obj = item;
    tagObj = tags.find((t) => t.nodeClass && obj instanceof t.nodeClass);
  }
  if (!tagObj) {
    const name2 = obj?.constructor?.name ?? (obj === null ? "null" : typeof obj);
    throw new Error(`Tag not resolved for ${name2} value`);
  }
  return tagObj;
}
function stringifyProps(node2, tagObj, { anchors, doc }) {
  if (!doc.directives)
    return "";
  const props = [];
  const anchor = (isScalar(node2) || isCollection(node2)) && node2.anchor;
  if (anchor && anchorIsValid(anchor)) {
    anchors.add(anchor);
    props.push(`&${anchor}`);
  }
  const tag = node2.tag ?? (tagObj.default ? null : tagObj.tag);
  if (tag)
    props.push(doc.directives.tagString(tag));
  return props.join(" ");
}
function stringify(item, ctx, onComment, onChompKeep) {
  if (isPair(item))
    return item.toString(ctx, onComment, onChompKeep);
  if (isAlias(item)) {
    if (ctx.doc.directives)
      return item.toString(ctx);
    if (ctx.resolvedAliases?.has(item)) {
      throw new TypeError(`Cannot stringify circular structure without alias nodes`);
    } else {
      if (ctx.resolvedAliases)
        ctx.resolvedAliases.add(item);
      else
        ctx.resolvedAliases = /* @__PURE__ */ new Set([item]);
      item = item.resolve(ctx.doc);
    }
  }
  let tagObj = void 0;
  const node2 = isNode(item) ? item : ctx.doc.createNode(item, { onTagObj: (o) => tagObj = o });
  tagObj ?? (tagObj = getTagObject(ctx.doc.schema.tags, node2));
  const props = stringifyProps(node2, tagObj, ctx);
  if (props.length > 0)
    ctx.indentAtStart = (ctx.indentAtStart ?? 0) + props.length + 1;
  const str = typeof tagObj.stringify === "function" ? tagObj.stringify(node2, ctx, onComment, onChompKeep) : isScalar(node2) ? stringifyString(node2, ctx, onComment, onChompKeep) : node2.toString(ctx, onComment, onChompKeep);
  if (!props)
    return str;
  return isScalar(node2) || str[0] === "{" || str[0] === "[" ? `${props} ${str}` : `${props}
${ctx.indent}${str}`;
}

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/stringify/stringifyPair.js
function stringifyPair({ key, value }, ctx, onComment, onChompKeep) {
  const { allNullValues, doc, indent: indent2, indentStep, options: { commentString, indentSeq, simpleKeys } } = ctx;
  let keyComment = isNode(key) && key.comment || null;
  if (simpleKeys) {
    if (keyComment) {
      throw new Error("With simple keys, key nodes cannot have comments");
    }
    if (isCollection(key) || !isNode(key) && typeof key === "object") {
      const msg = "With simple keys, collection cannot be used as a key value";
      throw new Error(msg);
    }
  }
  let explicitKey = !simpleKeys && (!key || keyComment && value == null && !ctx.inFlow || isCollection(key) || (isScalar(key) ? key.type === Scalar.BLOCK_FOLDED || key.type === Scalar.BLOCK_LITERAL : typeof key === "object"));
  ctx = Object.assign({}, ctx, {
    allNullValues: false,
    implicitKey: !explicitKey && (simpleKeys || !allNullValues),
    indent: indent2 + indentStep
  });
  let keyCommentDone = false;
  let chompKeep = false;
  let str = stringify(key, ctx, () => keyCommentDone = true, () => chompKeep = true);
  if (!explicitKey && !ctx.inFlow && str.length > 1024) {
    if (simpleKeys)
      throw new Error("With simple keys, single line scalar must not span more than 1024 characters");
    explicitKey = true;
  }
  if (ctx.inFlow) {
    if (allNullValues || value == null) {
      if (keyCommentDone && onComment)
        onComment();
      return str === "" ? "?" : explicitKey ? `? ${str}` : str;
    }
  } else if (allNullValues && !simpleKeys || value == null && explicitKey) {
    str = `? ${str}`;
    if (keyComment && !keyCommentDone) {
      str += lineComment(str, ctx.indent, commentString(keyComment));
    } else if (chompKeep && onChompKeep)
      onChompKeep();
    return str;
  }
  if (keyCommentDone)
    keyComment = null;
  if (explicitKey) {
    if (keyComment)
      str += lineComment(str, ctx.indent, commentString(keyComment));
    str = `? ${str}
${indent2}:`;
  } else {
    str = `${str}:`;
    if (keyComment)
      str += lineComment(str, ctx.indent, commentString(keyComment));
  }
  let vsb, vcb, valueComment;
  if (isNode(value)) {
    vsb = !!value.spaceBefore;
    vcb = value.commentBefore;
    valueComment = value.comment;
  } else {
    vsb = false;
    vcb = null;
    valueComment = null;
    if (value && typeof value === "object")
      value = doc.createNode(value);
  }
  ctx.implicitKey = false;
  if (!explicitKey && !keyComment && isScalar(value))
    ctx.indentAtStart = str.length + 1;
  chompKeep = false;
  if (!indentSeq && indentStep.length >= 2 && !ctx.inFlow && !explicitKey && isSeq(value) && !value.flow && !value.tag && !value.anchor) {
    ctx.indent = ctx.indent.substring(2);
  }
  let valueCommentDone = false;
  const valueStr = stringify(value, ctx, () => valueCommentDone = true, () => chompKeep = true);
  let ws = " ";
  if (keyComment || vsb || vcb) {
    ws = vsb ? "\n" : "";
    if (vcb) {
      const cs = commentString(vcb);
      ws += `
${indentComment(cs, ctx.indent)}`;
    }
    if (valueStr === "" && !ctx.inFlow) {
      if (ws === "\n" && valueComment)
        ws = "\n\n";
    } else {
      ws += `
${ctx.indent}`;
    }
  } else if (!explicitKey && isCollection(value)) {
    const vs0 = valueStr[0];
    const nl0 = valueStr.indexOf("\n");
    const hasNewline = nl0 !== -1;
    const flow3 = ctx.inFlow ?? value.flow ?? value.items.length === 0;
    if (hasNewline || !flow3) {
      let hasPropsLine = false;
      if (hasNewline && (vs0 === "&" || vs0 === "!")) {
        let sp0 = valueStr.indexOf(" ");
        if (vs0 === "&" && sp0 !== -1 && sp0 < nl0 && valueStr[sp0 + 1] === "!") {
          sp0 = valueStr.indexOf(" ", sp0 + 1);
        }
        if (sp0 === -1 || nl0 < sp0)
          hasPropsLine = true;
      }
      if (!hasPropsLine)
        ws = `
${ctx.indent}`;
    }
  } else if (valueStr === "" || valueStr[0] === "\n") {
    ws = "";
  }
  str += ws + valueStr;
  if (ctx.inFlow) {
    if (valueCommentDone && onComment)
      onComment();
  } else if (valueComment && !valueCommentDone) {
    str += lineComment(str, ctx.indent, commentString(valueComment));
  } else if (chompKeep && onChompKeep) {
    onChompKeep();
  }
  return str;
}

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/log.js
function warn(logLevel, warning) {
  if (logLevel === "debug" || logLevel === "warn") {
    console.warn(warning);
  }
}

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/schema/yaml-1.1/merge.js
var MERGE_KEY = "<<";
var merge = {
  identify: (value) => value === MERGE_KEY || typeof value === "symbol" && value.description === MERGE_KEY,
  default: "key",
  tag: "tag:yaml.org,2002:merge",
  test: /^<<$/,
  resolve: () => Object.assign(new Scalar(Symbol(MERGE_KEY)), {
    addToJSMap: addMergeToJSMap
  }),
  stringify: () => MERGE_KEY
};
var isMergeKey = (ctx, key) => (merge.identify(key) || isScalar(key) && (!key.type || key.type === Scalar.PLAIN) && merge.identify(key.value)) && ctx?.doc.schema.tags.some((tag) => tag.tag === merge.tag && tag.default);
function addMergeToJSMap(ctx, map4, value) {
  const source = resolveAliasValue(ctx, value);
  if (isSeq(source))
    for (const it of source.items)
      mergeValue(ctx, map4, it);
  else if (Array.isArray(source))
    for (const it of source)
      mergeValue(ctx, map4, it);
  else
    mergeValue(ctx, map4, source);
}
function mergeValue(ctx, map4, value) {
  const source = resolveAliasValue(ctx, value);
  if (!isMap(source))
    throw new Error("Merge sources must be maps or map aliases");
  const srcMap = source.toJSON(null, ctx, Map);
  for (const [key, value2] of srcMap) {
    if (map4 instanceof Map) {
      if (!map4.has(key))
        map4.set(key, value2);
    } else if (map4 instanceof Set) {
      map4.add(key);
    } else if (!Object.prototype.hasOwnProperty.call(map4, key)) {
      Object.defineProperty(map4, key, {
        value: value2,
        writable: true,
        enumerable: true,
        configurable: true
      });
    }
  }
  return map4;
}
function resolveAliasValue(ctx, value) {
  return ctx && isAlias(value) ? value.resolve(ctx.doc, ctx) : value;
}

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/nodes/addPairToJSMap.js
function addPairToJSMap(ctx, map4, { key, value }) {
  if (isNode(key) && key.addToJSMap)
    key.addToJSMap(ctx, map4, value);
  else if (isMergeKey(ctx, key))
    addMergeToJSMap(ctx, map4, value);
  else {
    const jsKey = toJS(key, "", ctx);
    if (map4 instanceof Map) {
      map4.set(jsKey, toJS(value, jsKey, ctx));
    } else if (map4 instanceof Set) {
      map4.add(jsKey);
    } else {
      const stringKey = stringifyKey(key, jsKey, ctx);
      const jsValue = toJS(value, stringKey, ctx);
      if (stringKey in map4)
        Object.defineProperty(map4, stringKey, {
          value: jsValue,
          writable: true,
          enumerable: true,
          configurable: true
        });
      else
        map4[stringKey] = jsValue;
    }
  }
  return map4;
}
function stringifyKey(key, jsKey, ctx) {
  if (jsKey === null)
    return "";
  if (typeof jsKey !== "object")
    return String(jsKey);
  if (isNode(key) && ctx?.doc) {
    const strCtx = createStringifyContext(ctx.doc, {});
    strCtx.anchors = /* @__PURE__ */ new Set();
    for (const node2 of ctx.anchors.keys())
      strCtx.anchors.add(node2.anchor);
    strCtx.inFlow = true;
    strCtx.inStringifyKey = true;
    const strKey = key.toString(strCtx);
    if (!ctx.mapKeyWarned) {
      let jsonStr = JSON.stringify(strKey);
      if (jsonStr.length > 40)
        jsonStr = jsonStr.substring(0, 36) + '..."';
      warn(ctx.doc.options.logLevel, `Keys with collection values will be stringified due to JS Object restrictions: ${jsonStr}. Set mapAsMap: true to use object keys.`);
      ctx.mapKeyWarned = true;
    }
    return strKey;
  }
  return JSON.stringify(jsKey);
}

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/nodes/Pair.js
function createPair(key, value, ctx) {
  const k = createNode(key, void 0, ctx);
  const v = createNode(value, void 0, ctx);
  return new Pair(k, v);
}
var Pair = class _Pair {
  constructor(key, value = null) {
    Object.defineProperty(this, NODE_TYPE, { value: PAIR });
    this.key = key;
    this.value = value;
  }
  clone(schema4) {
    let { key, value } = this;
    if (isNode(key))
      key = key.clone(schema4);
    if (isNode(value))
      value = value.clone(schema4);
    return new _Pair(key, value);
  }
  toJSON(_, ctx) {
    const pair2 = ctx?.mapAsMap ? /* @__PURE__ */ new Map() : {};
    return addPairToJSMap(ctx, pair2, this);
  }
  toString(ctx, onComment, onChompKeep) {
    return ctx?.doc ? stringifyPair(this, ctx, onComment, onChompKeep) : JSON.stringify(this);
  }
};

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/stringify/stringifyCollection.js
function stringifyCollection(collection, ctx, options) {
  const flow3 = ctx.inFlow ?? collection.flow;
  const stringify6 = flow3 ? stringifyFlowCollection : stringifyBlockCollection;
  return stringify6(collection, ctx, options);
}
function stringifyBlockCollection({ comment, items }, ctx, { blockItemPrefix, flowChars, itemIndent, onChompKeep, onComment }) {
  const { indent: indent2, options: { commentString } } = ctx;
  const itemCtx = Object.assign({}, ctx, { indent: itemIndent, type: null });
  let chompKeep = false;
  const lines = [];
  for (let i = 0; i < items.length; ++i) {
    const item = items[i];
    let comment2 = null;
    if (isNode(item)) {
      if (!chompKeep && item.spaceBefore)
        lines.push("");
      addCommentBefore(ctx, lines, item.commentBefore, chompKeep);
      if (item.comment)
        comment2 = item.comment;
    } else if (isPair(item)) {
      const ik = isNode(item.key) ? item.key : null;
      if (ik) {
        if (!chompKeep && ik.spaceBefore)
          lines.push("");
        addCommentBefore(ctx, lines, ik.commentBefore, chompKeep);
      }
    }
    chompKeep = false;
    let str2 = stringify(item, itemCtx, () => comment2 = null, () => chompKeep = true);
    if (comment2)
      str2 += lineComment(str2, itemIndent, commentString(comment2));
    if (chompKeep && comment2)
      chompKeep = false;
    lines.push(blockItemPrefix + str2);
  }
  let str;
  if (lines.length === 0) {
    str = flowChars.start + flowChars.end;
  } else {
    str = lines[0];
    for (let i = 1; i < lines.length; ++i) {
      const line = lines[i];
      str += line ? `
${indent2}${line}` : "\n";
    }
  }
  if (comment) {
    str += "\n" + indentComment(commentString(comment), indent2);
    if (onComment)
      onComment();
  } else if (chompKeep && onChompKeep)
    onChompKeep();
  return str;
}
function stringifyFlowCollection({ items }, ctx, { flowChars, itemIndent }) {
  const { indent: indent2, indentStep, flowCollectionPadding: fcPadding, options: { commentString } } = ctx;
  itemIndent += indentStep;
  const itemCtx = Object.assign({}, ctx, {
    indent: itemIndent,
    inFlow: true,
    type: null
  });
  let reqNewline = false;
  let linesAtValue = 0;
  const lines = [];
  for (let i = 0; i < items.length; ++i) {
    const item = items[i];
    let comment = null;
    if (isNode(item)) {
      if (item.spaceBefore)
        lines.push("");
      addCommentBefore(ctx, lines, item.commentBefore, false);
      if (item.comment)
        comment = item.comment;
    } else if (isPair(item)) {
      const ik = isNode(item.key) ? item.key : null;
      if (ik) {
        if (ik.spaceBefore)
          lines.push("");
        addCommentBefore(ctx, lines, ik.commentBefore, false);
        if (ik.comment)
          reqNewline = true;
      }
      const iv = isNode(item.value) ? item.value : null;
      if (iv) {
        if (iv.comment)
          comment = iv.comment;
        if (iv.commentBefore)
          reqNewline = true;
      } else if (item.value == null && ik?.comment) {
        comment = ik.comment;
      }
    }
    if (comment)
      reqNewline = true;
    let str = stringify(item, itemCtx, () => comment = null);
    reqNewline || (reqNewline = lines.length > linesAtValue || str.includes("\n"));
    if (i < items.length - 1) {
      str += ",";
    } else if (ctx.options.trailingComma) {
      if (ctx.options.lineWidth > 0) {
        reqNewline || (reqNewline = lines.reduce((sum, line) => sum + line.length + 2, 2) + (str.length + 2) > ctx.options.lineWidth);
      }
      if (reqNewline) {
        str += ",";
      }
    }
    if (comment)
      str += lineComment(str, itemIndent, commentString(comment));
    lines.push(str);
    linesAtValue = lines.length;
  }
  const { start: start2, end } = flowChars;
  if (lines.length === 0) {
    return start2 + end;
  } else {
    if (!reqNewline) {
      const len = lines.reduce((sum, line) => sum + line.length + 2, 2);
      reqNewline = ctx.options.lineWidth > 0 && len > ctx.options.lineWidth;
    }
    if (reqNewline) {
      let str = start2;
      for (const line of lines)
        str += line ? `
${indentStep}${indent2}${line}` : "\n";
      return `${str}
${indent2}${end}`;
    } else {
      return `${start2}${fcPadding}${lines.join(" ")}${fcPadding}${end}`;
    }
  }
}
function addCommentBefore({ indent: indent2, options: { commentString } }, lines, comment, chompKeep) {
  if (comment && chompKeep)
    comment = comment.replace(/^\n+/, "");
  if (comment) {
    const ic = indentComment(commentString(comment), indent2);
    lines.push(ic.trimStart());
  }
}

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/nodes/YAMLMap.js
function findPair(items, key) {
  const k = isScalar(key) ? key.value : key;
  for (const it of items) {
    if (isPair(it)) {
      if (it.key === key || it.key === k)
        return it;
      if (isScalar(it.key) && it.key.value === k)
        return it;
    }
  }
  return void 0;
}
var YAMLMap = class extends Collection {
  static get tagName() {
    return "tag:yaml.org,2002:map";
  }
  constructor(schema4) {
    super(MAP, schema4);
    this.items = [];
  }
  /**
   * A generic collection parsing method that can be extended
   * to other node classes that inherit from YAMLMap
   */
  static from(schema4, obj, ctx) {
    const { keepUndefined, replacer } = ctx;
    const map4 = new this(schema4);
    const add = (key, value) => {
      if (typeof replacer === "function")
        value = replacer.call(obj, key, value);
      else if (Array.isArray(replacer) && !replacer.includes(key))
        return;
      if (value !== void 0 || keepUndefined)
        map4.items.push(createPair(key, value, ctx));
    };
    if (obj instanceof Map) {
      for (const [key, value] of obj)
        add(key, value);
    } else if (obj && typeof obj === "object") {
      for (const key of Object.keys(obj))
        add(key, obj[key]);
    }
    if (typeof schema4.sortMapEntries === "function") {
      map4.items.sort(schema4.sortMapEntries);
    }
    return map4;
  }
  /**
   * Adds a value to the collection.
   *
   * @param overwrite - If not set `true`, using a key that is already in the
   *   collection will throw. Otherwise, overwrites the previous value.
   */
  add(pair2, overwrite) {
    let _pair;
    if (isPair(pair2))
      _pair = pair2;
    else if (!pair2 || typeof pair2 !== "object" || !("key" in pair2)) {
      _pair = new Pair(pair2, pair2?.value);
    } else
      _pair = new Pair(pair2.key, pair2.value);
    const prev = findPair(this.items, _pair.key);
    const sortEntries = this.schema?.sortMapEntries;
    if (prev) {
      if (!overwrite)
        throw new Error(`Key ${_pair.key} already set`);
      if (isScalar(prev.value) && isScalarValue(_pair.value))
        prev.value.value = _pair.value;
      else
        prev.value = _pair.value;
    } else if (sortEntries) {
      const i = this.items.findIndex((item) => sortEntries(_pair, item) < 0);
      if (i === -1)
        this.items.push(_pair);
      else
        this.items.splice(i, 0, _pair);
    } else {
      this.items.push(_pair);
    }
  }
  delete(key) {
    const it = findPair(this.items, key);
    if (!it)
      return false;
    const del = this.items.splice(this.items.indexOf(it), 1);
    return del.length > 0;
  }
  get(key, keepScalar) {
    const it = findPair(this.items, key);
    const node2 = it?.value;
    return (!keepScalar && isScalar(node2) ? node2.value : node2) ?? void 0;
  }
  has(key) {
    return !!findPair(this.items, key);
  }
  set(key, value) {
    this.add(new Pair(key, value), true);
  }
  /**
   * @param ctx - Conversion context, originally set in Document#toJS()
   * @param {Class} Type - If set, forces the returned collection type
   * @returns Instance of Type, Map, or Object
   */
  toJSON(_, ctx, Type) {
    const map4 = Type ? new Type() : ctx?.mapAsMap ? /* @__PURE__ */ new Map() : {};
    if (ctx?.onCreate)
      ctx.onCreate(map4);
    for (const item of this.items)
      addPairToJSMap(ctx, map4, item);
    return map4;
  }
  toString(ctx, onComment, onChompKeep) {
    if (!ctx)
      return JSON.stringify(this);
    for (const item of this.items) {
      if (!isPair(item))
        throw new Error(`Map items must all be pairs; found ${JSON.stringify(item)} instead`);
    }
    if (!ctx.allNullValues && this.hasAllNullValues(false))
      ctx = Object.assign({}, ctx, { allNullValues: true });
    return stringifyCollection(this, ctx, {
      blockItemPrefix: "",
      flowChars: { start: "{", end: "}" },
      itemIndent: ctx.indent || "",
      onChompKeep,
      onComment
    });
  }
};

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/schema/common/map.js
var map = {
  collection: "map",
  default: true,
  nodeClass: YAMLMap,
  tag: "tag:yaml.org,2002:map",
  resolve(map4, onError) {
    if (!isMap(map4))
      onError("Expected a mapping for this tag");
    return map4;
  },
  createNode: (schema4, obj, ctx) => YAMLMap.from(schema4, obj, ctx)
};

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/nodes/YAMLSeq.js
var YAMLSeq = class extends Collection {
  static get tagName() {
    return "tag:yaml.org,2002:seq";
  }
  constructor(schema4) {
    super(SEQ, schema4);
    this.items = [];
  }
  add(value) {
    this.items.push(value);
  }
  /**
   * Removes a value from the collection.
   *
   * `key` must contain a representation of an integer for this to succeed.
   * It may be wrapped in a `Scalar`.
   *
   * @returns `true` if the item was found and removed.
   */
  delete(key) {
    const idx = asItemIndex(key);
    if (typeof idx !== "number")
      return false;
    const del = this.items.splice(idx, 1);
    return del.length > 0;
  }
  get(key, keepScalar) {
    const idx = asItemIndex(key);
    if (typeof idx !== "number")
      return void 0;
    const it = this.items[idx];
    return !keepScalar && isScalar(it) ? it.value : it;
  }
  /**
   * Checks if the collection includes a value with the key `key`.
   *
   * `key` must contain a representation of an integer for this to succeed.
   * It may be wrapped in a `Scalar`.
   */
  has(key) {
    const idx = asItemIndex(key);
    return typeof idx === "number" && idx < this.items.length;
  }
  /**
   * Sets a value in this collection. For `!!set`, `value` needs to be a
   * boolean to add/remove the item from the set.
   *
   * If `key` does not contain a representation of an integer, this will throw.
   * It may be wrapped in a `Scalar`.
   */
  set(key, value) {
    const idx = asItemIndex(key);
    if (typeof idx !== "number")
      throw new Error(`Expected a valid index, not ${key}.`);
    const prev = this.items[idx];
    if (isScalar(prev) && isScalarValue(value))
      prev.value = value;
    else
      this.items[idx] = value;
  }
  toJSON(_, ctx) {
    const seq2 = [];
    if (ctx?.onCreate)
      ctx.onCreate(seq2);
    let i = 0;
    for (const item of this.items)
      seq2.push(toJS(item, String(i++), ctx));
    return seq2;
  }
  toString(ctx, onComment, onChompKeep) {
    if (!ctx)
      return JSON.stringify(this);
    return stringifyCollection(this, ctx, {
      blockItemPrefix: "- ",
      flowChars: { start: "[", end: "]" },
      itemIndent: (ctx.indent || "") + "  ",
      onChompKeep,
      onComment
    });
  }
  static from(schema4, obj, ctx) {
    const { replacer } = ctx;
    const seq2 = new this(schema4);
    if (obj && Symbol.iterator in Object(obj)) {
      let i = 0;
      for (let it of obj) {
        if (typeof replacer === "function") {
          const key = obj instanceof Set ? it : String(i++);
          it = replacer.call(obj, key, it);
        }
        seq2.items.push(createNode(it, void 0, ctx));
      }
    }
    return seq2;
  }
};
function asItemIndex(key) {
  let idx = isScalar(key) ? key.value : key;
  if (idx && typeof idx === "string")
    idx = Number(idx);
  return typeof idx === "number" && Number.isInteger(idx) && idx >= 0 ? idx : null;
}

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/schema/common/seq.js
var seq = {
  collection: "seq",
  default: true,
  nodeClass: YAMLSeq,
  tag: "tag:yaml.org,2002:seq",
  resolve(seq2, onError) {
    if (!isSeq(seq2))
      onError("Expected a sequence for this tag");
    return seq2;
  },
  createNode: (schema4, obj, ctx) => YAMLSeq.from(schema4, obj, ctx)
};

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/schema/common/string.js
var string = {
  identify: (value) => typeof value === "string",
  default: true,
  tag: "tag:yaml.org,2002:str",
  resolve: (str) => str,
  stringify(item, ctx, onComment, onChompKeep) {
    ctx = Object.assign({ actualString: true }, ctx);
    return stringifyString(item, ctx, onComment, onChompKeep);
  }
};

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/schema/common/null.js
var nullTag = {
  identify: (value) => value == null,
  createNode: () => new Scalar(null),
  default: true,
  tag: "tag:yaml.org,2002:null",
  test: /^(?:~|[Nn]ull|NULL)?$/,
  resolve: () => new Scalar(null),
  stringify: ({ source }, ctx) => typeof source === "string" && nullTag.test.test(source) ? source : ctx.options.nullStr
};

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/schema/core/bool.js
var boolTag = {
  identify: (value) => typeof value === "boolean",
  default: true,
  tag: "tag:yaml.org,2002:bool",
  test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
  resolve: (str) => new Scalar(str[0] === "t" || str[0] === "T"),
  stringify({ source, value }, ctx) {
    if (source && boolTag.test.test(source)) {
      const sv = source[0] === "t" || source[0] === "T";
      if (value === sv)
        return source;
    }
    return value ? ctx.options.trueStr : ctx.options.falseStr;
  }
};

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/stringify/stringifyNumber.js
function stringifyNumber({ format, minFractionDigits, tag, value }) {
  if (typeof value === "bigint")
    return String(value);
  const num = typeof value === "number" ? value : Number(value);
  if (!isFinite(num))
    return isNaN(num) ? ".nan" : num < 0 ? "-.inf" : ".inf";
  let n = Object.is(value, -0) ? "-0" : JSON.stringify(value);
  if (!format && minFractionDigits && (!tag || tag === "tag:yaml.org,2002:float") && /^-?\d/.test(n) && !n.includes("e")) {
    let i = n.indexOf(".");
    if (i < 0) {
      i = n.length;
      n += ".";
    }
    let d = minFractionDigits - (n.length - i - 1);
    while (d-- > 0)
      n += "0";
  }
  return n;
}

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/schema/core/float.js
var floatNaN = {
  identify: (value) => typeof value === "number",
  default: true,
  tag: "tag:yaml.org,2002:float",
  test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
  resolve: (str) => str.slice(-3).toLowerCase() === "nan" ? NaN : str[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
  stringify: stringifyNumber
};
var floatExp = {
  identify: (value) => typeof value === "number",
  default: true,
  tag: "tag:yaml.org,2002:float",
  format: "EXP",
  test: /^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,
  resolve: (str) => parseFloat(str),
  stringify(node2) {
    const num = Number(node2.value);
    return isFinite(num) ? num.toExponential() : stringifyNumber(node2);
  }
};
var float = {
  identify: (value) => typeof value === "number",
  default: true,
  tag: "tag:yaml.org,2002:float",
  test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
  resolve(str) {
    const node2 = new Scalar(parseFloat(str));
    const dot = str.indexOf(".");
    if (dot !== -1 && str[str.length - 1] === "0")
      node2.minFractionDigits = str.length - dot - 1;
    return node2;
  },
  stringify: stringifyNumber
};

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/schema/core/int.js
var intIdentify = (value) => typeof value === "bigint" || Number.isInteger(value);
var intResolve = (str, offset, radix, { intAsBigInt }) => intAsBigInt ? BigInt(str) : parseInt(str.substring(offset), radix);
function intStringify(node2, radix, prefix) {
  const { value } = node2;
  if (intIdentify(value) && value >= 0)
    return prefix + value.toString(radix);
  return stringifyNumber(node2);
}
var intOct = {
  identify: (value) => intIdentify(value) && value >= 0,
  default: true,
  tag: "tag:yaml.org,2002:int",
  format: "OCT",
  test: /^0o[0-7]+$/,
  resolve: (str, _onError, opt) => intResolve(str, 2, 8, opt),
  stringify: (node2) => intStringify(node2, 8, "0o")
};
var int = {
  identify: intIdentify,
  default: true,
  tag: "tag:yaml.org,2002:int",
  test: /^[-+]?[0-9]+$/,
  resolve: (str, _onError, opt) => intResolve(str, 0, 10, opt),
  stringify: stringifyNumber
};
var intHex = {
  identify: (value) => intIdentify(value) && value >= 0,
  default: true,
  tag: "tag:yaml.org,2002:int",
  format: "HEX",
  test: /^0x[0-9a-fA-F]+$/,
  resolve: (str, _onError, opt) => intResolve(str, 2, 16, opt),
  stringify: (node2) => intStringify(node2, 16, "0x")
};

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/schema/core/schema.js
var schema = [
  map,
  seq,
  string,
  nullTag,
  boolTag,
  intOct,
  int,
  intHex,
  floatNaN,
  floatExp,
  float
];

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/schema/json/schema.js
function intIdentify2(value) {
  return typeof value === "bigint" || Number.isInteger(value);
}
var stringifyJSON = ({ value }) => JSON.stringify(value);
var jsonScalars = [
  {
    identify: (value) => typeof value === "string",
    default: true,
    tag: "tag:yaml.org,2002:str",
    resolve: (str) => str,
    stringify: stringifyJSON
  },
  {
    identify: (value) => value == null,
    createNode: () => new Scalar(null),
    default: true,
    tag: "tag:yaml.org,2002:null",
    test: /^null$/,
    resolve: () => null,
    stringify: stringifyJSON
  },
  {
    identify: (value) => typeof value === "boolean",
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^true$|^false$/,
    resolve: (str) => str === "true",
    stringify: stringifyJSON
  },
  {
    identify: intIdentify2,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^-?(?:0|[1-9][0-9]*)$/,
    resolve: (str, _onError, { intAsBigInt }) => intAsBigInt ? BigInt(str) : parseInt(str, 10),
    stringify: ({ value }) => intIdentify2(value) ? value.toString() : JSON.stringify(value)
  },
  {
    identify: (value) => typeof value === "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,
    resolve: (str) => parseFloat(str),
    stringify: stringifyJSON
  }
];
var jsonError = {
  default: true,
  tag: "",
  test: /^/,
  resolve(str, onError) {
    onError(`Unresolved plain scalar ${JSON.stringify(str)}`);
    return str;
  }
};
var schema2 = [map, seq].concat(jsonScalars, jsonError);

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/schema/yaml-1.1/binary.js
var binary = {
  identify: (value) => value instanceof Uint8Array,
  // Buffer inherits from Uint8Array
  default: false,
  tag: "tag:yaml.org,2002:binary",
  /**
   * Returns a Buffer in node and an Uint8Array in browsers
   *
   * To use the resulting buffer as an image, you'll want to do something like:
   *
   *   const blob = new Blob([buffer], { type: 'image/jpeg' })
   *   document.querySelector('#photo').src = URL.createObjectURL(blob)
   */
  resolve(src, onError) {
    if (typeof atob === "function") {
      const str = atob(src.replace(/[\n\r]/g, ""));
      const buffer = new Uint8Array(str.length);
      for (let i = 0; i < str.length; ++i)
        buffer[i] = str.charCodeAt(i);
      return buffer;
    } else {
      onError("This environment does not support reading binary tags; either Buffer or atob is required");
      return src;
    }
  },
  stringify({ comment, type, value }, ctx, onComment, onChompKeep) {
    if (!value)
      return "";
    const buf = value;
    let str;
    if (typeof btoa === "function") {
      let s = "";
      for (let i = 0; i < buf.length; ++i)
        s += String.fromCharCode(buf[i]);
      str = btoa(s);
    } else {
      throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");
    }
    type ?? (type = Scalar.BLOCK_LITERAL);
    if (type !== Scalar.QUOTE_DOUBLE) {
      const lineWidth = Math.max(ctx.options.lineWidth - ctx.indent.length, ctx.options.minContentWidth);
      const n = Math.ceil(str.length / lineWidth);
      const lines = new Array(n);
      for (let i = 0, o = 0; i < n; ++i, o += lineWidth) {
        lines[i] = str.substr(o, lineWidth);
      }
      str = lines.join(type === Scalar.BLOCK_LITERAL ? "\n" : " ");
    }
    return stringifyString({ comment, type, value: str }, ctx, onComment, onChompKeep);
  }
};

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/schema/yaml-1.1/pairs.js
function resolvePairs(seq2, onError) {
  if (isSeq(seq2)) {
    for (let i = 0; i < seq2.items.length; ++i) {
      let item = seq2.items[i];
      if (isPair(item))
        continue;
      else if (isMap(item)) {
        if (item.items.length > 1)
          onError("Each pair must have its own sequence indicator");
        const pair2 = item.items[0] || new Pair(new Scalar(null));
        if (item.commentBefore)
          pair2.key.commentBefore = pair2.key.commentBefore ? `${item.commentBefore}
${pair2.key.commentBefore}` : item.commentBefore;
        if (item.comment) {
          const cn = pair2.value ?? pair2.key;
          cn.comment = cn.comment ? `${item.comment}
${cn.comment}` : item.comment;
        }
        item = pair2;
      }
      seq2.items[i] = isPair(item) ? item : new Pair(item);
    }
  } else
    onError("Expected a sequence for this tag");
  return seq2;
}
function createPairs(schema4, iterable, ctx) {
  const { replacer } = ctx;
  const pairs2 = new YAMLSeq(schema4);
  pairs2.tag = "tag:yaml.org,2002:pairs";
  let i = 0;
  if (iterable && Symbol.iterator in Object(iterable))
    for (let it of iterable) {
      if (typeof replacer === "function")
        it = replacer.call(iterable, String(i++), it);
      let key, value;
      if (Array.isArray(it)) {
        if (it.length === 2) {
          key = it[0];
          value = it[1];
        } else
          throw new TypeError(`Expected [key, value] tuple: ${it}`);
      } else if (it && it instanceof Object) {
        const keys2 = Object.keys(it);
        if (keys2.length === 1) {
          key = keys2[0];
          value = it[key];
        } else {
          throw new TypeError(`Expected tuple with one key, not ${keys2.length} keys`);
        }
      } else {
        key = it;
      }
      pairs2.items.push(createPair(key, value, ctx));
    }
  return pairs2;
}
var pairs = {
  collection: "seq",
  default: false,
  tag: "tag:yaml.org,2002:pairs",
  resolve: resolvePairs,
  createNode: createPairs
};

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/schema/yaml-1.1/omap.js
var YAMLOMap = class _YAMLOMap extends YAMLSeq {
  constructor() {
    super();
    this.add = YAMLMap.prototype.add.bind(this);
    this.delete = YAMLMap.prototype.delete.bind(this);
    this.get = YAMLMap.prototype.get.bind(this);
    this.has = YAMLMap.prototype.has.bind(this);
    this.set = YAMLMap.prototype.set.bind(this);
    this.tag = _YAMLOMap.tag;
  }
  /**
   * If `ctx` is given, the return type is actually `Map<unknown, unknown>`,
   * but TypeScript won't allow widening the signature of a child method.
   */
  toJSON(_, ctx) {
    if (!ctx)
      return super.toJSON(_);
    const map4 = /* @__PURE__ */ new Map();
    if (ctx?.onCreate)
      ctx.onCreate(map4);
    for (const pair2 of this.items) {
      let key, value;
      if (isPair(pair2)) {
        key = toJS(pair2.key, "", ctx);
        value = toJS(pair2.value, key, ctx);
      } else {
        key = toJS(pair2, "", ctx);
      }
      if (map4.has(key))
        throw new Error("Ordered maps must not include duplicate keys");
      map4.set(key, value);
    }
    return map4;
  }
  static from(schema4, iterable, ctx) {
    const pairs2 = createPairs(schema4, iterable, ctx);
    const omap2 = new this();
    omap2.items = pairs2.items;
    return omap2;
  }
};
YAMLOMap.tag = "tag:yaml.org,2002:omap";
var omap = {
  collection: "seq",
  identify: (value) => value instanceof Map,
  nodeClass: YAMLOMap,
  default: false,
  tag: "tag:yaml.org,2002:omap",
  resolve(seq2, onError) {
    const pairs2 = resolvePairs(seq2, onError);
    const seenKeys = [];
    for (const { key } of pairs2.items) {
      if (isScalar(key)) {
        if (seenKeys.includes(key.value)) {
          onError(`Ordered maps must not include duplicate keys: ${key.value}`);
        } else {
          seenKeys.push(key.value);
        }
      }
    }
    return Object.assign(new YAMLOMap(), pairs2);
  },
  createNode: (schema4, iterable, ctx) => YAMLOMap.from(schema4, iterable, ctx)
};

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/schema/yaml-1.1/bool.js
function boolStringify({ value, source }, ctx) {
  const boolObj = value ? trueTag : falseTag;
  if (source && boolObj.test.test(source))
    return source;
  return value ? ctx.options.trueStr : ctx.options.falseStr;
}
var trueTag = {
  identify: (value) => value === true,
  default: true,
  tag: "tag:yaml.org,2002:bool",
  test: /^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,
  resolve: () => new Scalar(true),
  stringify: boolStringify
};
var falseTag = {
  identify: (value) => value === false,
  default: true,
  tag: "tag:yaml.org,2002:bool",
  test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
  resolve: () => new Scalar(false),
  stringify: boolStringify
};

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/schema/yaml-1.1/float.js
var floatNaN2 = {
  identify: (value) => typeof value === "number",
  default: true,
  tag: "tag:yaml.org,2002:float",
  test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
  resolve: (str) => str.slice(-3).toLowerCase() === "nan" ? NaN : str[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
  stringify: stringifyNumber
};
var floatExp2 = {
  identify: (value) => typeof value === "number",
  default: true,
  tag: "tag:yaml.org,2002:float",
  format: "EXP",
  test: /^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,
  resolve: (str) => parseFloat(str.replace(/_/g, "")),
  stringify(node2) {
    const num = Number(node2.value);
    return isFinite(num) ? num.toExponential() : stringifyNumber(node2);
  }
};
var float2 = {
  identify: (value) => typeof value === "number",
  default: true,
  tag: "tag:yaml.org,2002:float",
  test: /^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,
  resolve(str) {
    const node2 = new Scalar(parseFloat(str.replace(/_/g, "")));
    const dot = str.indexOf(".");
    if (dot !== -1) {
      const f = str.substring(dot + 1).replace(/_/g, "");
      if (f[f.length - 1] === "0")
        node2.minFractionDigits = f.length;
    }
    return node2;
  },
  stringify: stringifyNumber
};

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/schema/yaml-1.1/int.js
var intIdentify3 = (value) => typeof value === "bigint" || Number.isInteger(value);
function intResolve2(str, offset, radix, { intAsBigInt }) {
  const sign = str[0];
  if (sign === "-" || sign === "+")
    offset += 1;
  str = str.substring(offset).replace(/_/g, "");
  if (intAsBigInt) {
    switch (radix) {
      case 2:
        str = `0b${str}`;
        break;
      case 8:
        str = `0o${str}`;
        break;
      case 16:
        str = `0x${str}`;
        break;
    }
    const n2 = BigInt(str);
    return sign === "-" ? BigInt(-1) * n2 : n2;
  }
  const n = parseInt(str, radix);
  return sign === "-" ? -1 * n : n;
}
function intStringify2(node2, radix, prefix) {
  const { value } = node2;
  if (intIdentify3(value)) {
    const str = value.toString(radix);
    return value < 0 ? "-" + prefix + str.substr(1) : prefix + str;
  }
  return stringifyNumber(node2);
}
var intBin = {
  identify: intIdentify3,
  default: true,
  tag: "tag:yaml.org,2002:int",
  format: "BIN",
  test: /^[-+]?0b[0-1_]+$/,
  resolve: (str, _onError, opt) => intResolve2(str, 2, 2, opt),
  stringify: (node2) => intStringify2(node2, 2, "0b")
};
var intOct2 = {
  identify: intIdentify3,
  default: true,
  tag: "tag:yaml.org,2002:int",
  format: "OCT",
  test: /^[-+]?0[0-7_]+$/,
  resolve: (str, _onError, opt) => intResolve2(str, 1, 8, opt),
  stringify: (node2) => intStringify2(node2, 8, "0")
};
var int2 = {
  identify: intIdentify3,
  default: true,
  tag: "tag:yaml.org,2002:int",
  test: /^[-+]?[0-9][0-9_]*$/,
  resolve: (str, _onError, opt) => intResolve2(str, 0, 10, opt),
  stringify: stringifyNumber
};
var intHex2 = {
  identify: intIdentify3,
  default: true,
  tag: "tag:yaml.org,2002:int",
  format: "HEX",
  test: /^[-+]?0x[0-9a-fA-F_]+$/,
  resolve: (str, _onError, opt) => intResolve2(str, 2, 16, opt),
  stringify: (node2) => intStringify2(node2, 16, "0x")
};

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/schema/yaml-1.1/set.js
var YAMLSet = class _YAMLSet extends YAMLMap {
  constructor(schema4) {
    super(schema4);
    this.tag = _YAMLSet.tag;
  }
  add(key) {
    let pair2;
    if (isPair(key))
      pair2 = key;
    else if (key && typeof key === "object" && "key" in key && "value" in key && key.value === null)
      pair2 = new Pair(key.key, null);
    else
      pair2 = new Pair(key, null);
    const prev = findPair(this.items, pair2.key);
    if (!prev)
      this.items.push(pair2);
  }
  /**
   * If `keepPair` is `true`, returns the Pair matching `key`.
   * Otherwise, returns the value of that Pair's key.
   */
  get(key, keepPair) {
    const pair2 = findPair(this.items, key);
    return !keepPair && isPair(pair2) ? isScalar(pair2.key) ? pair2.key.value : pair2.key : pair2;
  }
  set(key, value) {
    if (typeof value !== "boolean")
      throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof value}`);
    const prev = findPair(this.items, key);
    if (prev && !value) {
      this.items.splice(this.items.indexOf(prev), 1);
    } else if (!prev && value) {
      this.items.push(new Pair(key));
    }
  }
  toJSON(_, ctx) {
    return super.toJSON(_, ctx, Set);
  }
  toString(ctx, onComment, onChompKeep) {
    if (!ctx)
      return JSON.stringify(this);
    if (this.hasAllNullValues(true))
      return super.toString(Object.assign({}, ctx, { allNullValues: true }), onComment, onChompKeep);
    else
      throw new Error("Set items must all have null values");
  }
  static from(schema4, iterable, ctx) {
    const { replacer } = ctx;
    const set2 = new this(schema4);
    if (iterable && Symbol.iterator in Object(iterable))
      for (let value of iterable) {
        if (typeof replacer === "function")
          value = replacer.call(iterable, value, value);
        set2.items.push(createPair(value, null, ctx));
      }
    return set2;
  }
};
YAMLSet.tag = "tag:yaml.org,2002:set";
var set = {
  collection: "map",
  identify: (value) => value instanceof Set,
  nodeClass: YAMLSet,
  default: false,
  tag: "tag:yaml.org,2002:set",
  createNode: (schema4, iterable, ctx) => YAMLSet.from(schema4, iterable, ctx),
  resolve(map4, onError) {
    if (isMap(map4)) {
      if (map4.hasAllNullValues(true))
        return Object.assign(new YAMLSet(), map4);
      else
        onError("Set items must all have null values");
    } else
      onError("Expected a mapping for this tag");
    return map4;
  }
};

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/schema/yaml-1.1/timestamp.js
function parseSexagesimal(str, asBigInt) {
  const sign = str[0];
  const parts = sign === "-" || sign === "+" ? str.substring(1) : str;
  const num = (n) => asBigInt ? BigInt(n) : Number(n);
  const res = parts.replace(/_/g, "").split(":").reduce((res2, p) => res2 * num(60) + num(p), num(0));
  return sign === "-" ? num(-1) * res : res;
}
function stringifySexagesimal(node2) {
  let { value } = node2;
  let num = (n) => n;
  if (typeof value === "bigint")
    num = (n) => BigInt(n);
  else if (isNaN(value) || !isFinite(value))
    return stringifyNumber(node2);
  let sign = "";
  if (value < 0) {
    sign = "-";
    value *= num(-1);
  }
  const _60 = num(60);
  const parts = [value % _60];
  if (value < 60) {
    parts.unshift(0);
  } else {
    value = (value - parts[0]) / _60;
    parts.unshift(value % _60);
    if (value >= 60) {
      value = (value - parts[0]) / _60;
      parts.unshift(value);
    }
  }
  return sign + parts.map((n) => String(n).padStart(2, "0")).join(":").replace(/000000\d*$/, "");
}
var intTime = {
  identify: (value) => typeof value === "bigint" || Number.isInteger(value),
  default: true,
  tag: "tag:yaml.org,2002:int",
  format: "TIME",
  test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,
  resolve: (str, _onError, { intAsBigInt }) => parseSexagesimal(str, intAsBigInt),
  stringify: stringifySexagesimal
};
var floatTime = {
  identify: (value) => typeof value === "number",
  default: true,
  tag: "tag:yaml.org,2002:float",
  format: "TIME",
  test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
  resolve: (str) => parseSexagesimal(str, false),
  stringify: stringifySexagesimal
};
var timestamp = {
  identify: (value) => value instanceof Date,
  default: true,
  tag: "tag:yaml.org,2002:timestamp",
  // If the time zone is omitted, the timestamp is assumed to be specified in UTC. The time part
  // may be omitted altogether, resulting in a date format. In such a case, the time part is
  // assumed to be 00:00:00Z (start of day, UTC).
  test: RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),
  resolve(str) {
    const match = str.match(timestamp.test);
    if (!match)
      throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");
    const [, year, month, day, hour, minute, second] = match.map(Number);
    const millisec = match[7] ? Number((match[7] + "00").substr(1, 3)) : 0;
    let date = Date.UTC(year, month - 1, day, hour || 0, minute || 0, second || 0, millisec);
    const tz = match[8];
    if (tz && tz !== "Z") {
      let d = parseSexagesimal(tz, false);
      if (Math.abs(d) < 30)
        d *= 60;
      date -= 6e4 * d;
    }
    return new Date(date);
  },
  stringify: ({ value }) => value?.toISOString().replace(/(T00:00:00)?\.000Z$/, "") ?? ""
};

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/schema/yaml-1.1/schema.js
var schema3 = [
  map,
  seq,
  string,
  nullTag,
  trueTag,
  falseTag,
  intBin,
  intOct2,
  int2,
  intHex2,
  floatNaN2,
  floatExp2,
  float2,
  binary,
  merge,
  omap,
  pairs,
  set,
  intTime,
  floatTime,
  timestamp
];

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/schema/tags.js
var schemas = /* @__PURE__ */ new Map([
  ["core", schema],
  ["failsafe", [map, seq, string]],
  ["json", schema2],
  ["yaml11", schema3],
  ["yaml-1.1", schema3]
]);
var tagsByName = {
  binary,
  bool: boolTag,
  float,
  floatExp,
  floatNaN,
  floatTime,
  int,
  intHex,
  intOct,
  intTime,
  map,
  merge,
  null: nullTag,
  omap,
  pairs,
  seq,
  set,
  timestamp
};
var coreKnownTags = {
  "tag:yaml.org,2002:binary": binary,
  "tag:yaml.org,2002:merge": merge,
  "tag:yaml.org,2002:omap": omap,
  "tag:yaml.org,2002:pairs": pairs,
  "tag:yaml.org,2002:set": set,
  "tag:yaml.org,2002:timestamp": timestamp
};
function getTags(customTags, schemaName, addMergeTag) {
  const schemaTags = schemas.get(schemaName);
  if (schemaTags && !customTags) {
    return addMergeTag && !schemaTags.includes(merge) ? schemaTags.concat(merge) : schemaTags.slice();
  }
  let tags = schemaTags;
  if (!tags) {
    if (Array.isArray(customTags))
      tags = [];
    else {
      const keys2 = Array.from(schemas.keys()).filter((key) => key !== "yaml11").map((key) => JSON.stringify(key)).join(", ");
      throw new Error(`Unknown schema "${schemaName}"; use one of ${keys2} or define customTags array`);
    }
  }
  if (Array.isArray(customTags)) {
    for (const tag of customTags)
      tags = tags.concat(tag);
  } else if (typeof customTags === "function") {
    tags = customTags(tags.slice());
  }
  if (addMergeTag)
    tags = tags.concat(merge);
  return tags.reduce((tags2, tag) => {
    const tagObj = typeof tag === "string" ? tagsByName[tag] : tag;
    if (!tagObj) {
      const tagName = JSON.stringify(tag);
      const keys2 = Object.keys(tagsByName).map((key) => JSON.stringify(key)).join(", ");
      throw new Error(`Unknown custom tag ${tagName}; use one of ${keys2}`);
    }
    if (!tags2.includes(tagObj))
      tags2.push(tagObj);
    return tags2;
  }, []);
}

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/schema/Schema.js
var sortMapEntriesByKey = (a, b) => a.key < b.key ? -1 : a.key > b.key ? 1 : 0;
var Schema = class _Schema {
  constructor({ compat, customTags, merge: merge3, resolveKnownTags, schema: schema4, sortMapEntries, toStringDefaults }) {
    this.compat = Array.isArray(compat) ? getTags(compat, "compat") : compat ? getTags(null, compat) : null;
    this.name = typeof schema4 === "string" && schema4 || "core";
    this.knownTags = resolveKnownTags ? coreKnownTags : {};
    this.tags = getTags(customTags, this.name, merge3);
    this.toStringOptions = toStringDefaults ?? null;
    Object.defineProperty(this, MAP, { value: map });
    Object.defineProperty(this, SCALAR, { value: string });
    Object.defineProperty(this, SEQ, { value: seq });
    this.sortMapEntries = typeof sortMapEntries === "function" ? sortMapEntries : sortMapEntries === true ? sortMapEntriesByKey : null;
  }
  clone() {
    const copy = Object.create(_Schema.prototype, Object.getOwnPropertyDescriptors(this));
    copy.tags = this.tags.slice();
    return copy;
  }
};

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/stringify/stringifyDocument.js
function stringifyDocument(doc, options) {
  const lines = [];
  let hasDirectives = options.directives === true;
  if (options.directives !== false && doc.directives) {
    const dir = doc.directives.toString(doc);
    if (dir) {
      lines.push(dir);
      hasDirectives = true;
    } else if (doc.directives.docStart)
      hasDirectives = true;
  }
  if (hasDirectives)
    lines.push("---");
  const ctx = createStringifyContext(doc, options);
  const { commentString } = ctx.options;
  if (doc.commentBefore) {
    if (lines.length !== 1)
      lines.unshift("");
    const cs = commentString(doc.commentBefore);
    lines.unshift(indentComment(cs, ""));
  }
  let chompKeep = false;
  let contentComment = null;
  if (doc.contents) {
    if (isNode(doc.contents)) {
      if (doc.contents.spaceBefore && hasDirectives)
        lines.push("");
      if (doc.contents.commentBefore) {
        const cs = commentString(doc.contents.commentBefore);
        lines.push(indentComment(cs, ""));
      }
      ctx.forceBlockIndent = !!doc.comment;
      contentComment = doc.contents.comment;
    }
    const onChompKeep = contentComment ? void 0 : () => chompKeep = true;
    let body = stringify(doc.contents, ctx, () => contentComment = null, onChompKeep);
    if (contentComment)
      body += lineComment(body, "", commentString(contentComment));
    if ((body[0] === "|" || body[0] === ">") && lines[lines.length - 1] === "---") {
      lines[lines.length - 1] = `--- ${body}`;
    } else
      lines.push(body);
  } else {
    lines.push(stringify(doc.contents, ctx));
  }
  if (doc.directives?.docEnd) {
    if (doc.comment) {
      const cs = commentString(doc.comment);
      if (cs.includes("\n")) {
        lines.push("...");
        lines.push(indentComment(cs, ""));
      } else {
        lines.push(`... ${cs}`);
      }
    } else {
      lines.push("...");
    }
  } else {
    let dc = doc.comment;
    if (dc && chompKeep)
      dc = dc.replace(/^\n+/, "");
    if (dc) {
      if ((!chompKeep || contentComment) && lines[lines.length - 1] !== "")
        lines.push("");
      lines.push(indentComment(commentString(dc), ""));
    }
  }
  return lines.join("\n") + "\n";
}

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/doc/Document.js
var Document = class _Document {
  constructor(value, replacer, options) {
    this.commentBefore = null;
    this.comment = null;
    this.errors = [];
    this.warnings = [];
    Object.defineProperty(this, NODE_TYPE, { value: DOC });
    let _replacer = null;
    if (typeof replacer === "function" || Array.isArray(replacer)) {
      _replacer = replacer;
    } else if (options === void 0 && replacer) {
      options = replacer;
      replacer = void 0;
    }
    const opt = Object.assign({
      intAsBigInt: false,
      keepSourceTokens: false,
      logLevel: "warn",
      prettyErrors: true,
      strict: true,
      stringKeys: false,
      uniqueKeys: true,
      version: "1.2"
    }, options);
    this.options = opt;
    let { version } = opt;
    if (options?._directives) {
      this.directives = options._directives.atDocument();
      if (this.directives.yaml.explicit)
        version = this.directives.yaml.version;
    } else
      this.directives = new Directives({ version });
    this.setSchema(version, options);
    this.contents = value === void 0 ? null : this.createNode(value, _replacer, options);
  }
  /**
   * Create a deep copy of this Document and its contents.
   *
   * Custom Node values that inherit from `Object` still refer to their original instances.
   */
  clone() {
    const copy = Object.create(_Document.prototype, {
      [NODE_TYPE]: { value: DOC }
    });
    copy.commentBefore = this.commentBefore;
    copy.comment = this.comment;
    copy.errors = this.errors.slice();
    copy.warnings = this.warnings.slice();
    copy.options = Object.assign({}, this.options);
    if (this.directives)
      copy.directives = this.directives.clone();
    copy.schema = this.schema.clone();
    copy.contents = isNode(this.contents) ? this.contents.clone(copy.schema) : this.contents;
    if (this.range)
      copy.range = this.range.slice();
    return copy;
  }
  /** Adds a value to the document. */
  add(value) {
    if (assertCollection(this.contents))
      this.contents.add(value);
  }
  /** Adds a value to the document. */
  addIn(path2, value) {
    if (assertCollection(this.contents))
      this.contents.addIn(path2, value);
  }
  /**
   * Create a new `Alias` node, ensuring that the target `node` has the required anchor.
   *
   * If `node` already has an anchor, `name` is ignored.
   * Otherwise, the `node.anchor` value will be set to `name`,
   * or if an anchor with that name is already present in the document,
   * `name` will be used as a prefix for a new unique anchor.
   * If `name` is undefined, the generated anchor will use 'a' as a prefix.
   */
  createAlias(node2, name2) {
    if (!node2.anchor) {
      const prev = anchorNames(this);
      node2.anchor = // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
      !name2 || prev.has(name2) ? findNewAnchor(name2 || "a", prev) : name2;
    }
    return new Alias(node2.anchor);
  }
  createNode(value, replacer, options) {
    let _replacer = void 0;
    if (typeof replacer === "function") {
      value = replacer.call({ "": value }, "", value);
      _replacer = replacer;
    } else if (Array.isArray(replacer)) {
      const keyToStr = (v) => typeof v === "number" || v instanceof String || v instanceof Number;
      const asStr = replacer.filter(keyToStr).map(String);
      if (asStr.length > 0)
        replacer = replacer.concat(asStr);
      _replacer = replacer;
    } else if (options === void 0 && replacer) {
      options = replacer;
      replacer = void 0;
    }
    const { aliasDuplicateObjects, anchorPrefix, flow: flow3, keepUndefined, onTagObj, tag } = options ?? {};
    const { onAnchor, setAnchors, sourceObjects } = createNodeAnchors(
      this,
      // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
      anchorPrefix || "a"
    );
    const ctx = {
      aliasDuplicateObjects: aliasDuplicateObjects ?? true,
      keepUndefined: keepUndefined ?? false,
      onAnchor,
      onTagObj,
      replacer: _replacer,
      schema: this.schema,
      sourceObjects
    };
    const node2 = createNode(value, tag, ctx);
    if (flow3 && isCollection(node2))
      node2.flow = true;
    setAnchors();
    return node2;
  }
  /**
   * Convert a key and a value into a `Pair` using the current schema,
   * recursively wrapping all values as `Scalar` or `Collection` nodes.
   */
  createPair(key, value, options = {}) {
    const k = this.createNode(key, null, options);
    const v = this.createNode(value, null, options);
    return new Pair(k, v);
  }
  /**
   * Removes a value from the document.
   * @returns `true` if the item was found and removed.
   */
  delete(key) {
    return assertCollection(this.contents) ? this.contents.delete(key) : false;
  }
  /**
   * Removes a value from the document.
   * @returns `true` if the item was found and removed.
   */
  deleteIn(path2) {
    if (isEmptyPath(path2)) {
      if (this.contents == null)
        return false;
      this.contents = null;
      return true;
    }
    return assertCollection(this.contents) ? this.contents.deleteIn(path2) : false;
  }
  /**
   * Returns item at `key`, or `undefined` if not found. By default unwraps
   * scalar values from their surrounding node; to disable set `keepScalar` to
   * `true` (collections are always returned intact).
   */
  get(key, keepScalar) {
    return isCollection(this.contents) ? this.contents.get(key, keepScalar) : void 0;
  }
  /**
   * Returns item at `path`, or `undefined` if not found. By default unwraps
   * scalar values from their surrounding node; to disable set `keepScalar` to
   * `true` (collections are always returned intact).
   */
  getIn(path2, keepScalar) {
    if (isEmptyPath(path2))
      return !keepScalar && isScalar(this.contents) ? this.contents.value : this.contents;
    return isCollection(this.contents) ? this.contents.getIn(path2, keepScalar) : void 0;
  }
  /**
   * Checks if the document includes a value with the key `key`.
   */
  has(key) {
    return isCollection(this.contents) ? this.contents.has(key) : false;
  }
  /**
   * Checks if the document includes a value at `path`.
   */
  hasIn(path2) {
    if (isEmptyPath(path2))
      return this.contents !== void 0;
    return isCollection(this.contents) ? this.contents.hasIn(path2) : false;
  }
  /**
   * Sets a value in this document. For `!!set`, `value` needs to be a
   * boolean to add/remove the item from the set.
   */
  set(key, value) {
    if (this.contents == null) {
      this.contents = collectionFromPath(this.schema, [key], value);
    } else if (assertCollection(this.contents)) {
      this.contents.set(key, value);
    }
  }
  /**
   * Sets a value in this document. For `!!set`, `value` needs to be a
   * boolean to add/remove the item from the set.
   */
  setIn(path2, value) {
    if (isEmptyPath(path2)) {
      this.contents = value;
    } else if (this.contents == null) {
      this.contents = collectionFromPath(this.schema, Array.from(path2), value);
    } else if (assertCollection(this.contents)) {
      this.contents.setIn(path2, value);
    }
  }
  /**
   * Change the YAML version and schema used by the document.
   * A `null` version disables support for directives, explicit tags, anchors, and aliases.
   * It also requires the `schema` option to be given as a `Schema` instance value.
   *
   * Overrides all previously set schema options.
   */
  setSchema(version, options = {}) {
    if (typeof version === "number")
      version = String(version);
    let opt;
    switch (version) {
      case "1.1":
        if (this.directives)
          this.directives.yaml.version = "1.1";
        else
          this.directives = new Directives({ version: "1.1" });
        opt = { resolveKnownTags: false, schema: "yaml-1.1" };
        break;
      case "1.2":
      case "next":
        if (this.directives)
          this.directives.yaml.version = version;
        else
          this.directives = new Directives({ version });
        opt = { resolveKnownTags: true, schema: "core" };
        break;
      case null:
        if (this.directives)
          delete this.directives;
        opt = null;
        break;
      default: {
        const sv = JSON.stringify(version);
        throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${sv}`);
      }
    }
    if (options.schema instanceof Object)
      this.schema = options.schema;
    else if (opt)
      this.schema = new Schema(Object.assign(opt, options));
    else
      throw new Error(`With a null YAML version, the { schema: Schema } option is required`);
  }
  // json & jsonArg are only used from toJSON()
  toJS({ json, jsonArg, mapAsMap, maxAliasCount, onAnchor, reviver } = {}) {
    const ctx = {
      anchors: /* @__PURE__ */ new Map(),
      doc: this,
      keep: !json,
      mapAsMap: mapAsMap === true,
      mapKeyWarned: false,
      maxAliasCount: typeof maxAliasCount === "number" ? maxAliasCount : 100
    };
    const res = toJS(this.contents, jsonArg ?? "", ctx);
    if (typeof onAnchor === "function")
      for (const { count, res: res2 } of ctx.anchors.values())
        onAnchor(res2, count);
    return typeof reviver === "function" ? applyReviver(reviver, { "": res }, "", res) : res;
  }
  /**
   * A JSON representation of the document `contents`.
   *
   * @param jsonArg Used by `JSON.stringify` to indicate the array index or
   *   property name.
   */
  toJSON(jsonArg, onAnchor) {
    return this.toJS({ json: true, jsonArg, mapAsMap: false, onAnchor });
  }
  /** A YAML representation of the document. */
  toString(options = {}) {
    if (this.errors.length > 0)
      throw new Error("Document with errors cannot be stringified");
    if ("indent" in options && (!Number.isInteger(options.indent) || Number(options.indent) <= 0)) {
      const s = JSON.stringify(options.indent);
      throw new Error(`"indent" option must be a positive integer, not ${s}`);
    }
    return stringifyDocument(this, options);
  }
};
function assertCollection(contents) {
  if (isCollection(contents))
    return true;
  throw new Error("Expected a YAML collection as document contents");
}

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/errors.js
var YAMLError = class extends Error {
  constructor(name2, pos, code4, message) {
    super();
    this.name = name2;
    this.code = code4;
    this.message = message;
    this.pos = pos;
  }
};
var YAMLParseError = class extends YAMLError {
  constructor(pos, code4, message) {
    super("YAMLParseError", pos, code4, message);
  }
};
var YAMLWarning = class extends YAMLError {
  constructor(pos, code4, message) {
    super("YAMLWarning", pos, code4, message);
  }
};
var prettifyError = (src, lc) => (error) => {
  if (error.pos[0] === -1)
    return;
  error.linePos = error.pos.map((pos) => lc.linePos(pos));
  const { line, col } = error.linePos[0];
  error.message += ` at line ${line}, column ${col}`;
  let ci = col - 1;
  let lineStr = src.substring(lc.lineStarts[line - 1], lc.lineStarts[line]).replace(/[\n\r]+$/, "");
  if (ci >= 60 && lineStr.length > 80) {
    const trimStart = Math.min(ci - 39, lineStr.length - 79);
    lineStr = "\u2026" + lineStr.substring(trimStart);
    ci -= trimStart - 1;
  }
  if (lineStr.length > 80)
    lineStr = lineStr.substring(0, 79) + "\u2026";
  if (line > 1 && /^ *$/.test(lineStr.substring(0, ci))) {
    let prev = src.substring(lc.lineStarts[line - 2], lc.lineStarts[line - 1]);
    if (prev.length > 80)
      prev = prev.substring(0, 79) + "\u2026\n";
    lineStr = prev + lineStr;
  }
  if (/[^ ]/.test(lineStr)) {
    let count = 1;
    const end = error.linePos[1];
    if (end?.line === line && end.col > col) {
      count = Math.max(1, Math.min(end.col - col, 80 - ci));
    }
    const pointer = " ".repeat(ci) + "^".repeat(count);
    error.message += `:

${lineStr}
${pointer}
`;
  }
};

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/compose/resolve-props.js
function resolveProps(tokens, { flow: flow3, indicator, next, offset, onError, parentIndent, startOnNewline }) {
  let spaceBefore = false;
  let atNewline = startOnNewline;
  let hasSpace = startOnNewline;
  let comment = "";
  let commentSep = "";
  let hasNewline = false;
  let reqSpace = false;
  let tab2 = null;
  let anchor = null;
  let tag = null;
  let newlineAfterProp = null;
  let comma = null;
  let found = null;
  let start2 = null;
  for (const token of tokens) {
    if (reqSpace) {
      if (token.type !== "space" && token.type !== "newline" && token.type !== "comma")
        onError(token.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space");
      reqSpace = false;
    }
    if (tab2) {
      if (atNewline && token.type !== "comment" && token.type !== "newline") {
        onError(tab2, "TAB_AS_INDENT", "Tabs are not allowed as indentation");
      }
      tab2 = null;
    }
    switch (token.type) {
      case "space":
        if (!flow3 && (indicator !== "doc-start" || next?.type !== "flow-collection") && token.source.includes("	")) {
          tab2 = token;
        }
        hasSpace = true;
        break;
      case "comment": {
        if (!hasSpace)
          onError(token, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
        const cb = token.source.substring(1) || " ";
        if (!comment)
          comment = cb;
        else
          comment += commentSep + cb;
        commentSep = "";
        atNewline = false;
        break;
      }
      case "newline":
        if (atNewline) {
          if (comment)
            comment += token.source;
          else if (!found || indicator !== "seq-item-ind")
            spaceBefore = true;
        } else
          commentSep += token.source;
        atNewline = true;
        hasNewline = true;
        if (anchor || tag)
          newlineAfterProp = token;
        hasSpace = true;
        break;
      case "anchor":
        if (anchor)
          onError(token, "MULTIPLE_ANCHORS", "A node can have at most one anchor");
        if (token.source.endsWith(":"))
          onError(token.offset + token.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", true);
        anchor = token;
        start2 ?? (start2 = token.offset);
        atNewline = false;
        hasSpace = false;
        reqSpace = true;
        break;
      case "tag": {
        if (tag)
          onError(token, "MULTIPLE_TAGS", "A node can have at most one tag");
        tag = token;
        start2 ?? (start2 = token.offset);
        atNewline = false;
        hasSpace = false;
        reqSpace = true;
        break;
      }
      case indicator:
        if (anchor || tag)
          onError(token, "BAD_PROP_ORDER", `Anchors and tags must be after the ${token.source} indicator`);
        if (found)
          onError(token, "UNEXPECTED_TOKEN", `Unexpected ${token.source} in ${flow3 ?? "collection"}`);
        found = token;
        atNewline = indicator === "seq-item-ind" || indicator === "explicit-key-ind";
        hasSpace = false;
        break;
      case "comma":
        if (flow3) {
          if (comma)
            onError(token, "UNEXPECTED_TOKEN", `Unexpected , in ${flow3}`);
          comma = token;
          atNewline = false;
          hasSpace = false;
          break;
        }
      // else fallthrough
      default:
        onError(token, "UNEXPECTED_TOKEN", `Unexpected ${token.type} token`);
        atNewline = false;
        hasSpace = false;
    }
  }
  const last = tokens[tokens.length - 1];
  const end = last ? last.offset + last.source.length : offset;
  if (reqSpace && next && next.type !== "space" && next.type !== "newline" && next.type !== "comma" && (next.type !== "scalar" || next.source !== "")) {
    onError(next.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space");
  }
  if (tab2 && (atNewline && tab2.indent <= parentIndent || next?.type === "block-map" || next?.type === "block-seq"))
    onError(tab2, "TAB_AS_INDENT", "Tabs are not allowed as indentation");
  return {
    comma,
    found,
    spaceBefore,
    comment,
    hasNewline,
    anchor,
    tag,
    newlineAfterProp,
    end,
    start: start2 ?? end
  };
}

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/compose/util-contains-newline.js
function containsNewline(key) {
  if (!key)
    return null;
  switch (key.type) {
    case "alias":
    case "scalar":
    case "double-quoted-scalar":
    case "single-quoted-scalar":
      if (key.source.includes("\n"))
        return true;
      if (key.end) {
        for (const st of key.end)
          if (st.type === "newline")
            return true;
      }
      return false;
    case "flow-collection":
      for (const it of key.items) {
        for (const st of it.start)
          if (st.type === "newline")
            return true;
        if (it.sep) {
          for (const st of it.sep)
            if (st.type === "newline")
              return true;
        }
        if (containsNewline(it.key) || containsNewline(it.value))
          return true;
      }
      return false;
    default:
      return true;
  }
}

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/compose/util-flow-indent-check.js
function flowIndentCheck(indent2, fc, onError) {
  if (fc?.type === "flow-collection") {
    const end = fc.end[0];
    if (end.indent === indent2 && (end.source === "]" || end.source === "}") && containsNewline(fc)) {
      const msg = "Flow end indicator should be more indented than parent";
      onError(end, "BAD_INDENT", msg, true);
    }
  }
}

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/compose/util-map-includes.js
function mapIncludes(ctx, items, search2) {
  const { uniqueKeys } = ctx.options;
  if (uniqueKeys === false)
    return false;
  const isEqual = typeof uniqueKeys === "function" ? uniqueKeys : (a, b) => a === b || isScalar(a) && isScalar(b) && a.value === b.value;
  return items.some((pair2) => isEqual(pair2.key, search2));
}

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/compose/resolve-block-map.js
var startColMsg = "All mapping items must start at the same column";
function resolveBlockMap({ composeNode: composeNode2, composeEmptyNode: composeEmptyNode2 }, ctx, bm, onError, tag) {
  const NodeClass = tag?.nodeClass ?? YAMLMap;
  const map4 = new NodeClass(ctx.schema);
  if (ctx.atRoot)
    ctx.atRoot = false;
  let offset = bm.offset;
  let commentEnd = null;
  for (const collItem of bm.items) {
    const { start: start2, key, sep, value } = collItem;
    const keyProps = resolveProps(start2, {
      indicator: "explicit-key-ind",
      next: key ?? sep?.[0],
      offset,
      onError,
      parentIndent: bm.indent,
      startOnNewline: true
    });
    const implicitKey = !keyProps.found;
    if (implicitKey) {
      if (key) {
        if (key.type === "block-seq")
          onError(offset, "BLOCK_AS_IMPLICIT_KEY", "A block sequence may not be used as an implicit map key");
        else if ("indent" in key && key.indent !== bm.indent)
          onError(offset, "BAD_INDENT", startColMsg);
      }
      if (!keyProps.anchor && !keyProps.tag && !sep) {
        commentEnd = keyProps.end;
        if (keyProps.comment) {
          if (map4.comment)
            map4.comment += "\n" + keyProps.comment;
          else
            map4.comment = keyProps.comment;
        }
        continue;
      }
      if (keyProps.newlineAfterProp || containsNewline(key)) {
        onError(key ?? start2[start2.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
      }
    } else if (keyProps.found?.indent !== bm.indent) {
      onError(offset, "BAD_INDENT", startColMsg);
    }
    ctx.atKey = true;
    const keyStart = keyProps.end;
    const keyNode = key ? composeNode2(ctx, key, keyProps, onError) : composeEmptyNode2(ctx, keyStart, start2, null, keyProps, onError);
    if (ctx.schema.compat)
      flowIndentCheck(bm.indent, key, onError);
    ctx.atKey = false;
    if (mapIncludes(ctx, map4.items, keyNode))
      onError(keyStart, "DUPLICATE_KEY", "Map keys must be unique");
    const valueProps = resolveProps(sep ?? [], {
      indicator: "map-value-ind",
      next: value,
      offset: keyNode.range[2],
      onError,
      parentIndent: bm.indent,
      startOnNewline: !key || key.type === "block-scalar"
    });
    offset = valueProps.end;
    if (valueProps.found) {
      if (implicitKey) {
        if (value?.type === "block-map" && !valueProps.hasNewline)
          onError(offset, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings");
        if (ctx.options.strict && keyProps.start < valueProps.found.offset - 1024)
          onError(keyNode.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key");
      }
      const valueNode = value ? composeNode2(ctx, value, valueProps, onError) : composeEmptyNode2(ctx, offset, sep, null, valueProps, onError);
      if (ctx.schema.compat)
        flowIndentCheck(bm.indent, value, onError);
      offset = valueNode.range[2];
      const pair2 = new Pair(keyNode, valueNode);
      if (ctx.options.keepSourceTokens)
        pair2.srcToken = collItem;
      map4.items.push(pair2);
    } else {
      if (implicitKey)
        onError(keyNode.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values");
      if (valueProps.comment) {
        if (keyNode.comment)
          keyNode.comment += "\n" + valueProps.comment;
        else
          keyNode.comment = valueProps.comment;
      }
      const pair2 = new Pair(keyNode);
      if (ctx.options.keepSourceTokens)
        pair2.srcToken = collItem;
      map4.items.push(pair2);
    }
  }
  if (commentEnd && commentEnd < offset)
    onError(commentEnd, "IMPOSSIBLE", "Map comment with trailing content");
  map4.range = [bm.offset, offset, commentEnd ?? offset];
  return map4;
}

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/compose/resolve-block-seq.js
function resolveBlockSeq({ composeNode: composeNode2, composeEmptyNode: composeEmptyNode2 }, ctx, bs, onError, tag) {
  const NodeClass = tag?.nodeClass ?? YAMLSeq;
  const seq2 = new NodeClass(ctx.schema);
  if (ctx.atRoot)
    ctx.atRoot = false;
  if (ctx.atKey)
    ctx.atKey = false;
  let offset = bs.offset;
  let commentEnd = null;
  for (const { start: start2, value } of bs.items) {
    const props = resolveProps(start2, {
      indicator: "seq-item-ind",
      next: value,
      offset,
      onError,
      parentIndent: bs.indent,
      startOnNewline: true
    });
    if (!props.found) {
      if (props.anchor || props.tag || value) {
        if (value?.type === "block-seq")
          onError(props.end, "BAD_INDENT", "All sequence items must start at the same column");
        else
          onError(offset, "MISSING_CHAR", "Sequence item without - indicator");
      } else {
        commentEnd = props.end;
        if (props.comment)
          seq2.comment = props.comment;
        continue;
      }
    }
    const node2 = value ? composeNode2(ctx, value, props, onError) : composeEmptyNode2(ctx, props.end, start2, null, props, onError);
    if (ctx.schema.compat)
      flowIndentCheck(bs.indent, value, onError);
    offset = node2.range[2];
    seq2.items.push(node2);
  }
  seq2.range = [bs.offset, offset, commentEnd ?? offset];
  return seq2;
}

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/compose/resolve-end.js
function resolveEnd(end, offset, reqSpace, onError) {
  let comment = "";
  if (end) {
    let hasSpace = false;
    let sep = "";
    for (const token of end) {
      const { source, type } = token;
      switch (type) {
        case "space":
          hasSpace = true;
          break;
        case "comment": {
          if (reqSpace && !hasSpace)
            onError(token, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
          const cb = source.substring(1) || " ";
          if (!comment)
            comment = cb;
          else
            comment += sep + cb;
          sep = "";
          break;
        }
        case "newline":
          if (comment)
            sep += source;
          hasSpace = true;
          break;
        default:
          onError(token, "UNEXPECTED_TOKEN", `Unexpected ${type} at node end`);
      }
      offset += source.length;
    }
  }
  return { comment, offset };
}

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/compose/resolve-flow-collection.js
var blockMsg = "Block collections are not allowed within flow collections";
var isBlock = (token) => token && (token.type === "block-map" || token.type === "block-seq");
function resolveFlowCollection({ composeNode: composeNode2, composeEmptyNode: composeEmptyNode2 }, ctx, fc, onError, tag) {
  const isMap2 = fc.start.source === "{";
  const fcName = isMap2 ? "flow map" : "flow sequence";
  const NodeClass = tag?.nodeClass ?? (isMap2 ? YAMLMap : YAMLSeq);
  const coll = new NodeClass(ctx.schema);
  coll.flow = true;
  const atRoot = ctx.atRoot;
  if (atRoot)
    ctx.atRoot = false;
  if (ctx.atKey)
    ctx.atKey = false;
  let offset = fc.offset + fc.start.source.length;
  for (let i = 0; i < fc.items.length; ++i) {
    const collItem = fc.items[i];
    const { start: start2, key, sep, value } = collItem;
    const props = resolveProps(start2, {
      flow: fcName,
      indicator: "explicit-key-ind",
      next: key ?? sep?.[0],
      offset,
      onError,
      parentIndent: fc.indent,
      startOnNewline: false
    });
    if (!props.found) {
      if (!props.anchor && !props.tag && !sep && !value) {
        if (i === 0 && props.comma)
          onError(props.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${fcName}`);
        else if (i < fc.items.length - 1)
          onError(props.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${fcName}`);
        if (props.comment) {
          if (coll.comment)
            coll.comment += "\n" + props.comment;
          else
            coll.comment = props.comment;
        }
        offset = props.end;
        continue;
      }
      if (!isMap2 && ctx.options.strict && containsNewline(key))
        onError(
          key,
          // checked by containsNewline()
          "MULTILINE_IMPLICIT_KEY",
          "Implicit keys of flow sequence pairs need to be on a single line"
        );
    }
    if (i === 0) {
      if (props.comma)
        onError(props.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${fcName}`);
    } else {
      if (!props.comma)
        onError(props.start, "MISSING_CHAR", `Missing , between ${fcName} items`);
      if (props.comment) {
        let prevItemComment = "";
        loop: for (const st of start2) {
          switch (st.type) {
            case "comma":
            case "space":
              break;
            case "comment":
              prevItemComment = st.source.substring(1);
              break loop;
            default:
              break loop;
          }
        }
        if (prevItemComment) {
          let prev = coll.items[coll.items.length - 1];
          if (isPair(prev))
            prev = prev.value ?? prev.key;
          if (prev.comment)
            prev.comment += "\n" + prevItemComment;
          else
            prev.comment = prevItemComment;
          props.comment = props.comment.substring(prevItemComment.length + 1);
        }
      }
    }
    if (!isMap2 && !sep && !props.found) {
      const valueNode = value ? composeNode2(ctx, value, props, onError) : composeEmptyNode2(ctx, props.end, sep, null, props, onError);
      coll.items.push(valueNode);
      offset = valueNode.range[2];
      if (isBlock(value))
        onError(valueNode.range, "BLOCK_IN_FLOW", blockMsg);
    } else {
      ctx.atKey = true;
      const keyStart = props.end;
      const keyNode = key ? composeNode2(ctx, key, props, onError) : composeEmptyNode2(ctx, keyStart, start2, null, props, onError);
      if (isBlock(key))
        onError(keyNode.range, "BLOCK_IN_FLOW", blockMsg);
      ctx.atKey = false;
      const valueProps = resolveProps(sep ?? [], {
        flow: fcName,
        indicator: "map-value-ind",
        next: value,
        offset: keyNode.range[2],
        onError,
        parentIndent: fc.indent,
        startOnNewline: false
      });
      if (valueProps.found) {
        if (!isMap2 && !props.found && ctx.options.strict) {
          if (sep)
            for (const st of sep) {
              if (st === valueProps.found)
                break;
              if (st.type === "newline") {
                onError(st, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
                break;
              }
            }
          if (props.start < valueProps.found.offset - 1024)
            onError(valueProps.found, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key");
        }
      } else if (value) {
        if ("source" in value && value.source?.[0] === ":")
          onError(value, "MISSING_CHAR", `Missing space after : in ${fcName}`);
        else
          onError(valueProps.start, "MISSING_CHAR", `Missing , or : between ${fcName} items`);
      }
      const valueNode = value ? composeNode2(ctx, value, valueProps, onError) : valueProps.found ? composeEmptyNode2(ctx, valueProps.end, sep, null, valueProps, onError) : null;
      if (valueNode) {
        if (isBlock(value))
          onError(valueNode.range, "BLOCK_IN_FLOW", blockMsg);
      } else if (valueProps.comment) {
        if (keyNode.comment)
          keyNode.comment += "\n" + valueProps.comment;
        else
          keyNode.comment = valueProps.comment;
      }
      const pair2 = new Pair(keyNode, valueNode);
      if (ctx.options.keepSourceTokens)
        pair2.srcToken = collItem;
      if (isMap2) {
        const map4 = coll;
        if (mapIncludes(ctx, map4.items, keyNode))
          onError(keyStart, "DUPLICATE_KEY", "Map keys must be unique");
        map4.items.push(pair2);
      } else {
        const map4 = new YAMLMap(ctx.schema);
        map4.flow = true;
        map4.items.push(pair2);
        const endRange = (valueNode ?? keyNode).range;
        map4.range = [keyNode.range[0], endRange[1], endRange[2]];
        coll.items.push(map4);
      }
      offset = valueNode ? valueNode.range[2] : valueProps.end;
    }
  }
  const expectedEnd = isMap2 ? "}" : "]";
  const [ce, ...ee] = fc.end;
  let cePos = offset;
  if (ce?.source === expectedEnd)
    cePos = ce.offset + ce.source.length;
  else {
    const name2 = fcName[0].toUpperCase() + fcName.substring(1);
    const msg = atRoot ? `${name2} must end with a ${expectedEnd}` : `${name2} in block collection must be sufficiently indented and end with a ${expectedEnd}`;
    onError(offset, atRoot ? "MISSING_CHAR" : "BAD_INDENT", msg);
    if (ce && ce.source.length !== 1)
      ee.unshift(ce);
  }
  if (ee.length > 0) {
    const end = resolveEnd(ee, cePos, ctx.options.strict, onError);
    if (end.comment) {
      if (coll.comment)
        coll.comment += "\n" + end.comment;
      else
        coll.comment = end.comment;
    }
    coll.range = [fc.offset, cePos, end.offset];
  } else {
    coll.range = [fc.offset, cePos, cePos];
  }
  return coll;
}

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/compose/compose-collection.js
function resolveCollection(CN2, ctx, token, onError, tagName, tag) {
  const coll = token.type === "block-map" ? resolveBlockMap(CN2, ctx, token, onError, tag) : token.type === "block-seq" ? resolveBlockSeq(CN2, ctx, token, onError, tag) : resolveFlowCollection(CN2, ctx, token, onError, tag);
  const Coll = coll.constructor;
  if (tagName === "!" || tagName === Coll.tagName) {
    coll.tag = Coll.tagName;
    return coll;
  }
  if (tagName)
    coll.tag = tagName;
  return coll;
}
function composeCollection(CN2, ctx, token, props, onError) {
  const tagToken = props.tag;
  const tagName = !tagToken ? null : ctx.directives.tagName(tagToken.source, (msg) => onError(tagToken, "TAG_RESOLVE_FAILED", msg));
  if (token.type === "block-seq") {
    const { anchor, newlineAfterProp: nl } = props;
    const lastProp = anchor && tagToken ? anchor.offset > tagToken.offset ? anchor : tagToken : anchor ?? tagToken;
    if (lastProp && (!nl || nl.offset < lastProp.offset)) {
      const message = "Missing newline after block sequence props";
      onError(lastProp, "MISSING_CHAR", message);
    }
  }
  const expType = token.type === "block-map" ? "map" : token.type === "block-seq" ? "seq" : token.start.source === "{" ? "map" : "seq";
  if (!tagToken || !tagName || tagName === "!" || tagName === YAMLMap.tagName && expType === "map" || tagName === YAMLSeq.tagName && expType === "seq") {
    return resolveCollection(CN2, ctx, token, onError, tagName);
  }
  let tag = ctx.schema.tags.find((t) => t.tag === tagName && t.collection === expType);
  if (!tag) {
    const kt = ctx.schema.knownTags[tagName];
    if (kt?.collection === expType) {
      ctx.schema.tags.push(Object.assign({}, kt, { default: false }));
      tag = kt;
    } else {
      if (kt) {
        onError(tagToken, "BAD_COLLECTION_TYPE", `${kt.tag} used for ${expType} collection, but expects ${kt.collection ?? "scalar"}`, true);
      } else {
        onError(tagToken, "TAG_RESOLVE_FAILED", `Unresolved tag: ${tagName}`, true);
      }
      return resolveCollection(CN2, ctx, token, onError, tagName);
    }
  }
  const coll = resolveCollection(CN2, ctx, token, onError, tagName, tag);
  const res = tag.resolve?.(coll, (msg) => onError(tagToken, "TAG_RESOLVE_FAILED", msg), ctx.options) ?? coll;
  const node2 = isNode(res) ? res : new Scalar(res);
  node2.range = coll.range;
  node2.tag = tagName;
  if (tag?.format)
    node2.format = tag.format;
  return node2;
}

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/compose/resolve-block-scalar.js
function resolveBlockScalar(ctx, scalar, onError) {
  const start2 = scalar.offset;
  const header = parseBlockScalarHeader(scalar, ctx.options.strict, onError);
  if (!header)
    return { value: "", type: null, comment: "", range: [start2, start2, start2] };
  const type = header.mode === ">" ? Scalar.BLOCK_FOLDED : Scalar.BLOCK_LITERAL;
  const lines = scalar.source ? splitLines(scalar.source) : [];
  let chompStart = lines.length;
  for (let i = lines.length - 1; i >= 0; --i) {
    const content3 = lines[i][1];
    if (content3 === "" || content3 === "\r")
      chompStart = i;
    else
      break;
  }
  if (chompStart === 0) {
    const value2 = header.chomp === "+" && lines.length > 0 ? "\n".repeat(Math.max(1, lines.length - 1)) : "";
    let end2 = start2 + header.length;
    if (scalar.source)
      end2 += scalar.source.length;
    return { value: value2, type, comment: header.comment, range: [start2, end2, end2] };
  }
  let trimIndent = scalar.indent + header.indent;
  let offset = scalar.offset + header.length;
  let contentStart = 0;
  for (let i = 0; i < chompStart; ++i) {
    const [indent2, content3] = lines[i];
    if (content3 === "" || content3 === "\r") {
      if (header.indent === 0 && indent2.length > trimIndent)
        trimIndent = indent2.length;
    } else {
      if (indent2.length < trimIndent) {
        const message = "Block scalars with more-indented leading empty lines must use an explicit indentation indicator";
        onError(offset + indent2.length, "MISSING_CHAR", message);
      }
      if (header.indent === 0)
        trimIndent = indent2.length;
      contentStart = i;
      if (trimIndent === 0 && !ctx.atRoot) {
        const message = "Block scalar values in collections must be indented";
        onError(offset, "BAD_INDENT", message);
      }
      break;
    }
    offset += indent2.length + content3.length + 1;
  }
  for (let i = lines.length - 1; i >= chompStart; --i) {
    if (lines[i][0].length > trimIndent)
      chompStart = i + 1;
  }
  let value = "";
  let sep = "";
  let prevMoreIndented = false;
  for (let i = 0; i < contentStart; ++i)
    value += lines[i][0].slice(trimIndent) + "\n";
  for (let i = contentStart; i < chompStart; ++i) {
    let [indent2, content3] = lines[i];
    offset += indent2.length + content3.length + 1;
    const crlf = content3[content3.length - 1] === "\r";
    if (crlf)
      content3 = content3.slice(0, -1);
    if (content3 && indent2.length < trimIndent) {
      const src = header.indent ? "explicit indentation indicator" : "first line";
      const message = `Block scalar lines must not be less indented than their ${src}`;
      onError(offset - content3.length - (crlf ? 2 : 1), "BAD_INDENT", message);
      indent2 = "";
    }
    if (type === Scalar.BLOCK_LITERAL) {
      value += sep + indent2.slice(trimIndent) + content3;
      sep = "\n";
    } else if (indent2.length > trimIndent || content3[0] === "	") {
      if (sep === " ")
        sep = "\n";
      else if (!prevMoreIndented && sep === "\n")
        sep = "\n\n";
      value += sep + indent2.slice(trimIndent) + content3;
      sep = "\n";
      prevMoreIndented = true;
    } else if (content3 === "") {
      if (sep === "\n")
        value += "\n";
      else
        sep = "\n";
    } else {
      value += sep + content3;
      sep = " ";
      prevMoreIndented = false;
    }
  }
  switch (header.chomp) {
    case "-":
      break;
    case "+":
      for (let i = chompStart; i < lines.length; ++i)
        value += "\n" + lines[i][0].slice(trimIndent);
      if (value[value.length - 1] !== "\n")
        value += "\n";
      break;
    default:
      value += "\n";
  }
  const end = start2 + header.length + scalar.source.length;
  return { value, type, comment: header.comment, range: [start2, end, end] };
}
function parseBlockScalarHeader({ offset, props }, strict, onError) {
  if (props[0].type !== "block-scalar-header") {
    onError(props[0], "IMPOSSIBLE", "Block scalar header not found");
    return null;
  }
  const { source } = props[0];
  const mode = source[0];
  let indent2 = 0;
  let chomp = "";
  let error = -1;
  for (let i = 1; i < source.length; ++i) {
    const ch = source[i];
    if (!chomp && (ch === "-" || ch === "+"))
      chomp = ch;
    else {
      const n = Number(ch);
      if (!indent2 && n)
        indent2 = n;
      else if (error === -1)
        error = offset + i;
    }
  }
  if (error !== -1)
    onError(error, "UNEXPECTED_TOKEN", `Block scalar header includes extra characters: ${source}`);
  let hasSpace = false;
  let comment = "";
  let length = source.length;
  for (let i = 1; i < props.length; ++i) {
    const token = props[i];
    switch (token.type) {
      case "space":
        hasSpace = true;
      // fallthrough
      case "newline":
        length += token.source.length;
        break;
      case "comment":
        if (strict && !hasSpace) {
          const message = "Comments must be separated from other tokens by white space characters";
          onError(token, "MISSING_CHAR", message);
        }
        length += token.source.length;
        comment = token.source.substring(1);
        break;
      case "error":
        onError(token, "UNEXPECTED_TOKEN", token.message);
        length += token.source.length;
        break;
      /* istanbul ignore next should not happen */
      default: {
        const message = `Unexpected token in block scalar header: ${token.type}`;
        onError(token, "UNEXPECTED_TOKEN", message);
        const ts = token.source;
        if (ts && typeof ts === "string")
          length += ts.length;
      }
    }
  }
  return { mode, indent: indent2, chomp, comment, length };
}
function splitLines(source) {
  const split = source.split(/\n( *)/);
  const first = split[0];
  const m = first.match(/^( *)/);
  const line0 = m?.[1] ? [m[1], first.slice(m[1].length)] : ["", first];
  const lines = [line0];
  for (let i = 1; i < split.length; i += 2)
    lines.push([split[i], split[i + 1]]);
  return lines;
}

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/compose/resolve-flow-scalar.js
function resolveFlowScalar(scalar, strict, onError) {
  const { offset, type, source, end } = scalar;
  let _type;
  let value;
  const _onError = (rel, code4, msg) => onError(offset + rel, code4, msg);
  switch (type) {
    case "scalar":
      _type = Scalar.PLAIN;
      value = plainValue(source, _onError);
      break;
    case "single-quoted-scalar":
      _type = Scalar.QUOTE_SINGLE;
      value = singleQuotedValue(source, _onError);
      break;
    case "double-quoted-scalar":
      _type = Scalar.QUOTE_DOUBLE;
      value = doubleQuotedValue(source, _onError);
      break;
    /* istanbul ignore next should not happen */
    default:
      onError(scalar, "UNEXPECTED_TOKEN", `Expected a flow scalar value, but found: ${type}`);
      return {
        value: "",
        type: null,
        comment: "",
        range: [offset, offset + source.length, offset + source.length]
      };
  }
  const valueEnd = offset + source.length;
  const re2 = resolveEnd(end, valueEnd, strict, onError);
  return {
    value,
    type: _type,
    comment: re2.comment,
    range: [offset, valueEnd, re2.offset]
  };
}
function plainValue(source, onError) {
  let badChar = "";
  switch (source[0]) {
    /* istanbul ignore next should not happen */
    case "	":
      badChar = "a tab character";
      break;
    case ",":
      badChar = "flow indicator character ,";
      break;
    case "%":
      badChar = "directive indicator character %";
      break;
    case "|":
    case ">": {
      badChar = `block scalar indicator ${source[0]}`;
      break;
    }
    case "@":
    case "`": {
      badChar = `reserved character ${source[0]}`;
      break;
    }
  }
  if (badChar)
    onError(0, "BAD_SCALAR_START", `Plain value cannot start with ${badChar}`);
  return unfoldLines(source);
}
function singleQuotedValue(source, onError) {
  if (source[source.length - 1] !== "'" || source.length === 1)
    onError(source.length, "MISSING_CHAR", "Missing closing 'quote");
  return unfoldLines(source.slice(1, -1)).replace(/''/g, "'");
}
function unfoldLines(source) {
  const line = /(.*?)\r?\n/sy;
  let match = line.exec(source);
  if (!match)
    return source;
  let trimEnd, trimBoth;
  try {
    trimEnd = new RegExp("(?<![ 	])[ 	]+$");
    trimBoth = new RegExp("^[ 	]+|(?<![ 	])[ 	]+$", "g");
  } catch {
    trimEnd = /[ \t]+$/;
    trimBoth = /^[ \t]+|[ \t]+$/g;
  }
  let res = match[1].replace(trimEnd, "");
  let sep = " ";
  let pos = line.lastIndex;
  while (match = line.exec(source)) {
    const lm = match[1].replace(trimBoth, "");
    if (lm === "") {
      if (sep === "\n")
        res += sep;
      else
        sep = "\n";
    } else {
      res += sep + lm;
      sep = " ";
    }
    pos = line.lastIndex;
  }
  const last = /[ \t]*(.*)/sy;
  last.lastIndex = pos;
  match = last.exec(source);
  return res + sep + (match?.[1] ?? "");
}
function doubleQuotedValue(source, onError) {
  let res = "";
  for (let i = 1; i < source.length - 1; ++i) {
    const ch = source[i];
    if (ch === "\r" && source[i + 1] === "\n")
      continue;
    if (ch === "\n") {
      const { fold, offset } = foldNewline(source, i);
      res += fold;
      i = offset;
    } else if (ch === "\\") {
      let next = source[++i];
      const cc = escapeCodes[next];
      if (cc)
        res += cc;
      else if (next === "\n") {
        next = source[i + 1];
        while (next === " " || next === "	")
          next = source[++i + 1];
      } else if (next === "\r" && source[i + 1] === "\n") {
        next = source[++i + 1];
        while (next === " " || next === "	")
          next = source[++i + 1];
      } else if (next === "x" || next === "u" || next === "U") {
        const length = next === "x" ? 2 : next === "u" ? 4 : 8;
        res += parseCharCode(source, i + 1, length, onError);
        i += length;
      } else {
        const raw = source.substr(i - 1, 2);
        onError(i - 1, "BAD_DQ_ESCAPE", `Invalid escape sequence ${raw}`);
        res += raw;
      }
    } else if (ch === " " || ch === "	") {
      const wsStart = i;
      let next = source[i + 1];
      while (next === " " || next === "	")
        next = source[++i + 1];
      if (next !== "\n" && !(next === "\r" && source[i + 2] === "\n"))
        res += i > wsStart ? source.slice(wsStart, i + 1) : ch;
    } else {
      res += ch;
    }
  }
  if (source[source.length - 1] !== '"' || source.length === 1)
    onError(source.length, "MISSING_CHAR", 'Missing closing "quote');
  return res;
}
function foldNewline(source, offset) {
  let fold = "";
  let ch = source[offset + 1];
  while (ch === " " || ch === "	" || ch === "\n" || ch === "\r") {
    if (ch === "\r" && source[offset + 2] !== "\n")
      break;
    if (ch === "\n")
      fold += "\n";
    offset += 1;
    ch = source[offset + 1];
  }
  if (!fold)
    fold = " ";
  return { fold, offset };
}
var escapeCodes = {
  "0": "\0",
  // null character
  a: "\x07",
  // bell character
  b: "\b",
  // backspace
  e: "\x1B",
  // escape character
  f: "\f",
  // form feed
  n: "\n",
  // line feed
  r: "\r",
  // carriage return
  t: "	",
  // horizontal tab
  v: "\v",
  // vertical tab
  N: "\x85",
  // Unicode next line
  _: "\xA0",
  // Unicode non-breaking space
  L: "\u2028",
  // Unicode line separator
  P: "\u2029",
  // Unicode paragraph separator
  " ": " ",
  '"': '"',
  "/": "/",
  "\\": "\\",
  "	": "	"
};
function parseCharCode(source, offset, length, onError) {
  const cc = source.substr(offset, length);
  const ok3 = cc.length === length && /^[0-9a-fA-F]+$/.test(cc);
  const code4 = ok3 ? parseInt(cc, 16) : NaN;
  try {
    return String.fromCodePoint(code4);
  } catch {
    const raw = source.substr(offset - 2, length + 2);
    onError(offset - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${raw}`);
    return raw;
  }
}

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/compose/compose-scalar.js
function composeScalar(ctx, token, tagToken, onError) {
  const { value, type, comment, range } = token.type === "block-scalar" ? resolveBlockScalar(ctx, token, onError) : resolveFlowScalar(token, ctx.options.strict, onError);
  const tagName = tagToken ? ctx.directives.tagName(tagToken.source, (msg) => onError(tagToken, "TAG_RESOLVE_FAILED", msg)) : null;
  let tag;
  if (ctx.options.stringKeys && ctx.atKey) {
    tag = ctx.schema[SCALAR];
  } else if (tagName)
    tag = findScalarTagByName(ctx.schema, value, tagName, tagToken, onError);
  else if (token.type === "scalar")
    tag = findScalarTagByTest(ctx, value, token, onError);
  else
    tag = ctx.schema[SCALAR];
  let scalar;
  try {
    const res = tag.resolve(value, (msg) => onError(tagToken ?? token, "TAG_RESOLVE_FAILED", msg), ctx.options);
    scalar = isScalar(res) ? res : new Scalar(res);
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error);
    onError(tagToken ?? token, "TAG_RESOLVE_FAILED", msg);
    scalar = new Scalar(value);
  }
  scalar.range = range;
  scalar.source = value;
  if (type)
    scalar.type = type;
  if (tagName)
    scalar.tag = tagName;
  if (tag.format)
    scalar.format = tag.format;
  if (comment)
    scalar.comment = comment;
  return scalar;
}
function findScalarTagByName(schema4, value, tagName, tagToken, onError) {
  if (tagName === "!")
    return schema4[SCALAR];
  const matchWithTest = [];
  for (const tag of schema4.tags) {
    if (!tag.collection && tag.tag === tagName) {
      if (tag.default && tag.test)
        matchWithTest.push(tag);
      else
        return tag;
    }
  }
  for (const tag of matchWithTest)
    if (tag.test?.test(value))
      return tag;
  const kt = schema4.knownTags[tagName];
  if (kt && !kt.collection) {
    schema4.tags.push(Object.assign({}, kt, { default: false, test: void 0 }));
    return kt;
  }
  onError(tagToken, "TAG_RESOLVE_FAILED", `Unresolved tag: ${tagName}`, tagName !== "tag:yaml.org,2002:str");
  return schema4[SCALAR];
}
function findScalarTagByTest({ atKey, directives, schema: schema4 }, value, token, onError) {
  const tag = schema4.tags.find((tag2) => (tag2.default === true || atKey && tag2.default === "key") && tag2.test?.test(value)) || schema4[SCALAR];
  if (schema4.compat) {
    const compat = schema4.compat.find((tag2) => tag2.default && tag2.test?.test(value)) ?? schema4[SCALAR];
    if (tag.tag !== compat.tag) {
      const ts = directives.tagString(tag.tag);
      const cs = directives.tagString(compat.tag);
      const msg = `Value may be parsed as either ${ts} or ${cs}`;
      onError(token, "TAG_RESOLVE_FAILED", msg, true);
    }
  }
  return tag;
}

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/compose/util-empty-scalar-position.js
function emptyScalarPosition(offset, before, pos) {
  if (before) {
    pos ?? (pos = before.length);
    for (let i = pos - 1; i >= 0; --i) {
      let st = before[i];
      switch (st.type) {
        case "space":
        case "comment":
        case "newline":
          offset -= st.source.length;
          continue;
      }
      st = before[++i];
      while (st?.type === "space") {
        offset += st.source.length;
        st = before[++i];
      }
      break;
    }
  }
  return offset;
}

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/compose/compose-node.js
var CN = { composeNode, composeEmptyNode };
function composeNode(ctx, token, props, onError) {
  const atKey = ctx.atKey;
  const { spaceBefore, comment, anchor, tag } = props;
  let node2;
  let isSrcToken = true;
  switch (token.type) {
    case "alias":
      node2 = composeAlias(ctx, token, onError);
      if (anchor || tag)
        onError(token, "ALIAS_PROPS", "An alias node must not specify any properties");
      break;
    case "scalar":
    case "single-quoted-scalar":
    case "double-quoted-scalar":
    case "block-scalar":
      node2 = composeScalar(ctx, token, tag, onError);
      if (anchor)
        node2.anchor = anchor.source.substring(1);
      break;
    case "block-map":
    case "block-seq":
    case "flow-collection":
      try {
        node2 = composeCollection(CN, ctx, token, props, onError);
        if (anchor)
          node2.anchor = anchor.source.substring(1);
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        onError(token, "RESOURCE_EXHAUSTION", message);
      }
      break;
    default: {
      const message = token.type === "error" ? token.message : `Unsupported token (type: ${token.type})`;
      onError(token, "UNEXPECTED_TOKEN", message);
      isSrcToken = false;
    }
  }
  node2 ?? (node2 = composeEmptyNode(ctx, token.offset, void 0, null, props, onError));
  if (anchor && node2.anchor === "")
    onError(anchor, "BAD_ALIAS", "Anchor cannot be an empty string");
  if (atKey && ctx.options.stringKeys && (!isScalar(node2) || typeof node2.value !== "string" || node2.tag && node2.tag !== "tag:yaml.org,2002:str")) {
    const msg = "With stringKeys, all keys must be strings";
    onError(tag ?? token, "NON_STRING_KEY", msg);
  }
  if (spaceBefore)
    node2.spaceBefore = true;
  if (comment) {
    if (token.type === "scalar" && token.source === "")
      node2.comment = comment;
    else
      node2.commentBefore = comment;
  }
  if (ctx.options.keepSourceTokens && isSrcToken)
    node2.srcToken = token;
  return node2;
}
function composeEmptyNode(ctx, offset, before, pos, { spaceBefore, comment, anchor, tag, end }, onError) {
  const token = {
    type: "scalar",
    offset: emptyScalarPosition(offset, before, pos),
    indent: -1,
    source: ""
  };
  const node2 = composeScalar(ctx, token, tag, onError);
  if (anchor) {
    node2.anchor = anchor.source.substring(1);
    if (node2.anchor === "")
      onError(anchor, "BAD_ALIAS", "Anchor cannot be an empty string");
  }
  if (spaceBefore)
    node2.spaceBefore = true;
  if (comment) {
    node2.comment = comment;
    node2.range[2] = end;
  }
  return node2;
}
function composeAlias({ options }, { offset, source, end }, onError) {
  const alias = new Alias(source.substring(1));
  if (alias.source === "")
    onError(offset, "BAD_ALIAS", "Alias cannot be an empty string");
  if (alias.source.endsWith(":"))
    onError(offset + source.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", true);
  const valueEnd = offset + source.length;
  const re2 = resolveEnd(end, valueEnd, options.strict, onError);
  alias.range = [offset, valueEnd, re2.offset];
  if (re2.comment)
    alias.comment = re2.comment;
  return alias;
}

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/compose/compose-doc.js
function composeDoc(options, directives, { offset, start: start2, value, end }, onError) {
  const opts = Object.assign({ _directives: directives }, options);
  const doc = new Document(void 0, opts);
  const ctx = {
    atKey: false,
    atRoot: true,
    directives: doc.directives,
    options: doc.options,
    schema: doc.schema
  };
  const props = resolveProps(start2, {
    indicator: "doc-start",
    next: value ?? end?.[0],
    offset,
    onError,
    parentIndent: 0,
    startOnNewline: true
  });
  if (props.found) {
    doc.directives.docStart = true;
    if (value && (value.type === "block-map" || value.type === "block-seq") && !props.hasNewline)
      onError(props.end, "MISSING_CHAR", "Block collection cannot start on same line with directives-end marker");
  }
  doc.contents = value ? composeNode(ctx, value, props, onError) : composeEmptyNode(ctx, props.end, start2, null, props, onError);
  const contentEnd = doc.contents.range[2];
  const re2 = resolveEnd(end, contentEnd, false, onError);
  if (re2.comment)
    doc.comment = re2.comment;
  doc.range = [offset, contentEnd, re2.offset];
  return doc;
}

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/compose/composer.js
function getErrorPos(src) {
  if (typeof src === "number")
    return [src, src + 1];
  if (Array.isArray(src))
    return src.length === 2 ? src : [src[0], src[1]];
  const { offset, source } = src;
  return [offset, offset + (typeof source === "string" ? source.length : 1)];
}
function parsePrelude(prelude) {
  let comment = "";
  let atComment = false;
  let afterEmptyLine = false;
  for (let i = 0; i < prelude.length; ++i) {
    const source = prelude[i];
    switch (source[0]) {
      case "#":
        comment += (comment === "" ? "" : afterEmptyLine ? "\n\n" : "\n") + (source.substring(1) || " ");
        atComment = true;
        afterEmptyLine = false;
        break;
      case "%":
        if (prelude[i + 1]?.[0] !== "#")
          i += 1;
        atComment = false;
        break;
      default:
        if (!atComment)
          afterEmptyLine = true;
        atComment = false;
    }
  }
  return { comment, afterEmptyLine };
}
var Composer = class {
  constructor(options = {}) {
    this.doc = null;
    this.atDirectives = false;
    this.prelude = [];
    this.errors = [];
    this.warnings = [];
    this.onError = (source, code4, message, warning) => {
      const pos = getErrorPos(source);
      if (warning)
        this.warnings.push(new YAMLWarning(pos, code4, message));
      else
        this.errors.push(new YAMLParseError(pos, code4, message));
    };
    this.directives = new Directives({ version: options.version || "1.2" });
    this.options = options;
  }
  decorate(doc, afterDoc) {
    const { comment, afterEmptyLine } = parsePrelude(this.prelude);
    if (comment) {
      const dc = doc.contents;
      if (afterDoc) {
        doc.comment = doc.comment ? `${doc.comment}
${comment}` : comment;
      } else if (afterEmptyLine || doc.directives.docStart || !dc) {
        doc.commentBefore = comment;
      } else if (isCollection(dc) && !dc.flow && dc.items.length > 0) {
        let it = dc.items[0];
        if (isPair(it))
          it = it.key;
        const cb = it.commentBefore;
        it.commentBefore = cb ? `${comment}
${cb}` : comment;
      } else {
        const cb = dc.commentBefore;
        dc.commentBefore = cb ? `${comment}
${cb}` : comment;
      }
    }
    if (afterDoc) {
      for (let i = 0; i < this.errors.length; ++i)
        doc.errors.push(this.errors[i]);
      for (let i = 0; i < this.warnings.length; ++i)
        doc.warnings.push(this.warnings[i]);
    } else {
      doc.errors = this.errors;
      doc.warnings = this.warnings;
    }
    this.prelude = [];
    this.errors = [];
    this.warnings = [];
  }
  /**
   * Current stream status information.
   *
   * Mostly useful at the end of input for an empty stream.
   */
  streamInfo() {
    return {
      comment: parsePrelude(this.prelude).comment,
      directives: this.directives,
      errors: this.errors,
      warnings: this.warnings
    };
  }
  /**
   * Compose tokens into documents.
   *
   * @param forceDoc - If the stream contains no document, still emit a final document including any comments and directives that would be applied to a subsequent document.
   * @param endOffset - Should be set if `forceDoc` is also set, to set the document range end and to indicate errors correctly.
   */
  *compose(tokens, forceDoc = false, endOffset = -1) {
    for (const token of tokens)
      yield* this.next(token);
    yield* this.end(forceDoc, endOffset);
  }
  /** Advance the composer by one CST token. */
  *next(token) {
    switch (token.type) {
      case "directive":
        this.directives.add(token.source, (offset, message, warning) => {
          const pos = getErrorPos(token);
          pos[0] += offset;
          this.onError(pos, "BAD_DIRECTIVE", message, warning);
        });
        this.prelude.push(token.source);
        this.atDirectives = true;
        break;
      case "document": {
        const doc = composeDoc(this.options, this.directives, token, this.onError);
        if (this.atDirectives && !doc.directives.docStart)
          this.onError(token, "MISSING_CHAR", "Missing directives-end/doc-start indicator line");
        this.decorate(doc, false);
        if (this.doc)
          yield this.doc;
        this.doc = doc;
        this.atDirectives = false;
        break;
      }
      case "byte-order-mark":
      case "space":
        break;
      case "comment":
      case "newline":
        this.prelude.push(token.source);
        break;
      case "error": {
        const msg = token.source ? `${token.message}: ${JSON.stringify(token.source)}` : token.message;
        const error = new YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", msg);
        if (this.atDirectives || !this.doc)
          this.errors.push(error);
        else
          this.doc.errors.push(error);
        break;
      }
      case "doc-end": {
        if (!this.doc) {
          const msg = "Unexpected doc-end without preceding document";
          this.errors.push(new YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", msg));
          break;
        }
        this.doc.directives.docEnd = true;
        const end = resolveEnd(token.end, token.offset + token.source.length, this.doc.options.strict, this.onError);
        this.decorate(this.doc, true);
        if (end.comment) {
          const dc = this.doc.comment;
          this.doc.comment = dc ? `${dc}
${end.comment}` : end.comment;
        }
        this.doc.range[2] = end.offset;
        break;
      }
      default:
        this.errors.push(new YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", `Unsupported token ${token.type}`));
    }
  }
  /**
   * Call at end of input to yield any remaining document.
   *
   * @param forceDoc - If the stream contains no document, still emit a final document including any comments and directives that would be applied to a subsequent document.
   * @param endOffset - Should be set if `forceDoc` is also set, to set the document range end and to indicate errors correctly.
   */
  *end(forceDoc = false, endOffset = -1) {
    if (this.doc) {
      this.decorate(this.doc, true);
      yield this.doc;
      this.doc = null;
    } else if (forceDoc) {
      const opts = Object.assign({ _directives: this.directives }, this.options);
      const doc = new Document(void 0, opts);
      if (this.atDirectives)
        this.onError(endOffset, "MISSING_CHAR", "Missing directives-end indicator line");
      doc.range = [0, endOffset, endOffset];
      this.decorate(doc, false);
      yield doc;
    }
  }
};

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/parse/cst-visit.js
var BREAK2 = /* @__PURE__ */ Symbol("break visit");
var SKIP2 = /* @__PURE__ */ Symbol("skip children");
var REMOVE2 = /* @__PURE__ */ Symbol("remove item");
function visit2(cst, visitor) {
  if ("type" in cst && cst.type === "document")
    cst = { start: cst.start, value: cst.value };
  _visit(Object.freeze([]), cst, visitor);
}
visit2.BREAK = BREAK2;
visit2.SKIP = SKIP2;
visit2.REMOVE = REMOVE2;
visit2.itemAtPath = (cst, path2) => {
  let item = cst;
  for (const [field, index3] of path2) {
    const tok = item?.[field];
    if (tok && "items" in tok) {
      item = tok.items[index3];
    } else
      return void 0;
  }
  return item;
};
visit2.parentCollection = (cst, path2) => {
  const parent = visit2.itemAtPath(cst, path2.slice(0, -1));
  const field = path2[path2.length - 1][0];
  const coll = parent?.[field];
  if (coll && "items" in coll)
    return coll;
  throw new Error("Parent collection not found");
};
function _visit(path2, item, visitor) {
  let ctrl = visitor(item, path2);
  if (typeof ctrl === "symbol")
    return ctrl;
  for (const field of ["key", "value"]) {
    const token = item[field];
    if (token && "items" in token) {
      for (let i = 0; i < token.items.length; ++i) {
        const ci = _visit(Object.freeze(path2.concat([[field, i]])), token.items[i], visitor);
        if (typeof ci === "number")
          i = ci - 1;
        else if (ci === BREAK2)
          return BREAK2;
        else if (ci === REMOVE2) {
          token.items.splice(i, 1);
          i -= 1;
        }
      }
      if (typeof ctrl === "function" && field === "key")
        ctrl = ctrl(item, path2);
    }
  }
  return typeof ctrl === "function" ? ctrl(item, path2) : ctrl;
}

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/parse/cst.js
var BOM = "\uFEFF";
var DOCUMENT = "";
var FLOW_END = "";
var SCALAR2 = "";
function tokenType(source) {
  switch (source) {
    case BOM:
      return "byte-order-mark";
    case DOCUMENT:
      return "doc-mode";
    case FLOW_END:
      return "flow-error-end";
    case SCALAR2:
      return "scalar";
    case "---":
      return "doc-start";
    case "...":
      return "doc-end";
    case "":
    case "\n":
    case "\r\n":
      return "newline";
    case "-":
      return "seq-item-ind";
    case "?":
      return "explicit-key-ind";
    case ":":
      return "map-value-ind";
    case "{":
      return "flow-map-start";
    case "}":
      return "flow-map-end";
    case "[":
      return "flow-seq-start";
    case "]":
      return "flow-seq-end";
    case ",":
      return "comma";
  }
  switch (source[0]) {
    case " ":
    case "	":
      return "space";
    case "#":
      return "comment";
    case "%":
      return "directive-line";
    case "*":
      return "alias";
    case "&":
      return "anchor";
    case "!":
      return "tag";
    case "'":
      return "single-quoted-scalar";
    case '"':
      return "double-quoted-scalar";
    case "|":
    case ">":
      return "block-scalar-header";
  }
  return null;
}

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/parse/lexer.js
function isEmpty(ch) {
  switch (ch) {
    case void 0:
    case " ":
    case "\n":
    case "\r":
    case "	":
      return true;
    default:
      return false;
  }
}
var hexDigits = new Set("0123456789ABCDEFabcdef");
var tagChars = new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()");
var flowIndicatorChars = new Set(",[]{}");
var invalidAnchorChars = new Set(" ,[]{}\n\r	");
var isNotAnchorChar = (ch) => !ch || invalidAnchorChars.has(ch);
var Lexer = class {
  constructor() {
    this.atEnd = false;
    this.blockScalarIndent = -1;
    this.blockScalarKeep = false;
    this.buffer = "";
    this.flowKey = false;
    this.flowLevel = 0;
    this.indentNext = 0;
    this.indentValue = 0;
    this.lineEndPos = null;
    this.next = null;
    this.pos = 0;
  }
  /**
   * Generate YAML tokens from the `source` string. If `incomplete`,
   * a part of the last line may be left as a buffer for the next call.
   *
   * @returns A generator of lexical tokens
   */
  *lex(source, incomplete = false) {
    if (source) {
      if (typeof source !== "string")
        throw TypeError("source is not a string");
      this.buffer = this.buffer ? this.buffer + source : source;
      this.lineEndPos = null;
    }
    this.atEnd = !incomplete;
    let next = this.next ?? "stream";
    while (next && (incomplete || this.hasChars(1)))
      next = yield* this.parseNext(next);
  }
  atLineEnd() {
    let i = this.pos;
    let ch = this.buffer[i];
    while (ch === " " || ch === "	")
      ch = this.buffer[++i];
    if (!ch || ch === "#" || ch === "\n")
      return true;
    if (ch === "\r")
      return this.buffer[i + 1] === "\n";
    return false;
  }
  charAt(n) {
    return this.buffer[this.pos + n];
  }
  continueScalar(offset) {
    let ch = this.buffer[offset];
    if (this.indentNext > 0) {
      let indent2 = 0;
      while (ch === " ")
        ch = this.buffer[++indent2 + offset];
      if (ch === "\r") {
        const next = this.buffer[indent2 + offset + 1];
        if (next === "\n" || !next && !this.atEnd)
          return offset + indent2 + 1;
      }
      return ch === "\n" || indent2 >= this.indentNext || !ch && !this.atEnd ? offset + indent2 : -1;
    }
    if (ch === "-" || ch === ".") {
      const dt = this.buffer.substr(offset, 3);
      if ((dt === "---" || dt === "...") && isEmpty(this.buffer[offset + 3]))
        return -1;
    }
    return offset;
  }
  getLine() {
    let end = this.lineEndPos;
    if (typeof end !== "number" || end !== -1 && end < this.pos) {
      end = this.buffer.indexOf("\n", this.pos);
      this.lineEndPos = end;
    }
    if (end === -1)
      return this.atEnd ? this.buffer.substring(this.pos) : null;
    if (this.buffer[end - 1] === "\r")
      end -= 1;
    return this.buffer.substring(this.pos, end);
  }
  hasChars(n) {
    return this.pos + n <= this.buffer.length;
  }
  setNext(state) {
    this.buffer = this.buffer.substring(this.pos);
    this.pos = 0;
    this.lineEndPos = null;
    this.next = state;
    return null;
  }
  peek(n) {
    return this.buffer.substr(this.pos, n);
  }
  *parseNext(next) {
    switch (next) {
      case "stream":
        return yield* this.parseStream();
      case "line-start":
        return yield* this.parseLineStart();
      case "block-start":
        return yield* this.parseBlockStart();
      case "doc":
        return yield* this.parseDocument();
      case "flow":
        return yield* this.parseFlowCollection();
      case "quoted-scalar":
        return yield* this.parseQuotedScalar();
      case "block-scalar":
        return yield* this.parseBlockScalar();
      case "plain-scalar":
        return yield* this.parsePlainScalar();
    }
  }
  *parseStream() {
    let line = this.getLine();
    if (line === null)
      return this.setNext("stream");
    if (line[0] === BOM) {
      yield* this.pushCount(1);
      line = line.substring(1);
    }
    if (line[0] === "%") {
      let dirEnd = line.length;
      let cs = line.indexOf("#");
      while (cs !== -1) {
        const ch = line[cs - 1];
        if (ch === " " || ch === "	") {
          dirEnd = cs - 1;
          break;
        } else {
          cs = line.indexOf("#", cs + 1);
        }
      }
      while (true) {
        const ch = line[dirEnd - 1];
        if (ch === " " || ch === "	")
          dirEnd -= 1;
        else
          break;
      }
      const n = (yield* this.pushCount(dirEnd)) + (yield* this.pushSpaces(true));
      yield* this.pushCount(line.length - n);
      this.pushNewline();
      return "stream";
    }
    if (this.atLineEnd()) {
      const sp = yield* this.pushSpaces(true);
      yield* this.pushCount(line.length - sp);
      yield* this.pushNewline();
      return "stream";
    }
    yield DOCUMENT;
    return yield* this.parseLineStart();
  }
  *parseLineStart() {
    const ch = this.charAt(0);
    if (!ch && !this.atEnd)
      return this.setNext("line-start");
    if (ch === "-" || ch === ".") {
      if (!this.atEnd && !this.hasChars(4))
        return this.setNext("line-start");
      const s = this.peek(3);
      if ((s === "---" || s === "...") && isEmpty(this.charAt(3))) {
        yield* this.pushCount(3);
        this.indentValue = 0;
        this.indentNext = 0;
        return s === "---" ? "doc" : "stream";
      }
    }
    this.indentValue = yield* this.pushSpaces(false);
    if (this.indentNext > this.indentValue && !isEmpty(this.charAt(1)))
      this.indentNext = this.indentValue;
    return yield* this.parseBlockStart();
  }
  *parseBlockStart() {
    const [ch0, ch1] = this.peek(2);
    if (!ch1 && !this.atEnd)
      return this.setNext("block-start");
    if ((ch0 === "-" || ch0 === "?" || ch0 === ":") && isEmpty(ch1)) {
      const n = (yield* this.pushCount(1)) + (yield* this.pushSpaces(true));
      this.indentNext = this.indentValue + 1;
      this.indentValue += n;
      return "block-start";
    }
    return "doc";
  }
  *parseDocument() {
    yield* this.pushSpaces(true);
    const line = this.getLine();
    if (line === null)
      return this.setNext("doc");
    let n = yield* this.pushIndicators();
    switch (line[n]) {
      case "#":
        yield* this.pushCount(line.length - n);
      // fallthrough
      case void 0:
        yield* this.pushNewline();
        return yield* this.parseLineStart();
      case "{":
      case "[":
        yield* this.pushCount(1);
        this.flowKey = false;
        this.flowLevel = 1;
        return "flow";
      case "}":
      case "]":
        yield* this.pushCount(1);
        return "doc";
      case "*":
        yield* this.pushUntil(isNotAnchorChar);
        return "doc";
      case '"':
      case "'":
        return yield* this.parseQuotedScalar();
      case "|":
      case ">":
        n += yield* this.parseBlockScalarHeader();
        n += yield* this.pushSpaces(true);
        yield* this.pushCount(line.length - n);
        yield* this.pushNewline();
        return yield* this.parseBlockScalar();
      default:
        return yield* this.parsePlainScalar();
    }
  }
  *parseFlowCollection() {
    let nl, sp;
    let indent2 = -1;
    do {
      nl = yield* this.pushNewline();
      if (nl > 0) {
        sp = yield* this.pushSpaces(false);
        this.indentValue = indent2 = sp;
      } else {
        sp = 0;
      }
      sp += yield* this.pushSpaces(true);
    } while (nl + sp > 0);
    const line = this.getLine();
    if (line === null)
      return this.setNext("flow");
    if (indent2 !== -1 && indent2 < this.indentNext && line[0] !== "#" || indent2 === 0 && (line.startsWith("---") || line.startsWith("...")) && isEmpty(line[3])) {
      const atFlowEndMarker = indent2 === this.indentNext - 1 && this.flowLevel === 1 && (line[0] === "]" || line[0] === "}");
      if (!atFlowEndMarker) {
        this.flowLevel = 0;
        yield FLOW_END;
        return yield* this.parseLineStart();
      }
    }
    let n = 0;
    while (line[n] === ",") {
      n += yield* this.pushCount(1);
      n += yield* this.pushSpaces(true);
      this.flowKey = false;
    }
    n += yield* this.pushIndicators();
    switch (line[n]) {
      case void 0:
        return "flow";
      case "#":
        yield* this.pushCount(line.length - n);
        return "flow";
      case "{":
      case "[":
        yield* this.pushCount(1);
        this.flowKey = false;
        this.flowLevel += 1;
        return "flow";
      case "}":
      case "]":
        yield* this.pushCount(1);
        this.flowKey = true;
        this.flowLevel -= 1;
        return this.flowLevel ? "flow" : "doc";
      case "*":
        yield* this.pushUntil(isNotAnchorChar);
        return "flow";
      case '"':
      case "'":
        this.flowKey = true;
        return yield* this.parseQuotedScalar();
      case ":": {
        const next = this.charAt(1);
        if (this.flowKey || isEmpty(next) || next === ",") {
          this.flowKey = false;
          yield* this.pushCount(1);
          yield* this.pushSpaces(true);
          return "flow";
        }
      }
      // fallthrough
      default:
        this.flowKey = false;
        return yield* this.parsePlainScalar();
    }
  }
  *parseQuotedScalar() {
    const quote = this.charAt(0);
    let end = this.buffer.indexOf(quote, this.pos + 1);
    if (quote === "'") {
      while (end !== -1 && this.buffer[end + 1] === "'")
        end = this.buffer.indexOf("'", end + 2);
    } else {
      while (end !== -1) {
        let n = 0;
        while (this.buffer[end - 1 - n] === "\\")
          n += 1;
        if (n % 2 === 0)
          break;
        end = this.buffer.indexOf('"', end + 1);
      }
    }
    const qb = this.buffer.substring(0, end);
    let nl = qb.indexOf("\n", this.pos);
    if (nl !== -1) {
      while (nl !== -1) {
        const cs = this.continueScalar(nl + 1);
        if (cs === -1)
          break;
        nl = qb.indexOf("\n", cs);
      }
      if (nl !== -1) {
        end = nl - (qb[nl - 1] === "\r" ? 2 : 1);
      }
    }
    if (end === -1) {
      if (!this.atEnd)
        return this.setNext("quoted-scalar");
      end = this.buffer.length;
    }
    yield* this.pushToIndex(end + 1, false);
    return this.flowLevel ? "flow" : "doc";
  }
  *parseBlockScalarHeader() {
    this.blockScalarIndent = -1;
    this.blockScalarKeep = false;
    let i = this.pos;
    while (true) {
      const ch = this.buffer[++i];
      if (ch === "+")
        this.blockScalarKeep = true;
      else if (ch > "0" && ch <= "9")
        this.blockScalarIndent = Number(ch) - 1;
      else if (ch !== "-")
        break;
    }
    return yield* this.pushUntil((ch) => isEmpty(ch) || ch === "#");
  }
  *parseBlockScalar() {
    let nl = this.pos - 1;
    let indent2 = 0;
    let ch;
    loop: for (let i2 = this.pos; ch = this.buffer[i2]; ++i2) {
      switch (ch) {
        case " ":
          indent2 += 1;
          break;
        case "\n":
          nl = i2;
          indent2 = 0;
          break;
        case "\r": {
          const next = this.buffer[i2 + 1];
          if (!next && !this.atEnd)
            return this.setNext("block-scalar");
          if (next === "\n")
            break;
        }
        // fallthrough
        default:
          break loop;
      }
    }
    if (!ch && !this.atEnd)
      return this.setNext("block-scalar");
    if (indent2 >= this.indentNext) {
      if (this.blockScalarIndent === -1)
        this.indentNext = indent2;
      else {
        this.indentNext = this.blockScalarIndent + (this.indentNext === 0 ? 1 : this.indentNext);
      }
      do {
        const cs = this.continueScalar(nl + 1);
        if (cs === -1)
          break;
        nl = this.buffer.indexOf("\n", cs);
      } while (nl !== -1);
      if (nl === -1) {
        if (!this.atEnd)
          return this.setNext("block-scalar");
        nl = this.buffer.length;
      }
    }
    let i = nl + 1;
    ch = this.buffer[i];
    while (ch === " ")
      ch = this.buffer[++i];
    if (ch === "	") {
      while (ch === "	" || ch === " " || ch === "\r" || ch === "\n")
        ch = this.buffer[++i];
      nl = i - 1;
    } else if (!this.blockScalarKeep) {
      do {
        let i2 = nl - 1;
        let ch2 = this.buffer[i2];
        if (ch2 === "\r")
          ch2 = this.buffer[--i2];
        const lastChar = i2;
        while (ch2 === " ")
          ch2 = this.buffer[--i2];
        if (ch2 === "\n" && i2 >= this.pos && i2 + 1 + indent2 > lastChar)
          nl = i2;
        else
          break;
      } while (true);
    }
    yield SCALAR2;
    yield* this.pushToIndex(nl + 1, true);
    return yield* this.parseLineStart();
  }
  *parsePlainScalar() {
    const inFlow = this.flowLevel > 0;
    let end = this.pos - 1;
    let i = this.pos - 1;
    let ch;
    while (ch = this.buffer[++i]) {
      if (ch === ":") {
        const next = this.buffer[i + 1];
        if (isEmpty(next) || inFlow && flowIndicatorChars.has(next))
          break;
        end = i;
      } else if (isEmpty(ch)) {
        let next = this.buffer[i + 1];
        if (ch === "\r") {
          if (next === "\n") {
            i += 1;
            ch = "\n";
            next = this.buffer[i + 1];
          } else
            end = i;
        }
        if (next === "#" || inFlow && flowIndicatorChars.has(next))
          break;
        if (ch === "\n") {
          const cs = this.continueScalar(i + 1);
          if (cs === -1)
            break;
          i = Math.max(i, cs - 2);
        }
      } else {
        if (inFlow && flowIndicatorChars.has(ch))
          break;
        end = i;
      }
    }
    if (!ch && !this.atEnd)
      return this.setNext("plain-scalar");
    yield SCALAR2;
    yield* this.pushToIndex(end + 1, true);
    return inFlow ? "flow" : "doc";
  }
  *pushCount(n) {
    if (n > 0) {
      yield this.buffer.substr(this.pos, n);
      this.pos += n;
      return n;
    }
    return 0;
  }
  *pushToIndex(i, allowEmpty) {
    const s = this.buffer.slice(this.pos, i);
    if (s) {
      yield s;
      this.pos += s.length;
      return s.length;
    } else if (allowEmpty)
      yield "";
    return 0;
  }
  *pushIndicators() {
    let n = 0;
    loop: while (true) {
      switch (this.charAt(0)) {
        case "!":
          n += yield* this.pushTag();
          n += yield* this.pushSpaces(true);
          continue loop;
        case "&":
          n += yield* this.pushUntil(isNotAnchorChar);
          n += yield* this.pushSpaces(true);
          continue loop;
        case "-":
        // this is an error
        case "?":
        // this is an error outside flow collections
        case ":": {
          const inFlow = this.flowLevel > 0;
          const ch1 = this.charAt(1);
          if (isEmpty(ch1) || inFlow && flowIndicatorChars.has(ch1)) {
            if (!inFlow)
              this.indentNext = this.indentValue + 1;
            else if (this.flowKey)
              this.flowKey = false;
            n += yield* this.pushCount(1);
            n += yield* this.pushSpaces(true);
            continue loop;
          }
        }
      }
      break loop;
    }
    return n;
  }
  *pushTag() {
    if (this.charAt(1) === "<") {
      let i = this.pos + 2;
      let ch = this.buffer[i];
      while (!isEmpty(ch) && ch !== ">")
        ch = this.buffer[++i];
      return yield* this.pushToIndex(ch === ">" ? i + 1 : i, false);
    } else {
      let i = this.pos + 1;
      let ch = this.buffer[i];
      while (ch) {
        if (tagChars.has(ch))
          ch = this.buffer[++i];
        else if (ch === "%" && hexDigits.has(this.buffer[i + 1]) && hexDigits.has(this.buffer[i + 2])) {
          ch = this.buffer[i += 3];
        } else
          break;
      }
      return yield* this.pushToIndex(i, false);
    }
  }
  *pushNewline() {
    const ch = this.buffer[this.pos];
    if (ch === "\n")
      return yield* this.pushCount(1);
    else if (ch === "\r" && this.charAt(1) === "\n")
      return yield* this.pushCount(2);
    else
      return 0;
  }
  *pushSpaces(allowTabs) {
    let i = this.pos - 1;
    let ch;
    do {
      ch = this.buffer[++i];
    } while (ch === " " || allowTabs && ch === "	");
    const n = i - this.pos;
    if (n > 0) {
      yield this.buffer.substr(this.pos, n);
      this.pos = i;
    }
    return n;
  }
  *pushUntil(test) {
    let i = this.pos;
    let ch = this.buffer[i];
    while (!test(ch))
      ch = this.buffer[++i];
    return yield* this.pushToIndex(i, false);
  }
};

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/parse/line-counter.js
var LineCounter = class {
  constructor() {
    this.lineStarts = [];
    this.addNewLine = (offset) => this.lineStarts.push(offset);
    this.linePos = (offset) => {
      let low = 0;
      let high = this.lineStarts.length;
      while (low < high) {
        const mid = low + high >> 1;
        if (this.lineStarts[mid] < offset)
          low = mid + 1;
        else
          high = mid;
      }
      if (this.lineStarts[low] === offset)
        return { line: low + 1, col: 1 };
      if (low === 0)
        return { line: 0, col: offset };
      const start2 = this.lineStarts[low - 1];
      return { line: low, col: offset - start2 + 1 };
    };
  }
};

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/parse/parser.js
function includesToken(list4, type) {
  for (let i = 0; i < list4.length; ++i)
    if (list4[i].type === type)
      return true;
  return false;
}
function findNonEmptyIndex(list4) {
  for (let i = 0; i < list4.length; ++i) {
    switch (list4[i].type) {
      case "space":
      case "comment":
      case "newline":
        break;
      default:
        return i;
    }
  }
  return -1;
}
function isFlowToken(token) {
  switch (token?.type) {
    case "alias":
    case "scalar":
    case "single-quoted-scalar":
    case "double-quoted-scalar":
    case "flow-collection":
      return true;
    default:
      return false;
  }
}
function getPrevProps(parent) {
  switch (parent.type) {
    case "document":
      return parent.start;
    case "block-map": {
      const it = parent.items[parent.items.length - 1];
      return it.sep ?? it.start;
    }
    case "block-seq":
      return parent.items[parent.items.length - 1].start;
    /* istanbul ignore next should not happen */
    default:
      return [];
  }
}
function getFirstKeyStartProps(prev) {
  if (prev.length === 0)
    return [];
  let i = prev.length;
  loop: while (--i >= 0) {
    switch (prev[i].type) {
      case "doc-start":
      case "explicit-key-ind":
      case "map-value-ind":
      case "seq-item-ind":
      case "newline":
        break loop;
    }
  }
  while (prev[++i]?.type === "space") {
  }
  return prev.splice(i, prev.length);
}
function arrayPushArray(target, source) {
  if (source.length < 1e5)
    Array.prototype.push.apply(target, source);
  else
    for (let i = 0; i < source.length; ++i)
      target.push(source[i]);
}
function fixFlowSeqItems(fc) {
  if (fc.start.type === "flow-seq-start") {
    for (const it of fc.items) {
      if (it.sep && !it.value && !includesToken(it.start, "explicit-key-ind") && !includesToken(it.sep, "map-value-ind")) {
        if (it.key)
          it.value = it.key;
        delete it.key;
        if (isFlowToken(it.value)) {
          if (it.value.end)
            arrayPushArray(it.value.end, it.sep);
          else
            it.value.end = it.sep;
        } else
          arrayPushArray(it.start, it.sep);
        delete it.sep;
      }
    }
  }
}
var Parser = class {
  /**
   * @param onNewLine - If defined, called separately with the start position of
   *   each new line (in `parse()`, including the start of input).
   */
  constructor(onNewLine) {
    this.atNewLine = true;
    this.atScalar = false;
    this.indent = 0;
    this.offset = 0;
    this.onKeyLine = false;
    this.stack = [];
    this.source = "";
    this.type = "";
    this.lexer = new Lexer();
    this.onNewLine = onNewLine;
  }
  /**
   * Parse `source` as a YAML stream.
   * If `incomplete`, a part of the last line may be left as a buffer for the next call.
   *
   * Errors are not thrown, but yielded as `{ type: 'error', message }` tokens.
   *
   * @returns A generator of tokens representing each directive, document, and other structure.
   */
  *parse(source, incomplete = false) {
    if (this.onNewLine && this.offset === 0)
      this.onNewLine(0);
    for (const lexeme of this.lexer.lex(source, incomplete))
      yield* this.next(lexeme);
    if (!incomplete)
      yield* this.end();
  }
  /**
   * Advance the parser by the `source` of one lexical token.
   */
  *next(source) {
    this.source = source;
    if (this.atScalar) {
      this.atScalar = false;
      yield* this.step();
      this.offset += source.length;
      return;
    }
    const type = tokenType(source);
    if (!type) {
      const message = `Not a YAML token: ${source}`;
      yield* this.pop({ type: "error", offset: this.offset, message, source });
      this.offset += source.length;
    } else if (type === "scalar") {
      this.atNewLine = false;
      this.atScalar = true;
      this.type = "scalar";
    } else {
      this.type = type;
      yield* this.step();
      switch (type) {
        case "newline":
          this.atNewLine = true;
          this.indent = 0;
          if (this.onNewLine)
            this.onNewLine(this.offset + source.length);
          break;
        case "space":
          if (this.atNewLine && source[0] === " ")
            this.indent += source.length;
          break;
        case "explicit-key-ind":
        case "map-value-ind":
        case "seq-item-ind":
          if (this.atNewLine)
            this.indent += source.length;
          break;
        case "doc-mode":
        case "flow-error-end":
          return;
        default:
          this.atNewLine = false;
      }
      this.offset += source.length;
    }
  }
  /** Call at end of input to push out any remaining constructions */
  *end() {
    while (this.stack.length > 0)
      yield* this.pop();
  }
  get sourceToken() {
    const st = {
      type: this.type,
      offset: this.offset,
      indent: this.indent,
      source: this.source
    };
    return st;
  }
  *step() {
    const top = this.peek(1);
    if (this.type === "doc-end" && top?.type !== "doc-end") {
      while (this.stack.length > 0)
        yield* this.pop();
      this.stack.push({
        type: "doc-end",
        offset: this.offset,
        source: this.source
      });
      return;
    }
    if (!top)
      return yield* this.stream();
    switch (top.type) {
      case "document":
        return yield* this.document(top);
      case "alias":
      case "scalar":
      case "single-quoted-scalar":
      case "double-quoted-scalar":
        return yield* this.scalar(top);
      case "block-scalar":
        return yield* this.blockScalar(top);
      case "block-map":
        return yield* this.blockMap(top);
      case "block-seq":
        return yield* this.blockSequence(top);
      case "flow-collection":
        return yield* this.flowCollection(top);
      case "doc-end":
        return yield* this.documentEnd(top);
    }
    yield* this.pop();
  }
  peek(n) {
    return this.stack[this.stack.length - n];
  }
  *pop(error) {
    const token = error ?? this.stack.pop();
    if (!token) {
      const message = "Tried to pop an empty stack";
      yield { type: "error", offset: this.offset, source: "", message };
    } else if (this.stack.length === 0) {
      yield token;
    } else {
      const top = this.peek(1);
      if (token.type === "block-scalar") {
        token.indent = "indent" in top ? top.indent : 0;
      } else if (token.type === "flow-collection" && top.type === "document") {
        token.indent = 0;
      }
      if (token.type === "flow-collection")
        fixFlowSeqItems(token);
      switch (top.type) {
        case "document":
          top.value = token;
          break;
        case "block-scalar":
          top.props.push(token);
          break;
        case "block-map": {
          const it = top.items[top.items.length - 1];
          if (it.value) {
            top.items.push({ start: [], key: token, sep: [] });
            this.onKeyLine = true;
            return;
          } else if (it.sep) {
            it.value = token;
          } else {
            Object.assign(it, { key: token, sep: [] });
            this.onKeyLine = !it.explicitKey;
            return;
          }
          break;
        }
        case "block-seq": {
          const it = top.items[top.items.length - 1];
          if (it.value)
            top.items.push({ start: [], value: token });
          else
            it.value = token;
          break;
        }
        case "flow-collection": {
          const it = top.items[top.items.length - 1];
          if (!it || it.value)
            top.items.push({ start: [], key: token, sep: [] });
          else if (it.sep)
            it.value = token;
          else
            Object.assign(it, { key: token, sep: [] });
          return;
        }
        /* istanbul ignore next should not happen */
        default:
          yield* this.pop();
          yield* this.pop(token);
      }
      if ((top.type === "document" || top.type === "block-map" || top.type === "block-seq") && (token.type === "block-map" || token.type === "block-seq")) {
        const last = token.items[token.items.length - 1];
        if (last && !last.sep && !last.value && last.start.length > 0 && findNonEmptyIndex(last.start) === -1 && (token.indent === 0 || last.start.every((st) => st.type !== "comment" || st.indent < token.indent))) {
          if (top.type === "document")
            top.end = last.start;
          else
            top.items.push({ start: last.start });
          token.items.splice(-1, 1);
        }
      }
    }
  }
  *stream() {
    switch (this.type) {
      case "directive-line":
        yield { type: "directive", offset: this.offset, source: this.source };
        return;
      case "byte-order-mark":
      case "space":
      case "comment":
      case "newline":
        yield this.sourceToken;
        return;
      case "doc-mode":
      case "doc-start": {
        const doc = {
          type: "document",
          offset: this.offset,
          start: []
        };
        if (this.type === "doc-start")
          doc.start.push(this.sourceToken);
        this.stack.push(doc);
        return;
      }
    }
    yield {
      type: "error",
      offset: this.offset,
      message: `Unexpected ${this.type} token in YAML stream`,
      source: this.source
    };
  }
  *document(doc) {
    if (doc.value)
      return yield* this.lineEnd(doc);
    switch (this.type) {
      case "doc-start": {
        if (findNonEmptyIndex(doc.start) !== -1) {
          yield* this.pop();
          yield* this.step();
        } else
          doc.start.push(this.sourceToken);
        return;
      }
      case "anchor":
      case "tag":
      case "space":
      case "comment":
      case "newline":
        doc.start.push(this.sourceToken);
        return;
    }
    const bv = this.startBlockValue(doc);
    if (bv)
      this.stack.push(bv);
    else {
      yield {
        type: "error",
        offset: this.offset,
        message: `Unexpected ${this.type} token in YAML document`,
        source: this.source
      };
    }
  }
  *scalar(scalar) {
    if (this.type === "map-value-ind") {
      const prev = getPrevProps(this.peek(2));
      const start2 = getFirstKeyStartProps(prev);
      let sep;
      if (scalar.end) {
        sep = scalar.end;
        sep.push(this.sourceToken);
        delete scalar.end;
      } else
        sep = [this.sourceToken];
      const map4 = {
        type: "block-map",
        offset: scalar.offset,
        indent: scalar.indent,
        items: [{ start: start2, key: scalar, sep }]
      };
      this.onKeyLine = true;
      this.stack[this.stack.length - 1] = map4;
    } else
      yield* this.lineEnd(scalar);
  }
  *blockScalar(scalar) {
    switch (this.type) {
      case "space":
      case "comment":
      case "newline":
        scalar.props.push(this.sourceToken);
        return;
      case "scalar":
        scalar.source = this.source;
        this.atNewLine = true;
        this.indent = 0;
        if (this.onNewLine) {
          let nl = this.source.indexOf("\n") + 1;
          while (nl !== 0) {
            this.onNewLine(this.offset + nl);
            nl = this.source.indexOf("\n", nl) + 1;
          }
        }
        yield* this.pop();
        break;
      /* istanbul ignore next should not happen */
      default:
        yield* this.pop();
        yield* this.step();
    }
  }
  *blockMap(map4) {
    const it = map4.items[map4.items.length - 1];
    switch (this.type) {
      case "newline":
        this.onKeyLine = false;
        if (it.value) {
          const end = "end" in it.value ? it.value.end : void 0;
          const last = Array.isArray(end) ? end[end.length - 1] : void 0;
          if (last?.type === "comment")
            end?.push(this.sourceToken);
          else
            map4.items.push({ start: [this.sourceToken] });
        } else if (it.sep) {
          it.sep.push(this.sourceToken);
        } else {
          it.start.push(this.sourceToken);
        }
        return;
      case "space":
      case "comment":
        if (it.value) {
          map4.items.push({ start: [this.sourceToken] });
        } else if (it.sep) {
          it.sep.push(this.sourceToken);
        } else {
          if (this.atIndentedComment(it.start, map4.indent)) {
            const prev = map4.items[map4.items.length - 2];
            const end = prev?.value?.end;
            if (Array.isArray(end)) {
              arrayPushArray(end, it.start);
              end.push(this.sourceToken);
              map4.items.pop();
              return;
            }
          }
          it.start.push(this.sourceToken);
        }
        return;
    }
    if (this.indent >= map4.indent) {
      const atMapIndent = !this.onKeyLine && this.indent === map4.indent;
      const atNextItem = atMapIndent && (it.sep || it.explicitKey) && this.type !== "seq-item-ind";
      let start2 = [];
      if (atNextItem && it.sep && !it.value) {
        const nl = [];
        for (let i = 0; i < it.sep.length; ++i) {
          const st = it.sep[i];
          switch (st.type) {
            case "newline":
              nl.push(i);
              break;
            case "space":
              break;
            case "comment":
              if (st.indent > map4.indent)
                nl.length = 0;
              break;
            default:
              nl.length = 0;
          }
        }
        if (nl.length >= 2)
          start2 = it.sep.splice(nl[1]);
      }
      switch (this.type) {
        case "anchor":
        case "tag":
          if (atNextItem || it.value) {
            start2.push(this.sourceToken);
            map4.items.push({ start: start2 });
            this.onKeyLine = true;
          } else if (it.sep) {
            it.sep.push(this.sourceToken);
          } else {
            it.start.push(this.sourceToken);
          }
          return;
        case "explicit-key-ind":
          if (!it.sep && !it.explicitKey) {
            it.start.push(this.sourceToken);
            it.explicitKey = true;
          } else if (atNextItem || it.value) {
            start2.push(this.sourceToken);
            map4.items.push({ start: start2, explicitKey: true });
          } else {
            this.stack.push({
              type: "block-map",
              offset: this.offset,
              indent: this.indent,
              items: [{ start: [this.sourceToken], explicitKey: true }]
            });
          }
          this.onKeyLine = true;
          return;
        case "map-value-ind":
          if (it.explicitKey) {
            if (!it.sep) {
              if (includesToken(it.start, "newline")) {
                Object.assign(it, { key: null, sep: [this.sourceToken] });
              } else {
                const start3 = getFirstKeyStartProps(it.start);
                this.stack.push({
                  type: "block-map",
                  offset: this.offset,
                  indent: this.indent,
                  items: [{ start: start3, key: null, sep: [this.sourceToken] }]
                });
              }
            } else if (it.value) {
              map4.items.push({ start: [], key: null, sep: [this.sourceToken] });
            } else if (includesToken(it.sep, "map-value-ind")) {
              this.stack.push({
                type: "block-map",
                offset: this.offset,
                indent: this.indent,
                items: [{ start: start2, key: null, sep: [this.sourceToken] }]
              });
            } else if (isFlowToken(it.key) && !includesToken(it.sep, "newline")) {
              const start3 = getFirstKeyStartProps(it.start);
              const key = it.key;
              const sep = it.sep;
              sep.push(this.sourceToken);
              delete it.key;
              delete it.sep;
              this.stack.push({
                type: "block-map",
                offset: this.offset,
                indent: this.indent,
                items: [{ start: start3, key, sep }]
              });
            } else if (start2.length > 0) {
              it.sep = it.sep.concat(start2, this.sourceToken);
            } else {
              it.sep.push(this.sourceToken);
            }
          } else {
            if (!it.sep) {
              Object.assign(it, { key: null, sep: [this.sourceToken] });
            } else if (it.value || atNextItem) {
              map4.items.push({ start: start2, key: null, sep: [this.sourceToken] });
            } else if (includesToken(it.sep, "map-value-ind")) {
              this.stack.push({
                type: "block-map",
                offset: this.offset,
                indent: this.indent,
                items: [{ start: [], key: null, sep: [this.sourceToken] }]
              });
            } else {
              it.sep.push(this.sourceToken);
            }
          }
          this.onKeyLine = true;
          return;
        case "alias":
        case "scalar":
        case "single-quoted-scalar":
        case "double-quoted-scalar": {
          const fs = this.flowScalar(this.type);
          if (atNextItem || it.value) {
            map4.items.push({ start: start2, key: fs, sep: [] });
            this.onKeyLine = true;
          } else if (it.sep) {
            this.stack.push(fs);
          } else {
            Object.assign(it, { key: fs, sep: [] });
            this.onKeyLine = true;
          }
          return;
        }
        default: {
          const bv = this.startBlockValue(map4);
          if (bv) {
            if (bv.type === "block-seq") {
              if (!it.explicitKey && it.sep && !includesToken(it.sep, "newline")) {
                yield* this.pop({
                  type: "error",
                  offset: this.offset,
                  message: "Unexpected block-seq-ind on same line with key",
                  source: this.source
                });
                return;
              }
            } else if (atMapIndent) {
              map4.items.push({ start: start2 });
            }
            this.stack.push(bv);
            return;
          }
        }
      }
    }
    yield* this.pop();
    yield* this.step();
  }
  *blockSequence(seq2) {
    const it = seq2.items[seq2.items.length - 1];
    switch (this.type) {
      case "newline":
        if (it.value) {
          const end = "end" in it.value ? it.value.end : void 0;
          const last = Array.isArray(end) ? end[end.length - 1] : void 0;
          if (last?.type === "comment")
            end?.push(this.sourceToken);
          else
            seq2.items.push({ start: [this.sourceToken] });
        } else
          it.start.push(this.sourceToken);
        return;
      case "space":
      case "comment":
        if (it.value)
          seq2.items.push({ start: [this.sourceToken] });
        else {
          if (this.atIndentedComment(it.start, seq2.indent)) {
            const prev = seq2.items[seq2.items.length - 2];
            const end = prev?.value?.end;
            if (Array.isArray(end)) {
              arrayPushArray(end, it.start);
              end.push(this.sourceToken);
              seq2.items.pop();
              return;
            }
          }
          it.start.push(this.sourceToken);
        }
        return;
      case "anchor":
      case "tag":
        if (it.value || this.indent <= seq2.indent)
          break;
        it.start.push(this.sourceToken);
        return;
      case "seq-item-ind":
        if (this.indent !== seq2.indent)
          break;
        if (it.value || includesToken(it.start, "seq-item-ind"))
          seq2.items.push({ start: [this.sourceToken] });
        else
          it.start.push(this.sourceToken);
        return;
    }
    if (this.indent > seq2.indent) {
      const bv = this.startBlockValue(seq2);
      if (bv) {
        this.stack.push(bv);
        return;
      }
    }
    yield* this.pop();
    yield* this.step();
  }
  *flowCollection(fc) {
    const it = fc.items[fc.items.length - 1];
    if (this.type === "flow-error-end") {
      let top;
      do {
        yield* this.pop();
        top = this.peek(1);
      } while (top?.type === "flow-collection");
    } else if (fc.end.length === 0) {
      switch (this.type) {
        case "comma":
        case "explicit-key-ind":
          if (!it || it.sep)
            fc.items.push({ start: [this.sourceToken] });
          else
            it.start.push(this.sourceToken);
          return;
        case "map-value-ind":
          if (!it || it.value)
            fc.items.push({ start: [], key: null, sep: [this.sourceToken] });
          else if (it.sep)
            it.sep.push(this.sourceToken);
          else
            Object.assign(it, { key: null, sep: [this.sourceToken] });
          return;
        case "space":
        case "comment":
        case "newline":
        case "anchor":
        case "tag":
          if (!it || it.value)
            fc.items.push({ start: [this.sourceToken] });
          else if (it.sep)
            it.sep.push(this.sourceToken);
          else
            it.start.push(this.sourceToken);
          return;
        case "alias":
        case "scalar":
        case "single-quoted-scalar":
        case "double-quoted-scalar": {
          const fs = this.flowScalar(this.type);
          if (!it || it.value)
            fc.items.push({ start: [], key: fs, sep: [] });
          else if (it.sep)
            this.stack.push(fs);
          else
            Object.assign(it, { key: fs, sep: [] });
          return;
        }
        case "flow-map-end":
        case "flow-seq-end":
          fc.end.push(this.sourceToken);
          return;
      }
      const bv = this.startBlockValue(fc);
      if (bv)
        this.stack.push(bv);
      else {
        yield* this.pop();
        yield* this.step();
      }
    } else {
      const parent = this.peek(2);
      if (parent.type === "block-map" && (this.type === "map-value-ind" && parent.indent === fc.indent || this.type === "newline" && !parent.items[parent.items.length - 1].sep)) {
        yield* this.pop();
        yield* this.step();
      } else if (this.type === "map-value-ind" && parent.type !== "flow-collection") {
        const prev = getPrevProps(parent);
        const start2 = getFirstKeyStartProps(prev);
        fixFlowSeqItems(fc);
        const sep = fc.end.splice(1, fc.end.length);
        sep.push(this.sourceToken);
        const map4 = {
          type: "block-map",
          offset: fc.offset,
          indent: fc.indent,
          items: [{ start: start2, key: fc, sep }]
        };
        this.onKeyLine = true;
        this.stack[this.stack.length - 1] = map4;
      } else {
        yield* this.lineEnd(fc);
      }
    }
  }
  flowScalar(type) {
    if (this.onNewLine) {
      let nl = this.source.indexOf("\n") + 1;
      while (nl !== 0) {
        this.onNewLine(this.offset + nl);
        nl = this.source.indexOf("\n", nl) + 1;
      }
    }
    return {
      type,
      offset: this.offset,
      indent: this.indent,
      source: this.source
    };
  }
  startBlockValue(parent) {
    switch (this.type) {
      case "alias":
      case "scalar":
      case "single-quoted-scalar":
      case "double-quoted-scalar":
        return this.flowScalar(this.type);
      case "block-scalar-header":
        return {
          type: "block-scalar",
          offset: this.offset,
          indent: this.indent,
          props: [this.sourceToken],
          source: ""
        };
      case "flow-map-start":
      case "flow-seq-start":
        return {
          type: "flow-collection",
          offset: this.offset,
          indent: this.indent,
          start: this.sourceToken,
          items: [],
          end: []
        };
      case "seq-item-ind":
        return {
          type: "block-seq",
          offset: this.offset,
          indent: this.indent,
          items: [{ start: [this.sourceToken] }]
        };
      case "explicit-key-ind": {
        this.onKeyLine = true;
        const prev = getPrevProps(parent);
        const start2 = getFirstKeyStartProps(prev);
        start2.push(this.sourceToken);
        return {
          type: "block-map",
          offset: this.offset,
          indent: this.indent,
          items: [{ start: start2, explicitKey: true }]
        };
      }
      case "map-value-ind": {
        this.onKeyLine = true;
        const prev = getPrevProps(parent);
        const start2 = getFirstKeyStartProps(prev);
        return {
          type: "block-map",
          offset: this.offset,
          indent: this.indent,
          items: [{ start: start2, key: null, sep: [this.sourceToken] }]
        };
      }
    }
    return null;
  }
  atIndentedComment(start2, indent2) {
    if (this.type !== "comment")
      return false;
    if (this.indent <= indent2)
      return false;
    return start2.every((st) => st.type === "newline" || st.type === "space");
  }
  *documentEnd(docEnd) {
    if (this.type !== "doc-mode") {
      if (docEnd.end)
        docEnd.end.push(this.sourceToken);
      else
        docEnd.end = [this.sourceToken];
      if (this.type === "newline")
        yield* this.pop();
    }
  }
  *lineEnd(token) {
    switch (this.type) {
      case "comma":
      case "doc-start":
      case "doc-end":
      case "flow-seq-end":
      case "flow-map-end":
      case "map-value-ind":
        yield* this.pop();
        yield* this.step();
        break;
      case "newline":
        this.onKeyLine = false;
      // fallthrough
      case "space":
      case "comment":
      default:
        if (token.end)
          token.end.push(this.sourceToken);
        else
          token.end = [this.sourceToken];
        if (this.type === "newline")
          yield* this.pop();
    }
  }
};

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/public-api.js
function parseOptions(options) {
  const prettyErrors = options.prettyErrors !== false;
  const lineCounter = options.lineCounter || prettyErrors && new LineCounter() || null;
  return { lineCounter, prettyErrors };
}
function parseDocument(source, options = {}) {
  const { lineCounter, prettyErrors } = parseOptions(options);
  const parser = new Parser(lineCounter?.addNewLine);
  const composer = new Composer(options);
  let doc = null;
  for (const _doc of composer.compose(parser.parse(source), true, source.length)) {
    if (!doc)
      doc = _doc;
    else if (doc.options.logLevel !== "silent") {
      doc.errors.push(new YAMLParseError(_doc.range.slice(0, 2), "MULTIPLE_DOCS", "Source contains multiple documents; please use YAML.parseAllDocuments()"));
      break;
    }
  }
  if (prettyErrors && lineCounter) {
    doc.errors.forEach(prettifyError(source, lineCounter));
    doc.warnings.forEach(prettifyError(source, lineCounter));
  }
  return doc;
}
function parse(src, reviver, options) {
  let _reviver = void 0;
  if (typeof reviver === "function") {
    _reviver = reviver;
  } else if (options === void 0 && reviver && typeof reviver === "object") {
    options = reviver;
  }
  const doc = parseDocument(src, options);
  if (!doc)
    return null;
  doc.warnings.forEach((warning) => warn(doc.options.logLevel, warning));
  if (doc.errors.length > 0) {
    if (doc.options.logLevel !== "silent")
      throw doc.errors[0];
    else
      doc.errors = [];
  }
  return doc.toJS(Object.assign({ reviver: _reviver }, options));
}

// src/resume/schema.ts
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
  const schema4 = data.schema;
  if (!isRecord(schema4) || String(schema4.version) !== "1.0") {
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
    doc.basics.summary.forEach((text7, bi) => {
      if (typeof text7 === "string" && text7.length > 0) {
        entries.push({
          pointer: makeBasicsSummaryPointer(bi),
          text: text7,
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
      summary.forEach((text7, bi) => {
        if (typeof text7 === "string" && text7.length > 0) {
          entries.push({
            pointer: makeBulletPointer(si, ii, bi),
            text: text7,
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

// src/resume/templates.ts
var classic = {
  id: "classic",
  label: "Classic",
  description: "ATS-friendly single-column layout with full-width section rules and compact metadata.",
  colors: {
    name: "#000000",
    sectionHead: "#000000",
    entry: "#111111",
    body: "#333333",
    meta: "#666666",
    subtle: "#999999",
    rule: "#000000",
    ruleLight: "#CCCCCC"
  },
  header: {
    layout: "split",
    nameScale: 1,
    nameWeight: 700,
    contactMaxWidth: "50%",
    socialSeparator: " \xB7 "
  },
  section: {
    mode: "underline",
    uppercase: true,
    letterSpacing: "0.22em",
    fontWeight: 700,
    ruleThickness: 1
  },
  entry: {
    titleWeight: 600,
    subtitleItalic: true,
    subtitleWeight: 400
  },
  keywords: {
    separator: " \xB7 "
  },
  bullet: {
    marker: "\u2022"
  },
  skill: {
    labelWidth: 196
  }
};
var modern = {
  id: "modern",
  label: "Modern",
  description: "Restrained product-oriented layout with stacked contact details, stronger hierarchy, and partial section rules.",
  colors: {
    name: "#0F172A",
    sectionHead: "#1E3A5F",
    entry: "#111827",
    body: "#273444",
    meta: "#52606D",
    subtle: "#7B8794",
    rule: "#93A4B8",
    ruleLight: "#D7DEE7"
  },
  header: {
    layout: "stacked",
    nameScale: 1.08,
    nameWeight: 750,
    contactMaxWidth: "100%",
    socialSeparator: "  \xB7  "
  },
  section: {
    mode: "inline-rule",
    uppercase: false,
    letterSpacing: "0.06em",
    fontWeight: 700,
    ruleThickness: 1
  },
  entry: {
    titleWeight: 700,
    subtitleItalic: false,
    subtitleWeight: 500
  },
  keywords: {
    separator: " \xB7 "
  },
  bullet: {
    marker: "\u2013"
  },
  skill: {
    labelWidth: 176
  }
};
var RESUME_TEMPLATES = {
  classic,
  modern
};
function resolveResumeTemplateId(raw) {
  const value = raw?.trim().toLowerCase();
  if (value === "modern" || value === "product") return "modern";
  if (value === "classic" || value === "jake" || value === "corporate" || value === "engineering") {
    return "classic";
  }
  return "modern";
}
function getResumeTemplate(id) {
  return RESUME_TEMPLATES[id ?? "modern"];
}

// src/resume/layout.ts
var Paper = {
  /** A4 width in CSS px at 96dpi (210mm). */
  widthPx: 794,
  /** A4 height in CSS px at 96dpi (297mm). */
  heightPx: 1123,
  /** Default page margin in CSS px (~12.7mm). */
  marginPx: 48
};
function usablePageHeight(marginPx = Paper.marginPx) {
  return Paper.heightPx - marginPx * 2;
}
function scalePx(base, scale) {
  return Math.round(base * scale * 2) / 2;
}
function scaleLine(base, scale) {
  return Math.round(base * scale * 100) / 100;
}
var DEFAULT_LAYOUT_OPTIONS = {
  enabled: false,
  spacingScale: 1.12,
  fontScale: 1.1,
  lineHeightScale: 1.09,
  bulletGapScale: 1.1,
  pageMarginPx: 48,
  marginPx: 48
};
var COMPACT_LAYOUT_OPTIONS = {
  enabled: true,
  spacingScale: 0.92,
  fontScale: 1,
  lineHeightScale: 1,
  bulletGapScale: 0.92,
  pageMarginPx: 40,
  marginPx: 40
};
var AIRY_LAYOUT_OPTIONS = {
  enabled: true,
  spacingScale: 1.2,
  fontScale: 1.12,
  lineHeightScale: 1.12,
  bulletGapScale: 1.18,
  pageMarginPx: 52,
  marginPx: 52
};
var LAYOUT_PRESETS = {
  compact: COMPACT_LAYOUT_OPTIONS,
  balanced: DEFAULT_LAYOUT_OPTIONS,
  airy: AIRY_LAYOUT_OPTIONS
};
var LAYOUT_PRESET_ITEMS = [
  { id: "compact", label: "\u7D27\u51D1" },
  { id: "balanced", label: "\u9ED8\u8BA4" },
  { id: "airy", label: "\u8212\u5C55" }
];
function applyLayoutPreset(presetId) {
  const preset = LAYOUT_PRESETS[presetId] ?? DEFAULT_LAYOUT_OPTIONS;
  return { ...preset };
}
var TypographyBaseline = {
  font: {
    name: 22,
    headline: 10.5,
    sectionHead: 9.5,
    entryTitle: 10.5,
    body: 9.5,
    meta: 9
  },
  lineHeight: 1.45,
  sectionGap: 14,
  entryGap: 8,
  bulletMarginBottom: 2,
  continuationPaddingTop: 8
};
function resolveLayoutTokens(options = DEFAULT_LAYOUT_OPTIONS) {
  const s = Math.max(0.7, Math.min(1.3, options.spacingScale));
  const fontScale = Math.max(0.85, Math.min(1.15, options.fontScale ?? DEFAULT_LAYOUT_OPTIONS.fontScale));
  const lineHeightScale = Math.max(
    0.9,
    Math.min(1.2, options.lineHeightScale ?? DEFAULT_LAYOUT_OPTIONS.lineHeightScale)
  );
  const bulletGapScale = Math.max(
    0.7,
    Math.min(1.3, options.bulletGapScale ?? DEFAULT_LAYOUT_OPTIONS.bulletGapScale)
  );
  const marginPx = options.pageMarginPx ?? options.marginPx ?? Paper.marginPx;
  return {
    page: {
      widthPx: Paper.widthPx,
      heightPx: Paper.heightPx,
      marginPx,
      usableHeightPx: usablePageHeight(marginPx)
    },
    font: {
      name: scalePx(TypographyBaseline.font.name, fontScale),
      headline: scalePx(TypographyBaseline.font.headline, fontScale),
      sectionHead: scalePx(TypographyBaseline.font.sectionHead, fontScale),
      entryTitle: scalePx(TypographyBaseline.font.entryTitle, fontScale),
      body: scalePx(TypographyBaseline.font.body, fontScale),
      meta: scalePx(TypographyBaseline.font.meta, fontScale)
    },
    lineHeight: scaleLine(TypographyBaseline.lineHeight, lineHeightScale),
    sectionGap: Math.round(TypographyBaseline.sectionGap * s),
    entryGap: Math.round(TypographyBaseline.entryGap * s),
    bulletMarginBottom: Number((TypographyBaseline.bulletMarginBottom * bulletGapScale).toFixed(2)),
    continuationPaddingTop: Math.round(TypographyBaseline.continuationPaddingTop * s)
  };
}

// src/resume/compiler.ts
function getFontFamily(doc, langOverride) {
  const lang = langOverride ?? doc.document.language;
  if (lang === "zh-hans" || lang === "zh-hant-hk" || lang === "zh-hant-tw" || lang.startsWith("zh")) {
    return "'Noto Sans SC', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif";
  }
  return "'Inter', system-ui, -apple-system, sans-serif";
}
function getDefaultSectionTitle(section, lang) {
  const isZH = lang.startsWith("zh");
  switch (section.type) {
    case "work":
      return isZH ? "\u5DE5\u4F5C\u7ECF\u5386" : "Experience";
    case "education":
      return isZH ? "\u6559\u80B2\u80CC\u666F" : "Education";
    case "projects":
      return isZH ? "\u9879\u76EE\u7ECF\u5386" : "Projects";
    case "skills":
      return isZH ? "\u6280\u672F\u6280\u80FD" : "Skills";
    case "certificates":
      return isZH ? "\u8BC1\u4E66\u8D44\u8D28" : "Certifications";
    case "langAndInterests":
      return isZH ? "\u8BED\u8A00\u4E0E\u5174\u8DA3" : "Languages & Interests";
    case "awards":
      return isZH ? "\u83B7\u5956\u8363\u8A89" : "Awards";
  }
}
function buildBulletItems(summary, rawSectionIndex, rawItemIndex) {
  if (!Array.isArray(summary)) return [];
  return summary.map((text7, rawBulletIndex) => ({
    text: text7,
    pointer: makeBulletPointer(rawSectionIndex, rawItemIndex, rawBulletIndex)
  }));
}
function compileSection(section, rawSectionIndex, lang) {
  if (section.visible === false) return null;
  const title = section.title ?? getDefaultSectionTitle(section, lang);
  switch (section.type) {
    case "work": {
      const entries = section.items.map((item, rawItemIndex) => ({ item, rawItemIndex })).filter(({ item }) => item.visible !== false).map(({ item, rawItemIndex }) => {
        const bulletItems = buildBulletItems(item.summary, rawSectionIndex, rawItemIndex);
        return {
          id: item.id ?? `work-${rawItemIndex}`,
          title: item.name,
          subtitle: item.position,
          startDate: item.startDate,
          endDate: item.endDate,
          bullets: bulletItems.map((b) => b.text),
          bulletItems,
          keywords: item.keywords ?? []
        };
      });
      return { id: section.id, title, variant: "entries", gap: 9, entries };
    }
    case "education": {
      const entries = section.items.map((item, rawItemIndex) => ({ item, rawItemIndex })).filter(({ item }) => item.visible !== false).map(({ item, rawItemIndex }) => {
        const bulletItems = buildBulletItems(item.summary, rawSectionIndex, rawItemIndex);
        return {
          id: item.id ?? `edu-${rawItemIndex}`,
          title: item.institution,
          subtitle: `${item.degree} \xB7 ${item.area}`,
          startDate: item.startDate,
          endDate: item.endDate,
          bullets: bulletItems.map((b) => b.text),
          bulletItems,
          keywords: []
        };
      });
      return { id: section.id, title, variant: "entries", gap: 6, entries };
    }
    case "projects": {
      const entries = section.items.map((item, rawItemIndex) => ({ item, rawItemIndex })).filter(({ item }) => item.visible !== false).map(({ item, rawItemIndex }) => {
        const bulletItems = buildBulletItems(item.summary, rawSectionIndex, rawItemIndex);
        return {
          id: item.id ?? `proj-${rawItemIndex}`,
          title: item.name,
          subtitle: item.description ?? "",
          startDate: item.startDate,
          endDate: item.endDate,
          bullets: bulletItems.map((b) => b.text),
          bulletItems,
          keywords: item.keywords ?? []
        };
      });
      return { id: section.id, title, variant: "entries", gap: 9, entries };
    }
    case "skills": {
      const skills = section.items.map((item, rawItemIndex) => ({ item, rawItemIndex })).filter(({ item }) => item.visible !== false).map(({ item, rawItemIndex }) => ({
        id: item.id ?? `skill-${rawItemIndex}`,
        name: item.name,
        level: item.level ?? "",
        keywords: item.keywords ?? []
      }));
      return { id: section.id, title, variant: "skills", skills };
    }
    case "certificates": {
      const certificates = section.items.map((item, rawItemIndex) => ({ item, rawItemIndex })).filter(({ item }) => item.visible !== false).map(({ item, rawItemIndex }) => ({
        id: item.id ?? `cert-${rawItemIndex}`,
        name: item.name,
        issuer: item.issuer,
        date: item.date
      }));
      return { id: section.id, title, variant: "certificates", certificates };
    }
    case "awards": {
      const awards = section.items.map((item, rawItemIndex) => ({ item, rawItemIndex })).filter(({ item }) => item.visible !== false).map(({ item, rawItemIndex }) => {
        const bulletItems = buildBulletItems(item.summary, rawSectionIndex, rawItemIndex);
        return {
          id: item.id ?? `award-${rawItemIndex}`,
          name: item.name,
          awarder: item.awarder,
          date: item.date,
          bullets: bulletItems.map((b) => b.text),
          bulletItems
        };
      });
      return { id: section.id, title, variant: "awards", awards };
    }
    case "langAndInterests": {
      const rows = [
        ...(section.languages ?? []).map((langItem, idx) => ({
          id: langItem.id ?? `lang-${idx}`,
          label: langItem.language,
          value: langItem.fluency
        })),
        ...(section.interests ?? []).map((interest, idx) => ({
          id: interest.id ?? `interest-${idx}`,
          label: interest.name,
          value: (interest.keywords ?? []).join(" \xB7 ")
        }))
      ];
      return { id: section.id, title, variant: "langAndInterests", rows };
    }
  }
}
function compileResumeDocument(doc) {
  const lang = doc.document.language;
  const templateId = resolveResumeTemplateId(doc.layout?.template);
  const fontFamily = doc.layout?.typography?.fontFamily ?? getFontFamily(doc, lang);
  const summaryItems = Array.isArray(doc.basics.summary) ? doc.basics.summary.map((text7, idx) => ({
    text: text7,
    pointer: makeBasicsSummaryPointer(idx)
  })) : typeof doc.basics.summary === "string" && doc.basics.summary.length > 0 ? [{ text: doc.basics.summary, pointer: "/basics/summary" }] : [];
  const profiles = doc.basics.profiles ?? doc.profiles ?? [];
  const contactLinks = [
    ...doc.basics.email ? [{ label: doc.basics.email, url: `mailto:${doc.basics.email}` }] : [],
    ...doc.basics.url ? [{ label: doc.basics.url, url: doc.basics.url }] : []
  ];
  const indexedCompiled = doc.sections.map((section, rawSectionIndex) => ({
    section,
    rawSectionIndex,
    compiled: compileSection(section, rawSectionIndex, lang)
  })).filter((entry) => entry.compiled !== null);
  let orderedSections;
  if (Array.isArray(doc.order) && doc.order.length > 0) {
    const orderRank = /* @__PURE__ */ new Map();
    doc.order.forEach((key, idx) => {
      if (key !== "basics") orderRank.set(key, idx);
    });
    orderedSections = [...indexedCompiled].sort((a, b) => {
      const ra = orderRank.get(a.section.id) ?? orderRank.get(a.section.type) ?? Number.MAX_SAFE_INTEGER;
      const rb = orderRank.get(b.section.id) ?? orderRank.get(b.section.type) ?? Number.MAX_SAFE_INTEGER;
      return ra - rb || a.rawSectionIndex - b.rawSectionIndex;
    }).map((entry) => entry.compiled);
  } else {
    orderedSections = indexedCompiled.map((entry) => entry.compiled);
  }
  return {
    lang,
    templateId,
    documentTitle: doc.document.title,
    fontFamily,
    header: {
      name: doc.basics.name,
      photo: doc.basics.photo,
      headline: doc.basics.headline ?? "",
      contactLine1: doc.basics.phone ?? "",
      contactLine2: doc.basics.email ?? "",
      contactLinks,
      summary: summaryItems.map((b) => b.text),
      summaryItems,
      socialLinks: profiles.map((p) => ({
        label: p.username || p.network,
        url: p.url
      }))
    },
    sections: orderedSections
  };
}

// src/resume/paginate-pack.ts
var USABLE_HEIGHT = usablePageHeight();
var DEFAULT_PACK_OPTIONS = {
  usableHeight: USABLE_HEIGHT,
  allowSectionSplit: true,
  allowSubsectionSplit: false
};
function measureBlockHeight(el) {
  return Math.max(el.offsetHeight, el.scrollHeight);
}
function resolvePackOptions(options) {
  return { ...DEFAULT_PACK_OPTIONS, ...options };
}
function shouldStartNewPage(blockHeight, currentHeight, pageHasBlocks, atomic, usableHeight) {
  if (!pageHasBlocks) return false;
  const remaining = usableHeight - currentHeight;
  if (currentHeight + blockHeight > usableHeight) return true;
  if (atomic && blockHeight > remaining) return true;
  return false;
}
function buildBlockMeta(blocks) {
  return blocks.map((el, index3) => ({
    index: index3,
    height: measureBlockHeight(el),
    sectionId: el.dataset.sectionId || null,
    subsectionId: el.dataset.subsectionId || null
  }));
}
function buildPackUnits(meta) {
  const units = [];
  let i = 0;
  while (i < meta.length) {
    if (!meta[i].sectionId) {
      units.push({
        type: "single",
        index: meta[i].index,
        height: meta[i].height
      });
      i++;
      continue;
    }
    const sectionId = meta[i].sectionId;
    const indices = [];
    const heights = [];
    while (i < meta.length && meta[i].sectionId === sectionId) {
      indices.push(meta[i].index);
      heights.push(meta[i].height);
      i++;
    }
    const totalHeight = heights.reduce((sum, height) => sum + height, 0);
    units.push({
      type: "section",
      sectionId,
      indices,
      heights,
      totalHeight
    });
  }
  return units;
}
function packSectionUnit(unit, state) {
  const { usableHeight, allowSectionSplit } = state;
  let { pageStartIdx, currentHeight } = state;
  const startNewPage = (nextIdx) => {
    if (nextIdx > pageStartIdx) {
      state.pages.push({ startIdx: pageStartIdx, endIdx: nextIdx });
    }
    pageStartIdx = nextIdx;
    currentHeight = 0;
  };
  const firstIdx = unit.indices[0];
  const fitsInRemaining = currentHeight + unit.totalHeight <= usableHeight;
  if (!allowSectionSplit || fitsInRemaining) {
    const pageHasBlocks = firstIdx > pageStartIdx;
    if (shouldStartNewPage(
      unit.totalHeight,
      currentHeight,
      pageHasBlocks,
      true,
      usableHeight
    )) {
      startNewPage(firstIdx);
    }
    currentHeight += unit.totalHeight;
    return { pageStartIdx, currentHeight };
  }
  for (let j = 0; j < unit.indices.length; j++) {
    const idx = unit.indices[j];
    const height = unit.heights[j];
    const pageHasBlocks = idx > pageStartIdx;
    if (shouldStartNewPage(
      height,
      currentHeight,
      pageHasBlocks,
      true,
      usableHeight
    )) {
      startNewPage(idx);
    }
    currentHeight += height;
  }
  return { pageStartIdx, currentHeight };
}
function packBlocksToPages(blocks, options) {
  if (blocks.length === 0) return [{ startIdx: 0, endIdx: 0 }];
  const { usableHeight, allowSectionSplit } = resolvePackOptions(options);
  const units = buildPackUnits(buildBlockMeta(blocks));
  const pages = [];
  let pageStartIdx = 0;
  let currentHeight = 0;
  const startNewPage = (nextIdx) => {
    if (nextIdx > pageStartIdx) {
      pages.push({ startIdx: pageStartIdx, endIdx: nextIdx });
    }
    pageStartIdx = nextIdx;
    currentHeight = 0;
  };
  for (const unit of units) {
    if (unit.type === "single") {
      const pageHasBlocks = unit.index > pageStartIdx;
      if (shouldStartNewPage(
        unit.height,
        currentHeight,
        pageHasBlocks,
        false,
        usableHeight
      )) {
        startNewPage(unit.index);
      }
      currentHeight += unit.height;
      continue;
    }
    const result = packSectionUnit(unit, {
      pageStartIdx,
      currentHeight,
      pages,
      usableHeight,
      allowSectionSplit
    });
    pageStartIdx = result.pageStartIdx;
    currentHeight = result.currentHeight;
  }
  if (pageStartIdx < blocks.length) {
    pages.push({ startIdx: pageStartIdx, endIdx: blocks.length });
  }
  return pages;
}
function computePaginationMetrics(blocks, pages, usableHeight = USABLE_HEIGHT, pageHeightPx = Paper.heightPx) {
  const heights = blocks.map((el) => measureBlockHeight(el));
  const contentHeightPx = Math.round(heights.reduce((sum, h) => sum + h, 0));
  const pageHeights = pages.map((p) => {
    let total = 0;
    for (let i = p.startIdx; i < p.endIdx; i++) {
      total += heights[i] ?? 0;
    }
    return Math.round(total);
  });
  const overflowPx = Math.max(0, Math.ceil(contentHeightPx - usableHeight));
  const fillRatio = usableHeight > 0 ? Number((contentHeightPx / usableHeight).toFixed(3)) : 0;
  const lastHeight = pageHeights[pageHeights.length - 1] ?? 0;
  const lastPageFillRatio = usableHeight > 0 ? Number((lastHeight / usableHeight).toFixed(3)) : 0;
  return {
    pageCount: Math.max(1, pages.length),
    contentHeightPx,
    usableHeightPx: usableHeight,
    pageHeightPx,
    fillRatio,
    overflowPx,
    lastPageFillRatio,
    pageHeights
  };
}

// src/resume/PaginatedPaper.tsx
var import_react2 = require("react");
var import_jsx_runtime2 = require("react/jsx-runtime");
function renderPageBlock(child, blockIdx, pageIdx, continuationPaddingTop, ruleLightColor) {
  if (!(0, import_react2.isValidElement)(child)) return child;
  if (blockIdx !== 0) return child;
  const props = child.props;
  const style = props.style ?? {};
  const isSectionStart = props["data-section-start"] === "true";
  const isContinuation = pageIdx > 0 && blockIdx === 0 && !isSectionStart;
  if (isContinuation) {
    const nextClassName = `${props.className ?? ""} paginate-continuation`.trim();
    return (0, import_react2.cloneElement)(child, {
      className: nextClassName,
      style: {
        ...style,
        paddingTop: continuationPaddingTop,
        borderTop: `0.5px solid ${ruleLightColor}`
      }
    });
  }
  if (!style.paddingTop) return child;
  return (0, import_react2.cloneElement)(child, {
    style: { ...style, paddingTop: 0 }
  });
}
function PaginatedPaper({
  children,
  fontFamily,
  color: color2,
  fontSize,
  lineHeight,
  page,
  continuationPaddingTop,
  ruleLightColor,
  templateId,
  measureKey,
  printMode = false,
  allowSectionSplit = true,
  allowSubsectionSplit = false,
  onMetricsChange
}) {
  const measureRef = (0, import_react2.useRef)(null);
  const onMetricsChangeRef = (0, import_react2.useRef)(onMetricsChange);
  onMetricsChangeRef.current = onMetricsChange;
  const fullMeasureKey = `${measureKey}|${page.widthPx}x${page.heightPx}@${page.marginPx}|${allowSectionSplit}|${allowSubsectionSplit}`;
  const [state, setState] = (0, import_react2.useState)({
    key: fullMeasureKey,
    pages: [],
    measured: false
  });
  const isMeasuredForKey = state.measured && state.key === fullMeasureKey;
  const childArray = import_react2.Children.toArray(children);
  (0, import_react2.useEffect)(() => {
    let cancelled = false;
    let timerId = null;
    setState(
      (prev) => prev.key === fullMeasureKey && !prev.measured ? prev : { key: fullMeasureKey, pages: [], measured: false }
    );
    const measure = () => {
      if (cancelled || !measureRef.current) return;
      const blocks = Array.from(measureRef.current.children);
      if (blocks.length === 0) {
        setState({ key: fullMeasureKey, pages: [{ startIdx: 0, endIdx: 0 }], measured: true });
        onMetricsChangeRef.current?.({
          pageCount: 1,
          contentHeightPx: 0,
          usableHeightPx: page.usableHeightPx,
          pageHeightPx: page.heightPx,
          fillRatio: 0,
          overflowPx: 0,
          lastPageFillRatio: 0,
          pageHeights: [0]
        });
        return;
      }
      const pageList = packBlocksToPages(blocks, {
        usableHeight: page.usableHeightPx,
        allowSectionSplit,
        allowSubsectionSplit
      });
      const metrics = computePaginationMetrics(blocks, pageList, page.usableHeightPx, page.heightPx);
      setState({ key: fullMeasureKey, pages: pageList, measured: true });
      onMetricsChangeRef.current?.(metrics);
    };
    const scheduleMeasure = async () => {
      try {
        if (typeof document !== "undefined" && document.fonts?.ready) {
          await document.fonts.ready;
        }
      } catch {
      }
      if (cancelled) return;
      timerId = setTimeout(measure, 30);
    };
    void scheduleMeasure();
    return () => {
      cancelled = true;
      if (timerId !== null) clearTimeout(timerId);
    };
  }, [fullMeasureKey, page.usableHeightPx, page.heightPx, allowSectionSplit, allowSubsectionSplit]);
  const baseSheetStyle = {
    width: "100%",
    maxWidth: page.widthPx,
    minHeight: page.heightPx,
    margin: "0 auto",
    padding: page.marginPx,
    boxSizing: "border-box",
    background: "#ffffff",
    color: color2,
    fontFamily,
    fontSize,
    lineHeight,
    boxShadow: printMode ? "none" : "0 2px 12px rgba(15, 23, 42, 0.10)"
  };
  if (!isMeasuredForKey) {
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "cc-paginated-stack", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      "div",
      {
        ref: measureRef,
        className: "dsh-career-paper paper",
        "data-template": templateId,
        "data-page-index": 0,
        style: { ...baseSheetStyle, height: "auto" },
        children: childArray
      }
    ) });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "cc-paginated-stack", children: state.pages.map((pageData, pageIdx) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "cc-page-slot", children: [
    pageIdx > 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
      "div",
      {
        className: "no-print cc-page-divider",
        style: { maxWidth: page.widthPx },
        "data-testid": `page-divider-${pageIdx + 1}`,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "cc-page-divider-line" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "cc-page-divider-label", children: [
            "\u7B2C ",
            pageIdx + 1,
            " \u9875"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "cc-page-divider-line" })
        ]
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      "div",
      {
        className: "dsh-career-paper paper",
        "data-template": templateId,
        "data-page-index": pageIdx,
        style: {
          ...baseSheetStyle,
          height: page.heightPx,
          overflow: printMode ? "hidden" : "visible"
        },
        children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "page-content", children: childArray.slice(pageData.startIdx, pageData.endIdx).map(
          (child, blockIdx) => renderPageBlock(
            child,
            blockIdx,
            pageIdx,
            continuationPaddingTop,
            ruleLightColor
          )
        ) })
      }
    )
  ] }, pageIdx)) });
}

// src/resume/format-date.ts
var EN_MONTHS = {
  jan: 1,
  feb: 2,
  mar: 3,
  apr: 4,
  may: 5,
  jun: 6,
  jul: 7,
  aug: 8,
  sep: 9,
  oct: 10,
  nov: 11,
  dec: 12
};
function parseDateParts(raw) {
  if (!raw) return null;
  const s = raw.trim();
  const isoMatch = s.match(/^(\d{4})-(\d{1,2})(?:-(\d{1,2}))?$/);
  if (isoMatch) {
    return {
      year: +isoMatch[1],
      month: +isoMatch[2],
      day: isoMatch[3] ? +isoMatch[3] : void 0
    };
  }
  const zhMatch = s.match(/^(\d{4})年(\d{1,2})月(?:(\d{1,2})[日号])?$/);
  if (zhMatch) {
    return {
      year: +zhMatch[1],
      month: +zhMatch[2],
      day: zhMatch[3] ? +zhMatch[3] : void 0
    };
  }
  if (/^\d{4}$/.test(s)) return { year: +s };
  const enMatch = s.match(/^([A-Za-z]+)\s+(?:(\d{1,2}),?\s+)?(\d{4})$/);
  if (enMatch) {
    const month = EN_MONTHS[enMatch[1].toLowerCase().slice(0, 3)];
    if (month) {
      return {
        year: +enMatch[3],
        month,
        day: enMatch[2] ? +enMatch[2] : void 0
      };
    }
  }
  return null;
}
function isChineseLang(lang) {
  return lang.startsWith("zh");
}
function pad2(value) {
  return String(value).padStart(2, "0");
}
function formatDate(raw, lang) {
  if (raw == null) return "";
  const s = String(raw).trim();
  if (!s) return "";
  if (!isChineseLang(lang)) return s;
  const parts = parseDateParts(s);
  if (!parts) return s;
  let result = String(parts.year);
  if (parts.month != null) {
    result += "." + pad2(parts.month);
    if (parts.day != null) {
      result += "." + pad2(parts.day);
    }
  }
  return result;
}
function formatDateRange(start2, end, lang) {
  const s = formatDate(start2, lang);
  if (!s) return "";
  if (!end) {
    return `${s} \u2013 ${isChineseLang(lang) ? "\u81F3\u4ECA" : "Present"}`;
  }
  const e = formatDate(end, lang);
  if (!e || e === s) return s;
  return `${s} \u2013 ${e}`;
}

// src/resume/inline-md.ts
function escapeHtml(text7) {
  return text7.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}
function isSafeHref(rawUrl) {
  const trimmed = rawUrl.trim();
  return /^(?:https?:\/\/|mailto:)/i.test(trimmed);
}
function renderInlineMd(text7) {
  let out = escapeHtml(text7);
  const codeTokens = [];
  out = out.replace(/`([^`\n]+)`/g, (_, code4) => {
    const idx = codeTokens.length;
    codeTokens.push(`<code>${code4}</code>`);
    return `\0CODE${idx}\0`;
  });
  out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (match, label, url) => {
    const unescapedUrl = url.replaceAll("&amp;", "&");
    if (!isSafeHref(unescapedUrl)) {
      return label;
    }
    return `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
  });
  out = out.replace(/\*\*([^*\n]+?)\*\*/g, "<strong>$1</strong>");
  out = out.replace(/__([^_\n]+?)__/g, "<strong>$1</strong>");
  out = out.replace(/~~([^~\n]+?)~~/g, "<del>$1</del>");
  out = out.replace(/(^|[^~])~(?!~)([^~\n]+?)~(?!~)/g, "$1<del>$2</del>");
  out = out.replace(/(^|[^*])\*([^*\n]+?)\*(?!\*)/g, "$1<em>$2</em>");
  out = out.replace(/\u0000CODE(\d+)\u0000/g, (_, idx) => codeTokens[Number(idx)] ?? "");
  return out;
}
function inlineMdProps(text7) {
  return { dangerouslySetInnerHTML: { __html: renderInlineMd(text7) } };
}

// src/resume/resume-parts.ts
function isSafeImageSrc(rawUrl) {
  if (!rawUrl) return false;
  const trimmed = rawUrl.trim();
  return /^https?:\/\//i.test(trimmed) || /^data:image\/(?:png|jpeg|jpg|webp|gif);base64,/i.test(trimmed);
}
function buildHeaderContactParts(header) {
  const parts = [];
  const seen = /* @__PURE__ */ new Set();
  const pushUnique = (label, href) => {
    const cleanLabel = label.trim();
    if (!cleanLabel) return;
    const key = `${cleanLabel}\0${href ?? ""}`;
    if (seen.has(key)) return;
    seen.add(key);
    const safe = href && isSafeHref(href) ? href.trim() : void 0;
    parts.push(safe ? { label: cleanLabel, href: safe } : { label: cleanLabel });
  };
  if (header.contactLine1) {
    pushUnique(header.contactLine1);
  }
  if (header.contactLinks.length > 0) {
    for (const link3 of header.contactLinks) {
      pushUnique(link3.label, link3.url);
    }
  } else if (header.contactLine2) {
    pushUnique(header.contactLine2, `mailto:${header.contactLine2}`);
  }
  for (const social of header.socialLinks) {
    pushUnique(social.label, social.url);
  }
  return parts;
}

// src/resume/ResumeRenderer.tsx
var import_jsx_runtime3 = require("react/jsx-runtime");
function renderBulletRow(bullet, template, opts) {
  const status = !opts.printMode ? opts.pointerStatus?.get(bullet.pointer) ?? "none" : "none";
  const isActive = !opts.printMode && opts.activePointer === bullet.pointer;
  const interactive = !opts.printMode && typeof opts.onSelectPointer === "function";
  const style = {
    display: "flex",
    gap: 6,
    alignItems: "flex-start",
    marginBottom: opts.bulletMarginBottom ?? 2,
    borderRadius: 3,
    padding: interactive ? "1px 3px" : 0,
    marginLeft: interactive ? -3 : 0,
    cursor: interactive ? "pointer" : "default"
  };
  const classNames = !opts.printMode ? [
    "dsh-career-bullet",
    interactive ? "is-interactive" : "",
    isActive ? "is-active" : "",
    status === "needs_review" ? "is-needs-review" : ""
  ].filter(Boolean).join(" ") : void 0;
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
    "li",
    {
      className: classNames,
      "data-pointer": bullet.pointer,
      "data-evidence-status": status,
      style,
      onClick: interactive ? (e) => {
        if (e.currentTarget.ownerDocument.getSelection()?.isCollapsed === false) return;
        e.stopPropagation();
        opts.onSelectPointer?.(bullet.pointer, bullet.text);
      } : void 0,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { style: { color: template.colors.meta, flexShrink: 0 }, children: template.bullet.marker }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { style: { flex: 1, minWidth: 0 }, className: "md-inline", ...inlineMdProps(bullet.text) }),
        interactive && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
          "span",
          {
            className: "dsh-career-bullet-tools",
            role: "group",
            "aria-label": "\u7B80\u5386\u8981\u70B9\u64CD\u4F5C",
            onClick: (event) => event.stopPropagation(),
            children: [
              opts.onCopyReference && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
                "button",
                {
                  type: "button",
                  className: "dsh-career-bullet-action is-copy",
                  title: "\u590D\u5236\u5F15\u7528\uFF0C\u7C98\u8D34\u56DE AI \u5BF9\u8BDD",
                  "aria-label": `\u590D\u5236\u5F15\u7528\uFF1A${bullet.text}`,
                  onClick: () => opts.onCopyReference?.(bullet.pointer),
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
                      "svg",
                      {
                        "aria-hidden": "true",
                        width: "15",
                        height: "15",
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: "1.8",
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("rect", { x: "8", y: "8", width: "13", height: "13", rx: "2.5" }),
                          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M15.5 5V4.5A2 2 0 0 0 13.5 2.5h-9a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2H5" })
                        ]
                      }
                    ),
                    "\u590D\u5236\u5F15\u7528"
                  ]
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
                "button",
                {
                  type: "button",
                  className: "dsh-career-bullet-action is-source",
                  title: "\u67E5\u770B\u5BF9\u5E94\u7684\u7ECF\u5386\u539F\u6587",
                  "aria-label": `\u67E5\u770B\u51FA\u5904\uFF1A${bullet.text}`,
                  onClick: () => opts.onSelectPointer?.(bullet.pointer, bullet.text),
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                      "svg",
                      {
                        "aria-hidden": "true",
                        width: "15",
                        height: "15",
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: "1.8",
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1Zm0 0v14" })
                      }
                    ),
                    "\u67E5\u770B\u51FA\u5904"
                  ]
                }
              )
            ]
          }
        ),
        !opts.printMode && status === "verified" && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          "span",
          {
            className: "dsh-career-ev-dot is-verified",
            title: "\u70B9\u51FB\u67E5\u770B\u7ECF\u5386\u539F\u6587\u51FA\u5904",
            "aria-hidden": "true"
          }
        ),
        !opts.printMode && status === "needs_review" && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          "span",
          {
            className: "dsh-career-ev-dot is-review",
            title: "\u5F85\u6838\u5BF9\u6765\u6E90",
            "aria-hidden": "true"
          }
        )
      ]
    },
    bullet.pointer
  );
}
function SectionHeading({
  title,
  template,
  fontSize
}) {
  if (template.section.mode === "inline-rule") {
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
      "div",
      {
        className: "sec-head",
        style: {
          display: "flex",
          alignItems: "center",
          gap: 8,
          marginBottom: 6,
          breakAfter: "avoid",
          pageBreakAfter: "avoid"
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            "span",
            {
              style: {
                fontSize,
                fontWeight: template.section.fontWeight,
                letterSpacing: template.section.letterSpacing,
                color: template.colors.sectionHead,
                whiteSpace: "nowrap"
              },
              children: title
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            "span",
            {
              style: {
                flex: 1,
                height: template.section.ruleThickness,
                background: template.colors.rule
              }
            }
          )
        ]
      }
    );
  }
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
    "div",
    {
      className: "sec-head",
      style: {
        fontSize,
        fontWeight: template.section.fontWeight,
        textTransform: template.section.uppercase ? "uppercase" : "none",
        letterSpacing: template.section.letterSpacing,
        color: template.colors.sectionHead,
        borderBottom: `${template.section.ruleThickness}px solid ${template.colors.rule}`,
        paddingBottom: 2,
        marginBottom: 6,
        breakAfter: "avoid",
        pageBreakAfter: "avoid"
      },
      children: title
    }
  );
}
function subsectionBlock(key, sectionId, children, options = {}) {
  const { paddingTop = 0, sectionStart = false, subsectionId } = options;
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
    "div",
    {
      className: "paginate-block paginate-subsection",
      "data-section-id": sectionId,
      "data-section-start": sectionStart ? "true" : void 0,
      "data-subsection-id": subsectionId,
      style: paddingTop > 0 ? { paddingTop } : void 0,
      children
    },
    key
  );
}
function emitSectionBlocks(section, blocks, lang, template, tokens, bulletOpts) {
  if (section.variant === "entries") {
    section.entries.forEach((entry, idx) => {
      const isFirst = idx === 0;
      blocks.push(
        subsectionBlock(
          `${section.id}-${entry.id}`,
          section.id,
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
            isFirst && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              SectionHeading,
              {
                title: section.title,
                template,
                fontSize: tokens.font.sectionHead
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("article", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
                "div",
                {
                  style: {
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                    gap: 10,
                    marginBottom: 2
                  },
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { style: { minWidth: 0 }, children: [
                      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                        "span",
                        {
                          style: {
                            fontSize: tokens.font.entryTitle,
                            fontWeight: template.entry.titleWeight,
                            color: template.colors.entry
                          },
                          children: entry.title
                        }
                      ),
                      entry.subtitle && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                        "span",
                        {
                          style: {
                            fontSize: tokens.font.meta,
                            fontWeight: template.entry.subtitleWeight,
                            fontStyle: template.entry.subtitleItalic ? "italic" : "normal",
                            color: template.colors.meta,
                            marginLeft: 8
                          },
                          children: entry.subtitle
                        }
                      )
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                      "span",
                      {
                        style: {
                          fontSize: tokens.font.meta,
                          color: template.colors.meta,
                          whiteSpace: "nowrap",
                          flexShrink: 0
                        },
                        children: formatDateRange(entry.startDate, entry.endDate, lang)
                      }
                    )
                  ]
                }
              ),
              entry.bulletItems.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("ul", { style: { margin: "2px 0 0", padding: 0, listStyle: "none" }, children: entry.bulletItems.map((bullet) => renderBulletRow(bullet, template, bulletOpts)) }),
              entry.keywords.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                "div",
                {
                  style: {
                    fontSize: tokens.font.meta - 0.5,
                    color: template.colors.subtle,
                    marginTop: 2
                  },
                  children: entry.keywords.join(template.keywords.separator)
                }
              )
            ] })
          ] }),
          {
            paddingTop: isFirst ? tokens.sectionGap : tokens.entryGap,
            sectionStart: isFirst,
            subsectionId: `${section.id}-${entry.id}`
          }
        )
      );
    });
    return;
  }
  if (section.variant === "skills") {
    section.skills.forEach((skill, idx) => {
      const isFirst = idx === 0;
      blocks.push(
        subsectionBlock(
          `${section.id}-skill-${skill.id}`,
          section.id,
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
            isFirst && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              SectionHeading,
              {
                title: section.title,
                template,
                fontSize: tokens.font.sectionHead
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { style: { display: "flex", gap: 8, alignItems: "baseline" }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
                "span",
                {
                  style: {
                    fontWeight: 600,
                    color: template.colors.entry,
                    minWidth: Math.min(120, template.skill.labelWidth),
                    flexShrink: 0
                  },
                  children: [
                    skill.name,
                    skill.level ? ` (${skill.level})` : ""
                  ]
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { style: { color: template.colors.body }, children: skill.keywords.join(template.keywords.separator) })
            ] })
          ] }),
          {
            paddingTop: isFirst ? tokens.sectionGap : 3,
            sectionStart: isFirst,
            subsectionId: `${section.id}-skill-${skill.id}`
          }
        )
      );
    });
    return;
  }
  if (section.variant === "certificates") {
    section.certificates.forEach((cert, idx) => {
      const isFirst = idx === 0;
      blocks.push(
        subsectionBlock(
          `${section.id}-cert-${cert.id}`,
          section.id,
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
            isFirst && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              SectionHeading,
              {
                title: section.title,
                template,
                fontSize: tokens.font.sectionHead
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { style: { display: "flex", justifyContent: "space-between", gap: 8 }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { style: { color: template.colors.entry }, children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("strong", { children: cert.name }),
                cert.issuer ? ` \xB7 ${cert.issuer}` : ""
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { style: { fontSize: tokens.font.meta, color: template.colors.meta, whiteSpace: "nowrap" }, children: formatDate(cert.date, lang) })
            ] })
          ] }),
          {
            paddingTop: isFirst ? tokens.sectionGap : 3,
            sectionStart: isFirst,
            subsectionId: `${section.id}-cert-${cert.id}`
          }
        )
      );
    });
    return;
  }
  if (section.variant === "awards") {
    section.awards.forEach((award, idx) => {
      const isFirst = idx === 0;
      blocks.push(
        subsectionBlock(
          `${section.id}-award-${award.id}`,
          section.id,
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
            isFirst && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              SectionHeading,
              {
                title: section.title,
                template,
                fontSize: tokens.font.sectionHead
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("article", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { style: { display: "flex", justifyContent: "space-between", gap: 8 }, children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { style: { color: template.colors.entry }, children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("strong", { children: award.name }),
                  award.awarder ? ` \xB7 ${award.awarder}` : ""
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { style: { fontSize: tokens.font.meta, color: template.colors.meta, whiteSpace: "nowrap" }, children: formatDate(award.date, lang) })
              ] }),
              award.bulletItems.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("ul", { style: { margin: "2px 0 0", padding: 0, listStyle: "none" }, children: award.bulletItems.map((bullet) => renderBulletRow(bullet, template, bulletOpts)) })
            ] })
          ] }),
          {
            paddingTop: isFirst ? tokens.sectionGap : 5,
            sectionStart: isFirst,
            subsectionId: `${section.id}-award-${award.id}`
          }
        )
      );
    });
    return;
  }
  section.rows.forEach((row, idx) => {
    const isFirst = idx === 0;
    blocks.push(
      subsectionBlock(
        `${section.id}-row-${row.id}`,
        section.id,
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
          isFirst && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            SectionHeading,
            {
              title: section.title,
              template,
              fontSize: tokens.font.sectionHead
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { style: { display: "flex", gap: 8 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { style: { fontWeight: 600, color: template.colors.entry, minWidth: 96 }, children: row.label }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { style: { color: template.colors.body }, children: row.value })
          ] })
        ] }),
        {
          paddingTop: isFirst ? tokens.sectionGap : 3,
          sectionStart: isFirst,
          subsectionId: `${section.id}-row-${row.id}`
        }
      )
    );
  });
}
function ResumeRenderer({
  model,
  layout = DEFAULT_LAYOUT_OPTIONS,
  pointerStatus,
  activePointer,
  onSelectPointer,
  onCopyReference,
  printMode = false,
  onMetricsChange
}) {
  const template = getResumeTemplate(model.templateId);
  const tokens = resolveLayoutTokens(layout);
  const bulletOpts = {
    pointerStatus,
    activePointer,
    onSelectPointer,
    onCopyReference,
    printMode,
    bulletMarginBottom: tokens.bulletMarginBottom
  };
  const contactParts = buildHeaderContactParts(model.header);
  const photoSrc = isSafeImageSrc(model.header.photo) ? model.header.photo.trim() : null;
  const blocks = [];
  blocks.push(
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
      "header",
      {
        className: "paginate-block",
        style: {
          display: "flex",
          flexDirection: template.header.layout === "stacked" ? "column" : "row",
          justifyContent: "space-between",
          alignItems: template.header.layout === "stacked" ? "flex-start" : "flex-end",
          gap: 10,
          paddingBottom: 6,
          borderBottom: `1px solid ${template.colors.ruleLight}`
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: 12, minWidth: 0 }, children: [
            photoSrc && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "img",
              {
                src: photoSrc,
                alt: model.header.name,
                style: {
                  width: 56,
                  height: 70,
                  objectFit: "cover",
                  borderRadius: 4,
                  flexShrink: 0
                }
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { style: { minWidth: 0 }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                "h1",
                {
                  style: {
                    margin: 0,
                    fontSize: Math.round(tokens.font.name * template.header.nameScale),
                    fontWeight: template.header.nameWeight,
                    color: template.colors.name,
                    lineHeight: 1.2
                  },
                  children: model.header.name
                }
              ),
              model.header.headline && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { style: { fontSize: tokens.font.headline, color: template.colors.meta, marginTop: 2 }, children: model.header.headline })
            ] })
          ] }),
          contactParts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            "div",
            {
              style: {
                fontSize: tokens.font.meta,
                color: template.colors.meta,
                maxWidth: template.header.contactMaxWidth,
                textAlign: template.header.layout === "stacked" ? "left" : "right"
              },
              children: contactParts.map((part, idx) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { children: [
                idx > 0 ? template.header.socialSeparator : null,
                part.href ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                  "a",
                  {
                    href: part.href,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    style: { color: "inherit", textDecoration: "underline", textDecorationColor: template.colors.ruleLight },
                    children: part.label
                  }
                ) : part.label
              ] }, `${part.label}-${idx}`))
            }
          )
        ]
      },
      "header"
    )
  );
  if (model.header.summaryItems.length > 0) {
    blocks.push(
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "paginate-block", style: { paddingTop: 8 }, children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("ul", { style: { margin: 0, padding: 0, listStyle: "none" }, children: model.header.summaryItems.map((bullet) => renderBulletRow(bullet, template, bulletOpts)) }) }, "summary")
    );
  }
  for (const section of model.sections) {
    emitSectionBlocks(section, blocks, model.lang, template, tokens, bulletOpts);
  }
  const measureKey = [
    model.templateId,
    model.documentTitle,
    model.fontFamily,
    model.lang,
    model.header.name,
    model.header.headline,
    model.header.summaryItems.length,
    JSON.stringify(model.header.summaryItems.map((b) => b.text)),
    JSON.stringify(
      model.sections.map((s) => {
        if (s.variant === "entries") {
          return [s.id, s.title, s.entries.map((e) => [e.id, e.title, e.subtitle, e.bulletItems.map((b) => b.text), e.keywords])];
        }
        if (s.variant === "skills") {
          return [s.id, s.title, s.skills.map((k) => [k.id, k.name, k.keywords])];
        }
        if (s.variant === "certificates") {
          return [s.id, s.title, s.certificates.map((c) => [c.id, c.name, c.issuer, c.date])];
        }
        if (s.variant === "awards") {
          return [s.id, s.title, s.awards.map((a) => [a.id, a.name, a.awarder, a.bulletItems.map((b) => b.text)])];
        }
        return [s.id, s.title, s.rows.map((r) => [r.id, r.label, r.value])];
      })
    ),
    tokens.font.body,
    tokens.lineHeight,
    tokens.sectionGap,
    tokens.entryGap,
    tokens.bulletMarginBottom,
    tokens.page.marginPx
  ].join("|");
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
    PaginatedPaper,
    {
      fontFamily: model.fontFamily,
      color: template.colors.body,
      fontSize: tokens.font.body,
      lineHeight: tokens.lineHeight,
      page: tokens.page,
      continuationPaddingTop: tokens.continuationPaddingTop,
      ruleLightColor: template.colors.ruleLight,
      templateId: model.templateId,
      measureKey,
      printMode,
      onMetricsChange,
      children: blocks
    }
  );
}

// src/resume/print-cjk-font.generated.ts
var CJK_PRINT_FONT_FAMILY = "Compass CJK Print";
var CJK_PRINT_FONT_UNICODE_RANGE = "U+2E80-2E99,U+2E9B-2EF3,U+2F00-2FD5,U+34C1,U+353E,U+4E00,U+4E28,U+4E2C,U+4E36,U+4E3F,U+4E59-4E5B,U+4E80,U+4E85,U+4E8C,U+4EA0,U+4EBA-4EBB,U+513F-5140,U+5165,U+516B,U+5182,U+5196-5197,U+51AB,U+51E0,U+51F5,U+5200,U+5202,U+529B,U+52F9,U+5315,U+531A,U+5338,U+5341,U+535C,U+5364,U+5369,U+5382,U+53B6,U+53C8,U+53E3,U+56D7,U+571F,U+58EB,U+5902,U+590A,U+5915,U+5927,U+5973,U+5B50,U+5B80,U+5BF8,U+5C0F,U+5C22-5C23,U+5C38,U+5C6E,U+5C71,U+5DDB,U+5DE5,U+5DF1,U+5DF3,U+5DFE,U+5E72,U+5E7A,U+5E7F,U+5EF4,U+5EFE,U+5F0B,U+5F13,U+5F50-5F51,U+5F61,U+5F73,U+5FC3-5FC4,U+6208,U+6236-6237,U+624B-624C,U+652F,U+6534-6535,U+6587,U+6589,U+6597,U+65A4,U+65B9,U+65E0-65E1,U+65E5,U+66F0,U+6708,U+6728,U+6B20,U+6B62,U+6B6F,U+6B79-6B7A,U+6BB3,U+6BCB,U+6BCD,U+6BD4,U+6BDB,U+6C0F,U+6C11,U+6C14,U+6C34-6C35,U+6C3A,U+706B-706C,U+722A-722B,U+7236,U+723B,U+723F,U+7247,U+7259,U+725B,U+72AC-72AD,U+7384,U+7389,U+738B,U+74DC,U+74E6,U+7518,U+751F,U+7528,U+7530,U+758B,U+7592,U+7676,U+767D,U+76AE,U+76BF,U+76EE,U+77DB,U+77E2,U+77F3,U+793A-793B,U+79B8,U+79BE,U+7A74,U+7ACB,U+7ADC,U+7AF9,U+7C73,U+7CF8-7CF9,U+7E9F,U+7F36,U+7F51-7F53,U+7F8A,U+7FBD,U+8001-8002,U+800C,U+8012,U+8033,U+807F-8080,U+8089,U+81E3,U+81EA,U+81F3,U+81FC,U+820C,U+821B,U+821F,U+826E,U+8272,U+8278-8279,U+864D-864E,U+866B,U+8840,U+884C,U+8863-8864,U+897E-8980,U+898B,U+89C1,U+89D2,U+8A00,U+8BA0,U+8C37,U+8C46,U+8C55,U+8C78,U+8C9D,U+8D1D,U+8D64,U+8D70,U+8DB3,U+8EAB,U+8ECA,U+8F66,U+8F9B,U+8FB0,U+8FB5-8FB6,U+9091,U+9149,U+91C6,U+91CC,U+91D1,U+9485,U+9577-9578,U+957F-9580,U+95E8,U+961C-961D,U+96B6,U+96B9,U+96E8,U+9751-9752,U+975E,U+9762,U+9769,U+97CB,U+97E6,U+97ED,U+97F3,U+9801,U+9875,U+98A8,U+98CE,U+98DB,U+98DE-98E0,U+9963,U+9996,U+9999,U+99AC,U+9A6C,U+9AA8,U+9AD8,U+9ADF,U+9B25,U+9B2F,U+9B32,U+9B3C,U+9B5A,U+9C7C,U+9CE5,U+9E1F,U+9E75,U+9E7F,U+9EA5-9EA6,U+9EBB,U+9EC3-9EC4,U+9ECD,U+9ED1,U+9EF9,U+9EFD-9EFE,U+9F0E,U+9F13,U+9F20,U+9F3B,U+9F4A,U+9F50,U+9F52,U+9F7F,U+9F8D,U+9F99,U+9F9C,U+9F9F-9FA0,U+F902,U+F907-F908,U+F90A,U+F934,U+F940,U+F971,U+F981,U+F98A,U+F9C4,U+F9E9,U+F9F7,U+FA08,U+FA0A,U+FA0C,U+FA1E,U+FA3C,U+FA49,U+FA5D-FA5E,U+FA66,U+FA95,U+FACE,U+20628,U+248E9,U+25AD7,U+26951,U+278B2,U+27FB7,U+28E0F,U+2967F,U+29810,U+2D544,U+2F817,U+2F81D,U+2F875,U+2F878,U+2F890,U+2F929,U+2F9C4,U+2F9D2,U+2FA15,U+2FA17-2FA18,U+2FA1C";
var CJK_PRINT_FONT_WOFF2_BASE64 = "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";

// src/resume/export-print-html.ts
function buildStandalonePrintHtml(model, layout = DEFAULT_LAYOUT_OPTIONS) {
  const template = getResumeTemplate(model.templateId);
  const tokens = resolveLayoutTokens(layout);
  const pageMarginMm = Number((tokens.page.marginPx * 25.4 / 96).toFixed(2));
  const title = escapeHtml(model.documentTitle || model.header.name || "Resume");
  const contactParts = buildHeaderContactParts(model.header);
  const contactsHtml = contactParts.map(
    (part) => part.href ? `<a href="${escapeHtml(part.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(part.label)}</a>` : escapeHtml(part.label)
  ).join(escapeHtml(template.header.socialSeparator));
  const photoHtml = isSafeImageSrc(model.header.photo) ? `<img class="photo" src="${escapeHtml(model.header.photo.trim())}" alt="${escapeHtml(model.header.name)}" />` : "";
  const summaryHtml = model.header.summaryItems.length > 0 ? `<div class="paginate-block summary-block"><ul class="bullets">${model.header.summaryItems.map(
    (b) => `<li><span class="marker">${escapeHtml(template.bullet.marker)}</span><span>${renderInlineMd(b.text)}</span></li>`
  ).join("")}</ul></div>` : "";
  const blocksHtml = [];
  for (const sec of model.sections) {
    const head = template.section.mode === "inline-rule" ? `<div class="sec-head inline"><span>${escapeHtml(sec.title)}</span><i class="rule"></i></div>` : `<div class="sec-head underline">${escapeHtml(sec.title)}</div>`;
    if (sec.variant === "entries") {
      sec.entries.forEach((entry, idx) => {
        const isFirst = idx === 0;
        const bullets = entry.bulletItems.length > 0 ? `<ul class="bullets">${entry.bulletItems.map(
          (b) => `<li><span class="marker">${escapeHtml(template.bullet.marker)}</span><span>${renderInlineMd(b.text)}</span></li>`
        ).join("")}</ul>` : "";
        const kw = entry.keywords.length > 0 ? `<div class="kw">${escapeHtml(entry.keywords.join(template.keywords.separator))}</div>` : "";
        const padTop = isFirst ? tokens.sectionGap : tokens.entryGap;
        blocksHtml.push(
          `<div class="paginate-block paginate-subsection" data-section-id="${escapeHtml(sec.id)}"${isFirst ? ' data-section-start="true"' : ""} data-subsection-id="${escapeHtml(`${sec.id}-${entry.id}`)}" style="padding-top:${padTop}px">${isFirst ? head : ""}<article class="entry"><div class="entry-head"><div><strong>${escapeHtml(entry.title)}</strong>${entry.subtitle ? `<span class="sub">${escapeHtml(entry.subtitle)}</span>` : ""}</div><span class="date">${escapeHtml(formatDateRange(entry.startDate, entry.endDate, model.lang))}</span></div>${bullets}${kw}</article></div>`
        );
      });
      continue;
    }
    if (sec.variant === "skills") {
      sec.skills.forEach((s, idx) => {
        const isFirst = idx === 0;
        const padTop = isFirst ? tokens.sectionGap : 3;
        blocksHtml.push(
          `<div class="paginate-block paginate-subsection" data-section-id="${escapeHtml(sec.id)}"${isFirst ? ' data-section-start="true"' : ""} data-subsection-id="${escapeHtml(`${sec.id}-skill-${s.id}`)}" style="padding-top:${padTop}px">${isFirst ? head : ""}<div class="kv"><strong>${escapeHtml(s.name)}${s.level ? ` (${escapeHtml(s.level)})` : ""}</strong><span>${escapeHtml(s.keywords.join(template.keywords.separator))}</span></div></div>`
        );
      });
      continue;
    }
    if (sec.variant === "certificates") {
      sec.certificates.forEach((c, idx) => {
        const isFirst = idx === 0;
        const padTop = isFirst ? tokens.sectionGap : 3;
        blocksHtml.push(
          `<div class="paginate-block paginate-subsection" data-section-id="${escapeHtml(sec.id)}"${isFirst ? ' data-section-start="true"' : ""} data-subsection-id="${escapeHtml(`${sec.id}-cert-${c.id}`)}" style="padding-top:${padTop}px">${isFirst ? head : ""}<div class="entry-head"><div><strong>${escapeHtml(c.name)}</strong>${c.issuer ? ` \xB7 ${escapeHtml(c.issuer)}` : ""}</div><span class="date">${escapeHtml(formatDate(c.date, model.lang))}</span></div></div>`
        );
      });
      continue;
    }
    if (sec.variant === "awards") {
      sec.awards.forEach((a, idx) => {
        const isFirst = idx === 0;
        const padTop = isFirst ? tokens.sectionGap : 5;
        const bullets = a.bulletItems.length > 0 ? `<ul class="bullets">${a.bulletItems.map(
          (b) => `<li><span class="marker">${escapeHtml(template.bullet.marker)}</span><span>${renderInlineMd(b.text)}</span></li>`
        ).join("")}</ul>` : "";
        blocksHtml.push(
          `<div class="paginate-block paginate-subsection" data-section-id="${escapeHtml(sec.id)}"${isFirst ? ' data-section-start="true"' : ""} data-subsection-id="${escapeHtml(`${sec.id}-award-${a.id}`)}" style="padding-top:${padTop}px">${isFirst ? head : ""}<article class="entry"><div class="entry-head"><div><strong>${escapeHtml(a.name)}</strong>${a.awarder ? ` \xB7 ${escapeHtml(a.awarder)}` : ""}</div><span class="date">${escapeHtml(formatDate(a.date, model.lang))}</span></div>${bullets}</article></div>`
        );
      });
      continue;
    }
    sec.rows.forEach((r, idx) => {
      const isFirst = idx === 0;
      const padTop = isFirst ? tokens.sectionGap : 3;
      blocksHtml.push(
        `<div class="paginate-block paginate-subsection" data-section-id="${escapeHtml(sec.id)}"${isFirst ? ' data-section-start="true"' : ""} data-subsection-id="${escapeHtml(`${sec.id}-row-${r.id}`)}" style="padding-top:${padTop}px">${isFirst ? head : ""}<div class="kv"><strong>${escapeHtml(r.label)}</strong><span>${escapeHtml(r.value)}</span></div></div>`
      );
    });
  }
  const body = `<main class="paper">
    <header class="paginate-block">
      <div class="identity">
        ${photoHtml}
        <div>
          <h1>${escapeHtml(model.header.name)}</h1>
          ${model.header.headline ? `<div class="headline">${escapeHtml(model.header.headline)}</div>` : ""}
        </div>
      </div>
      ${contactsHtml ? `<div class="contacts">${contactsHtml}</div>` : ""}
    </header>
    ${summaryHtml}
    ${blocksHtml.join("\n    ")}
  </main>`;
  const hasCjk = /\p{Script=Han}/u.test(body);
  const fontFamily = hasCjk ? `'${CJK_PRINT_FONT_FAMILY}', ${model.fontFamily}` : model.fontFamily;
  return `<!doctype html>
<html lang="${escapeHtml(model.lang)}">
<head>
  <meta charset="utf-8" />
  <title>${title}</title>
  <style>
    ${hasCjk ? `@font-face {
      font-family: '${CJK_PRINT_FONT_FAMILY}';
      font-weight: 400 750;
      src: url(data:font/woff2;base64,${CJK_PRINT_FONT_WOFF2_BASE64}) format('woff2');
      unicode-range: ${CJK_PRINT_FONT_UNICODE_RANGE};
    }` : ""}
    @page { size: A4 portrait; margin: ${pageMarginMm}mm; }
    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      padding: 0;
      background: #ffffff;
      color: ${template.colors.body};
      font-family: ${fontFamily};
      font-size: ${tokens.font.body}px;
      line-height: ${tokens.lineHeight};
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .paper {
      width: ${tokens.page.widthPx}px;
      min-height: ${tokens.page.heightPx}px;
      padding: ${tokens.page.marginPx}px;
      margin: 0 auto;
      background: #ffffff;
    }
    header {
      display: flex;
      flex-direction: ${template.header.layout === "stacked" ? "column" : "row"};
      justify-content: space-between;
      align-items: ${template.header.layout === "stacked" ? "flex-start" : "flex-end"};
      gap: 10px;
      padding-bottom: 6px;
      border-bottom: 1px solid ${template.colors.ruleLight};
      margin-bottom: 0;
    }
    .summary-block { padding-top: 8px; }
    .identity { display: flex; align-items: center; gap: 12px; min-width: 0; }
    .photo { width: 56px; height: 70px; object-fit: cover; border-radius: 4px; flex-shrink: 0; }
    h1 {
      margin: 0;
      font-size: ${Math.round(tokens.font.name * template.header.nameScale)}px;
      font-weight: ${template.header.nameWeight};
      color: ${template.colors.name};
      line-height: 1.2;
    }
    .headline { font-size: ${tokens.font.headline}px; color: ${template.colors.meta}; margin-top: 2px; }
    .contacts {
      font-size: ${tokens.font.meta}px;
      color: ${template.colors.meta};
      max-width: ${template.header.contactMaxWidth}px;
      text-align: ${template.header.layout === "stacked" ? "left" : "right"};
    }
    .contacts a, .bullets a { color: inherit; text-decoration: underline; text-decoration-color: ${template.colors.ruleLight}; }
    .paginate-subsection { break-inside: avoid; page-break-inside: avoid; }
    .sec-head {
      font-size: ${tokens.font.sectionHead}px;
      font-weight: ${template.section.fontWeight};
      letter-spacing: ${template.section.letterSpacing};
      color: ${template.colors.sectionHead};
      margin-bottom: 6px;
      break-after: avoid;
      page-break-after: avoid;
    }
    .sec-head.underline {
      border-bottom: ${template.section.ruleThickness}px solid ${template.colors.rule};
      padding-bottom: 2px;
      text-transform: ${template.section.uppercase ? "uppercase" : "none"};
    }
    .sec-head.inline { display: flex; align-items: center; gap: 8px; }
    .sec-head.inline .rule { flex: 1; height: ${template.section.ruleThickness}px; background: ${template.colors.rule}; display: block; }
    .entry { break-inside: avoid; page-break-inside: avoid; }
    .entry-head { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; margin-bottom: 2px; }
    .entry-head strong { font-size: ${tokens.font.entryTitle}px; color: ${template.colors.entry}; font-weight: ${template.entry.titleWeight}; }
    .sub { font-size: ${tokens.font.meta}px; color: ${template.colors.meta}; margin-left: 8px; }
    .date { font-size: ${tokens.font.meta}px; color: ${template.colors.meta}; white-space: nowrap; flex-shrink: 0; }
    .bullets { margin: 2px 0 0; padding: 0; list-style: none; }
    .summary-block .bullets { margin: 0; }
    .bullets li { display: flex; gap: 6px; align-items: flex-start; padding: 1px 0; margin-bottom: ${tokens.bulletMarginBottom}px; }
    .bullets .marker { color: ${template.colors.meta}; flex-shrink: 0; }
    .kw { font-size: ${tokens.font.meta - 0.5}px; color: ${template.colors.subtle}; margin-top: 2px; }
    .kv { display: flex; gap: 8px; align-items: baseline; }
    .kv strong { min-width: ${Math.min(120, template.skill.labelWidth)}px; color: ${template.colors.entry}; flex-shrink: 0; }
    p, li { orphans: 2; widows: 2; }
    @media print {
      .paper {
        width: 100%;
        max-width: none;
        min-height: 0;
        padding: 0;
        margin: 0;
      }
      .paginate-block:first-child { padding-top: 0 !important; }
    }
  </style>
</head>
<body>
  ${body}
</body>
</html>`;
}

// src/ui/sha256.ts
async function sha256HexClient(input) {
  const bytes = typeof input === "string" ? new TextEncoder().encode(input) : input;
  if (typeof globalThis.crypto?.subtle?.digest === "function") {
    const view = new Uint8Array(bytes.byteLength);
    view.set(bytes);
    const hashBuffer = await globalThis.crypto.subtle.digest("SHA-256", view);
    return Array.from(new Uint8Array(hashBuffer)).map((b) => b.toString(16).padStart(2, "0")).join("");
  }
  return sha256PureJs(bytes);
}
var K = new Uint32Array([
  1116352408,
  1899447441,
  3049323471,
  3921009573,
  961987163,
  1508970993,
  2453635748,
  2870763221,
  3624381080,
  310598401,
  607225278,
  1426881987,
  1925078388,
  2162078206,
  2614888103,
  3248222580,
  3835390401,
  4022224774,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  2554220882,
  2821834349,
  2952996808,
  3210313671,
  3336571891,
  3584528711,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  2177026350,
  2456956037,
  2730485921,
  2820302411,
  3259730800,
  3345764771,
  3516065817,
  3600352804,
  4094571909,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  2227730452,
  2361852424,
  2428436474,
  2756734187,
  3204031479,
  3329325298
]);
function rotr(x, n) {
  return x >>> n | x << 32 - n;
}
function sha256PureJs(bytes) {
  const bitLen = bytes.length * 8;
  const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
  const padded = new Uint8Array(paddedLen);
  padded.set(bytes);
  padded[bytes.length] = 128;
  const view = new DataView(padded.buffer);
  view.setUint32(paddedLen - 4, bitLen >>> 0, false);
  view.setUint32(paddedLen - 8, Math.floor(bitLen / 4294967296), false);
  let h0 = 1779033703;
  let h1 = 3144134277;
  let h2 = 1013904242;
  let h3 = 2773480762;
  let h4 = 1359893119;
  let h5 = 2600822924;
  let h6 = 528734635;
  let h7 = 1541459225;
  const w = new Uint32Array(64);
  for (let i = 0; i < paddedLen; i += 64) {
    for (let j = 0; j < 16; j++) w[j] = view.getUint32(i + j * 4, false);
    for (let j = 16; j < 64; j++) {
      const s0 = rotr(w[j - 15], 7) ^ rotr(w[j - 15], 18) ^ w[j - 15] >>> 3;
      const s1 = rotr(w[j - 2], 17) ^ rotr(w[j - 2], 19) ^ w[j - 2] >>> 10;
      w[j] = w[j - 16] + s0 + w[j - 7] + s1 >>> 0;
    }
    let a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;
    for (let j = 0; j < 64; j++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = e & f ^ ~e & g;
      const t1 = h + S1 + ch + K[j] + w[j] >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = a & b ^ a & c ^ b & c;
      const t2 = S0 + maj >>> 0;
      h = g;
      g = f;
      f = e;
      e = d + t1 >>> 0;
      d = c;
      c = b;
      b = a;
      a = t1 + t2 >>> 0;
    }
    h0 = h0 + a >>> 0;
    h1 = h1 + b >>> 0;
    h2 = h2 + c >>> 0;
    h3 = h3 + d >>> 0;
    h4 = h4 + e >>> 0;
    h5 = h5 + f >>> 0;
    h6 = h6 + g >>> 0;
    h7 = h7 + h >>> 0;
  }
  return [h0, h1, h2, h3, h4, h5, h6, h7].map((n) => n.toString(16).padStart(8, "0")).join("");
}

// src/ui/ResumePreviewView.tsx
var import_jsx_runtime4 = require("react/jsx-runtime");
function isArchivedResumePath(pathOrAddress) {
  return /\/applications\/[^/]+\/resume(?:-[\w-]+)?\.ya?ml$/i.test(pathOrAddress.replaceAll("\\", "/"));
}
function deriveEvidenceRelPath(resumePath) {
  const normalized = resumePath.replaceAll("\\", "/");
  if (normalized.endsWith(".resume.yml")) {
    return `${normalized.slice(0, -".resume.yml".length)}.evidence.json`;
  }
  if (normalized.endsWith(".resume.yaml")) {
    return `${normalized.slice(0, -".resume.yaml".length)}.evidence.json`;
  }
  if (normalized.endsWith("/resume.yml") || normalized.endsWith("/resume.yaml")) {
    const slash = normalized.lastIndexOf("/");
    return `${normalized.slice(0, slash)}/evidence.json`;
  }
  return null;
}
function extractExperienceTitle(markdown, _fallbackId) {
  if (markdown) {
    const fmMatch = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (fmMatch) {
      const titleMatch = fmMatch[1].match(/^\s*title\s*:\s*(.+?)\s*$/m);
      if (titleMatch) {
        let title = titleMatch[1].trim();
        if (title.startsWith('"') && title.endsWith('"') || title.startsWith("'") && title.endsWith("'")) {
          title = title.slice(1, -1).trim();
        }
        if (title) return title;
      }
    }
  }
  return "\u7ECF\u5386\u539F\u6587";
}
function normalizeWhitespace(text7) {
  return text7.replace(/\s+/g, " ").trim();
}
async function triggerIsolatedPrint(html5) {
  if (typeof document === "undefined") return false;
  try {
    const iframe = document.createElement("iframe");
    iframe.style.position = "fixed";
    iframe.style.right = "0";
    iframe.style.bottom = "0";
    iframe.style.width = "0";
    iframe.style.height = "0";
    iframe.style.border = "0";
    iframe.setAttribute("aria-hidden", "true");
    document.body.appendChild(iframe);
    const win = iframe.contentWindow;
    if (!win) {
      iframe.remove();
      return false;
    }
    win.document.open();
    win.document.write(html5);
    win.document.close();
    win.document.body.getBoundingClientRect();
    await win.document.fonts?.ready;
    win.focus();
    win.print();
    setTimeout(() => iframe.remove(), 1500);
    return true;
  } catch {
    return false;
  }
}
function downloadHtmlFile(html5, filename) {
  if (typeof document === "undefined") return;
  const blob = new Blob([html5], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
function ResumePreviewView({
  resumeRelPath,
  rawBytes,
  adapter,
  impacts,
  mapping,
  trace,
  records
}) {
  const isArchived = (0, import_react3.useMemo)(() => isArchivedResumePath(resumeRelPath), [resumeRelPath]);
  const evidenceRelPath = mapping === void 0 ? deriveEvidenceRelPath(resumeRelPath) : mapping;
  const [yamlHash, setYamlHash] = (0, import_react3.useState)(null);
  const [evidenceRaw, setEvidenceRaw] = (0, import_react3.useState)(null);
  const [expCache, setExpCache] = (0, import_react3.useState)({});
  const [activePointer, setActivePointer] = (0, import_react3.useState)(null);
  const [copyNotice, setCopyNotice] = (0, import_react3.useState)("");
  const [manualReference, setManualReference] = (0, import_react3.useState)("");
  const [printNotice, setPrintNotice] = (0, import_react3.useState)(null);
  const [layoutPreset, setLayoutPreset] = (0, import_react3.useState)("balanced");
  const [paginationMetrics, setPaginationMetrics] = (0, import_react3.useState)(null);
  const layoutOptions = (0, import_react3.useMemo)(() => applyLayoutPreset(layoutPreset), [layoutPreset]);
  const rawYaml = (0, import_react3.useMemo)(() => {
    if (!rawBytes) return "";
    return new TextDecoder("utf-8").decode(rawBytes);
  }, [rawBytes]);
  (0, import_react3.useEffect)(() => {
    let cancelled = false;
    if (!rawBytes || rawBytes.byteLength === 0) {
      setYamlHash(null);
      return;
    }
    void sha256HexClient(rawBytes).then((hex) => {
      if (!cancelled) setYamlHash(hex);
    });
    return () => {
      cancelled = true;
    };
  }, [rawBytes]);
  (0, import_react3.useEffect)(() => {
    if (!evidenceRelPath) {
      setEvidenceRaw(null);
      return;
    }
    let cancelled = false;
    const loadEvidence = async () => {
      const bytes = await adapter.readBytes(evidenceRelPath);
      if (!cancelled) {
        setEvidenceRaw(bytes ? new TextDecoder("utf-8").decode(bytes) : null);
      }
    };
    void loadEvidence();
    const dispose = adapter.watchPath(evidenceRelPath, () => {
      void loadEvidence();
    });
    return () => {
      cancelled = true;
      dispose();
    };
  }, [adapter, evidenceRelPath]);
  const parsed = (0, import_react3.useMemo)(() => {
    if (!rawBytes) return null;
    return parseResumeYaml(rawYaml);
  }, [rawBytes, rawYaml]);
  const bullets = (0, import_react3.useMemo)(
    () => parsed?.ok ? enumerateVisibleBullets(parsed.document) : [],
    [parsed]
  );
  const activeText = bullets.find((bullet) => bullet.pointer === activePointer)?.text;
  (0, import_react3.useEffect)(() => {
    setActivePointer(null);
    setCopyNotice("");
    setManualReference("");
  }, [resumeRelPath, rawYaml]);
  (0, import_react3.useEffect)(() => {
    if (!copyNotice) return;
    const timer = setTimeout(() => setCopyNotice(""), 3e3);
    return () => clearTimeout(timer);
  }, [copyNotice]);
  const copyReference = async (pointer) => {
    const bullet = bullets.find((item) => item.pointer === pointer);
    if (!bullet) return;
    const reference = [
      isArchived ? "Career Compass \u5DF2\u6295\u9012\u5FEB\u7167\uFF08\u53EA\u8BFB\uFF09" : "Career Compass \u7B80\u5386\u5F15\u7528",
      resumeRelPath,
      [bullet.itemName, pointer].filter(Boolean).join(" \xB7 "),
      `\u300C${bullet.text}\u300D`,
      "\u8BF7\u7ED3\u5408\u5BF9\u5E94\u7ECF\u5386\u56DE\u7B54\u6211\u7684\u95EE\u9898\uFF0C\u672A\u8981\u6C42\u4FEE\u6539\u65F6\u53EA\u8BA8\u8BBA\u3002"
    ].join("\n");
    setManualReference("");
    setCopyNotice("");
    try {
      await navigator.clipboard.writeText(reference);
      setCopyNotice("\u5DF2\u590D\u5236");
    } catch {
      setManualReference(reference);
    }
  };
  const model = (0, import_react3.useMemo)(() => {
    if (!parsed || !parsed.ok) return null;
    return compileResumeDocument(parsed.document);
  }, [parsed]);
  const evidenceState = (0, import_react3.useMemo)(() => {
    if (!evidenceRaw) {
      return { status: "absent", file: null };
    }
    try {
      const file = JSON.parse(evidenceRaw);
      if (!file?.resume_sha256 || !Array.isArray(file.claims)) {
        return { status: "invalid", file: null };
      }
      if (!yamlHash) return { status: "loading", file: null };
      if (file.resume_sha256 !== yamlHash) {
        return { status: "stale", file: null };
      }
      return { status: "valid", file };
    } catch {
      return { status: "invalid", file: null };
    }
  }, [evidenceRaw, yamlHash]);
  (0, import_react3.useEffect)(() => {
    if (evidenceState.status !== "valid" || !evidenceState.file) return;
    const sourceIds = /* @__PURE__ */ new Set();
    for (const claim of evidenceState.file.claims ?? []) {
      for (const src of claim.sources ?? []) {
        if (src.id) sourceIds.add(src.id);
      }
    }
    let cancelled = false;
    setExpCache({});
    const disposers = Array.from(sourceIds, (id) => {
      const path2 = `career/experiences/${id}.md`;
      let version = 0;
      const refresh = async () => {
        const request = ++version;
        const text7 = await adapter.readText(path2).catch(() => null);
        if (!cancelled && request === version) {
          setExpCache((prev) => ({ ...prev, [id]: text7 }));
        }
      };
      void refresh();
      return isArchived ? void 0 : adapter.watchPath(path2, refresh);
    });
    return () => {
      cancelled = true;
      for (const dispose of disposers) dispose?.();
    };
  }, [adapter, evidenceState, isArchived]);
  const { pointerStatus, driftedPointers } = (0, import_react3.useMemo)(() => {
    const map4 = /* @__PURE__ */ new Map();
    const drifted = /* @__PURE__ */ new Map();
    if (evidenceState.status !== "valid" || !evidenceState.file) {
      return { pointerStatus: map4, driftedPointers: drifted };
    }
    for (const bullet of bullets) map4.set(bullet.pointer, "needs_review");
    for (const claim of evidenceState.file.claims) {
      if (!claim.pointer || !map4.has(claim.pointer)) continue;
      if (!bullets.some((b) => b.pointer === claim.pointer && b.text === claim.text)) continue;
      const sources = Array.isArray(claim.sources) ? claim.sources : [];
      if (!claim.verified || sources.length === 0 || sources.some((s) => !(s.quote ?? "").trim())) {
        map4.set(claim.pointer, "needs_review");
        continue;
      }
      if (!isArchived) {
        const pending = impacts?.find((i) => i.path === resumeRelPath && i.pointer === claim.pointer && (i.state === "review" || i.state === "rewrite"));
        let driftReason = pending ? "\u76F8\u5173\u7ECF\u5386\u6216\u5224\u65AD\u5DF2\u66F4\u65B0" : null;
        for (const src of sources) {
          if (!(src.id in expCache)) {
            driftReason = "\u6B63\u5728\u8BFB\u53D6\u7ECF\u5386\u539F\u6587\u2026";
            break;
          }
          const expText = expCache[src.id];
          const expLabel = extractExperienceTitle(expText, src.id);
          if (expText === null) {
            driftReason = `\u539F\u6587\u7F3A\u5931 \xB7 ${expLabel}`;
            break;
          }
          if (!normalizeWhitespace(expText).includes(normalizeWhitespace(src.quote))) {
            driftReason = `\u6458\u5F55\u6709\u53D8 \xB7 ${expLabel}`;
            break;
          }
        }
        if (driftReason) {
          map4.set(claim.pointer, "needs_review");
          drifted.set(claim.pointer, driftReason);
          continue;
        }
      }
      map4.set(claim.pointer, "verified");
    }
    return { pointerStatus: map4, driftedPointers: drifted };
  }, [bullets, evidenceState, expCache, isArchived, impacts, resumeRelPath]);
  const selectedClaim = (0, import_react3.useMemo)(() => {
    if (!activePointer || evidenceState.status !== "valid" || !evidenceState.file) return null;
    return evidenceState.file.claims.find((c) => c.pointer === activePointer) ?? null;
  }, [activePointer, evidenceState]);
  if (!rawBytes) {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "dsh-career-root dsh-career-muted", children: "\u8BFB\u53D6\u4E2D" });
  }
  if (!parsed || !parsed.ok || !model) {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-career-root dsh-career-error-panel", "data-testid": "resume-parse-error", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "dsh-career-error-title", children: "\u7B80\u5386\u683C\u5F0F\u9519\u8BEF" }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("ul", { className: "dsh-career-issue-list", children: (parsed && !parsed.ok ? parsed.issues : [{ path: "/", message: "\u672A\u77E5\u9519\u8BEF" }]).map(
        (issue, i) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("li", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("code", { children: issue.path }),
          issue.line ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { children: [
            "\uFF08\u7B2C ",
            issue.line,
            " \u884C\uFF09"
          ] }) : null,
          "\uFF1A",
          issue.message
        ] }, i)
      ) })
    ] });
  }
  const linkedCount = bullets.filter((bullet) => pointerStatus.get(bullet.pointer) === "verified").length;
  const driftMessage = activePointer ? driftedPointers.get(activePointer) : void 0;
  const handlePrint = async () => {
    const html5 = buildStandalonePrintHtml(model, layoutOptions);
    const ok3 = await triggerIsolatedPrint(html5);
    setPrintNotice(ok3 ? "\u5DF2\u6253\u5F00\u6253\u5370" : "\u6253\u5370\u5931\u8D25");
  };
  const handleExportHtml = () => {
    const html5 = buildStandalonePrintHtml(model, layoutOptions);
    const safeName = (model.documentTitle || model.header.name || "resume").replace(/[^\p{L}\p{N}_-]+/gu, "-");
    downloadHtmlFile(html5, `${safeName}.print.html`);
    setPrintNotice("\u5DF2\u5BFC\u51FA HTML");
  };
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-career-root", "data-testid": "resume-preview", children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-career-toolbar", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-career-toolbar-left", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "dsh-career-title", children: model.documentTitle || model.header.name }),
        isArchived && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "dsh-career-badge-archived", children: "\u5386\u53F2\u6295\u9012" }),
        paginationMetrics && paginationMetrics.contentHeightPx > 0 && (paginationMetrics.pageCount === 1 ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
          "span",
          {
            className: paginationMetrics.fillRatio >= 0.75 ? "dsh-career-badge-ok" : "dsh-career-badge-count",
            "data-testid": "pagination-metrics-badge",
            children: `1 \u9875 \xB7 ${Math.round(paginationMetrics.fillRatio * 100)}%`
          }
        ) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "dsh-career-reminder", "data-testid": "pagination-metrics-badge", children: paginationMetrics.overflowPx > 0 ? `${paginationMetrics.pageCount} \u9875 \xB7 \u8D85\u51FA ${paginationMetrics.overflowPx}px` : `${paginationMetrics.pageCount} \u9875 \xB7 \u672B\u9875 ${Math.round(paginationMetrics.lastPageFillRatio * 100)}%` })),
        evidenceState.status === "valid" && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: linkedCount === bullets.length ? "dsh-career-badge-ok" : "dsh-career-reminder", children: [
          "\u6458\u5F55\u5339\u914D ",
          linkedCount,
          "/",
          bullets.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "dsh-career-meta", role: "status", children: copyNotice }),
        evidenceState.status === "stale" && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "dsh-career-reminder", "data-testid": "evidence-stale-banner", children: "\u8BC1\u636E\u5DF2\u8FC7\u671F" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-career-toolbar-right", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "dsh-career-preset-group", role: "group", "aria-label": "\u6392\u7248\u5BC6\u5EA6", children: LAYOUT_PRESET_ITEMS.map((item) => {
          const active = layoutPreset === item.id;
          return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            "button",
            {
              type: "button",
              "data-testid": `layout-preset-${item.id}`,
              "aria-pressed": active,
              className: `dsh-career-chip${active ? " is-active" : ""}`,
              onClick: () => setLayoutPreset(item.id),
              children: item.label
            },
            item.id
          );
        }) }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { type: "button", className: "dsh-career-btn dsh-career-btn-primary", onClick: handlePrint, children: "\u4FDD\u5B58 PDF" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { type: "button", className: "dsh-career-btn", onClick: handleExportHtml, children: "\u5BFC\u51FA HTML" })
      ] })
    ] }),
    manualReference && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-career-notice", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { type: "button", className: "dsh-career-link", onClick: () => setManualReference(""), children: "\u5173\u95ED" }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
        "textarea",
        {
          "aria-label": "\u7B80\u5386\u5F15\u7528",
          readOnly: true,
          rows: 4,
          style: { width: "100%" },
          value: manualReference,
          onFocus: (event) => event.target.select()
        }
      )
    ] }),
    printNotice && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "dsh-career-notice", children: printNotice }),
    activePointer && activeText && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-career-evidence-drawer", "data-testid": "evidence-detail-drawer", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-career-evidence-head", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("strong", { className: "dsh-career-evidence-title", children: selectedClaim && selectedClaim.sources?.length === 1 ? extractExperienceTitle(expCache[selectedClaim.sources[0].id], selectedClaim.sources[0].id) : selectedClaim && selectedClaim.sources?.length > 1 ? "\u7ECF\u5386\u539F\u6587\u51FA\u5904" : "\u539F\u6587\u51FA\u5904" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { type: "button", className: "dsh-career-link", onClick: () => setActivePointer(null), children: "\u5173\u95ED" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("strong", { children: activeText }),
      selectedClaim ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { children: [
        (selectedClaim.sources ?? []).map((src, i) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-career-quote", children: [
          selectedClaim.sources?.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "dsh-career-meta", children: extractExperienceTitle(expCache[src.id], src.id) }),
          isArchived ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { type: "button", className: "dsh-career-link", onClick: () => adapter.openDocument(`career/experiences/${src.id}.md`), children: "\u5F53\u524D\u5B8C\u6574\u7ECF\u5386 \u2197" }) : trace && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { type: "button", className: "dsh-career-link", onClick: () => trace(src.id), children: "\u5F15\u6587\u8FFD\u8E2A \u2197" }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("blockquote", { children: src.quote ? `\u201C${src.quote}\u201D` : "\uFF08\u6458\u5F55\u4E3A\u7A7A\uFF09" })
        ] }, i)),
        selectedClaim.supports?.map((pin) => {
          const record = records?.find((r) => r.id === pin.id && r.revision === pin.revision);
          return record && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("blockquote", { children: record.text }, pin.id);
        }),
        driftMessage && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-career-reminder", "data-testid": "evidence-drift-warning", children: [
          "\u5F85\u590D\u6838\uFF1A",
          driftMessage
        ] }),
        !selectedClaim.verified && selectedClaim.issue && !driftMessage && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-career-reminder", children: [
          "\u5F85\u6838\u5BF9\uFF1A",
          selectedClaim.issue
        ] })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "dsh-career-meta", children: evidenceState.status === "stale" ? "\u8BC1\u636E\u5DF2\u8FC7\u671F" : "\u6765\u6E90\u5F85\u6838" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "dsh-career-canvas", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
      ResumeRenderer,
      {
        model,
        layout: layoutOptions,
        pointerStatus,
        activePointer,
        onSelectPointer: setActivePointer,
        onCopyReference: copyReference,
        onMetricsChange: setPaginationMetrics
      }
    ) })
  ] });
}

// src/dsh/client/adapter.ts
function getClientService(ctx, key) {
  if (typeof ctx.get === "function") {
    return ctx.get(String(key));
  }
  return ctx[key];
}
function parseSessionFileAddress(address) {
  const m = address.match(/^dsh-resource:\/\/file\/session\/([^/]+)\/(.+)$/);
  if (!m) return null;
  const sessionId = decodeURIComponent(m[1]);
  const relPath = m[2].split("/").map((seg) => decodeURIComponent(seg)).join("/");
  return { sessionId, relPath };
}
function makeRequestId() {
  if (typeof globalThis.crypto?.randomUUID === "function") {
    return globalThis.crypto.randomUUID();
  }
  return `req-${Date.now()}-${Math.random().toString(16).slice(2, 10)}`;
}
function createDshCareerAdapter(ctx, sessionId) {
  const executeCommand = async (line) => {
    const res = await ctx.remote.commands.execute(sessionId, line, []);
    if (!res.ok) {
      return { ok: false, message: `\u64CD\u4F5C\u5931\u8D25\uFF1A${res.error.message} (${res.error.code})` };
    }
    if (!res.value) {
      return { ok: false, message: `\u547D\u4EE4\u672A\u6CE8\u518C\uFF1A${line}` };
    }
    if (res.value.result.kind === "error") {
      return { ok: false, message: res.value.result.text ?? "\u64CD\u4F5C\u5931\u8D25" };
    }
    return { ok: true, message: res.value.result.text };
  };
  const readBytes = async (relPath, signal) => {
    if (ctx.remote.workspaceFiles.readBytes) {
      const res2 = await ctx.remote.workspaceFiles.readBytes(sessionId, relPath, {}, signal);
      if (!res2.ok) return null;
      return res2.value.data;
    }
    const res = await ctx.remote.workspaceFiles.read(sessionId, relPath, { offset: 1 }, signal);
    if (!res.ok) return null;
    return new TextEncoder().encode(res.value.text ?? "");
  };
  const readText = async (relPath, signal) => {
    const bytes = await readBytes(relPath, signal);
    if (!bytes) return null;
    return new TextDecoder("utf-8").decode(bytes);
  };
  return {
    mode: "dsh",
    readBytes,
    readText,
    watchPath(relPath, onChange) {
      const address = `dsh-resource://file/session/${sessionId}/${relPath}`;
      const source = getClientService(ctx, "resources")?.source?.(address);
      if (!source) return () => {
      };
      let lastVersion = source.getSnapshot()?.value?.version;
      return source.subscribe(() => {
        const nextVersion = source.getSnapshot()?.value?.version;
        if (nextVersion !== lastVersion) {
          lastVersion = nextVersion;
          onChange();
        }
      });
    },
    review(fingerprint, verdict, reason) {
      return executeCommand(`/career review ${fingerprint} ${verdict} ${reason}`);
    },
    async loadWorkspace() {
      const result = await executeCommand("/career workspace");
      if (!result.ok || !result.message) throw new Error(result.message || "\u8BFB\u53D6\u5931\u8D25");
      return JSON.parse(result.message);
    },
    async listApplications(jobKey) {
      const result = await executeCommand(`/career applications ${jobKey}`);
      if (!result.ok || !result.message) throw new Error(result.message || "\u8BFB\u53D6\u5931\u8D25");
      return JSON.parse(result.message);
    },
    openDocument(relPath) {
      ctx.sidebarRight.openResource(`dsh-resource://file/session/${sessionId}/${relPath}`);
    },
    toggleFollow(jobKey) {
      return executeCommand(`/career toggle-follow ${jobKey}`);
    },
    markApplied(jobKey, appliedAt) {
      return executeCommand(
        appliedAt ? `/career mark-applied ${jobKey} ${appliedAt}` : `/career mark-applied ${jobKey}`
      );
    },
    updateStage(jobKey, stage) {
      return executeCommand(`/career update-status ${jobKey} ${stage}`);
    },
    async triggerAgent({ prompt }) {
      if (!ctx.remote.session) {
        return {
          ok: false,
          mode: "sent",
          message: "\u4F1A\u8BDD\u4E0D\u53EF\u7528",
          prompt
        };
      }
      const res = await ctx.remote.session.prompt({
        requestId: makeRequestId(),
        sessionId,
        mode: "queue",
        content: [{ type: "text", text: prompt }]
      });
      if (!res.ok) {
        return {
          ok: false,
          mode: "sent",
          message: `\u53D1\u9001\u5931\u8D25\uFF1A${res.error.message}`,
          prompt
        };
      }
      return {
        ok: true,
        mode: "sent",
        message: "\u5DF2\u53D1\u9001",
        prompt
      };
    }
  };
}

// src/dsh/client/CareerMainPage.tsx
var import_react10 = require("react");

// src/ui/Workbench.tsx
var import_react9 = require("react");

// src/ui/KnowledgeView.tsx
var import_react5 = require("react");

// node_modules/.pnpm/devlop@1.1.0/node_modules/devlop/lib/default.js
function ok() {
}
function unreachable() {
}

// node_modules/.pnpm/comma-separated-tokens@2.0.3/node_modules/comma-separated-tokens/index.js
function stringify4(values, options) {
  const settings = options || {};
  const input = values[values.length - 1] === "" ? [...values, ""] : values;
  return input.join(
    (settings.padRight ? " " : "") + "," + (settings.padLeft === false ? "" : " ")
  ).trim();
}

// node_modules/.pnpm/estree-util-is-identifier-name@3.0.0/node_modules/estree-util-is-identifier-name/lib/index.js
var nameRe = /^[$_\p{ID_Start}][$_\u{200C}\u{200D}\p{ID_Continue}]*$/u;
var nameReJsx = /^[$_\p{ID_Start}][-$_\u{200C}\u{200D}\p{ID_Continue}]*$/u;
var emptyOptions = {};
function name(name2, options) {
  const settings = options || emptyOptions;
  const re2 = settings.jsx ? nameReJsx : nameRe;
  return re2.test(name2);
}

// node_modules/.pnpm/hast-util-whitespace@3.0.0/node_modules/hast-util-whitespace/lib/index.js
var re = /[ \t\n\f\r]/g;
function whitespace(thing) {
  return typeof thing === "object" ? thing.type === "text" ? empty(thing.value) : false : empty(thing);
}
function empty(value) {
  return value.replace(re, "") === "";
}

// node_modules/.pnpm/property-information@7.2.0/node_modules/property-information/lib/util/schema.js
var Schema2 = class {
  /**
   * @param {SchemaType['property']} property
   *   Property.
   * @param {SchemaType['normal']} normal
   *   Normal.
   * @param {Space | undefined} [space]
   *   Space.
   * @returns
   *   Schema.
   */
  constructor(property, normal, space2) {
    this.normal = normal;
    this.property = property;
    if (space2) {
      this.space = space2;
    }
  }
};
Schema2.prototype.normal = {};
Schema2.prototype.property = {};
Schema2.prototype.space = void 0;

// node_modules/.pnpm/property-information@7.2.0/node_modules/property-information/lib/util/merge.js
function merge2(definitions, space2) {
  const property = {};
  const normal = {};
  for (const definition3 of definitions) {
    Object.assign(property, definition3.property);
    Object.assign(normal, definition3.normal);
  }
  return new Schema2(property, normal, space2);
}

// node_modules/.pnpm/property-information@7.2.0/node_modules/property-information/lib/normalize.js
function normalize(value) {
  return value.toLowerCase();
}

// node_modules/.pnpm/property-information@7.2.0/node_modules/property-information/lib/util/info.js
var Info = class {
  /**
   * @param {string} property
   *   Property.
   * @param {string} attribute
   *   Attribute.
   * @returns
   *   Info.
   */
  constructor(property, attribute) {
    this.attribute = attribute;
    this.property = property;
  }
};
Info.prototype.attribute = "";
Info.prototype.booleanish = false;
Info.prototype.boolean = false;
Info.prototype.commaOrSpaceSeparated = false;
Info.prototype.commaSeparated = false;
Info.prototype.defined = false;
Info.prototype.mustUseProperty = false;
Info.prototype.number = false;
Info.prototype.overloadedBoolean = false;
Info.prototype.property = "";
Info.prototype.spaceSeparated = false;
Info.prototype.space = void 0;

// node_modules/.pnpm/property-information@7.2.0/node_modules/property-information/lib/util/types.js
var types_exports = {};
__export(types_exports, {
  boolean: () => boolean,
  booleanish: () => booleanish,
  commaOrSpaceSeparated: () => commaOrSpaceSeparated,
  commaSeparated: () => commaSeparated,
  number: () => number,
  overloadedBoolean: () => overloadedBoolean,
  spaceSeparated: () => spaceSeparated
});
var powers = 0;
var boolean = increment();
var booleanish = increment();
var overloadedBoolean = increment();
var number = increment();
var spaceSeparated = increment();
var commaSeparated = increment();
var commaOrSpaceSeparated = increment();
function increment() {
  return 2 ** ++powers;
}

// node_modules/.pnpm/property-information@7.2.0/node_modules/property-information/lib/util/defined-info.js
var checks = (
  /** @type {ReadonlyArray<keyof typeof types>} */
  Object.keys(types_exports)
);
var DefinedInfo = class extends Info {
  /**
   * @constructor
   * @param {string} property
   *   Property.
   * @param {string} attribute
   *   Attribute.
   * @param {number | null | undefined} [mask]
   *   Mask.
   * @param {Space | undefined} [space]
   *   Space.
   * @returns
   *   Info.
   */
  constructor(property, attribute, mask, space2) {
    let index3 = -1;
    super(property, attribute);
    mark(this, "space", space2);
    if (typeof mask === "number") {
      while (++index3 < checks.length) {
        const check2 = checks[index3];
        mark(this, checks[index3], (mask & types_exports[check2]) === types_exports[check2]);
      }
    }
  }
};
DefinedInfo.prototype.defined = true;
function mark(values, key, value) {
  if (value) {
    values[key] = value;
  }
}

// node_modules/.pnpm/property-information@7.2.0/node_modules/property-information/lib/util/create.js
function create(definition3) {
  const properties = {};
  const normals = {};
  for (const [property, value] of Object.entries(definition3.properties)) {
    const info = new DefinedInfo(
      property,
      definition3.transform(definition3.attributes || {}, property),
      value,
      definition3.space
    );
    if (definition3.mustUseProperty && definition3.mustUseProperty.includes(property)) {
      info.mustUseProperty = true;
    }
    properties[property] = info;
    normals[normalize(property)] = property;
    normals[normalize(info.attribute)] = property;
  }
  return new Schema2(properties, normals, definition3.space);
}

// node_modules/.pnpm/property-information@7.2.0/node_modules/property-information/lib/aria.js
var aria = create({
  properties: {
    ariaActiveDescendant: null,
    ariaAtomic: booleanish,
    ariaAutoComplete: null,
    ariaBusy: booleanish,
    ariaChecked: booleanish,
    ariaColCount: number,
    ariaColIndex: number,
    ariaColSpan: number,
    ariaControls: spaceSeparated,
    ariaCurrent: null,
    ariaDescribedBy: spaceSeparated,
    ariaDetails: null,
    ariaDisabled: booleanish,
    ariaDropEffect: spaceSeparated,
    ariaErrorMessage: null,
    ariaExpanded: booleanish,
    ariaFlowTo: spaceSeparated,
    ariaGrabbed: booleanish,
    ariaHasPopup: null,
    ariaHidden: booleanish,
    ariaInvalid: null,
    ariaKeyShortcuts: null,
    ariaLabel: null,
    ariaLabelledBy: spaceSeparated,
    ariaLevel: number,
    ariaLive: null,
    ariaModal: booleanish,
    ariaMultiLine: booleanish,
    ariaMultiSelectable: booleanish,
    ariaOrientation: null,
    ariaOwns: spaceSeparated,
    ariaPlaceholder: null,
    ariaPosInSet: number,
    ariaPressed: booleanish,
    ariaReadOnly: booleanish,
    ariaRelevant: null,
    ariaRequired: booleanish,
    ariaRoleDescription: spaceSeparated,
    ariaRowCount: number,
    ariaRowIndex: number,
    ariaRowSpan: number,
    ariaSelected: booleanish,
    ariaSetSize: number,
    ariaSort: null,
    ariaValueMax: number,
    ariaValueMin: number,
    ariaValueNow: number,
    ariaValueText: null,
    role: null
  },
  transform(_, property) {
    return property === "role" ? property : "aria-" + property.slice(4).toLowerCase();
  }
});

// node_modules/.pnpm/property-information@7.2.0/node_modules/property-information/lib/util/case-sensitive-transform.js
function caseSensitiveTransform(attributes, attribute) {
  return attribute in attributes ? attributes[attribute] : attribute;
}

// node_modules/.pnpm/property-information@7.2.0/node_modules/property-information/lib/util/case-insensitive-transform.js
function caseInsensitiveTransform(attributes, property) {
  return caseSensitiveTransform(attributes, property.toLowerCase());
}

// node_modules/.pnpm/property-information@7.2.0/node_modules/property-information/lib/html.js
var html = create({
  attributes: {
    acceptcharset: "accept-charset",
    classname: "class",
    htmlfor: "for",
    httpequiv: "http-equiv"
  },
  mustUseProperty: ["checked", "multiple", "muted", "selected"],
  properties: {
    // Standard Properties.
    abbr: null,
    accept: commaSeparated,
    acceptCharset: spaceSeparated,
    accessKey: spaceSeparated,
    action: null,
    allow: null,
    allowFullScreen: boolean,
    allowPaymentRequest: boolean,
    allowUserMedia: boolean,
    alpha: boolean,
    alt: null,
    as: null,
    async: boolean,
    autoCapitalize: null,
    autoComplete: spaceSeparated,
    autoFocus: boolean,
    autoPlay: boolean,
    blocking: spaceSeparated,
    capture: null,
    charSet: null,
    checked: boolean,
    cite: null,
    className: spaceSeparated,
    closedBy: null,
    colorSpace: null,
    cols: number,
    colSpan: number,
    command: null,
    commandFor: null,
    content: null,
    contentEditable: booleanish,
    controls: boolean,
    controlsList: spaceSeparated,
    coords: number | commaSeparated,
    crossOrigin: null,
    data: null,
    dateTime: null,
    decoding: null,
    default: boolean,
    defer: boolean,
    dir: null,
    dirName: null,
    disabled: boolean,
    download: overloadedBoolean,
    draggable: booleanish,
    encType: null,
    enterKeyHint: null,
    fetchPriority: null,
    form: null,
    formAction: null,
    formEncType: null,
    formMethod: null,
    formNoValidate: boolean,
    formTarget: null,
    headers: spaceSeparated,
    height: number,
    hidden: overloadedBoolean,
    high: number,
    href: null,
    hrefLang: null,
    htmlFor: spaceSeparated,
    httpEquiv: spaceSeparated,
    id: null,
    imageSizes: null,
    imageSrcSet: null,
    inert: boolean,
    inputMode: null,
    integrity: null,
    is: null,
    isMap: boolean,
    itemId: null,
    itemProp: spaceSeparated,
    itemRef: spaceSeparated,
    itemScope: boolean,
    itemType: spaceSeparated,
    kind: null,
    label: null,
    lang: null,
    language: null,
    list: null,
    loading: null,
    loop: boolean,
    low: number,
    manifest: null,
    max: null,
    maxLength: number,
    media: null,
    method: null,
    min: null,
    minLength: number,
    multiple: boolean,
    muted: boolean,
    name: null,
    nonce: null,
    noModule: boolean,
    noValidate: boolean,
    onAbort: null,
    onAfterPrint: null,
    onAuxClick: null,
    onBeforeMatch: null,
    onBeforePrint: null,
    onBeforeToggle: null,
    onBeforeUnload: null,
    onBlur: null,
    onCancel: null,
    onCanPlay: null,
    onCanPlayThrough: null,
    onChange: null,
    onClick: null,
    onClose: null,
    onContextLost: null,
    onContextMenu: null,
    onContextRestored: null,
    onCopy: null,
    onCueChange: null,
    onCut: null,
    onDblClick: null,
    onDrag: null,
    onDragEnd: null,
    onDragEnter: null,
    onDragExit: null,
    onDragLeave: null,
    onDragOver: null,
    onDragStart: null,
    onDrop: null,
    onDurationChange: null,
    onEmptied: null,
    onEnded: null,
    onError: null,
    onFocus: null,
    onFormData: null,
    onHashChange: null,
    onInput: null,
    onInvalid: null,
    onKeyDown: null,
    onKeyPress: null,
    onKeyUp: null,
    onLanguageChange: null,
    onLoad: null,
    onLoadedData: null,
    onLoadedMetadata: null,
    onLoadEnd: null,
    onLoadStart: null,
    onMessage: null,
    onMessageError: null,
    onMouseDown: null,
    onMouseEnter: null,
    onMouseLeave: null,
    onMouseMove: null,
    onMouseOut: null,
    onMouseOver: null,
    onMouseUp: null,
    onOffline: null,
    onOnline: null,
    onPageHide: null,
    onPageShow: null,
    onPaste: null,
    onPause: null,
    onPlay: null,
    onPlaying: null,
    onPopState: null,
    onProgress: null,
    onRateChange: null,
    onRejectionHandled: null,
    onReset: null,
    onResize: null,
    onScroll: null,
    onScrollEnd: null,
    onSecurityPolicyViolation: null,
    onSeeked: null,
    onSeeking: null,
    onSelect: null,
    onSlotChange: null,
    onStalled: null,
    onStorage: null,
    onSubmit: null,
    onSuspend: null,
    onTimeUpdate: null,
    onToggle: null,
    onUnhandledRejection: null,
    onUnload: null,
    onVolumeChange: null,
    onWaiting: null,
    onWheel: null,
    open: boolean,
    optimum: number,
    pattern: null,
    ping: spaceSeparated,
    placeholder: null,
    playsInline: boolean,
    popover: null,
    popoverTarget: null,
    popoverTargetAction: null,
    poster: null,
    preload: null,
    readOnly: boolean,
    referrerPolicy: null,
    rel: spaceSeparated,
    required: boolean,
    reversed: boolean,
    rows: number,
    rowSpan: number,
    sandbox: spaceSeparated,
    scope: null,
    scoped: boolean,
    seamless: boolean,
    selected: boolean,
    shadowRootClonable: boolean,
    shadowRootCustomElementRegistry: boolean,
    shadowRootDelegatesFocus: boolean,
    shadowRootMode: null,
    shadowRootSerializable: boolean,
    shape: null,
    size: number,
    sizes: null,
    slot: null,
    span: number,
    spellCheck: booleanish,
    src: null,
    srcDoc: null,
    srcLang: null,
    srcSet: null,
    start: number,
    step: null,
    style: null,
    tabIndex: number,
    target: null,
    title: null,
    translate: null,
    type: null,
    typeMustMatch: boolean,
    useMap: null,
    value: booleanish,
    width: number,
    wrap: null,
    writingSuggestions: null,
    // Legacy.
    // See: https://html.spec.whatwg.org/#other-elements,-attributes-and-apis
    align: null,
    // Several. Use CSS `text-align` instead,
    aLink: null,
    // `<body>`. Use CSS `a:active {color}` instead
    archive: spaceSeparated,
    // `<object>`. List of URIs to archives
    axis: null,
    // `<td>` and `<th>`. Use `scope` on `<th>`
    background: null,
    // `<body>`. Use CSS `background-image` instead
    bgColor: null,
    // `<body>` and table elements. Use CSS `background-color` instead
    border: number,
    // `<table>`. Use CSS `border-width` instead,
    borderColor: null,
    // `<table>`. Use CSS `border-color` instead,
    bottomMargin: number,
    // `<body>`
    cellPadding: null,
    // `<table>`
    cellSpacing: null,
    // `<table>`
    char: null,
    // Several table elements. When `align=char`, sets the character to align on
    charOff: null,
    // Several table elements. When `char`, offsets the alignment
    classId: null,
    // `<object>`
    clear: null,
    // `<br>`. Use CSS `clear` instead
    code: null,
    // `<object>`
    codeBase: null,
    // `<object>`
    codeType: null,
    // `<object>`
    color: null,
    // `<font>` and `<hr>`. Use CSS instead
    compact: boolean,
    // Lists. Use CSS to reduce space between items instead
    declare: boolean,
    // `<object>`
    event: null,
    // `<script>`
    face: null,
    // `<font>`. Use CSS instead
    frame: null,
    // `<table>`
    frameBorder: null,
    // `<iframe>`. Use CSS `border` instead
    hSpace: number,
    // `<img>` and `<object>`
    leftMargin: number,
    // `<body>`
    link: null,
    // `<body>`. Use CSS `a:link {color: *}` instead
    longDesc: null,
    // `<frame>`, `<iframe>`, and `<img>`. Use an `<a>`
    lowSrc: null,
    // `<img>`. Use a `<picture>`
    marginHeight: number,
    // `<body>`
    marginWidth: number,
    // `<body>`
    noResize: boolean,
    // `<frame>`
    noHref: boolean,
    // `<area>`. Use no href instead of an explicit `nohref`
    noShade: boolean,
    // `<hr>`. Use background-color and height instead of borders
    noWrap: boolean,
    // `<td>` and `<th>`
    object: null,
    // `<applet>`
    profile: null,
    // `<head>`
    prompt: null,
    // `<isindex>`
    rev: null,
    // `<link>`
    rightMargin: number,
    // `<body>`
    rules: null,
    // `<table>`
    scheme: null,
    // `<meta>`
    scrolling: booleanish,
    // `<frame>`. Use overflow in the child context
    standby: null,
    // `<object>`
    summary: null,
    // `<table>`
    text: null,
    // `<body>`. Use CSS `color` instead
    topMargin: number,
    // `<body>`
    valueType: null,
    // `<param>`
    version: null,
    // `<html>`. Use a doctype.
    vAlign: null,
    // Several. Use CSS `vertical-align` instead
    vLink: null,
    // `<body>`. Use CSS `a:visited {color}` instead
    vSpace: number,
    // `<img>` and `<object>`
    // Non-standard Properties.
    allowTransparency: null,
    autoCorrect: null,
    autoSave: null,
    credentialless: boolean,
    disablePictureInPicture: boolean,
    disableRemotePlayback: boolean,
    exportParts: commaSeparated,
    part: spaceSeparated,
    prefix: null,
    property: null,
    results: number,
    security: null,
    unselectable: null
  },
  space: "html",
  transform: caseInsensitiveTransform
});

// node_modules/.pnpm/property-information@7.2.0/node_modules/property-information/lib/svg.js
var svg = create({
  attributes: {
    accentHeight: "accent-height",
    alignmentBaseline: "alignment-baseline",
    arabicForm: "arabic-form",
    baselineShift: "baseline-shift",
    capHeight: "cap-height",
    className: "class",
    clipPath: "clip-path",
    clipRule: "clip-rule",
    colorInterpolation: "color-interpolation",
    colorInterpolationFilters: "color-interpolation-filters",
    colorProfile: "color-profile",
    colorRendering: "color-rendering",
    crossOrigin: "crossorigin",
    dataType: "datatype",
    dominantBaseline: "dominant-baseline",
    enableBackground: "enable-background",
    fillOpacity: "fill-opacity",
    fillRule: "fill-rule",
    floodColor: "flood-color",
    floodOpacity: "flood-opacity",
    fontFamily: "font-family",
    fontSize: "font-size",
    fontSizeAdjust: "font-size-adjust",
    fontStretch: "font-stretch",
    fontStyle: "font-style",
    fontVariant: "font-variant",
    fontWeight: "font-weight",
    glyphName: "glyph-name",
    glyphOrientationHorizontal: "glyph-orientation-horizontal",
    glyphOrientationVertical: "glyph-orientation-vertical",
    hrefLang: "hreflang",
    horizAdvX: "horiz-adv-x",
    horizOriginX: "horiz-origin-x",
    horizOriginY: "horiz-origin-y",
    imageRendering: "image-rendering",
    letterSpacing: "letter-spacing",
    lightingColor: "lighting-color",
    markerEnd: "marker-end",
    markerMid: "marker-mid",
    markerStart: "marker-start",
    maskType: "mask-type",
    navDown: "nav-down",
    navDownLeft: "nav-down-left",
    navDownRight: "nav-down-right",
    navLeft: "nav-left",
    navNext: "nav-next",
    navPrev: "nav-prev",
    navRight: "nav-right",
    navUp: "nav-up",
    navUpLeft: "nav-up-left",
    navUpRight: "nav-up-right",
    onAbort: "onabort",
    onActivate: "onactivate",
    onAfterPrint: "onafterprint",
    onBeforePrint: "onbeforeprint",
    onBegin: "onbegin",
    onCancel: "oncancel",
    onCanPlay: "oncanplay",
    onCanPlayThrough: "oncanplaythrough",
    onChange: "onchange",
    onClick: "onclick",
    onClose: "onclose",
    onCopy: "oncopy",
    onCueChange: "oncuechange",
    onCut: "oncut",
    onDblClick: "ondblclick",
    onDrag: "ondrag",
    onDragEnd: "ondragend",
    onDragEnter: "ondragenter",
    onDragExit: "ondragexit",
    onDragLeave: "ondragleave",
    onDragOver: "ondragover",
    onDragStart: "ondragstart",
    onDrop: "ondrop",
    onDurationChange: "ondurationchange",
    onEmptied: "onemptied",
    onEnd: "onend",
    onEnded: "onended",
    onError: "onerror",
    onFocus: "onfocus",
    onFocusIn: "onfocusin",
    onFocusOut: "onfocusout",
    onHashChange: "onhashchange",
    onInput: "oninput",
    onInvalid: "oninvalid",
    onKeyDown: "onkeydown",
    onKeyPress: "onkeypress",
    onKeyUp: "onkeyup",
    onLoad: "onload",
    onLoadedData: "onloadeddata",
    onLoadedMetadata: "onloadedmetadata",
    onLoadStart: "onloadstart",
    onMessage: "onmessage",
    onMouseDown: "onmousedown",
    onMouseEnter: "onmouseenter",
    onMouseLeave: "onmouseleave",
    onMouseMove: "onmousemove",
    onMouseOut: "onmouseout",
    onMouseOver: "onmouseover",
    onMouseUp: "onmouseup",
    onMouseWheel: "onmousewheel",
    onOffline: "onoffline",
    onOnline: "ononline",
    onPageHide: "onpagehide",
    onPageShow: "onpageshow",
    onPaste: "onpaste",
    onPause: "onpause",
    onPlay: "onplay",
    onPlaying: "onplaying",
    onPopState: "onpopstate",
    onProgress: "onprogress",
    onRateChange: "onratechange",
    onRepeat: "onrepeat",
    onReset: "onreset",
    onResize: "onresize",
    onScroll: "onscroll",
    onSeeked: "onseeked",
    onSeeking: "onseeking",
    onSelect: "onselect",
    onShow: "onshow",
    onStalled: "onstalled",
    onStorage: "onstorage",
    onSubmit: "onsubmit",
    onSuspend: "onsuspend",
    onTimeUpdate: "ontimeupdate",
    onToggle: "ontoggle",
    onUnload: "onunload",
    onVolumeChange: "onvolumechange",
    onWaiting: "onwaiting",
    onZoom: "onzoom",
    overlinePosition: "overline-position",
    overlineThickness: "overline-thickness",
    paintOrder: "paint-order",
    panose1: "panose-1",
    pointerEvents: "pointer-events",
    referrerPolicy: "referrerpolicy",
    renderingIntent: "rendering-intent",
    shapeRendering: "shape-rendering",
    stopColor: "stop-color",
    stopOpacity: "stop-opacity",
    strikethroughPosition: "strikethrough-position",
    strikethroughThickness: "strikethrough-thickness",
    strokeDashArray: "stroke-dasharray",
    strokeDashOffset: "stroke-dashoffset",
    strokeLineCap: "stroke-linecap",
    strokeLineJoin: "stroke-linejoin",
    strokeMiterLimit: "stroke-miterlimit",
    strokeOpacity: "stroke-opacity",
    strokeWidth: "stroke-width",
    tabIndex: "tabindex",
    textAnchor: "text-anchor",
    textDecoration: "text-decoration",
    textRendering: "text-rendering",
    transformOrigin: "transform-origin",
    typeOf: "typeof",
    underlinePosition: "underline-position",
    underlineThickness: "underline-thickness",
    unicodeBidi: "unicode-bidi",
    unicodeRange: "unicode-range",
    unitsPerEm: "units-per-em",
    vAlphabetic: "v-alphabetic",
    vHanging: "v-hanging",
    vIdeographic: "v-ideographic",
    vMathematical: "v-mathematical",
    vectorEffect: "vector-effect",
    vertAdvY: "vert-adv-y",
    vertOriginX: "vert-origin-x",
    vertOriginY: "vert-origin-y",
    wordSpacing: "word-spacing",
    writingMode: "writing-mode",
    xHeight: "x-height",
    // These were camelcased in Tiny. Now lowercased in SVG 2
    playbackOrder: "playbackorder",
    timelineBegin: "timelinebegin"
  },
  properties: {
    about: commaOrSpaceSeparated,
    accentHeight: number,
    accumulate: null,
    additive: null,
    alignmentBaseline: null,
    alphabetic: number,
    amplitude: number,
    arabicForm: null,
    ascent: number,
    attributeName: null,
    attributeType: null,
    azimuth: number,
    bandwidth: null,
    baselineShift: null,
    baseFrequency: null,
    baseProfile: null,
    bbox: null,
    begin: null,
    bias: number,
    by: null,
    calcMode: null,
    capHeight: number,
    className: spaceSeparated,
    clip: null,
    clipPath: null,
    clipPathUnits: null,
    clipRule: null,
    color: null,
    colorInterpolation: null,
    colorInterpolationFilters: null,
    colorProfile: null,
    colorRendering: null,
    content: null,
    contentScriptType: null,
    contentStyleType: null,
    crossOrigin: null,
    cursor: null,
    cx: null,
    cy: null,
    d: null,
    dataType: null,
    defaultAction: null,
    descent: number,
    diffuseConstant: number,
    direction: null,
    display: null,
    dur: null,
    divisor: number,
    dominantBaseline: null,
    download: boolean,
    dx: null,
    dy: null,
    edgeMode: null,
    editable: null,
    elevation: number,
    enableBackground: null,
    end: null,
    event: null,
    exponent: number,
    externalResourcesRequired: null,
    fill: null,
    fillOpacity: number,
    fillRule: null,
    filter: null,
    filterRes: null,
    filterUnits: null,
    floodColor: null,
    floodOpacity: null,
    focusable: null,
    focusHighlight: null,
    fontFamily: null,
    fontSize: null,
    fontSizeAdjust: null,
    fontStretch: null,
    fontStyle: null,
    fontVariant: null,
    fontWeight: null,
    format: null,
    fr: null,
    from: null,
    fx: null,
    fy: null,
    g1: commaSeparated,
    g2: commaSeparated,
    glyphName: commaSeparated,
    glyphOrientationHorizontal: null,
    glyphOrientationVertical: null,
    glyphRef: null,
    gradientTransform: null,
    gradientUnits: null,
    handler: null,
    hanging: number,
    hatchContentUnits: null,
    hatchUnits: null,
    height: null,
    href: null,
    hrefLang: null,
    horizAdvX: number,
    horizOriginX: number,
    horizOriginY: number,
    id: null,
    ideographic: number,
    imageRendering: null,
    initialVisibility: null,
    in: null,
    in2: null,
    intercept: number,
    k: number,
    k1: number,
    k2: number,
    k3: number,
    k4: number,
    kernelMatrix: commaOrSpaceSeparated,
    kernelUnitLength: null,
    keyPoints: null,
    // SEMI_COLON_SEPARATED
    keySplines: null,
    // SEMI_COLON_SEPARATED
    keyTimes: null,
    // SEMI_COLON_SEPARATED
    kerning: null,
    lang: null,
    lengthAdjust: null,
    letterSpacing: null,
    lightingColor: null,
    limitingConeAngle: number,
    local: null,
    markerEnd: null,
    markerMid: null,
    markerStart: null,
    markerHeight: null,
    markerUnits: null,
    markerWidth: null,
    mask: null,
    maskContentUnits: null,
    maskType: null,
    maskUnits: null,
    mathematical: null,
    max: null,
    media: null,
    mediaCharacterEncoding: null,
    mediaContentEncodings: null,
    mediaSize: number,
    mediaTime: null,
    method: null,
    min: null,
    mode: null,
    name: null,
    navDown: null,
    navDownLeft: null,
    navDownRight: null,
    navLeft: null,
    navNext: null,
    navPrev: null,
    navRight: null,
    navUp: null,
    navUpLeft: null,
    navUpRight: null,
    numOctaves: null,
    observer: null,
    offset: null,
    onAbort: null,
    onActivate: null,
    onAfterPrint: null,
    onBeforePrint: null,
    onBegin: null,
    onCancel: null,
    onCanPlay: null,
    onCanPlayThrough: null,
    onChange: null,
    onClick: null,
    onClose: null,
    onCopy: null,
    onCueChange: null,
    onCut: null,
    onDblClick: null,
    onDrag: null,
    onDragEnd: null,
    onDragEnter: null,
    onDragExit: null,
    onDragLeave: null,
    onDragOver: null,
    onDragStart: null,
    onDrop: null,
    onDurationChange: null,
    onEmptied: null,
    onEnd: null,
    onEnded: null,
    onError: null,
    onFocus: null,
    onFocusIn: null,
    onFocusOut: null,
    onHashChange: null,
    onInput: null,
    onInvalid: null,
    onKeyDown: null,
    onKeyPress: null,
    onKeyUp: null,
    onLoad: null,
    onLoadedData: null,
    onLoadedMetadata: null,
    onLoadStart: null,
    onMessage: null,
    onMouseDown: null,
    onMouseEnter: null,
    onMouseLeave: null,
    onMouseMove: null,
    onMouseOut: null,
    onMouseOver: null,
    onMouseUp: null,
    onMouseWheel: null,
    onOffline: null,
    onOnline: null,
    onPageHide: null,
    onPageShow: null,
    onPaste: null,
    onPause: null,
    onPlay: null,
    onPlaying: null,
    onPopState: null,
    onProgress: null,
    onRateChange: null,
    onRepeat: null,
    onReset: null,
    onResize: null,
    onScroll: null,
    onSeeked: null,
    onSeeking: null,
    onSelect: null,
    onShow: null,
    onStalled: null,
    onStorage: null,
    onSubmit: null,
    onSuspend: null,
    onTimeUpdate: null,
    onToggle: null,
    onUnload: null,
    onVolumeChange: null,
    onWaiting: null,
    onZoom: null,
    opacity: null,
    operator: null,
    order: null,
    orient: null,
    orientation: null,
    origin: null,
    overflow: null,
    overlay: null,
    overlinePosition: number,
    overlineThickness: number,
    paintOrder: null,
    panose1: null,
    path: null,
    pathLength: number,
    patternContentUnits: null,
    patternTransform: null,
    patternUnits: null,
    phase: null,
    ping: spaceSeparated,
    pitch: null,
    playbackOrder: null,
    pointerEvents: null,
    points: null,
    pointsAtX: number,
    pointsAtY: number,
    pointsAtZ: number,
    preserveAlpha: null,
    preserveAspectRatio: null,
    primitiveUnits: null,
    propagate: null,
    property: commaOrSpaceSeparated,
    r: null,
    radius: null,
    referrerPolicy: null,
    refX: null,
    refY: null,
    rel: commaOrSpaceSeparated,
    rev: commaOrSpaceSeparated,
    renderingIntent: null,
    repeatCount: null,
    repeatDur: null,
    requiredExtensions: commaOrSpaceSeparated,
    requiredFeatures: commaOrSpaceSeparated,
    requiredFonts: commaOrSpaceSeparated,
    requiredFormats: commaOrSpaceSeparated,
    resource: null,
    restart: null,
    result: null,
    rotate: null,
    rx: null,
    ry: null,
    scale: null,
    seed: null,
    shapeRendering: null,
    side: null,
    slope: null,
    snapshotTime: null,
    specularConstant: number,
    specularExponent: number,
    spreadMethod: null,
    spacing: null,
    startOffset: null,
    stdDeviation: null,
    stemh: null,
    stemv: null,
    stitchTiles: null,
    stopColor: null,
    stopOpacity: null,
    strikethroughPosition: number,
    strikethroughThickness: number,
    string: null,
    stroke: null,
    strokeDashArray: commaOrSpaceSeparated,
    strokeDashOffset: null,
    strokeLineCap: null,
    strokeLineJoin: null,
    strokeMiterLimit: number,
    strokeOpacity: number,
    strokeWidth: null,
    style: null,
    surfaceScale: number,
    syncBehavior: null,
    syncBehaviorDefault: null,
    syncMaster: null,
    syncTolerance: null,
    syncToleranceDefault: null,
    systemLanguage: commaOrSpaceSeparated,
    tabIndex: number,
    tableValues: null,
    target: null,
    targetX: number,
    targetY: number,
    textAnchor: null,
    textDecoration: null,
    textRendering: null,
    textLength: null,
    timelineBegin: null,
    title: null,
    transformBehavior: null,
    type: null,
    typeOf: commaOrSpaceSeparated,
    to: null,
    transform: null,
    transformOrigin: null,
    u1: null,
    u2: null,
    underlinePosition: number,
    underlineThickness: number,
    unicode: null,
    unicodeBidi: null,
    unicodeRange: null,
    unitsPerEm: number,
    values: null,
    vAlphabetic: number,
    vMathematical: number,
    vectorEffect: null,
    vHanging: number,
    vIdeographic: number,
    version: null,
    vertAdvY: number,
    vertOriginX: number,
    vertOriginY: number,
    viewBox: null,
    viewTarget: null,
    visibility: null,
    width: null,
    widths: null,
    wordSpacing: null,
    writingMode: null,
    x: null,
    x1: null,
    x2: null,
    xChannelSelector: null,
    xHeight: number,
    y: null,
    y1: null,
    y2: null,
    yChannelSelector: null,
    z: null,
    zoomAndPan: null
  },
  space: "svg",
  transform: caseSensitiveTransform
});

// node_modules/.pnpm/property-information@7.2.0/node_modules/property-information/lib/xlink.js
var xlink = create({
  properties: {
    xLinkActuate: null,
    xLinkArcRole: null,
    xLinkHref: null,
    xLinkRole: null,
    xLinkShow: null,
    xLinkTitle: null,
    xLinkType: null
  },
  space: "xlink",
  transform(_, property) {
    return "xlink:" + property.slice(5).toLowerCase();
  }
});

// node_modules/.pnpm/property-information@7.2.0/node_modules/property-information/lib/xmlns.js
var xmlns = create({
  attributes: { xmlnsxlink: "xmlns:xlink" },
  properties: { xmlnsXLink: null, xmlns: null },
  space: "xmlns",
  transform: caseInsensitiveTransform
});

// node_modules/.pnpm/property-information@7.2.0/node_modules/property-information/lib/xml.js
var xml = create({
  properties: { xmlBase: null, xmlLang: null, xmlSpace: null },
  space: "xml",
  transform(_, property) {
    return "xml:" + property.slice(3).toLowerCase();
  }
});

// node_modules/.pnpm/property-information@7.2.0/node_modules/property-information/lib/hast-to-react.js
var hastToReact = {
  classId: "classID",
  dataType: "datatype",
  itemId: "itemID",
  strokeDashArray: "strokeDasharray",
  strokeDashOffset: "strokeDashoffset",
  strokeLineCap: "strokeLinecap",
  strokeLineJoin: "strokeLinejoin",
  strokeMiterLimit: "strokeMiterlimit",
  typeOf: "typeof",
  xLinkActuate: "xlinkActuate",
  xLinkArcRole: "xlinkArcrole",
  xLinkHref: "xlinkHref",
  xLinkRole: "xlinkRole",
  xLinkShow: "xlinkShow",
  xLinkTitle: "xlinkTitle",
  xLinkType: "xlinkType",
  xmlnsXLink: "xmlnsXlink"
};

// node_modules/.pnpm/property-information@7.2.0/node_modules/property-information/lib/find.js
var cap = /[A-Z]/g;
var dash = /-[a-z]/g;
var valid = /^data[-\w.:]+$/i;
function find(schema4, value) {
  const normal = normalize(value);
  let property = value;
  let Type = Info;
  if (normal in schema4.normal) {
    return schema4.property[schema4.normal[normal]];
  }
  if (normal.length > 4 && normal.slice(0, 4) === "data" && valid.test(value)) {
    if (value.charAt(4) === "-") {
      const rest = value.slice(5).replace(dash, camelcase);
      property = "data" + rest.charAt(0).toUpperCase() + rest.slice(1);
    } else {
      const rest = value.slice(4);
      if (!dash.test(rest)) {
        let dashes = rest.replace(cap, kebab);
        if (dashes.charAt(0) !== "-") {
          dashes = "-" + dashes;
        }
        value = "data" + dashes;
      }
    }
    Type = DefinedInfo;
  }
  return new Type(property, value);
}
function kebab($0) {
  return "-" + $0.toLowerCase();
}
function camelcase($0) {
  return $0.charAt(1).toUpperCase();
}

// node_modules/.pnpm/property-information@7.2.0/node_modules/property-information/index.js
var html2 = merge2([aria, html, xlink, xmlns, xml], "html");
var svg2 = merge2([aria, svg, xlink, xmlns, xml], "svg");

// node_modules/.pnpm/space-separated-tokens@2.0.2/node_modules/space-separated-tokens/index.js
function stringify5(values) {
  return values.join(" ").trim();
}

// node_modules/.pnpm/inline-style-parser@0.2.11/node_modules/inline-style-parser/esm/index.mjs
var COMMENT_REGEX = /\/\*(?:[^*]|\*(?!\/))*\*\//g;
var NEWLINE_REGEX = /\n/g;
var WHITESPACE_REGEX = /^\s*/;
var PROPERTY_REGEX = /^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/;
var COLON_REGEX = /^:\s*/;
var VALUE_REGEX = /^((?:'(?:\\.|[^'\\])*'?|"(?:\\.|[^"\\])*"?|url\((?:'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|[^)]*)\)|[^};])+)/;
var VALUE_COMMENT_REGEX = new RegExp(
  /(\\[\s\S]|'(?:\\[\s\S]|[^'\\])*'|"(?:\\[\s\S]|[^"\\])*")/.source + "|" + COMMENT_REGEX.source,
  "g"
);
var SEMICOLON_REGEX = /^[;\s]*/;
var NEWLINE = "\n";
var FORWARD_SLASH = "/";
var ASTERISK = "*";
var EMPTY_STRING = "";
var TYPE_COMMENT = "comment";
var TYPE_DECLARATION = "declaration";
function index(style, options) {
  if (typeof style !== "string") {
    throw new TypeError("First argument must be a string");
  }
  if (!style) return [];
  options = options || {};
  var lineno = 1;
  var column = 1;
  function updatePosition(str) {
    var lines = str.match(NEWLINE_REGEX);
    if (lines) lineno += lines.length;
    var i = str.lastIndexOf(NEWLINE);
    column = ~i ? str.length - i : column + str.length;
  }
  function position3() {
    var start2 = { line: lineno, column };
    return function(node2) {
      node2.position = new Position(start2);
      whitespace2();
      return node2;
    };
  }
  function Position(start2) {
    this.start = start2;
    this.end = { line: lineno, column };
    this.source = options.source;
  }
  Position.prototype.content = style;
  function error(msg) {
    var err = new Error(
      options.source + ":" + lineno + ":" + column + ": " + msg
    );
    err.reason = msg;
    err.filename = options.source;
    err.line = lineno;
    err.column = column;
    err.source = style;
    if (options.silent) ;
    else {
      throw err;
    }
  }
  function match(re2) {
    var m = re2.exec(style);
    if (!m) return;
    var str = m[0];
    updatePosition(str);
    style = style.slice(str.length);
    return m;
  }
  function whitespace2() {
    match(WHITESPACE_REGEX);
  }
  function comments(rules) {
    var c;
    while (c = comment()) {
      rules.push(c);
    }
    return rules;
  }
  function comment() {
    var pos = position3();
    if (FORWARD_SLASH != style.charAt(0) || ASTERISK != style.charAt(1)) return;
    var i = 2;
    while (EMPTY_STRING != style.charAt(i) && (ASTERISK != style.charAt(i) || FORWARD_SLASH != style.charAt(i + 1))) {
      ++i;
    }
    i += 2;
    if (EMPTY_STRING === style.charAt(i - 1)) {
      return error("End of comment missing");
    }
    var str = style.slice(2, i - 2);
    column += 2;
    updatePosition(str);
    style = style.slice(i);
    column += 2;
    return pos({
      type: TYPE_COMMENT,
      comment: str
    });
  }
  function stripValueComments(value) {
    return value.replace(VALUE_COMMENT_REGEX, function(match2, literal) {
      return literal || EMPTY_STRING;
    });
  }
  function declaration() {
    var pos = position3();
    var prop = match(PROPERTY_REGEX);
    if (!prop) return;
    comment();
    if (!match(COLON_REGEX)) return error("property missing ':'");
    var val = match(VALUE_REGEX);
    var ret = pos({
      type: TYPE_DECLARATION,
      property: prop[0].replace(COMMENT_REGEX, EMPTY_STRING).trim(),
      value: val ? stripValueComments(val[0]).trim() : EMPTY_STRING
    });
    match(SEMICOLON_REGEX);
    return ret;
  }
  function declarations() {
    var decls = [];
    comments(decls);
    var decl;
    while (decl = declaration()) {
      decls.push(decl);
      comments(decls);
    }
    return decls;
  }
  whitespace2();
  return declarations();
}

// node_modules/.pnpm/style-to-object@2.0.4/node_modules/style-to-object/esm/index.mjs
function StyleToObject(style, iterator) {
  let styleObject = null;
  if (!style || typeof style !== "string") return styleObject;
  const declarations = index(style);
  const hasIterator = typeof iterator === "function";
  declarations.forEach((declaration) => {
    if (declaration.type !== "declaration") return;
    const { property, value } = declaration;
    if (hasIterator) iterator(property, value, declaration);
    else if (value) {
      styleObject = styleObject ?? {};
      styleObject[property] = value;
    }
  });
  return styleObject;
}

// node_modules/.pnpm/unist-util-position@5.0.0/node_modules/unist-util-position/lib/index.js
var pointEnd = point("end");
var pointStart = point("start");
function point(type) {
  return point4;
  function point4(node2) {
    const point5 = node2 && node2.position && node2.position[type] || {};
    if (typeof point5.line === "number" && point5.line > 0 && typeof point5.column === "number" && point5.column > 0) {
      return {
        line: point5.line,
        column: point5.column,
        offset: typeof point5.offset === "number" && point5.offset > -1 ? point5.offset : void 0
      };
    }
  }
}
function position(node2) {
  const start2 = pointStart(node2);
  const end = pointEnd(node2);
  if (start2 && end) {
    return { start: start2, end };
  }
}

// node_modules/.pnpm/unist-util-stringify-position@4.0.0/node_modules/unist-util-stringify-position/lib/index.js
function stringifyPosition(value) {
  if (!value || typeof value !== "object") {
    return "";
  }
  if ("position" in value || "type" in value) {
    return position2(value.position);
  }
  if ("start" in value || "end" in value) {
    return position2(value);
  }
  if ("line" in value || "column" in value) {
    return point2(value);
  }
  return "";
}
function point2(point4) {
  return index2(point4 && point4.line) + ":" + index2(point4 && point4.column);
}
function position2(pos) {
  return point2(pos && pos.start) + "-" + point2(pos && pos.end);
}
function index2(value) {
  return value && typeof value === "number" ? value : 1;
}

// node_modules/.pnpm/vfile-message@4.0.4/node_modules/vfile-message/lib/index.js
var VFileMessage = class extends Error {
  /**
   * Create a message for `reason`.
   *
   * > 🪦 **Note**: also has obsolete signatures.
   *
   * @overload
   * @param {string} reason
   *   Reason for message, should use markdown.
   * @param {Options | null | undefined} [options]
   *   Configuration (optional).
   * @returns
   *   Instance of `VFileMessage`.
   *
   * @overload
   * @param {string} reason
   *   Reason for message, should use markdown.
   * @param {Node | NodeLike | null | undefined} parent
   *   Node or node-like, used for `ancestors` and `place`.
   * @param {string | null | undefined} [origin]
   *   Place in code where the message originates (optional).
   * @returns
   *   Instance of `VFileMessage`.
   *
   * @overload
   * @param {string} reason
   *   Reason for message, should use markdown.
   * @param {Point | Position | null | undefined} place
   *   Place of message.
   * @param {string | null | undefined} [origin]
   *   Place in code where the message originates (optional).
   * @returns
   *   Instance of `VFileMessage`.
   *
   * @overload
   * @param {string} reason
   *   Reason for message, should use markdown.
   * @param {string | null | undefined} [origin]
   *   Place in code where the message originates (optional).
   * @returns
   *   Instance of `VFileMessage`.
   *
   * @overload
   * @param {Error | VFileMessage} cause
   *   Original error cause of the message.
   * @param {Node | NodeLike | null | undefined} parent
   *   Node or node-like, used for `ancestors` and `place`.
   * @param {string | null | undefined} [origin]
   *   Place in code where the message originates (optional).
   * @returns
   *   Instance of `VFileMessage`.
   *
   * @overload
   * @param {Error | VFileMessage} cause
   *   Original error cause of the message.
   * @param {Point | Position | null | undefined} place
   *   Place of message.
   * @param {string | null | undefined} [origin]
   *   Place in code where the message originates (optional).
   * @returns
   *   Instance of `VFileMessage`.
   *
   * @overload
   * @param {Error | VFileMessage} cause
   *   Original error cause of the message.
   * @param {string | null | undefined} [origin]
   *   Place in code where the message originates (optional).
   * @returns
   *   Instance of `VFileMessage`.
   *
   * @param {Error | VFileMessage | string} causeOrReason
   *   Reason for message, should use markdown.
   * @param {Node | NodeLike | Options | Point | Position | string | null | undefined} [optionsOrParentOrPlace]
   *   Configuration (optional).
   * @param {string | null | undefined} [origin]
   *   Place in code where the message originates (example:
   *   `'my-package:my-rule'` or `'my-rule'`).
   * @returns
   *   Instance of `VFileMessage`.
   */
  // eslint-disable-next-line complexity
  constructor(causeOrReason, optionsOrParentOrPlace, origin) {
    super();
    if (typeof optionsOrParentOrPlace === "string") {
      origin = optionsOrParentOrPlace;
      optionsOrParentOrPlace = void 0;
    }
    let reason = "";
    let options = {};
    let legacyCause = false;
    if (optionsOrParentOrPlace) {
      if ("line" in optionsOrParentOrPlace && "column" in optionsOrParentOrPlace) {
        options = { place: optionsOrParentOrPlace };
      } else if ("start" in optionsOrParentOrPlace && "end" in optionsOrParentOrPlace) {
        options = { place: optionsOrParentOrPlace };
      } else if ("type" in optionsOrParentOrPlace) {
        options = {
          ancestors: [optionsOrParentOrPlace],
          place: optionsOrParentOrPlace.position
        };
      } else {
        options = { ...optionsOrParentOrPlace };
      }
    }
    if (typeof causeOrReason === "string") {
      reason = causeOrReason;
    } else if (!options.cause && causeOrReason) {
      legacyCause = true;
      reason = causeOrReason.message;
      options.cause = causeOrReason;
    }
    if (!options.ruleId && !options.source && typeof origin === "string") {
      const index3 = origin.indexOf(":");
      if (index3 === -1) {
        options.ruleId = origin;
      } else {
        options.source = origin.slice(0, index3);
        options.ruleId = origin.slice(index3 + 1);
      }
    }
    if (!options.place && options.ancestors) {
      const parent = options.ancestors[options.ancestors.length - 1];
      if (parent) {
        options.place = parent.position;
      }
    }
    const start2 = options.place && "start" in options.place ? options.place.start : options.place;
    this.ancestors = options.ancestors || void 0;
    this.cause = options.cause || void 0;
    this.column = start2 ? start2.column : void 0;
    this.fatal = void 0;
    this.file = "";
    this.message = reason;
    this.line = start2 ? start2.line : void 0;
    this.name = stringifyPosition(options.place) || "1:1";
    this.place = options.place || void 0;
    this.reason = this.message;
    this.ruleId = options.ruleId || void 0;
    this.source = options.source || void 0;
    this.stack = legacyCause && options.cause && typeof options.cause.stack === "string" ? options.cause.stack : "";
    this.actual = void 0;
    this.expected = void 0;
    this.note = void 0;
    this.url = void 0;
  }
};
Object.defineProperties(VFileMessage.prototype, {
  file: { configurable: true, enumerable: true, value: "", writable: true },
  name: { configurable: true, enumerable: true, value: "", writable: true },
  reason: { configurable: true, enumerable: true, value: "", writable: true },
  message: { configurable: true, enumerable: true, value: "", writable: true },
  stack: { configurable: true, enumerable: true, value: "", writable: true },
  column: { configurable: true, enumerable: true, writable: true },
  line: { configurable: true, enumerable: true, writable: true },
  ancestors: { configurable: true, enumerable: true, writable: true },
  cause: { configurable: true, enumerable: true, writable: true },
  fatal: { configurable: true, enumerable: true, writable: true },
  place: { configurable: true, enumerable: true, writable: true },
  ruleId: { configurable: true, enumerable: true, writable: true },
  source: { configurable: true, enumerable: true, writable: true }
});

// node_modules/.pnpm/hast-util-to-jsx-runtime@2.3.7/node_modules/hast-util-to-jsx-runtime/lib/index.js
var own = {}.hasOwnProperty;
var emptyMap = /* @__PURE__ */ new Map();
var cap2 = /[A-Z]/g;
var dashLetter = /-([a-z])/g;
var tableElements = /* @__PURE__ */ new Set(["table", "tbody", "thead", "tfoot", "tr"]);
var tableCellElement = /* @__PURE__ */ new Set(["td", "th"]);
var docs = "https://github.com/syntax-tree/hast-util-to-jsx-runtime";
function toJsxRuntime(tree, options) {
  if (!options || options.Fragment === void 0) {
    throw new TypeError("Expected `Fragment` in options");
  }
  const filePath = options.filePath || void 0;
  let create2;
  if (options.development) {
    if (typeof options.jsxDEV !== "function") {
      throw new TypeError(
        "Expected `jsxDEV` in options when `development: true`"
      );
    }
    create2 = developmentCreate(filePath, options.jsxDEV);
  } else {
    if (typeof options.jsx !== "function") {
      throw new TypeError("Expected `jsx` in production options");
    }
    if (typeof options.jsxs !== "function") {
      throw new TypeError("Expected `jsxs` in production options");
    }
    create2 = productionCreate(filePath, options.jsx, options.jsxs);
  }
  const state = {
    Fragment: options.Fragment,
    ancestors: [],
    components: options.components || {},
    create: create2,
    elementAttributeNameCase: options.elementAttributeNameCase || "react",
    evaluater: options.createEvaluater ? options.createEvaluater() : void 0,
    filePath,
    ignoreInvalidStyle: options.ignoreInvalidStyle || false,
    passKeys: options.passKeys !== false,
    passNode: options.passNode || false,
    schema: options.space === "svg" ? svg2 : html2,
    stylePropertyNameCase: options.stylePropertyNameCase || "dom",
    tableCellAlignToStyle: options.tableCellAlignToStyle !== false
  };
  const result = one(state, tree, void 0);
  if (result && typeof result !== "string") {
    return result;
  }
  return state.create(
    tree,
    state.Fragment,
    { children: result || void 0 },
    void 0
  );
}
function one(state, node2, key) {
  if (node2.type === "element") {
    return element(state, node2, key);
  }
  if (node2.type === "mdxFlowExpression" || node2.type === "mdxTextExpression") {
    return mdxExpression(state, node2);
  }
  if (node2.type === "mdxJsxFlowElement" || node2.type === "mdxJsxTextElement") {
    return mdxJsxElement(state, node2, key);
  }
  if (node2.type === "mdxjsEsm") {
    return mdxEsm(state, node2);
  }
  if (node2.type === "root") {
    return root(state, node2, key);
  }
  if (node2.type === "text") {
    return text(state, node2);
  }
}
function element(state, node2, key) {
  const parentSchema = state.schema;
  let schema4 = parentSchema;
  if (node2.tagName.toLowerCase() === "svg" && parentSchema.space === "html") {
    schema4 = svg2;
    state.schema = schema4;
  }
  state.ancestors.push(node2);
  const type = findComponentFromName(state, node2.tagName, false);
  const props = createElementProps(state, node2);
  let children = createChildren(state, node2);
  if (tableElements.has(node2.tagName)) {
    children = children.filter(function(child) {
      return typeof child === "string" ? !whitespace(child) : true;
    });
  }
  addNode(state, props, type, node2);
  addChildren(props, children);
  state.ancestors.pop();
  state.schema = parentSchema;
  return state.create(node2, type, props, key);
}
function mdxExpression(state, node2) {
  if (node2.data && node2.data.estree && state.evaluater) {
    const program = node2.data.estree;
    const expression = program.body[0];
    ok(expression.type === "ExpressionStatement");
    return (
      /** @type {Child | undefined} */
      state.evaluater.evaluateExpression(expression.expression)
    );
  }
  crashEstree(state, node2.position);
}
function mdxEsm(state, node2) {
  if (node2.data && node2.data.estree && state.evaluater) {
    return (
      /** @type {Child | undefined} */
      state.evaluater.evaluateProgram(node2.data.estree)
    );
  }
  crashEstree(state, node2.position);
}
function mdxJsxElement(state, node2, key) {
  const parentSchema = state.schema;
  let schema4 = parentSchema;
  if (node2.name === "svg" && parentSchema.space === "html") {
    schema4 = svg2;
    state.schema = schema4;
  }
  state.ancestors.push(node2);
  const type = node2.name === null ? state.Fragment : findComponentFromName(state, node2.name, true);
  const props = createJsxElementProps(state, node2);
  const children = createChildren(state, node2);
  addNode(state, props, type, node2);
  addChildren(props, children);
  state.ancestors.pop();
  state.schema = parentSchema;
  return state.create(node2, type, props, key);
}
function root(state, node2, key) {
  const props = {};
  addChildren(props, createChildren(state, node2));
  return state.create(node2, state.Fragment, props, key);
}
function text(_, node2) {
  return node2.value;
}
function addNode(state, props, type, node2) {
  if (typeof type !== "string" && type !== state.Fragment && state.passNode) {
    props.node = node2;
  }
}
function addChildren(props, children) {
  if (children.length > 0) {
    const value = children.length > 1 ? children : children[0];
    if (value) {
      props.children = value;
    }
  }
}
function productionCreate(_, jsx13, jsxs12) {
  return create2;
  function create2(_2, type, props, key) {
    const isStaticChildren = Array.isArray(props.children);
    const fn = isStaticChildren ? jsxs12 : jsx13;
    return key ? fn(type, props, key) : fn(type, props);
  }
}
function developmentCreate(filePath, jsxDEV) {
  return create2;
  function create2(node2, type, props, key) {
    const isStaticChildren = Array.isArray(props.children);
    const point4 = pointStart(node2);
    return jsxDEV(
      type,
      props,
      key,
      isStaticChildren,
      {
        columnNumber: point4 ? point4.column - 1 : void 0,
        fileName: filePath,
        lineNumber: point4 ? point4.line : void 0
      },
      void 0
    );
  }
}
function createElementProps(state, node2) {
  const props = {};
  let alignValue;
  let prop;
  for (prop in node2.properties) {
    if (prop !== "children" && own.call(node2.properties, prop)) {
      const result = createProperty(state, prop, node2.properties[prop]);
      if (result) {
        const [key, value] = result;
        if (state.tableCellAlignToStyle && key === "align" && typeof value === "string" && tableCellElement.has(node2.tagName)) {
          alignValue = value;
        } else {
          props[key] = value;
        }
      }
    }
  }
  if (alignValue) {
    const style = (
      /** @type {Style} */
      props.style || (props.style = {})
    );
    style[state.stylePropertyNameCase === "css" ? "text-align" : "textAlign"] = alignValue;
  }
  return props;
}
function createJsxElementProps(state, node2) {
  const props = {};
  for (const attribute of node2.attributes) {
    if (attribute.type === "mdxJsxExpressionAttribute") {
      if (attribute.data && attribute.data.estree && state.evaluater) {
        const program = attribute.data.estree;
        const expression = program.body[0];
        ok(expression.type === "ExpressionStatement");
        const objectExpression = expression.expression;
        ok(objectExpression.type === "ObjectExpression");
        const property = objectExpression.properties[0];
        ok(property.type === "SpreadElement");
        Object.assign(
          props,
          state.evaluater.evaluateExpression(property.argument)
        );
      } else {
        crashEstree(state, node2.position);
      }
    } else {
      const { name: name2 } = attribute;
      let value;
      if (attribute.value && typeof attribute.value === "object") {
        if (attribute.value.data && attribute.value.data.estree && state.evaluater) {
          const program = attribute.value.data.estree;
          const expression = program.body[0];
          ok(expression.type === "ExpressionStatement");
          value = state.evaluater.evaluateExpression(expression.expression);
        } else {
          crashEstree(state, node2.position);
        }
      } else {
        value = attribute.value === null ? true : attribute.value;
      }
      props[name2] = /** @type {Props[keyof Props]} */
      value;
    }
  }
  return props;
}
function createChildren(state, node2) {
  const children = [];
  let index3 = -1;
  const countsByName = state.passKeys ? /* @__PURE__ */ new Map() : emptyMap;
  while (++index3 < node2.children.length) {
    const child = node2.children[index3];
    let key;
    if (state.passKeys) {
      const name2 = child.type === "element" ? child.tagName : child.type === "mdxJsxFlowElement" || child.type === "mdxJsxTextElement" ? child.name : void 0;
      if (name2) {
        const count = countsByName.get(name2) || 0;
        key = name2 + "-" + count;
        countsByName.set(name2, count + 1);
      }
    }
    const result = one(state, child, key);
    if (result !== void 0) children.push(result);
  }
  return children;
}
function createProperty(state, prop, value) {
  if (value === null || value === void 0 || typeof value === "number" && Number.isNaN(value)) {
    return;
  }
  const info = find(state.schema, prop);
  if (Array.isArray(value)) {
    value = info.commaSeparated ? stringify4(value) : stringify5(value);
  }
  if (info.property === "style") {
    const styleObject = typeof value === "object" ? state.stylePropertyNameCase === "dom" ? value : transformStylesToCssCasing(value) : parseStyle(state, String(value));
    return ["style", styleObject];
  }
  return [
    state.elementAttributeNameCase === "react" && info.space ? hastToReact[info.property] || info.property : info.attribute,
    value
  ];
}
function parseStyle(state, value) {
  const result = {};
  try {
    StyleToObject(value, function(property, value2) {
      if (property && value2) {
        let name2 = property;
        if (name2.slice(0, 2) !== "--") {
          name2 = name2.toLowerCase();
          if (state.stylePropertyNameCase === "dom") {
            if (name2.slice(0, 4) === "-ms-") name2 = name2.slice(1);
            name2 = name2.replace(dashLetter, toCamel);
          }
        }
        result[name2] = value2;
      }
    });
  } catch (error) {
    if (state.ignoreInvalidStyle) {
      return {};
    }
    const cause = (
      /** @type {Error} */
      error
    );
    const message = new VFileMessage("Cannot parse `style` attribute", {
      ancestors: state.ancestors,
      cause,
      ruleId: "style",
      source: "hast-util-to-jsx-runtime"
    });
    message.file = state.filePath || void 0;
    message.url = docs + "#cannot-parse-style-attribute";
    throw message;
  }
  return result;
}
function findComponentFromName(state, name2, allowExpression) {
  let result;
  if (!allowExpression) {
    result = { type: "Literal", value: name2 };
  } else if (name2.includes(".")) {
    const identifiers = name2.split(".");
    let index3 = -1;
    let node2;
    while (++index3 < identifiers.length) {
      const prop = name(identifiers[index3]) ? { type: "Identifier", name: identifiers[index3] } : { type: "Literal", value: identifiers[index3] };
      node2 = node2 ? {
        type: "MemberExpression",
        object: node2,
        property: prop,
        computed: Boolean(index3 && prop.type === "Literal"),
        optional: false
      } : prop;
    }
    ok(node2, "always a result");
    result = node2;
  } else {
    result = name(name2) && !/^[a-z]/.test(name2) ? { type: "Identifier", name: name2 } : { type: "Literal", value: name2 };
  }
  if (result.type === "Literal") {
    const name3 = (
      /** @type {string | number} */
      result.value
    );
    return own.call(state.components, name3) ? state.components[name3] : name3;
  }
  if (state.evaluater) {
    return state.evaluater.evaluateExpression(result);
  }
  crashEstree(state);
}
function crashEstree(state, place) {
  const message = new VFileMessage(
    "Cannot handle MDX estrees without `createEvaluater`",
    {
      ancestors: state.ancestors,
      place,
      ruleId: "mdx-estree",
      source: "hast-util-to-jsx-runtime"
    }
  );
  message.file = state.filePath || void 0;
  message.url = docs + "#cannot-handle-mdx-estrees-without-createevaluater";
  throw message;
}
function transformStylesToCssCasing(domCasing) {
  const cssCasing = {};
  let from;
  for (from in domCasing) {
    if (own.call(domCasing, from)) {
      cssCasing[transformStyleToCssCasing(from)] = domCasing[from];
    }
  }
  return cssCasing;
}
function transformStyleToCssCasing(from) {
  if (from.slice(0, 2) === "--") return from;
  let to = from.replace(cap2, toDash);
  if (to.slice(0, 3) === "ms-") to = "-" + to;
  return to;
}
function toDash($0) {
  return "-" + $0.toLowerCase();
}
function toCamel(_, $1) {
  return $1.toUpperCase();
}

// node_modules/.pnpm/html-url-attributes@3.0.1/node_modules/html-url-attributes/lib/index.js
var urlAttributes = {
  action: ["form"],
  cite: ["blockquote", "del", "ins", "q"],
  data: ["object"],
  formAction: ["button", "input"],
  href: ["a", "area", "base", "link"],
  icon: ["menuitem"],
  itemId: null,
  manifest: ["html"],
  ping: ["a", "area"],
  poster: ["video"],
  src: [
    "audio",
    "embed",
    "iframe",
    "img",
    "input",
    "script",
    "source",
    "track",
    "video"
  ]
};

// node_modules/.pnpm/react-markdown@10.1.0_@types+react@19.3.4_react@19.3.1/node_modules/react-markdown/lib/index.js
var import_jsx_runtime5 = require("react/jsx-runtime");
var import_react4 = require("react");

// node_modules/.pnpm/mdast-util-to-string@4.0.0/node_modules/mdast-util-to-string/lib/index.js
var emptyOptions2 = {};
function toString(value, options) {
  const settings = options || emptyOptions2;
  const includeImageAlt = typeof settings.includeImageAlt === "boolean" ? settings.includeImageAlt : true;
  const includeHtml = typeof settings.includeHtml === "boolean" ? settings.includeHtml : true;
  return one2(value, includeImageAlt, includeHtml);
}
function one2(value, includeImageAlt, includeHtml) {
  if (node(value)) {
    if ("value" in value) {
      return value.type === "html" && !includeHtml ? "" : value.value;
    }
    if (includeImageAlt && "alt" in value && value.alt) {
      return value.alt;
    }
    if ("children" in value) {
      return all(value.children, includeImageAlt, includeHtml);
    }
  }
  if (Array.isArray(value)) {
    return all(value, includeImageAlt, includeHtml);
  }
  return "";
}
function all(values, includeImageAlt, includeHtml) {
  const result = [];
  let index3 = -1;
  while (++index3 < values.length) {
    result[index3] = one2(values[index3], includeImageAlt, includeHtml);
  }
  return result.join("");
}
function node(value) {
  return Boolean(value && typeof value === "object");
}

// node_modules/.pnpm/decode-named-character-reference@1.3.0/node_modules/decode-named-character-reference/index.dom.js
var element2 = document.createElement("i");
function decodeNamedCharacterReference(value) {
  const characterReference2 = "&" + value + ";";
  element2.innerHTML = characterReference2;
  const character = element2.textContent;
  if (character.charCodeAt(character.length - 1) === 59 && value !== "semi") {
    return false;
  }
  return character === characterReference2 ? false : character;
}

// node_modules/.pnpm/micromark-util-chunked@2.0.1/node_modules/micromark-util-chunked/index.js
function splice(list4, start2, remove, items) {
  const end = list4.length;
  let chunkStart = 0;
  let parameters;
  if (start2 < 0) {
    start2 = -start2 > end ? 0 : end + start2;
  } else {
    start2 = start2 > end ? end : start2;
  }
  remove = remove > 0 ? remove : 0;
  if (items.length < 1e4) {
    parameters = Array.from(items);
    parameters.unshift(start2, remove);
    list4.splice(...parameters);
  } else {
    if (remove) list4.splice(start2, remove);
    while (chunkStart < items.length) {
      parameters = items.slice(chunkStart, chunkStart + 1e4);
      parameters.unshift(start2, 0);
      list4.splice(...parameters);
      chunkStart += 1e4;
      start2 += 1e4;
    }
  }
}
function push(list4, items) {
  if (list4.length > 0) {
    splice(list4, list4.length, 0, items);
    return list4;
  }
  return items;
}

// node_modules/.pnpm/micromark-util-combine-extensions@2.0.1/node_modules/micromark-util-combine-extensions/index.js
var hasOwnProperty = {}.hasOwnProperty;
function combineExtensions(extensions) {
  const all2 = {};
  let index3 = -1;
  while (++index3 < extensions.length) {
    syntaxExtension(all2, extensions[index3]);
  }
  return all2;
}
function syntaxExtension(all2, extension2) {
  let hook;
  for (hook in extension2) {
    const maybe = hasOwnProperty.call(all2, hook) ? all2[hook] : void 0;
    const left = maybe || (all2[hook] = {});
    const right = extension2[hook];
    let code4;
    if (right) {
      for (code4 in right) {
        if (!hasOwnProperty.call(left, code4)) left[code4] = [];
        const value = right[code4];
        constructs(
          // @ts-expect-error Looks like a list.
          left[code4],
          Array.isArray(value) ? value : value ? [value] : []
        );
      }
    }
  }
}
function constructs(existing, list4) {
  let index3 = -1;
  const before = [];
  while (++index3 < list4.length) {
    ;
    (list4[index3].add === "after" ? existing : before).push(list4[index3]);
  }
  splice(existing, 0, 0, before);
}

// node_modules/.pnpm/micromark-util-decode-numeric-character-reference@2.0.2/node_modules/micromark-util-decode-numeric-character-reference/index.js
function decodeNumericCharacterReference(value, base) {
  const code4 = Number.parseInt(value, base);
  if (
    // C0 except for HT, LF, FF, CR, space.
    code4 < 9 || code4 === 11 || code4 > 13 && code4 < 32 || // Control character (DEL) of C0, and C1 controls.
    code4 > 126 && code4 < 160 || // Lone high surrogates and low surrogates.
    code4 > 55295 && code4 < 57344 || // Noncharacters.
    code4 > 64975 && code4 < 65008 || /* eslint-disable no-bitwise */
    (code4 & 65535) === 65535 || (code4 & 65535) === 65534 || /* eslint-enable no-bitwise */
    // Out of range
    code4 > 1114111
  ) {
    return "\uFFFD";
  }
  return String.fromCodePoint(code4);
}

// node_modules/.pnpm/micromark-util-normalize-identifier@2.0.1/node_modules/micromark-util-normalize-identifier/index.js
function normalizeIdentifier(value) {
  return value.replace(/[\t\n\r ]+/g, " ").replace(/^ | $/g, "").toLowerCase().toUpperCase();
}

// node_modules/.pnpm/micromark-util-character@2.1.1/node_modules/micromark-util-character/index.js
var asciiAlpha = regexCheck(/[A-Za-z]/);
var asciiAlphanumeric = regexCheck(/[\dA-Za-z]/);
var asciiAtext = regexCheck(/[#-'*+\--9=?A-Z^-~]/);
function asciiControl(code4) {
  return (
    // Special whitespace codes (which have negative values), C0 and Control
    // character DEL
    code4 !== null && (code4 < 32 || code4 === 127)
  );
}
var asciiDigit = regexCheck(/\d/);
var asciiHexDigit = regexCheck(/[\dA-Fa-f]/);
var asciiPunctuation = regexCheck(/[!-/:-@[-`{-~]/);
function markdownLineEnding(code4) {
  return code4 !== null && code4 < -2;
}
function markdownLineEndingOrSpace(code4) {
  return code4 !== null && (code4 < 0 || code4 === 32);
}
function markdownSpace(code4) {
  return code4 === -2 || code4 === -1 || code4 === 32;
}
var unicodePunctuation = regexCheck(/\p{P}|\p{S}/u);
var unicodeWhitespace = regexCheck(/\s/);
function regexCheck(regex) {
  return check2;
  function check2(code4) {
    return code4 !== null && code4 > -1 && regex.test(String.fromCharCode(code4));
  }
}

// node_modules/.pnpm/micromark-util-sanitize-uri@2.0.1/node_modules/micromark-util-sanitize-uri/index.js
function normalizeUri(value) {
  const result = [];
  let index3 = -1;
  let start2 = 0;
  let skip = 0;
  while (++index3 < value.length) {
    const code4 = value.charCodeAt(index3);
    let replace2 = "";
    if (code4 === 37 && asciiAlphanumeric(value.charCodeAt(index3 + 1)) && asciiAlphanumeric(value.charCodeAt(index3 + 2))) {
      skip = 2;
    } else if (code4 < 128) {
      if (!/[!#$&-;=?-Z_a-z~]/.test(String.fromCharCode(code4))) {
        replace2 = String.fromCharCode(code4);
      }
    } else if (code4 > 55295 && code4 < 57344) {
      const next = value.charCodeAt(index3 + 1);
      if (code4 < 56320 && next > 56319 && next < 57344) {
        replace2 = String.fromCharCode(code4, next);
        skip = 1;
      } else {
        replace2 = "\uFFFD";
      }
    } else {
      replace2 = String.fromCharCode(code4);
    }
    if (replace2) {
      result.push(value.slice(start2, index3), encodeURIComponent(replace2));
      start2 = index3 + skip + 1;
      replace2 = "";
    }
    if (skip) {
      index3 += skip;
      skip = 0;
    }
  }
  return result.join("") + value.slice(start2);
}

// node_modules/.pnpm/micromark-factory-space@2.1.0/node_modules/micromark-factory-space/index.js
function factorySpace(effects, ok3, type, max) {
  const limit = max ? max - 1 : Infinity;
  let size = 0;
  return start2;
  function start2(code4) {
    if (markdownSpace(code4)) {
      effects.enter(type);
      return prefix(code4);
    }
    return ok3(code4);
  }
  function prefix(code4) {
    if (markdownSpace(code4) && size++ < limit) {
      effects.consume(code4);
      return prefix;
    }
    effects.exit(type);
    return ok3(code4);
  }
}
function factorySpaceMinMax(effects, ok3, nok, type, min, max) {
  let size = 0;
  return start2;
  function start2(code4) {
    if (max > 0 && markdownSpace(code4)) {
      effects.enter(type);
      return prefix(code4);
    }
    return after(code4);
  }
  function prefix(code4) {
    if (markdownSpace(code4) && size < max) {
      effects.consume(code4);
      size++;
      return prefix;
    }
    effects.exit(type);
    return after(code4);
  }
  function after(code4) {
    return size >= min ? ok3(code4) : nok(code4);
  }
}

// node_modules/.pnpm/micromark@4.0.3/node_modules/micromark/lib/initialize/content.js
var content = {
  tokenize: initializeContent
};
function initializeContent(effects) {
  const contentStart = effects.attempt(this.parser.constructs.contentInitial, afterContentStartConstruct, paragraphInitial);
  let previous3;
  return contentStart;
  function afterContentStartConstruct(code4) {
    if (code4 === null) {
      effects.consume(code4);
      return;
    }
    effects.enter("lineEnding");
    effects.consume(code4);
    effects.exit("lineEnding");
    return factorySpace(effects, contentStart, "linePrefix");
  }
  function paragraphInitial(code4) {
    effects.enter("paragraph");
    return lineStart(code4);
  }
  function lineStart(code4) {
    const token = effects.enter("chunkText", {
      contentType: "text",
      previous: previous3
    });
    if (previous3) {
      previous3.next = token;
    }
    previous3 = token;
    return data(code4);
  }
  function data(code4) {
    if (code4 === null) {
      effects.exit("chunkText");
      effects.exit("paragraph");
      effects.consume(code4);
      return;
    }
    if (markdownLineEnding(code4)) {
      effects.consume(code4);
      effects.exit("chunkText");
      return lineStart;
    }
    effects.consume(code4);
    return data;
  }
}

// node_modules/.pnpm/micromark-util-edit-map@1.0.0/node_modules/micromark-util-edit-map/index.js
var EditMap = class {
  /**
   * Create a new edit map.
   *
   * @returns
   *   New instance.
   */
  constructor() {
    this.index = /* @__PURE__ */ new Map();
    this.map = [];
  }
  /**
   * Create an edit: a remove and/or add at a certain place.
   *
   * @param {number} index
   *   Index at which to apply the edit.
   * @param {number} remove
   *   Count of items to remove at the index.
   * @param {Array<Event>} add
   *   Items to add at the index.
   * @returns {undefined}
   *   Nothing.
   */
  add(index3, remove, add) {
    addImplementation(this, index3, remove, add, false);
  }
  /**
   * Create an edit: but insert `add` before existing additions, instead of
   * after them.
   *
   * @param {number} index
   *   Index at which to apply the edit.
   * @param {number} remove
   *   Count of items to remove at the index.
   * @param {Array<Event>} add
   *   Items to add at the index.
   * @returns {undefined}
   *   Nothing.
   */
  addBefore(index3, remove, add) {
    addImplementation(this, index3, remove, add, true);
  }
  /**
   * Done, change the events.
   *
   * @param {Array<Event>} events
   *   List of events to apply the edits to.
   * @returns {undefined}
   *   Nothing.
   */
  consume(events) {
    this.map.sort(function(a, b) {
      return a[0] - b[0];
    });
    if (this.map.length === 0) {
      return;
    }
    let index3 = this.map.length;
    const vecs = [];
    while (index3 > 0) {
      index3 -= 1;
      vecs.push(events.slice(this.map[index3][0] + this.map[index3][1]), this.map[index3][2]);
      events.length = this.map[index3][0];
    }
    vecs.push(events.slice());
    events.length = 0;
    let slice = vecs.pop();
    while (slice) {
      for (const element3 of slice) {
        events.push(element3);
      }
      slice = vecs.pop();
    }
    this.map.length = 0;
    this.index.clear();
  }
};
function addImplementation(editMap, at, remove, add, before) {
  if (remove === 0 && add.length === 0) {
    return;
  }
  const existing = editMap.index.get(at);
  if (existing) {
    existing[1] += remove;
    if (before) {
      add.push(...existing[2]);
      existing[2] = add;
    } else {
      existing[2].push(...add);
    }
    return;
  }
  const change = [at, remove, add];
  editMap.map.push(change);
  editMap.index.set(at, change);
}

// node_modules/.pnpm/micromark@4.0.3/node_modules/micromark/lib/initialize/document.js
var document2 = {
  tokenize: initializeDocument
};
var containerConstruct = {
  tokenize: tokenizeContainer
};
function initializeDocument(effects) {
  const self2 = this;
  const stack = [];
  let continued = 0;
  let childFlow;
  let childToken;
  let lineStartOffset;
  return start2;
  function start2(code4) {
    if (continued < stack.length) {
      const item = stack[continued];
      self2.containerState = item[1];
      return effects.attempt(item[0].continuation, documentContinue, checkNewContainers)(code4);
    }
    return checkNewContainers(code4);
  }
  function documentContinue(code4) {
    continued++;
    if (self2.containerState._closeFlow) {
      self2.containerState._closeFlow = void 0;
      if (childFlow) {
        closeFlow();
      }
      const indexBeforeExits = self2.events.length;
      let indexBeforeFlow = indexBeforeExits;
      let point4;
      while (indexBeforeFlow--) {
        if (self2.events[indexBeforeFlow][0] === "exit" && self2.events[indexBeforeFlow][1].type === "chunkFlow") {
          point4 = self2.events[indexBeforeFlow][1].end;
          break;
        }
      }
      exitContainers(continued);
      let index3 = indexBeforeExits;
      while (index3 < self2.events.length) {
        self2.events[index3][1].end = {
          ...point4
        };
        index3++;
      }
      const editMap = new EditMap();
      editMap.add(indexBeforeFlow + 1, 0, self2.events.slice(indexBeforeExits));
      editMap.add(indexBeforeExits, index3 - indexBeforeExits, []);
      editMap.consume(self2.events);
      return checkNewContainers(code4);
    }
    return start2(code4);
  }
  function checkNewContainers(code4) {
    if (continued === stack.length) {
      if (!childFlow) {
        return documentContinued(code4);
      }
      if (childFlow.currentConstruct && childFlow.currentConstruct.concrete) {
        return flowStart(code4);
      }
      self2.interrupt = Boolean(childFlow.currentConstruct && !childFlow._gfmTableDynamicInterruptHack);
    }
    self2.containerState = {};
    return effects.check(containerConstruct, thereIsANewContainer, thereIsNoNewContainer)(code4);
  }
  function thereIsANewContainer(code4) {
    if (childFlow) {
      closeFlow();
    }
    exitContainers(continued);
    return documentContinued(code4);
  }
  function thereIsNoNewContainer(code4) {
    self2.parser.lazy[self2.now().line] = continued !== stack.length;
    lineStartOffset = self2.now().offset;
    return flowStart(code4);
  }
  function documentContinued(code4) {
    self2.containerState = {};
    return effects.attempt(containerConstruct, containerContinue, flowStart)(code4);
  }
  function containerContinue(code4) {
    continued++;
    stack.push([self2.currentConstruct, self2.containerState]);
    return documentContinued(code4);
  }
  function flowStart(code4) {
    if (code4 === null) {
      if (childFlow) {
        closeFlow();
      }
      exitContainers(0);
      effects.consume(code4);
      return;
    }
    childFlow = childFlow || self2.parser.flow(self2.now());
    effects.enter("chunkFlow", {
      _tokenizer: childFlow,
      contentType: "flow",
      previous: childToken
    });
    return flowContinue(code4);
  }
  function flowContinue(code4) {
    if (code4 === null) {
      writeToChild(effects.exit("chunkFlow"), true);
      exitContainers(0);
      effects.consume(code4);
      return;
    }
    if (markdownLineEnding(code4)) {
      effects.consume(code4);
      writeToChild(effects.exit("chunkFlow"));
      continued = 0;
      self2.interrupt = void 0;
      return start2;
    }
    effects.consume(code4);
    return flowContinue;
  }
  function writeToChild(token, endOfFile) {
    const stream = self2.sliceStream(token);
    if (endOfFile) {
      stream.push(null);
    }
    token.previous = childToken;
    if (childToken) {
      childToken.next = token;
    }
    childToken = token;
    childFlow.defineSkip(token.start);
    childFlow.write(stream);
    if (self2.parser.lazy[token.start.line]) {
      let index3 = childFlow.events.length;
      while (index3--) {
        if (
          // The token starts before the line ending…
          childFlow.events[index3][1].start.offset < lineStartOffset && // …and either is not ended yet…
          (!childFlow.events[index3][1].end || // …or ends after it.
          childFlow.events[index3][1].end.offset > lineStartOffset)
        ) {
          return;
        }
      }
      const indexBeforeExits = self2.events.length;
      let indexBeforeFlow = indexBeforeExits;
      let seen;
      let point4;
      while (indexBeforeFlow--) {
        if (self2.events[indexBeforeFlow][0] === "exit" && self2.events[indexBeforeFlow][1].type === "chunkFlow") {
          if (seen) {
            point4 = self2.events[indexBeforeFlow][1].end;
            break;
          }
          seen = true;
        }
      }
      exitContainers(continued);
      index3 = indexBeforeExits;
      while (index3 < self2.events.length) {
        self2.events[index3][1].end = {
          ...point4
        };
        index3++;
      }
      const editMap = new EditMap();
      editMap.add(indexBeforeFlow + 1, 0, self2.events.slice(indexBeforeExits));
      editMap.add(indexBeforeExits, index3 - indexBeforeExits, []);
      editMap.consume(self2.events);
    }
  }
  function exitContainers(size) {
    let index3 = stack.length;
    while (index3-- > size) {
      const entry = stack[index3];
      self2.containerState = entry[1];
      entry[0].exit.call(self2, effects);
    }
    stack.length = size;
  }
  function closeFlow() {
    childFlow.write([null]);
    childToken = void 0;
    childFlow = void 0;
    self2.containerState._closeFlow = void 0;
  }
}
function tokenizeContainer(effects, ok3, nok) {
  return factorySpace(effects, effects.attempt(this.parser.constructs.document, ok3, nok), "linePrefix", this.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4);
}

// node_modules/.pnpm/micromark-util-classify-character@2.0.1/node_modules/micromark-util-classify-character/index.js
function classifyCharacter(code4) {
  if (code4 === null || markdownLineEndingOrSpace(code4) || unicodeWhitespace(code4)) {
    return 1;
  }
  if (unicodePunctuation(code4)) {
    return 2;
  }
}

// node_modules/.pnpm/micromark-util-resolve-all@2.0.1/node_modules/micromark-util-resolve-all/index.js
function resolveAll(constructs2, events, context) {
  const called = [];
  let index3 = -1;
  while (++index3 < constructs2.length) {
    const resolve = constructs2[index3].resolveAll;
    if (resolve && !called.includes(resolve)) {
      events = resolve(events, context);
      called.push(resolve);
    }
  }
  return events;
}

// node_modules/.pnpm/micromark-core-commonmark@2.0.4/node_modules/micromark-core-commonmark/lib/attention.js
var attention = {
  name: "attention",
  resolveAll: resolveAllAttention,
  tokenize: tokenizeAttention
};
function resolveAllAttention(events, context) {
  let index3 = -1;
  let nextEvents;
  while (++index3 < events.length) {
    if (events[index3][0] === "enter" && events[index3][1].type === "attentionSequence" && events[index3][1]._close) {
      let open = index3;
      while (open--) {
        if (events[open][0] === "exit" && events[open][1].type === "attentionSequence" && events[open][1]._open && // If the markers are the same:
        context.sliceSerialize(events[open][1]).charCodeAt(0) === context.sliceSerialize(events[index3][1]).charCodeAt(0)) {
          if ((events[open][1]._close || events[index3][1]._open) && (events[index3][1].end.offset - events[index3][1].start.offset) % 3 && !((events[open][1].end.offset - events[open][1].start.offset + events[index3][1].end.offset - events[index3][1].start.offset) % 3)) {
            continue;
          }
          const use = events[open][1].end.offset - events[open][1].start.offset > 1 && events[index3][1].end.offset - events[index3][1].start.offset > 1 ? 2 : 1;
          const start2 = {
            ...events[open][1].end
          };
          const end = {
            ...events[index3][1].start
          };
          movePoint(start2, -use);
          movePoint(end, use);
          const openingSequence = {
            type: use > 1 ? "strongSequence" : "emphasisSequence",
            start: start2,
            end: {
              ...events[open][1].end
            }
          };
          const closingSequence = {
            type: use > 1 ? "strongSequence" : "emphasisSequence",
            start: {
              ...events[index3][1].start
            },
            end
          };
          const text7 = {
            type: use > 1 ? "strongText" : "emphasisText",
            start: {
              ...events[open][1].end
            },
            end: {
              ...events[index3][1].start
            }
          };
          const group = {
            type: use > 1 ? "strong" : "emphasis",
            start: {
              ...openingSequence.start
            },
            end: {
              ...closingSequence.end
            }
          };
          events[open][1].end = {
            ...openingSequence.start
          };
          events[index3][1].start = {
            ...closingSequence.end
          };
          nextEvents = [];
          if (events[open][1].end.offset - events[open][1].start.offset) {
            nextEvents = push(nextEvents, [["enter", events[open][1], context], ["exit", events[open][1], context]]);
          }
          nextEvents = push(nextEvents, [["enter", group, context], ["enter", openingSequence, context], ["exit", openingSequence, context], ["enter", text7, context]]);
          nextEvents = push(nextEvents, resolveAll(context.parser.constructs.insideSpan.null, events.slice(open + 1, index3), context));
          nextEvents = push(nextEvents, [["exit", text7, context], ["enter", closingSequence, context], ["exit", closingSequence, context], ["exit", group, context]]);
          let offset = 0;
          if (events[index3][1].end.offset - events[index3][1].start.offset) {
            offset = 2;
            nextEvents = push(nextEvents, [["enter", events[index3][1], context], ["exit", events[index3][1], context]]);
          }
          splice(events, open - 1, index3 - open + 3, nextEvents);
          index3 = open + nextEvents.length - offset - 2;
          break;
        }
      }
    }
  }
  index3 = -1;
  while (++index3 < events.length) {
    if (events[index3][1].type === "attentionSequence") {
      events[index3][1].type = "data";
    }
  }
  return events;
}
function tokenizeAttention(effects, ok3) {
  const attentionMarkers2 = this.parser.constructs.attentionMarkers.null;
  const previous3 = this.previous;
  const before = classifyCharacter(previous3);
  let marker2;
  return start2;
  function start2(code4) {
    marker2 = code4;
    effects.enter("attentionSequence");
    return inside(code4);
  }
  function inside(code4) {
    if (code4 === marker2) {
      effects.consume(code4);
      return inside;
    }
    const token = effects.exit("attentionSequence");
    const after = classifyCharacter(code4);
    const open = !after || after === 2 && before || attentionMarkers2.includes(code4) && code4 !== 42 && code4 !== 95;
    const close = !before || before === 2 && after || attentionMarkers2.includes(previous3) && previous3 !== 42 && previous3 !== 95;
    token._open = Boolean(marker2 === 42 ? open : open && (before || !close));
    token._close = Boolean(marker2 === 42 ? close : close && (after || !open));
    return ok3(code4);
  }
}
function movePoint(point4, offset) {
  point4.column += offset;
  point4.offset += offset;
  point4._bufferIndex += offset;
}

// node_modules/.pnpm/micromark-core-commonmark@2.0.4/node_modules/micromark-core-commonmark/lib/autolink.js
var autolink = {
  name: "autolink",
  tokenize: tokenizeAutolink
};
function tokenizeAutolink(effects, ok3, nok) {
  let size = 0;
  return start2;
  function start2(code4) {
    effects.enter("autolink");
    effects.enter("autolinkMarker");
    effects.consume(code4);
    effects.exit("autolinkMarker");
    effects.enter("autolinkProtocol");
    return open;
  }
  function open(code4) {
    if (asciiAlpha(code4)) {
      effects.consume(code4);
      return schemeOrEmailAtext;
    }
    if (code4 === 64) {
      return nok(code4);
    }
    return emailAtext(code4);
  }
  function schemeOrEmailAtext(code4) {
    if (code4 === 43 || code4 === 45 || code4 === 46 || asciiAlphanumeric(code4)) {
      size = 1;
      return schemeInsideOrEmailAtext(code4);
    }
    return emailAtext(code4);
  }
  function schemeInsideOrEmailAtext(code4) {
    if (code4 === 58) {
      effects.consume(code4);
      size = 0;
      return urlInside;
    }
    if ((code4 === 43 || code4 === 45 || code4 === 46 || asciiAlphanumeric(code4)) && size++ < 32) {
      effects.consume(code4);
      return schemeInsideOrEmailAtext;
    }
    size = 0;
    return emailAtext(code4);
  }
  function urlInside(code4) {
    if (code4 === 62) {
      effects.exit("autolinkProtocol");
      effects.enter("autolinkMarker");
      effects.consume(code4);
      effects.exit("autolinkMarker");
      effects.exit("autolink");
      return ok3;
    }
    if (code4 === null || code4 === 32 || code4 === 60 || asciiControl(code4)) {
      return nok(code4);
    }
    effects.consume(code4);
    return urlInside;
  }
  function emailAtext(code4) {
    if (code4 === 64) {
      effects.consume(code4);
      return emailAtSignOrDot;
    }
    if (asciiAtext(code4)) {
      effects.consume(code4);
      return emailAtext;
    }
    return nok(code4);
  }
  function emailAtSignOrDot(code4) {
    return asciiAlphanumeric(code4) ? emailLabel(code4) : nok(code4);
  }
  function emailLabel(code4) {
    if (code4 === 46) {
      effects.consume(code4);
      size = 0;
      return emailAtSignOrDot;
    }
    if (code4 === 62) {
      effects.exit("autolinkProtocol").type = "autolinkEmail";
      effects.enter("autolinkMarker");
      effects.consume(code4);
      effects.exit("autolinkMarker");
      effects.exit("autolink");
      return ok3;
    }
    return emailValue(code4);
  }
  function emailValue(code4) {
    if ((code4 === 45 || asciiAlphanumeric(code4)) && size++ < 63) {
      const next = code4 === 45 ? emailValue : emailLabel;
      effects.consume(code4);
      return next;
    }
    return nok(code4);
  }
}

// node_modules/.pnpm/micromark-core-commonmark@2.0.4/node_modules/micromark-core-commonmark/lib/blank-line.js
var blankLine = {
  partial: true,
  tokenize: tokenizeBlankLine
};
function tokenizeBlankLine(effects, ok3, nok) {
  return start2;
  function start2(code4) {
    return markdownSpace(code4) ? factorySpace(effects, after, "linePrefix")(code4) : after(code4);
  }
  function after(code4) {
    return code4 === null || markdownLineEnding(code4) ? ok3(code4) : nok(code4);
  }
}

// node_modules/.pnpm/micromark-core-commonmark@2.0.4/node_modules/micromark-core-commonmark/lib/block-quote.js
var blockQuote = {
  continuation: {
    tokenize: tokenizeBlockQuoteContinuation
  },
  exit,
  name: "blockQuote",
  tokenize: tokenizeBlockQuoteStart
};
function tokenizeBlockQuoteStart(effects, ok3, nok) {
  const self2 = this;
  return start2;
  function start2(code4) {
    if (code4 === 62) {
      const state = self2.containerState;
      if (!state.open) {
        effects.enter("blockQuote", {
          _container: true
        });
        state.open = true;
      }
      effects.enter("blockQuotePrefix");
      effects.enter("blockQuoteMarker");
      effects.consume(code4);
      effects.exit("blockQuoteMarker");
      return after;
    }
    return nok(code4);
  }
  function after(code4) {
    if (markdownSpace(code4)) {
      effects.enter("blockQuotePrefixWhitespace");
      effects.consume(code4);
      effects.exit("blockQuotePrefixWhitespace");
      effects.exit("blockQuotePrefix");
      return ok3;
    }
    effects.exit("blockQuotePrefix");
    return ok3(code4);
  }
}
function tokenizeBlockQuoteContinuation(effects, ok3, nok) {
  const self2 = this;
  return contStart;
  function contStart(code4) {
    if (markdownSpace(code4)) {
      return factorySpace(effects, contBefore, "linePrefix", self2.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(code4);
    }
    return contBefore(code4);
  }
  function contBefore(code4) {
    return effects.attempt(blockQuote, ok3, nok)(code4);
  }
}
function exit(effects) {
  effects.exit("blockQuote");
}

// node_modules/.pnpm/micromark-core-commonmark@2.0.4/node_modules/micromark-core-commonmark/lib/character-escape.js
var characterEscape = {
  name: "characterEscape",
  tokenize: tokenizeCharacterEscape
};
function tokenizeCharacterEscape(effects, ok3, nok) {
  return start2;
  function start2(code4) {
    effects.enter("characterEscape");
    effects.enter("escapeMarker");
    effects.consume(code4);
    effects.exit("escapeMarker");
    return inside;
  }
  function inside(code4) {
    if (asciiPunctuation(code4)) {
      effects.enter("characterEscapeValue");
      effects.consume(code4);
      effects.exit("characterEscapeValue");
      effects.exit("characterEscape");
      return ok3;
    }
    return nok(code4);
  }
}

// node_modules/.pnpm/micromark-core-commonmark@2.0.4/node_modules/micromark-core-commonmark/lib/character-reference.js
var characterReference = {
  name: "characterReference",
  tokenize: tokenizeCharacterReference
};
function tokenizeCharacterReference(effects, ok3, nok) {
  const self2 = this;
  let size = 0;
  let max;
  let test;
  return start2;
  function start2(code4) {
    effects.enter("characterReference");
    effects.enter("characterReferenceMarker");
    effects.consume(code4);
    effects.exit("characterReferenceMarker");
    return open;
  }
  function open(code4) {
    if (code4 === 35) {
      effects.enter("characterReferenceMarkerNumeric");
      effects.consume(code4);
      effects.exit("characterReferenceMarkerNumeric");
      return numeric;
    }
    effects.enter("characterReferenceValue");
    max = 31;
    test = asciiAlphanumeric;
    return value(code4);
  }
  function numeric(code4) {
    if (code4 === 88 || code4 === 120) {
      effects.enter("characterReferenceMarkerHexadecimal");
      effects.consume(code4);
      effects.exit("characterReferenceMarkerHexadecimal");
      effects.enter("characterReferenceValue");
      max = 6;
      test = asciiHexDigit;
      return value;
    }
    effects.enter("characterReferenceValue");
    max = 7;
    test = asciiDigit;
    return value(code4);
  }
  function value(code4) {
    if (code4 === 59 && size) {
      const token = effects.exit("characterReferenceValue");
      if (test === asciiAlphanumeric && !decodeNamedCharacterReference(self2.sliceSerialize(token))) {
        return nok(code4);
      }
      effects.enter("characterReferenceMarker");
      effects.consume(code4);
      effects.exit("characterReferenceMarker");
      effects.exit("characterReference");
      return ok3;
    }
    if (test(code4) && size++ < max) {
      effects.consume(code4);
      return value;
    }
    return nok(code4);
  }
}

// node_modules/.pnpm/micromark-core-commonmark@2.0.4/node_modules/micromark-core-commonmark/lib/partial-non-lazy-continuation.js
var nonLazyContinuation = {
  partial: true,
  tokenize: tokenizeNonLazyContinuation
};
function tokenizeNonLazyContinuation(effects, ok3, nok) {
  const self2 = this;
  return start2;
  function start2(code4) {
    if (code4 === null) {
      return nok(code4);
    }
    effects.enter("lineEnding");
    effects.consume(code4);
    effects.exit("lineEnding");
    return after;
  }
  function after(code4) {
    return self2.parser.lazy[self2.now().line] ? nok(code4) : ok3(code4);
  }
}

// node_modules/.pnpm/micromark-core-commonmark@2.0.4/node_modules/micromark-core-commonmark/lib/code-fenced.js
var codeFenced = {
  concrete: true,
  name: "codeFenced",
  tokenize: tokenizeCodeFenced
};
function tokenizeCodeFenced(effects, ok3, nok) {
  const self2 = this;
  const closeStart = {
    partial: true,
    tokenize: tokenizeCloseStart
  };
  let initialPrefix = 0;
  let sizeOpen = 0;
  let marker2;
  return start2;
  function start2(code4) {
    return beforeSequenceOpen(code4);
  }
  function beforeSequenceOpen(code4) {
    const tail = self2.events[self2.events.length - 1];
    initialPrefix = tail && tail[1].type === "linePrefix" ? tail[2].sliceSerialize(tail[1], true).length : 0;
    marker2 = code4;
    effects.enter("codeFenced");
    effects.enter("codeFencedFence");
    effects.enter("codeFencedFenceSequence");
    return sequenceOpen(code4);
  }
  function sequenceOpen(code4) {
    if (code4 === marker2) {
      sizeOpen++;
      effects.consume(code4);
      return sequenceOpen;
    }
    if (sizeOpen < 3) {
      return nok(code4);
    }
    effects.exit("codeFencedFenceSequence");
    return markdownSpace(code4) ? factorySpace(effects, infoBefore, "whitespace")(code4) : infoBefore(code4);
  }
  function infoBefore(code4) {
    if (code4 === null || markdownLineEnding(code4)) {
      effects.exit("codeFencedFence");
      return self2.interrupt ? ok3(code4) : effects.check(nonLazyContinuation, atNonLazyBreak, after)(code4);
    }
    effects.enter("codeFencedFenceInfo");
    effects.enter("chunkString", {
      contentType: "string"
    });
    return info(code4);
  }
  function info(code4) {
    if (code4 === null || markdownLineEnding(code4)) {
      effects.exit("chunkString");
      effects.exit("codeFencedFenceInfo");
      return infoBefore(code4);
    }
    if (markdownSpace(code4)) {
      effects.exit("chunkString");
      effects.exit("codeFencedFenceInfo");
      return factorySpace(effects, metaBefore, "whitespace")(code4);
    }
    if (code4 === 96 && code4 === marker2) {
      return nok(code4);
    }
    effects.consume(code4);
    return info;
  }
  function metaBefore(code4) {
    if (code4 === null || markdownLineEnding(code4)) {
      return infoBefore(code4);
    }
    effects.enter("codeFencedFenceMeta");
    effects.enter("chunkString", {
      contentType: "string"
    });
    return meta(code4);
  }
  function meta(code4) {
    if (code4 === null || markdownLineEnding(code4)) {
      effects.exit("chunkString");
      effects.exit("codeFencedFenceMeta");
      return infoBefore(code4);
    }
    if (code4 === 96 && code4 === marker2) {
      return nok(code4);
    }
    effects.consume(code4);
    return meta;
  }
  function atNonLazyBreak(code4) {
    return effects.attempt(closeStart, after, contentBefore)(code4);
  }
  function contentBefore(code4) {
    effects.enter("lineEnding");
    effects.consume(code4);
    effects.exit("lineEnding");
    return contentStart;
  }
  function contentStart(code4) {
    return initialPrefix > 0 && markdownSpace(code4) ? factorySpace(effects, beforeContentChunk, "linePrefix", initialPrefix + 1)(code4) : beforeContentChunk(code4);
  }
  function beforeContentChunk(code4) {
    if (code4 === null || markdownLineEnding(code4)) {
      return effects.check(nonLazyContinuation, atNonLazyBreak, after)(code4);
    }
    effects.enter("codeFlowValue");
    return contentChunk(code4);
  }
  function contentChunk(code4) {
    if (code4 === null || markdownLineEnding(code4)) {
      effects.exit("codeFlowValue");
      return beforeContentChunk(code4);
    }
    effects.consume(code4);
    return contentChunk;
  }
  function after(code4) {
    effects.exit("codeFenced");
    return ok3(code4);
  }
  function tokenizeCloseStart(effects2, ok4, nok2) {
    let size = 0;
    return startBefore;
    function startBefore(code4) {
      effects2.enter("lineEnding");
      effects2.consume(code4);
      effects2.exit("lineEnding");
      return start3;
    }
    function start3(code4) {
      effects2.enter("codeFencedFence");
      return markdownSpace(code4) ? factorySpace(effects2, beforeSequenceClose, "linePrefix", self2.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(code4) : beforeSequenceClose(code4);
    }
    function beforeSequenceClose(code4) {
      if (code4 === marker2) {
        effects2.enter("codeFencedFenceSequence");
        return sequenceClose(code4);
      }
      return nok2(code4);
    }
    function sequenceClose(code4) {
      if (code4 === marker2) {
        size++;
        effects2.consume(code4);
        return sequenceClose;
      }
      if (size >= sizeOpen) {
        effects2.exit("codeFencedFenceSequence");
        return markdownSpace(code4) ? factorySpace(effects2, sequenceCloseAfter, "whitespace")(code4) : sequenceCloseAfter(code4);
      }
      return nok2(code4);
    }
    function sequenceCloseAfter(code4) {
      if (code4 === null || markdownLineEnding(code4)) {
        effects2.exit("codeFencedFence");
        return ok4(code4);
      }
      return nok2(code4);
    }
  }
}

// node_modules/.pnpm/micromark-core-commonmark@2.0.4/node_modules/micromark-core-commonmark/lib/code-indented.js
var codeIndented = {
  name: "codeIndented",
  tokenize: tokenizeCodeIndented
};
var furtherStart = {
  partial: true,
  tokenize: tokenizeFurtherStart
};
function tokenizeCodeIndented(effects, ok3, nok) {
  return start2;
  function start2(code4) {
    effects.enter("codeIndented");
    return factorySpaceMinMax(effects, atBreak, nok, "linePrefix", 4, 4)(code4);
  }
  function atBreak(code4) {
    if (code4 === null) {
      return after(code4);
    }
    if (markdownLineEnding(code4)) {
      return effects.attempt(furtherStart, atBreak, after)(code4);
    }
    effects.enter("codeFlowValue");
    return inside(code4);
  }
  function inside(code4) {
    if (code4 === null || markdownLineEnding(code4)) {
      effects.exit("codeFlowValue");
      return atBreak(code4);
    }
    effects.consume(code4);
    return inside;
  }
  function after(code4) {
    effects.exit("codeIndented");
    return ok3(code4);
  }
}
function tokenizeFurtherStart(effects, ok3, nok) {
  const self2 = this;
  return furtherStart2;
  function furtherStart2(code4) {
    if (self2.parser.lazy[self2.now().line]) {
      return nok(code4);
    }
    if (markdownLineEnding(code4)) {
      effects.enter("lineEnding");
      effects.consume(code4);
      effects.exit("lineEnding");
      return furtherStart2;
    }
    return factorySpaceMinMax(effects, ok3, onNotEnoughPrefix, "linePrefix", 4, 4)(code4);
  }
  function onNotEnoughPrefix(code4) {
    return markdownLineEnding(code4) ? furtherStart2(code4) : nok(code4);
  }
}

// node_modules/.pnpm/micromark-core-commonmark@2.0.4/node_modules/micromark-core-commonmark/lib/code-text.js
var codeText = {
  name: "codeText",
  previous,
  resolve: resolveCodeText,
  tokenize: tokenizeCodeText
};
function resolveCodeText(events) {
  let tailExitIndex = events.length - 4;
  let headEnterIndex = 3;
  let index3;
  let enter;
  if ((events[headEnterIndex][1].type === "lineEnding" || events[headEnterIndex][1].type === "space") && (events[tailExitIndex][1].type === "lineEnding" || events[tailExitIndex][1].type === "space")) {
    index3 = headEnterIndex;
    while (++index3 < tailExitIndex) {
      if (events[index3][1].type === "codeTextData") {
        events[headEnterIndex][1].type = "codeTextPadding";
        events[tailExitIndex][1].type = "codeTextPadding";
        headEnterIndex += 2;
        tailExitIndex -= 2;
        break;
      }
    }
  }
  index3 = headEnterIndex - 1;
  tailExitIndex++;
  while (++index3 <= tailExitIndex) {
    if (enter === void 0) {
      if (index3 !== tailExitIndex && events[index3][1].type !== "lineEnding") {
        enter = index3;
      }
    } else if (index3 === tailExitIndex || events[index3][1].type === "lineEnding") {
      events[enter][1].type = "codeTextData";
      if (index3 !== enter + 2) {
        events[enter][1].end = events[index3 - 1][1].end;
        events.splice(enter + 2, index3 - enter - 2);
        tailExitIndex -= index3 - enter - 2;
        index3 = enter + 2;
      }
      enter = void 0;
    }
  }
  return events;
}
function previous(code4) {
  return code4 !== 96 || this.events[this.events.length - 1][1].type === "characterEscape";
}
function tokenizeCodeText(effects, ok3, nok) {
  const self2 = this;
  let sizeOpen = 0;
  let size;
  let token;
  return start2;
  function start2(code4) {
    effects.enter("codeText");
    effects.enter("codeTextSequence");
    return sequenceOpen(code4);
  }
  function sequenceOpen(code4) {
    if (code4 === 96) {
      effects.consume(code4);
      sizeOpen++;
      return sequenceOpen;
    }
    effects.exit("codeTextSequence");
    return between(code4);
  }
  function between(code4) {
    if (code4 === null) {
      return nok(code4);
    }
    if (code4 === 32) {
      effects.enter("space");
      effects.consume(code4);
      effects.exit("space");
      return between;
    }
    if (code4 === 96) {
      token = effects.enter("codeTextSequence");
      size = 0;
      return sequenceClose(code4);
    }
    if (markdownLineEnding(code4)) {
      effects.enter("lineEnding");
      effects.consume(code4);
      effects.exit("lineEnding");
      return between;
    }
    effects.enter("codeTextData");
    return data(code4);
  }
  function data(code4) {
    if (code4 === null || code4 === 32 || code4 === 96 || markdownLineEnding(code4)) {
      effects.exit("codeTextData");
      return between(code4);
    }
    effects.consume(code4);
    return data;
  }
  function sequenceClose(code4) {
    if (code4 === 96) {
      effects.consume(code4);
      size++;
      return sequenceClose;
    }
    if (size === sizeOpen) {
      effects.exit("codeTextSequence");
      effects.exit("codeText");
      return ok3(code4);
    }
    token.type = "codeTextData";
    return data(code4);
  }
}

// node_modules/.pnpm/micromark-util-subtokenize@2.1.0/node_modules/micromark-util-subtokenize/lib/splice-buffer.js
var SpliceBuffer = class {
  /**
   * @param {ReadonlyArray<T> | null | undefined} [initial]
   *   Initial items (optional).
   * @returns
   *   Splice buffer.
   */
  constructor(initial) {
    this.left = initial ? [...initial] : [];
    this.right = [];
  }
  /**
   * Array access;
   * does not move the cursor.
   *
   * @param {number} index
   *   Index.
   * @return {T}
   *   Item.
   */
  get(index3) {
    if (index3 < 0 || index3 >= this.left.length + this.right.length) {
      throw new RangeError("Cannot access index `" + index3 + "` in a splice buffer of size `" + (this.left.length + this.right.length) + "`");
    }
    if (index3 < this.left.length) return this.left[index3];
    return this.right[this.right.length - index3 + this.left.length - 1];
  }
  /**
   * The length of the splice buffer, one greater than the largest index in the
   * array.
   */
  get length() {
    return this.left.length + this.right.length;
  }
  /**
   * Remove and return `list[0]`;
   * moves the cursor to `0`.
   *
   * @returns {T | undefined}
   *   Item, optional.
   */
  shift() {
    this.setCursor(0);
    return this.right.pop();
  }
  /**
   * Slice the buffer to get an array;
   * does not move the cursor.
   *
   * @param {number} start
   *   Start.
   * @param {number | null | undefined} [end]
   *   End (optional).
   * @returns {Array<T>}
   *   Array of items.
   */
  slice(start2, end) {
    const stop = end === null || end === void 0 ? Number.POSITIVE_INFINITY : end;
    if (stop < this.left.length) {
      return this.left.slice(start2, stop);
    }
    if (start2 > this.left.length) {
      return this.right.slice(this.right.length - stop + this.left.length, this.right.length - start2 + this.left.length).reverse();
    }
    return this.left.slice(start2).concat(this.right.slice(this.right.length - stop + this.left.length).reverse());
  }
  /**
   * Mimics the behavior of Array.prototype.splice() except for the change of
   * interface necessary to avoid segfaults when patching in very large arrays.
   *
   * This operation moves cursor is moved to `start` and results in the cursor
   * placed after any inserted items.
   *
   * @param {number} start
   *   Start;
   *   zero-based index at which to start changing the array;
   *   negative numbers count backwards from the end of the array and values
   *   that are out-of bounds are clamped to the appropriate end of the array.
   * @param {number | null | undefined} [deleteCount=0]
   *   Delete count (default: `0`);
   *   maximum number of elements to delete, starting from start.
   * @param {Array<T> | null | undefined} [items=[]]
   *   Items to include in place of the deleted items (default: `[]`).
   * @return {Array<T>}
   *   Any removed items.
   */
  splice(start2, deleteCount, items) {
    const count = deleteCount || 0;
    this.setCursor(Math.trunc(start2));
    const removed = this.right.splice(this.right.length - count, Number.POSITIVE_INFINITY);
    if (items) chunkedPush(this.left, items);
    return removed.reverse();
  }
  /**
   * Remove and return the highest-numbered item in the array, so
   * `list[list.length - 1]`;
   * Moves the cursor to `length`.
   *
   * @returns {T | undefined}
   *   Item, optional.
   */
  pop() {
    this.setCursor(Number.POSITIVE_INFINITY);
    return this.left.pop();
  }
  /**
   * Inserts a single item to the high-numbered side of the array;
   * moves the cursor to `length`.
   *
   * @param {T} item
   *   Item.
   * @returns {undefined}
   *   Nothing.
   */
  push(item) {
    this.setCursor(Number.POSITIVE_INFINITY);
    this.left.push(item);
  }
  /**
   * Inserts many items to the high-numbered side of the array.
   * Moves the cursor to `length`.
   *
   * @param {Array<T>} items
   *   Items.
   * @returns {undefined}
   *   Nothing.
   */
  pushMany(items) {
    this.setCursor(Number.POSITIVE_INFINITY);
    chunkedPush(this.left, items);
  }
  /**
   * Inserts a single item to the low-numbered side of the array;
   * Moves the cursor to `0`.
   *
   * @param {T} item
   *   Item.
   * @returns {undefined}
   *   Nothing.
   */
  unshift(item) {
    this.setCursor(0);
    this.right.push(item);
  }
  /**
   * Inserts many items to the low-numbered side of the array;
   * moves the cursor to `0`.
   *
   * @param {Array<T>} items
   *   Items.
   * @returns {undefined}
   *   Nothing.
   */
  unshiftMany(items) {
    this.setCursor(0);
    chunkedPush(this.right, items.reverse());
  }
  /**
   * Move the cursor to a specific position in the array. Requires
   * time proportional to the distance moved.
   *
   * If `n < 0`, the cursor will end up at the beginning.
   * If `n > length`, the cursor will end up at the end.
   *
   * @param {number} n
   *   Position.
   * @return {undefined}
   *   Nothing.
   */
  setCursor(n) {
    if (n === this.left.length || n > this.left.length && this.right.length === 0 || n < 0 && this.left.length === 0) return;
    if (n < this.left.length) {
      const removed = this.left.splice(n, Number.POSITIVE_INFINITY);
      chunkedPush(this.right, removed.reverse());
    } else {
      const removed = this.right.splice(this.left.length + this.right.length - n, Number.POSITIVE_INFINITY);
      chunkedPush(this.left, removed.reverse());
    }
  }
};
function chunkedPush(list4, right) {
  let chunkStart = 0;
  if (right.length < 1e4) {
    list4.push(...right);
  } else {
    while (chunkStart < right.length) {
      list4.push(...right.slice(chunkStart, chunkStart + 1e4));
      chunkStart += 1e4;
    }
  }
}

// node_modules/.pnpm/micromark-util-subtokenize@2.1.0/node_modules/micromark-util-subtokenize/index.js
function subtokenize(eventsArray) {
  const jumps = {};
  let index3 = -1;
  let event;
  let lineIndex;
  let otherIndex;
  let otherEvent;
  let parameters;
  let subevents;
  let more;
  const events = new SpliceBuffer(eventsArray);
  while (++index3 < events.length) {
    while (index3 in jumps) {
      index3 = jumps[index3];
    }
    event = events.get(index3);
    if (index3 && event[1].type === "chunkFlow" && events.get(index3 - 1)[1].type === "listItemPrefix") {
      subevents = event[1]._tokenizer.events;
      otherIndex = 0;
      if (otherIndex < subevents.length && subevents[otherIndex][1].type === "lineEndingBlank") {
        otherIndex += 2;
      }
      if (otherIndex < subevents.length && subevents[otherIndex][1].type === "content") {
        while (++otherIndex < subevents.length) {
          if (subevents[otherIndex][1].type === "content") {
            break;
          }
          if (subevents[otherIndex][1].type === "chunkText") {
            subevents[otherIndex][1]._isInFirstContentOfListItem = true;
            otherIndex++;
          }
        }
      }
    }
    if (event[0] === "enter") {
      if (event[1].contentType) {
        Object.assign(jumps, subcontent(events, index3));
        index3 = jumps[index3];
        more = true;
      }
    } else if (event[1]._container) {
      otherIndex = index3;
      lineIndex = void 0;
      while (otherIndex--) {
        otherEvent = events.get(otherIndex);
        if (otherEvent[1].type === "lineEnding" || otherEvent[1].type === "lineEndingBlank") {
          if (otherEvent[0] === "enter") {
            if (lineIndex) {
              events.get(lineIndex)[1].type = "lineEndingBlank";
            }
            otherEvent[1].type = "lineEnding";
            lineIndex = otherIndex;
          }
        } else if (otherEvent[1].type === "linePrefix" || otherEvent[1].type === "listItemIndent") {
        } else {
          break;
        }
      }
      if (lineIndex) {
        event[1].end = {
          ...events.get(lineIndex)[1].start
        };
        parameters = events.slice(lineIndex, index3);
        parameters.unshift(event);
        events.splice(lineIndex, index3 - lineIndex + 1, parameters);
      }
    }
  }
  splice(eventsArray, 0, Number.POSITIVE_INFINITY, events.slice(0));
  return !more;
}
function subcontent(events, eventIndex) {
  const token = events.get(eventIndex)[1];
  const context = events.get(eventIndex)[2];
  let startPosition = eventIndex - 1;
  const startPositions = [];
  let tokenizer = token._tokenizer;
  if (!tokenizer) {
    tokenizer = context.parser[token.contentType](token.start);
    if (token._contentTypeTextTrailing) {
      tokenizer._contentTypeTextTrailing = true;
    }
  }
  const childEvents = tokenizer.events;
  const jumps = [];
  const gaps = {};
  let stream;
  let previous3;
  let index3 = -1;
  let current = token;
  let adjust = 0;
  let start2 = 0;
  const breaks = [start2];
  while (current) {
    while (events.get(++startPosition)[1] !== current) {
    }
    startPositions.push(startPosition);
    if (!current._tokenizer) {
      stream = context.sliceStream(current);
      if (!current.next) {
        stream.push(null);
      }
      if (previous3) {
        tokenizer.defineSkip(current.start);
      }
      if (current._isInFirstContentOfListItem) {
        tokenizer._gfmTasklistFirstContentOfListItem = true;
      }
      tokenizer.write(stream);
      if (current._isInFirstContentOfListItem) {
        tokenizer._gfmTasklistFirstContentOfListItem = void 0;
      }
    }
    previous3 = current;
    current = current.next;
  }
  current = token;
  while (++index3 < childEvents.length) {
    if (
      // Find a void token that includes a break.
      childEvents[index3][0] === "exit" && childEvents[index3 - 1][0] === "enter" && childEvents[index3][1].type === childEvents[index3 - 1][1].type && childEvents[index3][1].start.line !== childEvents[index3][1].end.line
    ) {
      start2 = index3 + 1;
      breaks.push(start2);
      current._tokenizer = void 0;
      current.previous = void 0;
      current = current.next;
    }
  }
  tokenizer.events = [];
  if (current) {
    current._tokenizer = void 0;
    current.previous = void 0;
  } else {
    breaks.pop();
  }
  index3 = breaks.length;
  while (index3--) {
    const slice = childEvents.slice(breaks[index3], breaks[index3 + 1]);
    const start3 = startPositions.pop();
    jumps.push([start3, start3 + slice.length - 1]);
    events.splice(start3, 2, slice);
  }
  jumps.reverse();
  index3 = -1;
  while (++index3 < jumps.length) {
    gaps[adjust + jumps[index3][0]] = adjust + jumps[index3][1];
    adjust += jumps[index3][1] - jumps[index3][0] - 1;
  }
  return gaps;
}

// node_modules/.pnpm/micromark-core-commonmark@2.0.4/node_modules/micromark-core-commonmark/lib/content.js
var content2 = {
  resolve: resolveContent,
  tokenize: tokenizeContent
};
var continuationConstruct = {
  partial: true,
  tokenize: tokenizeContinuation
};
function resolveContent(events) {
  subtokenize(events);
  return events;
}
function tokenizeContent(effects, ok3) {
  let previous3;
  return chunkStart;
  function chunkStart(code4) {
    effects.enter("content");
    previous3 = effects.enter("chunkContent", {
      contentType: "content"
    });
    return chunkInside(code4);
  }
  function chunkInside(code4) {
    if (code4 === null) {
      return contentEnd(code4);
    }
    if (markdownLineEnding(code4)) {
      return effects.check(continuationConstruct, contentContinue, contentEnd)(code4);
    }
    effects.consume(code4);
    return chunkInside;
  }
  function contentEnd(code4) {
    effects.exit("chunkContent");
    effects.exit("content");
    return ok3(code4);
  }
  function contentContinue(code4) {
    effects.consume(code4);
    effects.exit("chunkContent");
    previous3.next = effects.enter("chunkContent", {
      contentType: "content",
      previous: previous3
    });
    previous3 = previous3.next;
    return chunkInside;
  }
}
function tokenizeContinuation(effects, ok3, nok) {
  const self2 = this;
  return startLookahead;
  function startLookahead(code4) {
    effects.exit("chunkContent");
    effects.enter("lineEnding");
    effects.consume(code4);
    effects.exit("lineEnding");
    return factorySpace(effects, prefixed, "linePrefix");
  }
  function prefixed(code4) {
    if (code4 === null || markdownLineEnding(code4)) {
      return nok(code4);
    }
    const tail = self2.events[self2.events.length - 1];
    if (!self2.parser.constructs.disable.null.includes("codeIndented") && tail && tail[1].type === "linePrefix" && tail[2].sliceSerialize(tail[1], true).length >= 4) {
      return ok3(code4);
    }
    return effects.interrupt(self2.parser.constructs.flow, nok, ok3)(code4);
  }
}

// node_modules/.pnpm/micromark-factory-destination@2.0.1/node_modules/micromark-factory-destination/index.js
function factoryDestination(effects, ok3, nok, type, literalType, literalMarkerType, rawType, stringType, max) {
  const limit = max || Number.POSITIVE_INFINITY;
  let balance = 0;
  return start2;
  function start2(code4) {
    if (code4 === 60) {
      effects.enter(type);
      effects.enter(literalType);
      effects.enter(literalMarkerType);
      effects.consume(code4);
      effects.exit(literalMarkerType);
      return enclosedBefore;
    }
    if (code4 === null || code4 === 32 || code4 === 41 || asciiControl(code4)) {
      return nok(code4);
    }
    effects.enter(type);
    effects.enter(rawType);
    effects.enter(stringType);
    effects.enter("chunkString", {
      contentType: "string"
    });
    return raw(code4);
  }
  function enclosedBefore(code4) {
    if (code4 === 62) {
      effects.enter(literalMarkerType);
      effects.consume(code4);
      effects.exit(literalMarkerType);
      effects.exit(literalType);
      effects.exit(type);
      return ok3;
    }
    effects.enter(stringType);
    effects.enter("chunkString", {
      contentType: "string"
    });
    return enclosed(code4);
  }
  function enclosed(code4) {
    if (code4 === 62) {
      effects.exit("chunkString");
      effects.exit(stringType);
      return enclosedBefore(code4);
    }
    if (code4 === null || code4 === 60 || markdownLineEnding(code4)) {
      return nok(code4);
    }
    effects.consume(code4);
    return code4 === 92 ? enclosedEscape : enclosed;
  }
  function enclosedEscape(code4) {
    if (code4 === 60 || code4 === 62 || code4 === 92) {
      effects.consume(code4);
      return enclosed;
    }
    return enclosed(code4);
  }
  function raw(code4) {
    if (!balance && (code4 === null || code4 === 41 || markdownLineEndingOrSpace(code4))) {
      effects.exit("chunkString");
      effects.exit(stringType);
      effects.exit(rawType);
      effects.exit(type);
      return ok3(code4);
    }
    if (balance < limit && code4 === 40) {
      effects.consume(code4);
      balance++;
      return raw;
    }
    if (code4 === 41) {
      effects.consume(code4);
      balance--;
      return raw;
    }
    if (code4 === null || code4 === 32 || code4 === 40 || asciiControl(code4)) {
      return nok(code4);
    }
    effects.consume(code4);
    return code4 === 92 ? rawEscape : raw;
  }
  function rawEscape(code4) {
    if (code4 === 40 || code4 === 41 || code4 === 92) {
      effects.consume(code4);
      return raw;
    }
    return raw(code4);
  }
}

// node_modules/.pnpm/micromark-factory-label@2.0.1/node_modules/micromark-factory-label/index.js
function factoryLabel(effects, ok3, nok, type, markerType, stringType) {
  const self2 = this;
  let size = 0;
  let seen;
  return start2;
  function start2(code4) {
    effects.enter(type);
    effects.enter(markerType);
    effects.consume(code4);
    effects.exit(markerType);
    effects.enter(stringType);
    return atBreak;
  }
  function atBreak(code4) {
    if (size > 999 || code4 === null || code4 === 91 || code4 === 93 && !seen || // To do: remove in the future once we’ve switched from
    // `micromark-extension-footnote` to `micromark-extension-gfm-footnote`,
    // which doesn’t need this.
    // Hidden footnotes hook.
    /* c8 ignore next 3 */
    code4 === 94 && !size && "_hiddenFootnoteSupport" in self2.parser.constructs) {
      return nok(code4);
    }
    if (code4 === 93) {
      effects.exit(stringType);
      effects.enter(markerType);
      effects.consume(code4);
      effects.exit(markerType);
      effects.exit(type);
      return ok3;
    }
    if (markdownLineEnding(code4)) {
      effects.enter("lineEnding");
      effects.consume(code4);
      effects.exit("lineEnding");
      return atBreak;
    }
    effects.enter("chunkString", {
      contentType: "string"
    });
    return labelInside(code4);
  }
  function labelInside(code4) {
    if (code4 === null || code4 === 91 || code4 === 93 || markdownLineEnding(code4) || size++ > 999) {
      effects.exit("chunkString");
      return atBreak(code4);
    }
    effects.consume(code4);
    if (!seen) seen = !markdownSpace(code4);
    return code4 === 92 ? labelEscape : labelInside;
  }
  function labelEscape(code4) {
    if (code4 === 91 || code4 === 92 || code4 === 93) {
      effects.consume(code4);
      size++;
      return labelInside;
    }
    return labelInside(code4);
  }
}

// node_modules/.pnpm/micromark-factory-title@2.0.1/node_modules/micromark-factory-title/index.js
function factoryTitle(effects, ok3, nok, type, markerType, stringType) {
  let marker2;
  return start2;
  function start2(code4) {
    if (code4 === 34 || code4 === 39 || code4 === 40) {
      effects.enter(type);
      effects.enter(markerType);
      effects.consume(code4);
      effects.exit(markerType);
      marker2 = code4 === 40 ? 41 : code4;
      return begin;
    }
    return nok(code4);
  }
  function begin(code4) {
    if (code4 === marker2) {
      effects.enter(markerType);
      effects.consume(code4);
      effects.exit(markerType);
      effects.exit(type);
      return ok3;
    }
    effects.enter(stringType);
    return atBreak(code4);
  }
  function atBreak(code4) {
    if (code4 === marker2) {
      effects.exit(stringType);
      return begin(marker2);
    }
    if (code4 === null) {
      return nok(code4);
    }
    if (markdownLineEnding(code4)) {
      effects.enter("lineEnding");
      effects.consume(code4);
      effects.exit("lineEnding");
      return factorySpace(effects, atBreak, "linePrefix");
    }
    effects.enter("chunkString", {
      contentType: "string"
    });
    return inside(code4);
  }
  function inside(code4) {
    if (code4 === marker2 || code4 === null || markdownLineEnding(code4)) {
      effects.exit("chunkString");
      return atBreak(code4);
    }
    effects.consume(code4);
    return code4 === 92 ? escape : inside;
  }
  function escape(code4) {
    if (code4 === marker2 || code4 === 92) {
      effects.consume(code4);
      return inside;
    }
    return inside(code4);
  }
}

// node_modules/.pnpm/micromark-factory-whitespace@2.0.1/node_modules/micromark-factory-whitespace/index.js
function factoryWhitespace(effects, ok3) {
  let seen;
  return start2;
  function start2(code4) {
    if (markdownLineEnding(code4)) {
      effects.enter("lineEnding");
      effects.consume(code4);
      effects.exit("lineEnding");
      seen = true;
      return start2;
    }
    if (markdownSpace(code4)) {
      return factorySpace(effects, start2, seen ? "linePrefix" : "lineSuffix")(code4);
    }
    return ok3(code4);
  }
}

// node_modules/.pnpm/micromark-core-commonmark@2.0.4/node_modules/micromark-core-commonmark/lib/definition.js
var definition = {
  name: "definition",
  tokenize: tokenizeDefinition
};
var titleBefore = {
  partial: true,
  tokenize: tokenizeTitleBefore
};
function tokenizeDefinition(effects, ok3, nok) {
  const self2 = this;
  let identifier;
  return start2;
  function start2(code4) {
    effects.enter("definition");
    return before(code4);
  }
  function before(code4) {
    return factoryLabel.call(
      self2,
      effects,
      labelAfter,
      // Note: we don’t need to reset the way `markdown-rs` does.
      nok,
      "definitionLabel",
      "definitionLabelMarker",
      "definitionLabelString"
    )(code4);
  }
  function labelAfter(code4) {
    identifier = normalizeIdentifier(self2.sliceSerialize(self2.events[self2.events.length - 1][1]).slice(1, -1));
    if (code4 === 58) {
      effects.enter("definitionMarker");
      effects.consume(code4);
      effects.exit("definitionMarker");
      return markerAfter;
    }
    return nok(code4);
  }
  function markerAfter(code4) {
    return markdownLineEndingOrSpace(code4) ? factoryWhitespace(effects, destinationBefore)(code4) : destinationBefore(code4);
  }
  function destinationBefore(code4) {
    return factoryDestination(
      effects,
      destinationAfter,
      // Note: we don’t need to reset the way `markdown-rs` does.
      nok,
      "definitionDestination",
      "definitionDestinationLiteral",
      "definitionDestinationLiteralMarker",
      "definitionDestinationRaw",
      "definitionDestinationString"
    )(code4);
  }
  function destinationAfter(code4) {
    return effects.attempt(titleBefore, after, after)(code4);
  }
  function after(code4) {
    return markdownSpace(code4) ? factorySpace(effects, afterWhitespace, "whitespace")(code4) : afterWhitespace(code4);
  }
  function afterWhitespace(code4) {
    if (code4 === null || markdownLineEnding(code4)) {
      effects.exit("definition");
      self2.parser.defined.push(identifier);
      return ok3(code4);
    }
    return nok(code4);
  }
}
function tokenizeTitleBefore(effects, ok3, nok) {
  return titleBefore2;
  function titleBefore2(code4) {
    return markdownLineEndingOrSpace(code4) ? factoryWhitespace(effects, beforeMarker)(code4) : nok(code4);
  }
  function beforeMarker(code4) {
    return factoryTitle(effects, titleAfter, nok, "definitionTitle", "definitionTitleMarker", "definitionTitleString")(code4);
  }
  function titleAfter(code4) {
    return markdownSpace(code4) ? factorySpace(effects, titleAfterOptionalWhitespace, "whitespace")(code4) : titleAfterOptionalWhitespace(code4);
  }
  function titleAfterOptionalWhitespace(code4) {
    return code4 === null || markdownLineEnding(code4) ? ok3(code4) : nok(code4);
  }
}

// node_modules/.pnpm/micromark-core-commonmark@2.0.4/node_modules/micromark-core-commonmark/lib/hard-break-escape.js
var hardBreakEscape = {
  name: "hardBreakEscape",
  tokenize: tokenizeHardBreakEscape
};
function tokenizeHardBreakEscape(effects, ok3, nok) {
  return start2;
  function start2(code4) {
    effects.enter("hardBreakEscape");
    effects.consume(code4);
    return after;
  }
  function after(code4) {
    if (markdownLineEnding(code4)) {
      effects.exit("hardBreakEscape");
      return ok3(code4);
    }
    return nok(code4);
  }
}

// node_modules/.pnpm/micromark-core-commonmark@2.0.4/node_modules/micromark-core-commonmark/lib/heading-atx.js
var headingAtx = {
  name: "headingAtx",
  resolve: resolveHeadingAtx,
  tokenize: tokenizeHeadingAtx
};
function resolveHeadingAtx(events, context) {
  let contentEnd = events.length - 2;
  let contentStart = 3;
  if (events[contentStart][1].type === "whitespace") {
    contentStart += 2;
  }
  if (contentEnd - 2 > contentStart && events[contentEnd][1].type === "whitespace") {
    contentEnd -= 2;
  }
  if (events[contentEnd][1].type === "atxHeadingSequence" && (contentStart === contentEnd - 1 || contentEnd - 4 > contentStart && events[contentEnd - 2][1].type === "whitespace")) {
    contentEnd -= contentStart + 1 === contentEnd ? 2 : 4;
  }
  if (contentEnd > contentStart) {
    const content3 = {
      type: "atxHeadingText",
      start: events[contentStart][1].start,
      end: events[contentEnd][1].end
    };
    const text7 = {
      type: "chunkText",
      start: events[contentStart][1].start,
      end: events[contentEnd][1].end,
      contentType: "text"
    };
    splice(events, contentStart, contentEnd - contentStart + 1, [["enter", content3, context], ["enter", text7, context], ["exit", text7, context], ["exit", content3, context]]);
  }
  return events;
}
function tokenizeHeadingAtx(effects, ok3, nok) {
  let size = 0;
  return start2;
  function start2(code4) {
    effects.enter("atxHeading");
    return before(code4);
  }
  function before(code4) {
    effects.enter("atxHeadingSequence");
    return sequenceOpen(code4);
  }
  function sequenceOpen(code4) {
    if (code4 === 35 && size++ < 6) {
      effects.consume(code4);
      return sequenceOpen;
    }
    if (code4 === null || markdownLineEndingOrSpace(code4)) {
      effects.exit("atxHeadingSequence");
      return atBreak(code4);
    }
    return nok(code4);
  }
  function atBreak(code4) {
    if (code4 === 35) {
      effects.enter("atxHeadingSequence");
      return sequenceFurther(code4);
    }
    if (code4 === null || markdownLineEnding(code4)) {
      effects.exit("atxHeading");
      return ok3(code4);
    }
    if (markdownSpace(code4)) {
      return factorySpace(effects, atBreak, "whitespace")(code4);
    }
    effects.enter("atxHeadingText");
    return data(code4);
  }
  function sequenceFurther(code4) {
    if (code4 === 35) {
      effects.consume(code4);
      return sequenceFurther;
    }
    effects.exit("atxHeadingSequence");
    return atBreak(code4);
  }
  function data(code4) {
    if (code4 === null || code4 === 35 || markdownLineEndingOrSpace(code4)) {
      effects.exit("atxHeadingText");
      return atBreak(code4);
    }
    effects.consume(code4);
    return data;
  }
}

// node_modules/.pnpm/micromark-util-html-tag-name@2.0.1/node_modules/micromark-util-html-tag-name/index.js
var htmlBlockNames = [
  "address",
  "article",
  "aside",
  "base",
  "basefont",
  "blockquote",
  "body",
  "caption",
  "center",
  "col",
  "colgroup",
  "dd",
  "details",
  "dialog",
  "dir",
  "div",
  "dl",
  "dt",
  "fieldset",
  "figcaption",
  "figure",
  "footer",
  "form",
  "frame",
  "frameset",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "head",
  "header",
  "hr",
  "html",
  "iframe",
  "legend",
  "li",
  "link",
  "main",
  "menu",
  "menuitem",
  "nav",
  "noframes",
  "ol",
  "optgroup",
  "option",
  "p",
  "param",
  "search",
  "section",
  "summary",
  "table",
  "tbody",
  "td",
  "tfoot",
  "th",
  "thead",
  "title",
  "tr",
  "track",
  "ul"
];
var htmlRawNames = ["pre", "script", "style", "textarea"];

// node_modules/.pnpm/micromark-core-commonmark@2.0.4/node_modules/micromark-core-commonmark/lib/html-flow.js
var htmlFlow = {
  concrete: true,
  name: "htmlFlow",
  resolveTo: resolveToHtmlFlow,
  tokenize: tokenizeHtmlFlow
};
var blankLineBefore = {
  partial: true,
  tokenize: tokenizeBlankLineBefore
};
function resolveToHtmlFlow(events) {
  let index3 = events.length;
  while (index3--) {
    if (events[index3][0] === "enter" && events[index3][1].type === "htmlFlow") {
      break;
    }
  }
  if (index3 > 1 && events[index3 - 2][1].type === "linePrefix") {
    events[index3][1].start = events[index3 - 2][1].start;
    events[index3 + 1][1].start = events[index3 - 2][1].start;
    events.splice(index3 - 2, 2);
  }
  return events;
}
function tokenizeHtmlFlow(effects, ok3, nok) {
  const self2 = this;
  let marker2;
  let closingTag;
  let buffer;
  let index3;
  let markerB;
  return start2;
  function start2(code4) {
    return before(code4);
  }
  function before(code4) {
    effects.enter("htmlFlow");
    effects.enter("htmlFlowData");
    effects.consume(code4);
    return open;
  }
  function open(code4) {
    if (code4 === 33) {
      effects.consume(code4);
      return declarationOpen;
    }
    if (code4 === 47) {
      effects.consume(code4);
      closingTag = true;
      return tagCloseStart;
    }
    if (code4 === 63) {
      effects.consume(code4);
      marker2 = 3;
      return self2.interrupt ? ok3 : continuationDeclarationInside;
    }
    if (asciiAlpha(code4)) {
      effects.consume(code4);
      buffer = String.fromCharCode(code4);
      return tagName;
    }
    return nok(code4);
  }
  function declarationOpen(code4) {
    if (code4 === 45) {
      effects.consume(code4);
      marker2 = 2;
      return commentOpenInside;
    }
    if (code4 === 91) {
      effects.consume(code4);
      marker2 = 5;
      index3 = 0;
      return cdataOpenInside;
    }
    if (asciiAlpha(code4)) {
      effects.consume(code4);
      marker2 = 4;
      return self2.interrupt ? ok3 : continuationDeclarationInside;
    }
    return nok(code4);
  }
  function commentOpenInside(code4) {
    if (code4 === 45) {
      effects.consume(code4);
      return self2.interrupt ? ok3 : continuationDeclarationInside;
    }
    return nok(code4);
  }
  function cdataOpenInside(code4) {
    const value = "CDATA[";
    if (code4 === value.charCodeAt(index3++)) {
      effects.consume(code4);
      if (index3 === value.length) {
        return self2.interrupt ? ok3 : continuation;
      }
      return cdataOpenInside;
    }
    return nok(code4);
  }
  function tagCloseStart(code4) {
    if (asciiAlpha(code4)) {
      effects.consume(code4);
      buffer = String.fromCharCode(code4);
      return tagName;
    }
    return nok(code4);
  }
  function tagName(code4) {
    if (code4 === null || code4 === 47 || code4 === 62 || markdownLineEndingOrSpace(code4)) {
      const slash = code4 === 47;
      const name2 = buffer.toLowerCase();
      if (!slash && !closingTag && htmlRawNames.includes(name2)) {
        marker2 = 1;
        return self2.interrupt ? ok3(code4) : continuation(code4);
      }
      if (htmlBlockNames.includes(buffer.toLowerCase())) {
        marker2 = 6;
        if (slash) {
          effects.consume(code4);
          return basicSelfClosing;
        }
        return self2.interrupt ? ok3(code4) : continuation(code4);
      }
      marker2 = 7;
      return self2.interrupt && !self2.parser.lazy[self2.now().line] ? nok(code4) : closingTag ? completeClosingTagAfter(code4) : completeAttributeNameBefore(code4);
    }
    if (code4 === 45 || asciiAlphanumeric(code4)) {
      effects.consume(code4);
      buffer += String.fromCharCode(code4);
      return tagName;
    }
    return nok(code4);
  }
  function basicSelfClosing(code4) {
    if (code4 === 62) {
      effects.consume(code4);
      return self2.interrupt ? ok3 : continuation;
    }
    return nok(code4);
  }
  function completeClosingTagAfter(code4) {
    if (markdownSpace(code4)) {
      effects.consume(code4);
      return completeClosingTagAfter;
    }
    return completeEnd(code4);
  }
  function completeAttributeNameBefore(code4) {
    if (code4 === 47) {
      effects.consume(code4);
      return completeEnd;
    }
    if (code4 === 58 || code4 === 95 || asciiAlpha(code4)) {
      effects.consume(code4);
      return completeAttributeName;
    }
    if (markdownSpace(code4)) {
      effects.consume(code4);
      return completeAttributeNameBefore;
    }
    return completeEnd(code4);
  }
  function completeAttributeName(code4) {
    if (code4 === 45 || code4 === 46 || code4 === 58 || code4 === 95 || asciiAlphanumeric(code4)) {
      effects.consume(code4);
      return completeAttributeName;
    }
    return completeAttributeNameAfter(code4);
  }
  function completeAttributeNameAfter(code4) {
    if (code4 === 61) {
      effects.consume(code4);
      return completeAttributeValueBefore;
    }
    if (markdownSpace(code4)) {
      effects.consume(code4);
      return completeAttributeNameAfter;
    }
    return completeAttributeNameBefore(code4);
  }
  function completeAttributeValueBefore(code4) {
    if (code4 === null || code4 === 60 || code4 === 61 || code4 === 62 || code4 === 96) {
      return nok(code4);
    }
    if (code4 === 34 || code4 === 39) {
      effects.consume(code4);
      markerB = code4;
      return completeAttributeValueQuoted;
    }
    if (markdownSpace(code4)) {
      effects.consume(code4);
      return completeAttributeValueBefore;
    }
    return completeAttributeValueUnquoted(code4);
  }
  function completeAttributeValueQuoted(code4) {
    if (code4 === markerB) {
      effects.consume(code4);
      markerB = null;
      return completeAttributeValueQuotedAfter;
    }
    if (code4 === null || markdownLineEnding(code4)) {
      return nok(code4);
    }
    effects.consume(code4);
    return completeAttributeValueQuoted;
  }
  function completeAttributeValueUnquoted(code4) {
    if (code4 === null || code4 === 34 || code4 === 39 || code4 === 47 || code4 === 60 || code4 === 61 || code4 === 62 || code4 === 96 || markdownLineEndingOrSpace(code4)) {
      return completeAttributeNameAfter(code4);
    }
    effects.consume(code4);
    return completeAttributeValueUnquoted;
  }
  function completeAttributeValueQuotedAfter(code4) {
    if (code4 === 47 || code4 === 62 || markdownSpace(code4)) {
      return completeAttributeNameBefore(code4);
    }
    return nok(code4);
  }
  function completeEnd(code4) {
    if (code4 === 62) {
      effects.consume(code4);
      return completeAfter;
    }
    return nok(code4);
  }
  function completeAfter(code4) {
    if (code4 === null || markdownLineEnding(code4)) {
      return continuation(code4);
    }
    if (markdownSpace(code4)) {
      effects.consume(code4);
      return completeAfter;
    }
    return nok(code4);
  }
  function continuation(code4) {
    if (code4 === 45 && marker2 === 2) {
      effects.consume(code4);
      return continuationCommentInside;
    }
    if (code4 === 60 && marker2 === 1) {
      effects.consume(code4);
      return continuationRawTagOpen;
    }
    if (code4 === 62 && marker2 === 4) {
      effects.consume(code4);
      return continuationClose;
    }
    if (code4 === 63 && marker2 === 3) {
      effects.consume(code4);
      return continuationDeclarationInside;
    }
    if (code4 === 93 && marker2 === 5) {
      effects.consume(code4);
      return continuationCdataInside;
    }
    if (markdownLineEnding(code4) && (marker2 === 6 || marker2 === 7)) {
      effects.exit("htmlFlowData");
      return effects.check(blankLineBefore, continuationAfter, continuationStart)(code4);
    }
    if (code4 === null || markdownLineEnding(code4)) {
      effects.exit("htmlFlowData");
      return continuationStart(code4);
    }
    effects.consume(code4);
    return continuation;
  }
  function continuationStart(code4) {
    return effects.check(nonLazyContinuation, continuationStartNonLazy, continuationAfter)(code4);
  }
  function continuationStartNonLazy(code4) {
    effects.enter("lineEnding");
    effects.consume(code4);
    effects.exit("lineEnding");
    return continuationBefore;
  }
  function continuationBefore(code4) {
    if (code4 === null || markdownLineEnding(code4)) {
      return continuationStart(code4);
    }
    effects.enter("htmlFlowData");
    return continuation(code4);
  }
  function continuationCommentInside(code4) {
    if (code4 === 45) {
      effects.consume(code4);
      return continuationDeclarationInside;
    }
    return continuation(code4);
  }
  function continuationRawTagOpen(code4) {
    if (code4 === 47) {
      effects.consume(code4);
      buffer = "";
      return continuationRawEndTag;
    }
    return continuation(code4);
  }
  function continuationRawEndTag(code4) {
    if (code4 === 62) {
      const name2 = buffer.toLowerCase();
      if (htmlRawNames.includes(name2)) {
        effects.consume(code4);
        return continuationClose;
      }
      return continuation(code4);
    }
    if (asciiAlpha(code4) && buffer.length < 8) {
      effects.consume(code4);
      buffer += String.fromCharCode(code4);
      return continuationRawEndTag;
    }
    return continuation(code4);
  }
  function continuationCdataInside(code4) {
    if (code4 === 93) {
      effects.consume(code4);
      return continuationDeclarationInside;
    }
    return continuation(code4);
  }
  function continuationDeclarationInside(code4) {
    if (code4 === 62) {
      effects.consume(code4);
      return continuationClose;
    }
    if (code4 === 45 && marker2 === 2) {
      effects.consume(code4);
      return continuationDeclarationInside;
    }
    return continuation(code4);
  }
  function continuationClose(code4) {
    if (code4 === null || markdownLineEnding(code4)) {
      effects.exit("htmlFlowData");
      return continuationAfter(code4);
    }
    effects.consume(code4);
    return continuationClose;
  }
  function continuationAfter(code4) {
    effects.exit("htmlFlow");
    return ok3(code4);
  }
}
function tokenizeBlankLineBefore(effects, ok3, nok) {
  return start2;
  function start2(code4) {
    effects.enter("lineEnding");
    effects.consume(code4);
    effects.exit("lineEnding");
    return effects.attempt(blankLine, ok3, nok);
  }
}

// node_modules/.pnpm/micromark-core-commonmark@2.0.4/node_modules/micromark-core-commonmark/lib/html-text.js
var htmlText = {
  name: "htmlText",
  tokenize: tokenizeHtmlText
};
function tokenizeHtmlText(effects, ok3, nok) {
  const self2 = this;
  let marker2;
  let index3;
  let returnState;
  return start2;
  function start2(code4) {
    effects.enter("htmlText");
    effects.enter("htmlTextData");
    effects.consume(code4);
    return open;
  }
  function open(code4) {
    if (code4 === 33) {
      effects.consume(code4);
      return declarationOpen;
    }
    if (code4 === 47) {
      effects.consume(code4);
      return tagCloseStart;
    }
    if (code4 === 63) {
      effects.consume(code4);
      return instruction;
    }
    if (asciiAlpha(code4)) {
      effects.consume(code4);
      return tagOpen;
    }
    return nok(code4);
  }
  function declarationOpen(code4) {
    if (code4 === 45) {
      effects.consume(code4);
      return commentOpenInside;
    }
    if (code4 === 91) {
      effects.consume(code4);
      index3 = 0;
      return cdataOpenInside;
    }
    if (asciiAlpha(code4)) {
      effects.consume(code4);
      return declaration;
    }
    return nok(code4);
  }
  function commentOpenInside(code4) {
    if (code4 === 45) {
      effects.consume(code4);
      return commentEnd;
    }
    return nok(code4);
  }
  function comment(code4) {
    if (code4 === null) {
      return nok(code4);
    }
    if (code4 === 45) {
      effects.consume(code4);
      return commentClose;
    }
    if (markdownLineEnding(code4)) {
      returnState = comment;
      return lineEndingBefore(code4);
    }
    effects.consume(code4);
    return comment;
  }
  function commentClose(code4) {
    if (code4 === 45) {
      effects.consume(code4);
      return commentEnd;
    }
    return comment(code4);
  }
  function commentEnd(code4) {
    return code4 === 62 ? end(code4) : code4 === 45 ? commentClose(code4) : comment(code4);
  }
  function cdataOpenInside(code4) {
    const value = "CDATA[";
    if (code4 === value.charCodeAt(index3++)) {
      effects.consume(code4);
      return index3 === value.length ? cdata : cdataOpenInside;
    }
    return nok(code4);
  }
  function cdata(code4) {
    if (code4 === null) {
      return nok(code4);
    }
    if (code4 === 93) {
      effects.consume(code4);
      return cdataClose;
    }
    if (markdownLineEnding(code4)) {
      returnState = cdata;
      return lineEndingBefore(code4);
    }
    effects.consume(code4);
    return cdata;
  }
  function cdataClose(code4) {
    if (code4 === 93) {
      effects.consume(code4);
      return cdataEnd;
    }
    return cdata(code4);
  }
  function cdataEnd(code4) {
    if (code4 === 62) {
      return end(code4);
    }
    if (code4 === 93) {
      effects.consume(code4);
      return cdataEnd;
    }
    return cdata(code4);
  }
  function declaration(code4) {
    if (code4 === null || code4 === 62) {
      return end(code4);
    }
    if (markdownLineEnding(code4)) {
      returnState = declaration;
      return lineEndingBefore(code4);
    }
    effects.consume(code4);
    return declaration;
  }
  function instruction(code4) {
    if (code4 === null) {
      return nok(code4);
    }
    if (code4 === 63) {
      effects.consume(code4);
      return instructionClose;
    }
    if (markdownLineEnding(code4)) {
      returnState = instruction;
      return lineEndingBefore(code4);
    }
    effects.consume(code4);
    return instruction;
  }
  function instructionClose(code4) {
    return code4 === 62 ? end(code4) : instruction(code4);
  }
  function tagCloseStart(code4) {
    if (asciiAlpha(code4)) {
      effects.consume(code4);
      return tagClose;
    }
    return nok(code4);
  }
  function tagClose(code4) {
    if (code4 === 45 || asciiAlphanumeric(code4)) {
      effects.consume(code4);
      return tagClose;
    }
    return tagCloseBetween(code4);
  }
  function tagCloseBetween(code4) {
    if (markdownLineEnding(code4)) {
      returnState = tagCloseBetween;
      return lineEndingBefore(code4);
    }
    if (markdownSpace(code4)) {
      effects.consume(code4);
      return tagCloseBetween;
    }
    return end(code4);
  }
  function tagOpen(code4) {
    if (code4 === 45 || asciiAlphanumeric(code4)) {
      effects.consume(code4);
      return tagOpen;
    }
    if (code4 === 47 || code4 === 62 || markdownLineEndingOrSpace(code4)) {
      return tagOpenBetween(code4);
    }
    return nok(code4);
  }
  function tagOpenBetween(code4) {
    if (code4 === 47) {
      effects.consume(code4);
      return end;
    }
    if (code4 === 58 || code4 === 95 || asciiAlpha(code4)) {
      effects.consume(code4);
      return tagOpenAttributeName;
    }
    if (markdownLineEnding(code4)) {
      returnState = tagOpenBetween;
      return lineEndingBefore(code4);
    }
    if (markdownSpace(code4)) {
      effects.consume(code4);
      return tagOpenBetween;
    }
    return end(code4);
  }
  function tagOpenAttributeName(code4) {
    if (code4 === 45 || code4 === 46 || code4 === 58 || code4 === 95 || asciiAlphanumeric(code4)) {
      effects.consume(code4);
      return tagOpenAttributeName;
    }
    return tagOpenAttributeNameAfter(code4);
  }
  function tagOpenAttributeNameAfter(code4) {
    if (code4 === 61) {
      effects.consume(code4);
      return tagOpenAttributeValueBefore;
    }
    if (markdownLineEnding(code4)) {
      returnState = tagOpenAttributeNameAfter;
      return lineEndingBefore(code4);
    }
    if (markdownSpace(code4)) {
      effects.consume(code4);
      return tagOpenAttributeNameAfter;
    }
    return tagOpenBetween(code4);
  }
  function tagOpenAttributeValueBefore(code4) {
    if (code4 === null || code4 === 60 || code4 === 61 || code4 === 62 || code4 === 96) {
      return nok(code4);
    }
    if (code4 === 34 || code4 === 39) {
      effects.consume(code4);
      marker2 = code4;
      return tagOpenAttributeValueQuoted;
    }
    if (markdownLineEnding(code4)) {
      returnState = tagOpenAttributeValueBefore;
      return lineEndingBefore(code4);
    }
    if (markdownSpace(code4)) {
      effects.consume(code4);
      return tagOpenAttributeValueBefore;
    }
    effects.consume(code4);
    return tagOpenAttributeValueUnquoted;
  }
  function tagOpenAttributeValueQuoted(code4) {
    if (code4 === marker2) {
      effects.consume(code4);
      marker2 = void 0;
      return tagOpenAttributeValueQuotedAfter;
    }
    if (code4 === null) {
      return nok(code4);
    }
    if (markdownLineEnding(code4)) {
      returnState = tagOpenAttributeValueQuoted;
      return lineEndingBefore(code4);
    }
    effects.consume(code4);
    return tagOpenAttributeValueQuoted;
  }
  function tagOpenAttributeValueUnquoted(code4) {
    if (code4 === null || code4 === 34 || code4 === 39 || code4 === 60 || code4 === 61 || code4 === 96) {
      return nok(code4);
    }
    if (code4 === 47 || code4 === 62 || markdownLineEndingOrSpace(code4)) {
      return tagOpenBetween(code4);
    }
    effects.consume(code4);
    return tagOpenAttributeValueUnquoted;
  }
  function tagOpenAttributeValueQuotedAfter(code4) {
    if (code4 === 47 || code4 === 62 || markdownLineEndingOrSpace(code4)) {
      return tagOpenBetween(code4);
    }
    return nok(code4);
  }
  function end(code4) {
    if (code4 === 62) {
      effects.consume(code4);
      effects.exit("htmlTextData");
      effects.exit("htmlText");
      return ok3;
    }
    return nok(code4);
  }
  function lineEndingBefore(code4) {
    effects.exit("htmlTextData");
    effects.enter("lineEnding");
    effects.consume(code4);
    effects.exit("lineEnding");
    return lineEndingAfter;
  }
  function lineEndingAfter(code4) {
    return markdownSpace(code4) ? factorySpace(effects, lineEndingAfterPrefix, "linePrefix", self2.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(code4) : lineEndingAfterPrefix(code4);
  }
  function lineEndingAfterPrefix(code4) {
    effects.enter("htmlTextData");
    return returnState(code4);
  }
}

// node_modules/.pnpm/micromark-core-commonmark@2.0.4/node_modules/micromark-core-commonmark/lib/label-end.js
var labelEnd = {
  name: "labelEnd",
  resolveAll: resolveAllLabelEnd,
  resolveTo: resolveToLabelEnd,
  tokenize: tokenizeLabelEnd
};
var resourceConstruct = {
  tokenize: tokenizeResource
};
var referenceFullConstruct = {
  tokenize: tokenizeReferenceFull
};
var referenceCollapsedConstruct = {
  tokenize: tokenizeReferenceCollapsed
};
function resolveAllLabelEnd(events) {
  let index3 = -1;
  const newEvents = [];
  while (++index3 < events.length) {
    const token = events[index3][1];
    newEvents.push(events[index3]);
    if (token.type === "labelImage" || token.type === "labelLink" || token.type === "labelEnd") {
      const offset = token.type === "labelImage" ? 4 : 2;
      token.type = "data";
      index3 += offset;
    }
  }
  if (events.length !== newEvents.length) {
    splice(events, 0, events.length, newEvents);
  }
  return events;
}
function resolveToLabelEnd(events, context) {
  let index3 = events.length;
  let offset = 0;
  let open;
  let close;
  let media;
  while (index3--) {
    const token = events[index3][1];
    if (open) {
      if (token.type === "link" || token.type === "labelLink" && token._inactive) {
        break;
      }
      if (events[index3][0] === "enter" && token.type === "labelLink") {
        token._inactive = true;
      }
    } else if (close) {
      if (events[index3][0] === "enter" && (token.type === "labelImage" || token.type === "labelLink") && !token._balanced) {
        open = index3;
        if (token.type !== "labelLink") {
          offset = 2;
          break;
        }
      }
    } else if (token.type === "labelEnd") {
      close = index3;
    }
  }
  const group = {
    type: events[open][1].type === "labelLink" ? "link" : "image",
    start: {
      ...events[open][1].start
    },
    end: {
      ...events[events.length - 1][1].end
    }
  };
  const label = {
    type: "label",
    start: {
      ...events[open][1].start
    },
    end: {
      ...events[close][1].end
    }
  };
  const text7 = {
    type: "labelText",
    start: {
      ...events[open + offset + 2][1].end
    },
    end: {
      ...events[close - 2][1].start
    }
  };
  media = [["enter", group, context], ["enter", label, context]];
  media = push(media, events.slice(open + 1, open + offset + 3));
  media = push(media, [["enter", text7, context]]);
  media = push(media, resolveAll(context.parser.constructs.insideSpan.null, events.slice(open + offset + 4, close - 3), context));
  media = push(media, [["exit", text7, context], events[close - 2], events[close - 1], ["exit", label, context]]);
  media = push(media, events.slice(close + 1));
  media = push(media, [["exit", group, context]]);
  splice(events, open, events.length, media);
  return events;
}
function tokenizeLabelEnd(effects, ok3, nok) {
  const self2 = this;
  const labelStarts = self2._labelStarts;
  let labelStart;
  let defined;
  if (labelStarts) {
    while (labelStarts.length > 0 && labelStarts[labelStarts.length - 1]._balanced) {
      labelStarts.pop();
    }
    labelStart = labelStarts[labelStarts.length - 1];
  }
  return start2;
  function start2(code4) {
    if (!labelStart) {
      return nok(code4);
    }
    if (labelStart._inactive) {
      return labelEndNok(code4);
    }
    defined = self2.parser.defined.includes(normalizeIdentifier(self2.sliceSerialize({
      start: labelStart.end,
      end: self2.now()
    })));
    effects.enter("labelEnd");
    effects.enter("labelMarker");
    effects.consume(code4);
    effects.exit("labelMarker");
    effects.exit("labelEnd");
    return after;
  }
  function after(code4) {
    if (code4 === 40) {
      return effects.attempt(resourceConstruct, labelEndOk, defined ? labelEndOk : labelEndNok)(code4);
    }
    if (code4 === 91) {
      return effects.attempt(referenceFullConstruct, labelEndOk, defined ? referenceNotFull : labelEndNok)(code4);
    }
    return defined ? labelEndOk(code4) : labelEndNok(code4);
  }
  function referenceNotFull(code4) {
    return effects.attempt(referenceCollapsedConstruct, labelEndOk, labelEndNok)(code4);
  }
  function labelEndOk(code4) {
    labelStarts.pop();
    return ok3(code4);
  }
  function labelEndNok(code4) {
    labelStart._balanced = true;
    return nok(code4);
  }
}
function tokenizeResource(effects, ok3, nok) {
  return resourceStart;
  function resourceStart(code4) {
    effects.enter("resource");
    effects.enter("resourceMarker");
    effects.consume(code4);
    effects.exit("resourceMarker");
    return resourceBefore;
  }
  function resourceBefore(code4) {
    return markdownLineEndingOrSpace(code4) ? factoryWhitespace(effects, resourceOpen)(code4) : resourceOpen(code4);
  }
  function resourceOpen(code4) {
    if (code4 === 41) {
      return resourceEnd(code4);
    }
    return factoryDestination(effects, resourceDestinationAfter, resourceDestinationMissing, "resourceDestination", "resourceDestinationLiteral", "resourceDestinationLiteralMarker", "resourceDestinationRaw", "resourceDestinationString", 32)(code4);
  }
  function resourceDestinationAfter(code4) {
    return markdownLineEndingOrSpace(code4) ? factoryWhitespace(effects, resourceBetween)(code4) : resourceEnd(code4);
  }
  function resourceDestinationMissing(code4) {
    return nok(code4);
  }
  function resourceBetween(code4) {
    if (code4 === 34 || code4 === 39 || code4 === 40) {
      return factoryTitle(effects, resourceTitleAfter, nok, "resourceTitle", "resourceTitleMarker", "resourceTitleString")(code4);
    }
    return resourceEnd(code4);
  }
  function resourceTitleAfter(code4) {
    return markdownLineEndingOrSpace(code4) ? factoryWhitespace(effects, resourceEnd)(code4) : resourceEnd(code4);
  }
  function resourceEnd(code4) {
    if (code4 === 41) {
      effects.enter("resourceMarker");
      effects.consume(code4);
      effects.exit("resourceMarker");
      effects.exit("resource");
      return ok3;
    }
    return nok(code4);
  }
}
function tokenizeReferenceFull(effects, ok3, nok) {
  const self2 = this;
  return referenceFull;
  function referenceFull(code4) {
    return factoryLabel.call(self2, effects, referenceFullAfter, referenceFullMissing, "reference", "referenceMarker", "referenceString")(code4);
  }
  function referenceFullAfter(code4) {
    return self2.parser.defined.includes(normalizeIdentifier(self2.sliceSerialize(self2.events[self2.events.length - 1][1]).slice(1, -1))) ? ok3(code4) : nok(code4);
  }
  function referenceFullMissing(code4) {
    return nok(code4);
  }
}
function tokenizeReferenceCollapsed(effects, ok3, nok) {
  return referenceCollapsedStart;
  function referenceCollapsedStart(code4) {
    effects.enter("reference");
    effects.enter("referenceMarker");
    effects.consume(code4);
    effects.exit("referenceMarker");
    return referenceCollapsedOpen;
  }
  function referenceCollapsedOpen(code4) {
    if (code4 === 93) {
      effects.enter("referenceMarker");
      effects.consume(code4);
      effects.exit("referenceMarker");
      effects.exit("reference");
      return ok3;
    }
    return nok(code4);
  }
}

// node_modules/.pnpm/micromark-core-commonmark@2.0.4/node_modules/micromark-core-commonmark/lib/label-start-image.js
var labelStartImage = {
  name: "labelStartImage",
  resolveAll: labelEnd.resolveAll,
  tokenize: tokenizeLabelStartImage
};
function tokenizeLabelStartImage(effects, ok3, nok) {
  const self2 = this;
  let labelImage;
  return start2;
  function start2(code4) {
    effects.enter("labelImage");
    effects.enter("labelImageMarker");
    effects.consume(code4);
    effects.exit("labelImageMarker");
    return open;
  }
  function open(code4) {
    if (code4 === 91) {
      effects.enter("labelMarker");
      effects.consume(code4);
      effects.exit("labelMarker");
      labelImage = effects.exit("labelImage");
      return after;
    }
    return nok(code4);
  }
  function after(code4) {
    if (code4 === 94 && "_hiddenFootnoteSupport" in self2.parser.constructs) {
      return nok(code4);
    }
    self2._labelStarts = self2._labelStarts || [];
    self2._labelStarts.push(labelImage);
    return ok3(code4);
  }
}

// node_modules/.pnpm/micromark-core-commonmark@2.0.4/node_modules/micromark-core-commonmark/lib/label-start-link.js
var labelStartLink = {
  name: "labelStartLink",
  resolveAll: labelEnd.resolveAll,
  tokenize: tokenizeLabelStartLink
};
function tokenizeLabelStartLink(effects, ok3, nok) {
  const self2 = this;
  let labelLink;
  return start2;
  function start2(code4) {
    effects.enter("labelLink");
    effects.enter("labelMarker");
    effects.consume(code4);
    effects.exit("labelMarker");
    labelLink = effects.exit("labelLink");
    return after;
  }
  function after(code4) {
    if (code4 === 94 && "_hiddenFootnoteSupport" in self2.parser.constructs) {
      return nok(code4);
    }
    self2._labelStarts = self2._labelStarts || [];
    self2._labelStarts.push(labelLink);
    return ok3(code4);
  }
}

// node_modules/.pnpm/micromark-core-commonmark@2.0.4/node_modules/micromark-core-commonmark/lib/line-ending.js
var lineEnding = {
  name: "lineEnding",
  tokenize: tokenizeLineEnding
};
function tokenizeLineEnding(effects, ok3) {
  return start2;
  function start2(code4) {
    effects.enter("lineEnding");
    effects.consume(code4);
    effects.exit("lineEnding");
    return factorySpace(effects, ok3, "linePrefix");
  }
}

// node_modules/.pnpm/micromark-core-commonmark@2.0.4/node_modules/micromark-core-commonmark/lib/thematic-break.js
var thematicBreak = {
  name: "thematicBreak",
  tokenize: tokenizeThematicBreak
};
function tokenizeThematicBreak(effects, ok3, nok) {
  let size = 0;
  let marker2;
  return start2;
  function start2(code4) {
    effects.enter("thematicBreak");
    return before(code4);
  }
  function before(code4) {
    marker2 = code4;
    return atBreak(code4);
  }
  function atBreak(code4) {
    if (code4 === marker2) {
      effects.enter("thematicBreakSequence");
      return sequence(code4);
    }
    if (size >= 3 && (code4 === null || markdownLineEnding(code4))) {
      effects.exit("thematicBreak");
      return ok3(code4);
    }
    return nok(code4);
  }
  function sequence(code4) {
    if (code4 === marker2) {
      effects.consume(code4);
      size++;
      return sequence;
    }
    effects.exit("thematicBreakSequence");
    return markdownSpace(code4) ? factorySpace(effects, atBreak, "whitespace")(code4) : atBreak(code4);
  }
}

// node_modules/.pnpm/micromark-core-commonmark@2.0.4/node_modules/micromark-core-commonmark/lib/list.js
var list = {
  continuation: {
    tokenize: tokenizeListContinuation
  },
  exit: tokenizeListEnd,
  name: "list",
  tokenize: tokenizeListStart
};
var listItemPrefixWhitespaceConstruct = {
  partial: true,
  tokenize: tokenizeListItemPrefixWhitespace
};
var indentConstruct = {
  partial: true,
  tokenize: tokenizeIndent
};
function tokenizeListStart(effects, ok3, nok) {
  const self2 = this;
  const tail = self2.events[self2.events.length - 1];
  let initialSize = tail && tail[1].type === "linePrefix" ? tail[2].sliceSerialize(tail[1], true).length : 0;
  let size = 0;
  return start2;
  function start2(code4) {
    const kind = self2.containerState.type || (code4 === 42 || code4 === 43 || code4 === 45 ? "listUnordered" : "listOrdered");
    if (kind === "listUnordered" ? !self2.containerState.marker || code4 === self2.containerState.marker : asciiDigit(code4)) {
      if (!self2.containerState.type) {
        self2.containerState.type = kind;
        effects.enter(kind, {
          _container: true
        });
      }
      if (kind === "listUnordered") {
        effects.enter("listItemPrefix");
        return code4 === 42 || code4 === 45 ? effects.check(thematicBreak, nok, atMarker)(code4) : atMarker(code4);
      }
      if (!self2.interrupt || code4 === 49) {
        effects.enter("listItemPrefix");
        effects.enter("listItemValue");
        return inside(code4);
      }
    }
    return nok(code4);
  }
  function inside(code4) {
    if (asciiDigit(code4) && ++size < 10) {
      effects.consume(code4);
      return inside;
    }
    if ((!self2.interrupt || size < 2) && (self2.containerState.marker ? code4 === self2.containerState.marker : code4 === 41 || code4 === 46)) {
      effects.exit("listItemValue");
      return atMarker(code4);
    }
    return nok(code4);
  }
  function atMarker(code4) {
    effects.enter("listItemMarker");
    effects.consume(code4);
    effects.exit("listItemMarker");
    self2.containerState.marker = self2.containerState.marker || code4;
    return effects.check(
      blankLine,
      // Can’t be empty when interrupting.
      self2.interrupt ? nok : onBlank,
      effects.attempt(listItemPrefixWhitespaceConstruct, endOfPrefix, otherPrefix)
    );
  }
  function onBlank(code4) {
    self2.containerState.initialBlankLine = true;
    initialSize++;
    return endOfPrefix(code4);
  }
  function otherPrefix(code4) {
    if (markdownSpace(code4)) {
      effects.enter("listItemPrefixWhitespace");
      effects.consume(code4);
      effects.exit("listItemPrefixWhitespace");
      return endOfPrefix;
    }
    return nok(code4);
  }
  function endOfPrefix(code4) {
    self2.containerState.size = initialSize + self2.sliceSerialize(effects.exit("listItemPrefix"), true).length;
    return ok3(code4);
  }
}
function tokenizeListContinuation(effects, ok3, nok) {
  const self2 = this;
  self2.containerState._closeFlow = void 0;
  return effects.check(blankLine, onBlank, notBlank);
  function onBlank(code4) {
    self2.containerState.furtherBlankLines = self2.containerState.furtherBlankLines || self2.containerState.initialBlankLine;
    return factorySpace(effects, ok3, "listItemIndent", self2.containerState.size + 1)(code4);
  }
  function notBlank(code4) {
    if (self2.containerState.furtherBlankLines || !markdownSpace(code4)) {
      self2.containerState.furtherBlankLines = void 0;
      self2.containerState.initialBlankLine = void 0;
      return notInCurrentItem(code4);
    }
    self2.containerState.furtherBlankLines = void 0;
    self2.containerState.initialBlankLine = void 0;
    return effects.attempt(indentConstruct, ok3, notInCurrentItem)(code4);
  }
  function notInCurrentItem(code4) {
    self2.containerState._closeFlow = true;
    self2.interrupt = void 0;
    return factorySpace(effects, effects.attempt(list, ok3, nok), "linePrefix", self2.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(code4);
  }
}
function tokenizeIndent(effects, ok3, nok) {
  const self2 = this;
  return factorySpace(effects, afterPrefix, "listItemIndent", self2.containerState.size + 1);
  function afterPrefix(code4) {
    const tail = self2.events[self2.events.length - 1];
    return tail && tail[1].type === "listItemIndent" && tail[2].sliceSerialize(tail[1], true).length === self2.containerState.size ? ok3(code4) : nok(code4);
  }
}
function tokenizeListEnd(effects) {
  effects.exit(this.containerState.type);
}
function tokenizeListItemPrefixWhitespace(effects, ok3, nok) {
  const self2 = this;
  return factorySpace(effects, afterPrefix, "listItemPrefixWhitespace", self2.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4 + 1);
  function afterPrefix(code4) {
    const tail = self2.events[self2.events.length - 1];
    return !markdownSpace(code4) && tail && tail[1].type === "listItemPrefixWhitespace" ? ok3(code4) : nok(code4);
  }
}

// node_modules/.pnpm/micromark-core-commonmark@2.0.4/node_modules/micromark-core-commonmark/lib/setext-underline.js
var setextUnderline = {
  name: "setextUnderline",
  resolveTo: resolveToSetextUnderline,
  tokenize: tokenizeSetextUnderline
};
function resolveToSetextUnderline(events, context) {
  const editMap = new EditMap();
  let index3 = events.length;
  let content3;
  let text7;
  let definition3;
  while (index3--) {
    if (events[index3][0] === "enter") {
      if (events[index3][1].type === "content") {
        content3 = index3;
        break;
      }
      if (events[index3][1].type === "paragraph") {
        text7 = index3;
      }
    } else {
      if (events[index3][1].type === "content") {
        editMap.add(index3, 1, []);
      }
      if (!definition3 && events[index3][1].type === "definition") {
        definition3 = index3;
      }
    }
  }
  const heading3 = {
    type: "setextHeading",
    start: {
      ...events[content3][1].start
    },
    end: {
      ...events[events.length - 1][1].end
    }
  };
  events[text7][1].type = "setextHeadingText";
  if (definition3) {
    editMap.add(text7, 0, [["enter", heading3, context]]);
    editMap.add(definition3 + 1, 0, [["exit", events[content3][1], context]]);
    events[content3][1].end = {
      ...events[definition3][1].end
    };
  } else {
    events[content3][1] = heading3;
  }
  editMap.add(events.length, 0, [["exit", heading3, context]]);
  editMap.consume(events);
  return events;
}
function tokenizeSetextUnderline(effects, ok3, nok) {
  const self2 = this;
  let marker2;
  return start2;
  function start2(code4) {
    let index3 = self2.events.length;
    let paragraph3;
    while (index3--) {
      if (self2.events[index3][1].type !== "lineEnding" && self2.events[index3][1].type !== "linePrefix" && self2.events[index3][1].type !== "content") {
        paragraph3 = self2.events[index3][1].type === "paragraph";
        break;
      }
    }
    if (!self2.parser.lazy[self2.now().line] && (self2.interrupt || paragraph3)) {
      effects.enter("setextHeadingLine");
      marker2 = code4;
      return before(code4);
    }
    return nok(code4);
  }
  function before(code4) {
    effects.enter("setextHeadingLineSequence");
    return inside(code4);
  }
  function inside(code4) {
    if (code4 === marker2) {
      effects.consume(code4);
      return inside;
    }
    effects.exit("setextHeadingLineSequence");
    return markdownSpace(code4) ? factorySpace(effects, after, "lineSuffix")(code4) : after(code4);
  }
  function after(code4) {
    if (code4 === null || markdownLineEnding(code4)) {
      effects.exit("setextHeadingLine");
      return ok3(code4);
    }
    return nok(code4);
  }
}

// node_modules/.pnpm/micromark@4.0.3/node_modules/micromark/lib/initialize/flow.js
var flow = {
  tokenize: initializeFlow
};
function initializeFlow(effects) {
  const self2 = this;
  const initial = effects.attempt(
    // Try to parse a blank line.
    blankLine,
    atBlankEnding,
    // Try to parse initial flow (essentially, only code).
    effects.attempt(this.parser.constructs.flowInitial, afterConstruct, factorySpace(effects, effects.attempt(this.parser.constructs.flow, afterConstruct, effects.attempt(content2, afterConstruct)), "linePrefix"))
  );
  return initial;
  function atBlankEnding(code4) {
    if (code4 === null) {
      effects.consume(code4);
      return;
    }
    effects.enter("lineEndingBlank");
    effects.consume(code4);
    effects.exit("lineEndingBlank");
    self2.currentConstruct = void 0;
    return initial;
  }
  function afterConstruct(code4) {
    if (code4 === null) {
      effects.consume(code4);
      return;
    }
    effects.enter("lineEnding");
    effects.consume(code4);
    effects.exit("lineEnding");
    self2.currentConstruct = void 0;
    return initial;
  }
}

// node_modules/.pnpm/micromark@4.0.3/node_modules/micromark/lib/initialize/text.js
var resolver = {
  resolveAll: createResolver()
};
var string2 = initializeFactory("string");
var text2 = initializeFactory("text");
function initializeFactory(field) {
  return {
    resolveAll: createResolver(field === "text" ? resolveAllLineSuffixes : void 0),
    tokenize: initializeText
  };
  function initializeText(effects) {
    const self2 = this;
    const constructs2 = this.parser.constructs[field];
    const text7 = effects.attempt(constructs2, start2, notText);
    return start2;
    function start2(code4) {
      return atBreak(code4) ? text7(code4) : notText(code4);
    }
    function notText(code4) {
      if (code4 === null) {
        effects.consume(code4);
        return;
      }
      effects.enter("data");
      effects.consume(code4);
      return data;
    }
    function data(code4) {
      if (atBreak(code4)) {
        effects.exit("data");
        return text7(code4);
      }
      effects.consume(code4);
      return data;
    }
    function atBreak(code4) {
      if (code4 === null) {
        return true;
      }
      const list4 = constructs2[code4];
      let index3 = -1;
      if (list4) {
        while (++index3 < list4.length) {
          const item = list4[index3];
          if (!item.previous || item.previous.call(self2, self2.previous)) {
            return true;
          }
        }
      }
      return false;
    }
  }
}
function createResolver(extraResolver) {
  return resolveAllText;
  function resolveAllText(events, context) {
    let index3 = -1;
    let enter;
    while (++index3 <= events.length) {
      if (enter === void 0) {
        if (events[index3] && events[index3][1].type === "data") {
          enter = index3;
          index3++;
        }
      } else if (!events[index3] || events[index3][1].type !== "data") {
        if (index3 !== enter + 2) {
          events[enter][1].end = events[index3 - 1][1].end;
          events.splice(enter + 2, index3 - enter - 2);
          index3 = enter + 2;
        }
        enter = void 0;
      }
    }
    return extraResolver ? extraResolver(events, context) : events;
  }
}
function resolveAllLineSuffixes(events, context) {
  const editMap = new EditMap();
  let eventIndex = 0;
  while (++eventIndex <= events.length) {
    if ((eventIndex === events.length || events[eventIndex][1].type === "lineEnding") && events[eventIndex - 1][1].type === "data") {
      const data = events[eventIndex - 1][1];
      const chunks = context.sliceStream(data);
      let index3 = chunks.length;
      let bufferIndex = -1;
      let size = 0;
      let tabs2;
      while (index3--) {
        const chunk = chunks[index3];
        if (typeof chunk === "string") {
          bufferIndex = chunk.length;
          while (chunk.charCodeAt(bufferIndex - 1) === 32) {
            size++;
            bufferIndex--;
          }
          if (bufferIndex) {
            break;
          }
          bufferIndex = -1;
        } else if (chunk === -2) {
          tabs2 = true;
          size++;
        } else if (chunk === -1) {
        } else {
          index3++;
          break;
        }
      }
      if (context._contentTypeTextTrailing && eventIndex === events.length) {
        size = 0;
      }
      if (size) {
        const token = {
          type: eventIndex === events.length || tabs2 || size < 2 ? "lineSuffix" : "hardBreakTrailing",
          start: {
            _bufferIndex: index3 ? bufferIndex : data.start._bufferIndex + bufferIndex,
            _index: data.start._index + index3,
            line: data.end.line,
            column: data.end.column - size,
            offset: data.end.offset - size
          },
          end: {
            ...data.end
          }
        };
        data.end = {
          ...token.start
        };
        if (data.start.offset === data.end.offset) {
          Object.assign(data, token);
        } else {
          editMap.add(eventIndex, 0, [["enter", token, context], ["exit", token, context]]);
        }
      }
      eventIndex++;
    }
  }
  editMap.consume(events);
  return events;
}

// node_modules/.pnpm/micromark@4.0.3/node_modules/micromark/lib/constructs.js
var constructs_exports = {};
__export(constructs_exports, {
  attentionMarkers: () => attentionMarkers,
  contentInitial: () => contentInitial,
  disable: () => disable,
  document: () => document3,
  flow: () => flow2,
  flowInitial: () => flowInitial,
  insideSpan: () => insideSpan,
  string: () => string3,
  text: () => text3
});
var document3 = {
  [42]: list,
  [43]: list,
  [45]: list,
  [48]: list,
  [49]: list,
  [50]: list,
  [51]: list,
  [52]: list,
  [53]: list,
  [54]: list,
  [55]: list,
  [56]: list,
  [57]: list,
  [62]: blockQuote
};
var contentInitial = {
  [91]: definition
};
var flowInitial = {
  [-2]: codeIndented,
  [-1]: codeIndented,
  [32]: codeIndented
};
var flow2 = {
  [35]: headingAtx,
  [42]: thematicBreak,
  [45]: [setextUnderline, thematicBreak],
  [60]: htmlFlow,
  [61]: setextUnderline,
  [95]: thematicBreak,
  [96]: codeFenced,
  [126]: codeFenced
};
var string3 = {
  [38]: characterReference,
  [92]: characterEscape
};
var text3 = {
  [-5]: lineEnding,
  [-4]: lineEnding,
  [-3]: lineEnding,
  [33]: labelStartImage,
  [38]: characterReference,
  [42]: attention,
  [60]: [autolink, htmlText],
  [91]: labelStartLink,
  [92]: [hardBreakEscape, characterEscape],
  [93]: labelEnd,
  [95]: attention,
  [96]: codeText
};
var insideSpan = {
  null: [attention, resolver]
};
var attentionMarkers = {
  null: [42, 95]
};
var disable = {
  null: []
};

// node_modules/.pnpm/micromark@4.0.3/node_modules/micromark/lib/create-tokenizer.js
function createTokenizer(parser, initialize, from) {
  let point4 = {
    _bufferIndex: -1,
    _index: 0,
    line: from && from.line || 1,
    column: from && from.column || 1,
    offset: from && from.offset || 0
  };
  const columnStart = {};
  const resolveAllConstructs = [];
  let chunks = [];
  let stack = [];
  let consumed = true;
  const effects = {
    attempt: constructFactory(onsuccessfulconstruct),
    check: constructFactory(onsuccessfulcheck),
    consume,
    enter,
    exit: exit3,
    interrupt: constructFactory(onsuccessfulcheck, {
      interrupt: true
    })
  };
  const context = {
    code: null,
    containerState: {},
    defineSkip,
    events: [],
    now,
    parser,
    previous: null,
    sliceSerialize,
    sliceStream,
    write
  };
  let state = initialize.tokenize.call(context, effects);
  let expectedCode;
  if (initialize.resolveAll) {
    resolveAllConstructs.push(initialize);
  }
  return context;
  function write(slice) {
    chunks = push(chunks, slice);
    main();
    if (chunks[chunks.length - 1] !== null) {
      return [];
    }
    addResult(initialize, 0);
    context.events = resolveAll(resolveAllConstructs, context.events, context);
    return context.events;
  }
  function sliceSerialize(token, expandTabs) {
    return serializeChunks(sliceStream(token), expandTabs);
  }
  function sliceStream(token) {
    return sliceChunks(chunks, token);
  }
  function now() {
    const {
      _bufferIndex,
      _index,
      line,
      column,
      offset
    } = point4;
    return {
      _bufferIndex,
      _index,
      line,
      column,
      offset
    };
  }
  function defineSkip(value) {
    columnStart[value.line] = value.column;
    accountForPotentialSkip();
  }
  function main() {
    while (point4._index < chunks.length) {
      const chunk = chunks[point4._index];
      if (typeof chunk === "string") {
        const chunkIndex = point4._index;
        if (point4._bufferIndex < 0) {
          point4._bufferIndex = 0;
        }
        while (point4._index === chunkIndex && point4._bufferIndex < chunk.length) {
          go(chunk.charCodeAt(point4._bufferIndex));
        }
      } else {
        go(chunk);
      }
    }
  }
  function go(code4) {
    consumed = void 0;
    expectedCode = code4;
    state = state(code4);
  }
  function consume(code4) {
    if (markdownLineEnding(code4)) {
      point4.line++;
      point4.column = 1;
      point4.offset += code4 === -3 ? 2 : 1;
      accountForPotentialSkip();
    } else if (code4 !== -1) {
      point4.column++;
      point4.offset++;
    }
    if (point4._bufferIndex < 0) {
      point4._index++;
    } else {
      point4._bufferIndex++;
      if (point4._bufferIndex === // Points w/ non-negative `_bufferIndex` reference
      // strings.
      /** @type {string} */
      chunks[point4._index].length) {
        point4._bufferIndex = -1;
        point4._index++;
      }
    }
    context.previous = code4;
    consumed = true;
  }
  function enter(type, fields) {
    const token = fields || {};
    token.type = type;
    token.start = now();
    context.events.push(["enter", token, context]);
    stack.push(token);
    return token;
  }
  function exit3(type) {
    const token = stack.pop();
    token.end = now();
    context.events.push(["exit", token, context]);
    return token;
  }
  function onsuccessfulconstruct(construct, info) {
    addResult(construct, info.from);
  }
  function onsuccessfulcheck(_, info) {
    info.restore();
  }
  function constructFactory(onreturn, fields) {
    return hook;
    function hook(constructs2, returnState, bogusState) {
      let listOfConstructs;
      let constructIndex;
      let currentConstruct;
      let info;
      return Array.isArray(constructs2) ? (
        /* c8 ignore next 1 */
        handleListOfConstructs(constructs2)
      ) : "tokenize" in constructs2 ? (
        // Looks like a construct.
        handleListOfConstructs([
          /** @type {Construct} */
          constructs2
        ])
      ) : handleMapOfConstructs(constructs2);
      function handleMapOfConstructs(map4) {
        return start2;
        function start2(code4) {
          const left = code4 !== null && map4[code4];
          const all2 = code4 !== null && map4.null;
          const list4 = [
            // To do: add more extension tests.
            /* c8 ignore next 2 */
            ...Array.isArray(left) ? left : left ? [left] : [],
            ...Array.isArray(all2) ? all2 : all2 ? [all2] : []
          ];
          return handleListOfConstructs(list4)(code4);
        }
      }
      function handleListOfConstructs(list4) {
        listOfConstructs = list4;
        constructIndex = 0;
        if (list4.length === 0) {
          return bogusState;
        }
        return handleConstruct(list4[constructIndex]);
      }
      function handleConstruct(construct) {
        return start2;
        function start2(code4) {
          info = store();
          currentConstruct = construct;
          if (!construct.partial) {
            context.currentConstruct = construct;
          }
          if (construct.name && context.parser.constructs.disable.null.includes(construct.name)) {
            return nok(code4);
          }
          return construct.tokenize.call(
            // If we do have fields, create an object w/ `context` as its
            // prototype.
            // This allows a “live binding”, which is needed for `interrupt`.
            fields ? Object.assign(Object.create(context), fields) : context,
            effects,
            ok3,
            nok
          )(code4);
        }
      }
      function ok3(code4) {
        consumed = true;
        onreturn(currentConstruct, info);
        return returnState;
      }
      function nok(code4) {
        consumed = true;
        info.restore();
        if (++constructIndex < listOfConstructs.length) {
          return handleConstruct(listOfConstructs[constructIndex]);
        }
        return bogusState;
      }
    }
  }
  function addResult(construct, from2) {
    if (construct.resolveAll && !resolveAllConstructs.includes(construct)) {
      resolveAllConstructs.push(construct);
    }
    if (construct.resolve) {
      splice(context.events, from2, context.events.length - from2, construct.resolve(context.events.slice(from2), context));
    }
    if (construct.resolveTo) {
      context.events = construct.resolveTo(context.events, context);
    }
  }
  function store() {
    const startPoint = now();
    const startPrevious = context.previous;
    const startCurrentConstruct = context.currentConstruct;
    const startEventsIndex = context.events.length;
    const startStack = Array.from(stack);
    return {
      from: startEventsIndex,
      restore
    };
    function restore() {
      point4 = startPoint;
      context.previous = startPrevious;
      context.currentConstruct = startCurrentConstruct;
      context.events.length = startEventsIndex;
      stack = startStack;
      accountForPotentialSkip();
    }
  }
  function accountForPotentialSkip() {
    if (point4.line in columnStart && point4.column < 2) {
      point4.column = columnStart[point4.line];
      point4.offset += columnStart[point4.line] - 1;
    }
  }
}
function sliceChunks(chunks, token) {
  const startIndex = token.start._index;
  const startBufferIndex = token.start._bufferIndex;
  const endIndex = token.end._index;
  const endBufferIndex = token.end._bufferIndex;
  let view;
  if (startIndex === endIndex) {
    view = [chunks[startIndex].slice(startBufferIndex, endBufferIndex)];
  } else {
    view = chunks.slice(startIndex, endIndex);
    if (startBufferIndex > -1) {
      const head = view[0];
      if (typeof head === "string") {
        view[0] = head.slice(startBufferIndex);
      } else {
        view.shift();
      }
    }
    if (endBufferIndex > 0) {
      view.push(chunks[endIndex].slice(0, endBufferIndex));
    }
  }
  return view;
}
function serializeChunks(chunks, expandTabs) {
  let index3 = -1;
  const result = [];
  let atTab;
  while (++index3 < chunks.length) {
    const chunk = chunks[index3];
    let value;
    if (typeof chunk === "string") {
      value = chunk;
    } else {
      switch (chunk) {
        case -5: {
          value = "\r";
          break;
        }
        case -4: {
          value = "\n";
          break;
        }
        case -3: {
          value = "\r\n";
          break;
        }
        case -2: {
          value = expandTabs ? " " : "	";
          break;
        }
        case -1: {
          if (!expandTabs && atTab) {
            continue;
          }
          value = " ";
          break;
        }
        default: {
          value = String.fromCharCode(chunk);
        }
      }
    }
    atTab = chunk === -2;
    result.push(value);
  }
  return result.join("");
}

// node_modules/.pnpm/micromark@4.0.3/node_modules/micromark/lib/parse.js
function parse2(options) {
  const settings = options || {};
  const constructs2 = (
    /** @type {FullNormalizedExtension} */
    combineExtensions([constructs_exports, ...settings.extensions || []])
  );
  const parser = {
    constructs: constructs2,
    content: create2(content),
    defined: [],
    document: create2(document2),
    flow: create2(flow),
    lazy: {},
    string: create2(string2),
    text: create2(text2)
  };
  return parser;
  function create2(initial) {
    return creator;
    function creator(from) {
      return createTokenizer(parser, initial, from);
    }
  }
}

// node_modules/.pnpm/micromark@4.0.3/node_modules/micromark/lib/postprocess.js
function postprocess(events) {
  while (!subtokenize(events)) {
  }
  return events;
}

// node_modules/.pnpm/micromark@4.0.3/node_modules/micromark/lib/preprocess.js
var search = /[\0\t\n\r]/g;
function preprocess() {
  let column = 1;
  let buffer = "";
  let start2 = true;
  let atCarriageReturn;
  return preprocessor;
  function preprocessor(value, encoding, end) {
    value = buffer + (typeof value === "string" ? value.toString() : new TextDecoder(encoding || void 0).decode(value));
    const chunks = [];
    let startPosition = 0;
    buffer = "";
    if (start2) {
      if (value.charCodeAt(0) === 65279) {
        startPosition++;
      }
      start2 = void 0;
    }
    while (startPosition < value.length) {
      search.lastIndex = startPosition;
      const match = search.exec(value);
      const endPosition = match && match.index !== void 0 ? match.index : value.length;
      const code4 = value.charCodeAt(endPosition);
      if (!match) {
        buffer = value.slice(startPosition);
        break;
      }
      if (code4 === 10 && startPosition === endPosition && atCarriageReturn) {
        chunks.push(-3);
        atCarriageReturn = void 0;
      } else {
        if (atCarriageReturn) {
          chunks.push(-5);
          atCarriageReturn = void 0;
        }
        if (startPosition < endPosition) {
          chunks.push(value.slice(startPosition, endPosition));
          column += endPosition - startPosition;
        }
        switch (code4) {
          case 0: {
            chunks.push(65533);
            column++;
            break;
          }
          case 9: {
            const next = Math.ceil(column / 4) * 4;
            chunks.push(-2);
            while (column++ < next) {
              chunks.push(-1);
            }
            break;
          }
          case 10: {
            chunks.push(-4);
            column = 1;
            break;
          }
          default: {
            atCarriageReturn = true;
            column = 1;
          }
        }
      }
      startPosition = endPosition + 1;
    }
    if (end) {
      if (atCarriageReturn) {
        chunks.push(-5);
      }
      if (buffer) {
        chunks.push(buffer);
      }
      chunks.push(null);
    }
    return chunks;
  }
}

// node_modules/.pnpm/micromark-util-decode-string@2.0.1/node_modules/micromark-util-decode-string/index.js
var characterEscapeOrReference = /\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;
function decodeString(value) {
  return value.replace(characterEscapeOrReference, decode);
}
function decode($0, $1, $2) {
  if ($1) {
    return $1;
  }
  const head = $2.charCodeAt(0);
  if (head === 35) {
    const head2 = $2.charCodeAt(1);
    const hex = head2 === 120 || head2 === 88;
    return decodeNumericCharacterReference($2.slice(hex ? 2 : 1), hex ? 16 : 10);
  }
  return decodeNamedCharacterReference($2) || $0;
}

// node_modules/.pnpm/mdast-util-from-markdown@2.1.0/node_modules/mdast-util-from-markdown/lib/index.js
var own2 = {}.hasOwnProperty;
function fromMarkdown(value, encoding, options) {
  if (encoding && typeof encoding === "object") {
    options = encoding;
    encoding = void 0;
  }
  return compiler(options)(postprocess(parse2(options).document().write(preprocess()(value, encoding, true))));
}
function compiler(options) {
  const config = {
    afterExit: [],
    beforeEnter: [],
    transforms: [],
    canContainEols: ["emphasis", "fragment", "heading", "paragraph", "strong"],
    enter: {
      autolink: opener(link3),
      autolinkProtocol: onenterdata,
      autolinkEmail: onenterdata,
      atxHeading: opener(heading3),
      blockQuote: opener(blockQuote2),
      characterEscape: onenterdata,
      characterReference: onenterdata,
      codeFenced: opener(codeFlow),
      codeFencedFenceInfo: buffer,
      codeFencedFenceMeta: buffer,
      codeIndented: opener(codeFlow, buffer),
      codeText: opener(codeText2, buffer),
      codeTextData: onenterdata,
      data: onenterdata,
      codeFlowValue: onenterdata,
      definition: opener(definition3),
      definitionDestinationString: buffer,
      definitionLabelString: buffer,
      definitionTitleString: buffer,
      emphasis: opener(emphasis3),
      hardBreakEscape: opener(hardBreak3),
      hardBreakTrailing: opener(hardBreak3),
      htmlFlow: opener(html5, buffer),
      htmlFlowData: onenterdata,
      htmlText: opener(html5, buffer),
      htmlTextData: onenterdata,
      image: opener(image3),
      label: buffer,
      link: opener(link3),
      listItem: opener(listItem3),
      listItemValue: onenterlistitemvalue,
      listOrdered: opener(list4, onenterlistordered),
      listUnordered: opener(list4),
      paragraph: opener(paragraph3),
      reference: onenterreference,
      referenceString: buffer,
      resourceDestinationString: buffer,
      resourceTitleString: buffer,
      setextHeading: opener(heading3),
      strong: opener(strong3),
      thematicBreak: opener(thematicBreak4)
    },
    exit: {
      atxHeading: closer(),
      atxHeadingSequence: onexitatxheadingsequence,
      autolink: closer(),
      autolinkEmail: onexitautolinkemail,
      autolinkProtocol: onexitautolinkprotocol,
      blockQuote: closer(),
      characterEscapeValue: onexitdata,
      characterReferenceMarkerHexadecimal: onexitcharacterreferencemarker,
      characterReferenceMarkerNumeric: onexitcharacterreferencemarker,
      characterReferenceValue: onexitcharacterreferencevalue,
      characterReference: onexitcharacterreference,
      codeFenced: closer(onexitcodefenced),
      codeFencedFence: onexitcodefencedfence,
      codeFencedFenceInfo: onexitcodefencedfenceinfo,
      codeFencedFenceMeta: onexitcodefencedfencemeta,
      codeFlowValue: onexitdata,
      codeIndented: closer(onexitcodeindented),
      codeText: closer(onexitcodetext),
      codeTextData: onexitdata,
      data: onexitdata,
      definition: closer(),
      definitionDestinationString: onexitdefinitiondestinationstring,
      definitionLabelString: onexitdefinitionlabelstring,
      definitionTitleString: onexitdefinitiontitlestring,
      emphasis: closer(),
      hardBreakEscape: closer(onexithardbreak),
      hardBreakTrailing: closer(onexithardbreak),
      htmlFlow: closer(onexithtmlflow),
      htmlFlowData: onexitdata,
      htmlText: closer(onexithtmltext),
      htmlTextData: onexitdata,
      image: closer(onexitimage),
      label: onexitlabel,
      labelText: onexitlabeltext,
      lineEnding: onexitlineending,
      link: closer(onexitlink),
      listItem: closer(),
      listOrdered: closer(),
      listUnordered: closer(),
      paragraph: closer(),
      referenceString: onexitreferencestring,
      resourceDestinationString: onexitresourcedestinationstring,
      resourceTitleString: onexitresourcetitlestring,
      resource: onexitresource,
      setextHeading: closer(onexitsetextheading),
      setextHeadingLineSequence: onexitsetextheadinglinesequence,
      setextHeadingText: onexitsetextheadingtext,
      strong: closer(),
      thematicBreak: closer()
    }
  };
  configure(config, (options || {}).mdastExtensions || []);
  const data = {};
  return compile;
  function compile(events) {
    let tree = {
      type: "root",
      children: [],
      position: void 0
    };
    const context = {
      stack: [tree],
      tokenStack: [],
      config,
      enter,
      exit: exit3,
      buffer,
      resume,
      data
    };
    const listStack = [];
    const prepared = [];
    let index3 = -1;
    while (++index3 < events.length) {
      prepared.push(events[index3]);
      if (events[index3][1].type === "listOrdered" || events[index3][1].type === "listUnordered") {
        if (events[index3][0] === "enter") {
          listStack.push(prepared.length - 1);
        } else {
          const tail = listStack.pop();
          prepareList(prepared, tail);
        }
      }
    }
    events = prepared;
    index3 = -1;
    while (++index3 < events.length) {
      const handler = config[events[index3][0]];
      if (events[index3][0] === "enter" && config.beforeEnter.length > 0) {
        callListeners(config.beforeEnter, {
          ...context,
          sliceSerialize: events[index3][2].sliceSerialize
        }, events[index3][1]);
      }
      if (own2.call(handler, events[index3][1].type)) {
        handler[events[index3][1].type].call({
          ...context,
          sliceSerialize: events[index3][2].sliceSerialize
        }, events[index3][1]);
      }
      if (events[index3][0] === "exit" && config.afterExit.length > 0) {
        callListeners(config.afterExit, {
          ...context,
          sliceSerialize: events[index3][2].sliceSerialize
        }, events[index3][1]);
      }
    }
    if (context.tokenStack.length > 0) {
      const tail = context.tokenStack[context.tokenStack.length - 1];
      const handler = tail[1] || defaultOnError;
      handler.call(context, void 0, tail[0]);
    }
    tree.position = {
      start: point3(events.length > 0 ? events[0][1].start : {
        line: 1,
        column: 1,
        offset: 0
      }),
      end: point3(events.length > 0 ? events[events.length - 2][1].end : {
        line: 1,
        column: 1,
        offset: 0
      })
    };
    index3 = -1;
    while (++index3 < config.transforms.length) {
      tree = config.transforms[index3](tree) || tree;
    }
    return tree;
  }
  function callListeners(listeners, context, token) {
    let index3 = -1;
    while (++index3 < listeners.length) {
      listeners[index3].call(context, token);
    }
  }
  function prepareList(events, start2) {
    const end = events.length - 1;
    let index3 = start2 - 1;
    let containerBalance = -1;
    let listSpread = false;
    let listItem4;
    let lineIndex;
    let firstBlankLineIndex;
    let atMarker;
    const insertions = [];
    while (++index3 <= end) {
      const event = events[index3];
      switch (event[1].type) {
        case "listUnordered":
        case "listOrdered":
        case "blockQuote": {
          if (event[0] === "enter") {
            containerBalance++;
          } else {
            containerBalance--;
          }
          atMarker = void 0;
          break;
        }
        case "lineEndingBlank": {
          if (event[0] === "enter") {
            if (listItem4 && !atMarker && !containerBalance && !firstBlankLineIndex) {
              firstBlankLineIndex = index3;
            }
            atMarker = void 0;
          }
          break;
        }
        case "linePrefix":
        case "listItemValue":
        case "listItemMarker":
        case "listItemPrefix":
        case "listItemPrefixWhitespace": {
          break;
        }
        default: {
          atMarker = void 0;
        }
      }
      if (!containerBalance && event[0] === "enter" && event[1].type === "listItemPrefix" || containerBalance === -1 && event[0] === "exit" && (event[1].type === "listUnordered" || event[1].type === "listOrdered")) {
        if (listItem4) {
          let tailIndex = index3;
          lineIndex = void 0;
          while (tailIndex--) {
            const tailEvent = events[tailIndex];
            if (tailEvent[1].type === "lineEnding" || tailEvent[1].type === "lineEndingBlank") {
              if (tailEvent[0] === "exit") continue;
              if (lineIndex) {
                events[lineIndex][1].type = "lineEndingBlank";
                listSpread = true;
              }
              tailEvent[1].type = "lineEnding";
              lineIndex = tailIndex;
            } else if (tailEvent[1].type === "linePrefix" || tailEvent[1].type === "blockQuotePrefix" || tailEvent[1].type === "blockQuotePrefixWhitespace" || tailEvent[1].type === "blockQuoteMarker" || tailEvent[1].type === "listItemIndent") {
            } else {
              break;
            }
          }
          if (firstBlankLineIndex && (!lineIndex || firstBlankLineIndex < lineIndex)) {
            listItem4._spread = true;
          }
          listItem4.end = Object.assign({}, lineIndex ? events[lineIndex][1].start : event[1].end);
          insertions.push({
            at: lineIndex || index3,
            event: ["exit", listItem4, event[2]]
          });
        }
        if (event[1].type === "listItemPrefix") {
          const item = {
            type: "listItem",
            _spread: false,
            start: Object.assign({}, event[1].start),
            // @ts-expect-error: we’ll add `end` in a second.
            end: void 0
          };
          listItem4 = item;
          insertions.push({
            at: index3,
            event: ["enter", item, event[2]]
          });
          firstBlankLineIndex = void 0;
          atMarker = true;
        }
      }
    }
    const listEvents = events.splice(start2);
    let insertion = 0;
    index3 = -1;
    while (++index3 < listEvents.length) {
      while (insertion < insertions.length && insertions[insertion].at === start2 + index3) {
        events.push(insertions[insertion++].event);
      }
      events.push(listEvents[index3]);
    }
    events[start2][1]._spread = listSpread;
  }
  function opener(create2, and) {
    return open;
    function open(token) {
      enter.call(this, create2(token), token);
      if (and) and.call(this, token);
    }
  }
  function buffer() {
    this.stack.push({
      type: "fragment",
      children: []
    });
  }
  function enter(node2, token, errorHandler) {
    const parent = this.stack[this.stack.length - 1];
    const siblings = parent.children;
    siblings.push(node2);
    this.stack.push(node2);
    this.tokenStack.push([token, errorHandler || void 0]);
    node2.position = {
      start: point3(token.start),
      // @ts-expect-error: `end` will be patched later.
      end: void 0
    };
  }
  function closer(and) {
    return close;
    function close(token) {
      if (and) and.call(this, token);
      exit3.call(this, token);
    }
  }
  function exit3(token, onExitError) {
    const node2 = this.stack.pop();
    const open = this.tokenStack.pop();
    if (!open) {
      throw new Error("Cannot close `" + token.type + "` (" + stringifyPosition({
        start: token.start,
        end: token.end
      }) + "): it\u2019s not open");
    }
    if (open[0].type !== token.type) {
      if (onExitError) {
        onExitError.call(this, token, open[0]);
      } else {
        const handler = open[1] || defaultOnError;
        handler.call(this, token, open[0]);
      }
    }
    node2.position.end = point3(token.end);
  }
  function resume() {
    return toString(this.stack.pop());
  }
  function onenterlistordered() {
    this.data.expectingFirstListItemValue = true;
  }
  function onenterlistitemvalue(token) {
    if (this.data.expectingFirstListItemValue) {
      const ancestor = this.stack[this.stack.length - 2];
      ancestor.start = Number.parseInt(this.sliceSerialize(token), 10);
      this.data.expectingFirstListItemValue = void 0;
    }
  }
  function onexitcodefencedfenceinfo() {
    const data2 = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.lang = data2;
  }
  function onexitcodefencedfencemeta() {
    const data2 = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.meta = data2;
  }
  function onexitcodefencedfence() {
    if (this.data.flowCodeInside) return;
    this.buffer();
    this.data.flowCodeInside = true;
  }
  function onexitcodefenced() {
    const data2 = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.value = data2.replace(/^(\r?\n|\r)|(\r?\n|\r)$/g, "");
    this.data.flowCodeInside = void 0;
  }
  function onexitcodeindented() {
    const data2 = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.value = data2.replace(/(\r?\n|\r)$/g, "");
  }
  function onexitdefinitionlabelstring(token) {
    const label = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.label = label;
    node2.identifier = normalizeIdentifier(this.sliceSerialize(token)).toLowerCase();
  }
  function onexitdefinitiontitlestring() {
    const data2 = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.title = data2;
  }
  function onexitdefinitiondestinationstring() {
    const data2 = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.url = data2;
  }
  function onexitatxheadingsequence(token) {
    const node2 = this.stack[this.stack.length - 1];
    if (!node2.depth) {
      const depth = this.sliceSerialize(token).length;
      node2.depth = depth;
    }
  }
  function onexitsetextheadingtext() {
    this.data.setextHeadingSlurpLineEnding = true;
  }
  function onexitsetextheadinglinesequence(token) {
    const node2 = this.stack[this.stack.length - 1];
    node2.depth = this.sliceSerialize(token).codePointAt(0) === 61 ? 1 : 2;
  }
  function onexitsetextheading() {
    this.data.setextHeadingSlurpLineEnding = void 0;
  }
  function onenterdata(token) {
    const node2 = this.stack[this.stack.length - 1];
    const siblings = node2.children;
    let tail = siblings[siblings.length - 1];
    if (!tail || tail.type !== "text") {
      tail = text7();
      tail.position = {
        start: point3(token.start),
        // @ts-expect-error: we’ll add `end` later.
        end: void 0
      };
      siblings.push(tail);
    }
    this.stack.push(tail);
  }
  function onexitdata(token) {
    const tail = this.stack.pop();
    tail.value += this.sliceSerialize(token);
    tail.position.end = point3(token.end);
  }
  function onexitlineending(token) {
    const context = this.stack[this.stack.length - 1];
    if (this.data.atHardBreak) {
      const tail = context.children[context.children.length - 1];
      tail.position.end = point3(token.end);
      this.data.atHardBreak = void 0;
      return;
    }
    if (!this.data.setextHeadingSlurpLineEnding && config.canContainEols.includes(context.type)) {
      onenterdata.call(this, token);
      onexitdata.call(this, token);
    }
  }
  function onexithardbreak() {
    this.data.atHardBreak = true;
  }
  function onexithtmlflow() {
    const data2 = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.value = data2;
  }
  function onexithtmltext() {
    const data2 = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.value = data2;
  }
  function onexitcodetext() {
    const data2 = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.value = data2;
  }
  function onexitlink() {
    const node2 = this.stack[this.stack.length - 1];
    if (this.data.inReference) {
      const referenceType = this.data.referenceType || "shortcut";
      node2.type += "Reference";
      node2.referenceType = referenceType;
      delete node2.url;
      delete node2.title;
    } else {
      delete node2.identifier;
      delete node2.label;
    }
    this.data.referenceType = void 0;
  }
  function onexitimage() {
    const node2 = this.stack[this.stack.length - 1];
    if (this.data.inReference) {
      const referenceType = this.data.referenceType || "shortcut";
      node2.type += "Reference";
      node2.referenceType = referenceType;
      delete node2.url;
      delete node2.title;
    } else {
      delete node2.identifier;
      delete node2.label;
    }
    this.data.referenceType = void 0;
  }
  function onexitlabeltext(token) {
    const string4 = this.sliceSerialize(token);
    const ancestor = this.stack[this.stack.length - 2];
    ancestor.label = decodeString(string4);
    ancestor.identifier = normalizeIdentifier(string4).toLowerCase();
  }
  function onexitlabel() {
    const fragment = this.stack[this.stack.length - 1];
    const value = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    this.data.inReference = true;
    if (node2.type === "link") {
      const children = fragment.children;
      node2.children = children;
    } else {
      node2.alt = value;
    }
  }
  function onexitresourcedestinationstring() {
    const data2 = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.url = data2;
  }
  function onexitresourcetitlestring() {
    const data2 = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.title = data2;
  }
  function onexitresource() {
    this.data.inReference = void 0;
  }
  function onenterreference() {
    this.data.referenceType = "collapsed";
  }
  function onexitreferencestring(token) {
    const label = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.label = label;
    node2.identifier = normalizeIdentifier(this.sliceSerialize(token)).toLowerCase();
    this.data.referenceType = "full";
  }
  function onexitcharacterreferencemarker(token) {
    this.data.characterReferenceType = token.type;
  }
  function onexitcharacterreferencevalue(token) {
    const data2 = this.sliceSerialize(token);
    const type = this.data.characterReferenceType;
    let value;
    if (type) {
      value = decodeNumericCharacterReference(data2, type === "characterReferenceMarkerNumeric" ? 10 : 16);
      this.data.characterReferenceType = void 0;
    } else {
      const result = decodeNamedCharacterReference(data2);
      value = result;
    }
    const tail = this.stack[this.stack.length - 1];
    tail.value += value;
  }
  function onexitcharacterreference(token) {
    const tail = this.stack.pop();
    tail.position.end = point3(token.end);
  }
  function onexitautolinkprotocol(token) {
    onexitdata.call(this, token);
    const node2 = this.stack[this.stack.length - 1];
    node2.url = this.sliceSerialize(token);
  }
  function onexitautolinkemail(token) {
    onexitdata.call(this, token);
    const node2 = this.stack[this.stack.length - 1];
    node2.url = "mailto:" + this.sliceSerialize(token);
  }
  function blockQuote2() {
    return {
      type: "blockquote",
      children: [],
      position: void 0
    };
  }
  function codeFlow() {
    return {
      type: "code",
      lang: null,
      meta: null,
      value: "",
      position: void 0
    };
  }
  function codeText2() {
    return {
      type: "inlineCode",
      value: "",
      position: void 0
    };
  }
  function definition3() {
    return {
      type: "definition",
      identifier: "",
      label: null,
      title: null,
      url: "",
      position: void 0
    };
  }
  function emphasis3() {
    return {
      type: "emphasis",
      children: [],
      position: void 0
    };
  }
  function heading3() {
    return {
      type: "heading",
      // @ts-expect-error `depth` will be set later.
      depth: 0,
      children: [],
      position: void 0
    };
  }
  function hardBreak3() {
    return {
      type: "break",
      position: void 0
    };
  }
  function html5() {
    return {
      type: "html",
      value: "",
      position: void 0
    };
  }
  function image3() {
    return {
      type: "image",
      title: null,
      url: "",
      alt: null,
      position: void 0
    };
  }
  function link3() {
    return {
      type: "link",
      title: null,
      url: "",
      children: [],
      position: void 0
    };
  }
  function list4(token) {
    return {
      type: "list",
      ordered: token.type === "listOrdered",
      start: null,
      spread: token._spread,
      children: [],
      position: void 0
    };
  }
  function listItem3(token) {
    return {
      type: "listItem",
      spread: token._spread,
      checked: null,
      children: [],
      position: void 0
    };
  }
  function paragraph3() {
    return {
      type: "paragraph",
      children: [],
      position: void 0
    };
  }
  function strong3() {
    return {
      type: "strong",
      children: [],
      position: void 0
    };
  }
  function text7() {
    return {
      type: "text",
      value: "",
      position: void 0
    };
  }
  function thematicBreak4() {
    return {
      type: "thematicBreak",
      position: void 0
    };
  }
}
function point3(d) {
  return {
    line: d.line,
    column: d.column,
    offset: d.offset
  };
}
function configure(combined, extensions) {
  let index3 = -1;
  while (++index3 < extensions.length) {
    const value = extensions[index3];
    if (Array.isArray(value)) {
      configure(combined, value);
    } else {
      extension(combined, value);
    }
  }
}
function extension(combined, extension2) {
  let key;
  for (key in extension2) {
    if (own2.call(extension2, key)) {
      switch (key) {
        case "canContainEols": {
          const right = extension2[key];
          if (right) {
            combined[key].push(...right);
          }
          break;
        }
        case "transforms": {
          const right = extension2[key];
          if (right) {
            combined[key].push(...right);
          }
          break;
        }
        case "afterExit":
        case "beforeEnter": {
          const right = extension2[key];
          if (right) {
            combined[key].push(right);
          }
          break;
        }
        case "enter":
        case "exit": {
          const right = extension2[key];
          if (right) {
            Object.assign(combined[key], right);
          }
          break;
        }
      }
    }
  }
}
function defaultOnError(left, right) {
  if (left) {
    throw new Error("Cannot close `" + left.type + "` (" + stringifyPosition({
      start: left.start,
      end: left.end
    }) + "): a different token (`" + right.type + "`, " + stringifyPosition({
      start: right.start,
      end: right.end
    }) + ") is open");
  }
  throw new Error("Cannot close document, a token (`" + right.type + "`, " + stringifyPosition({
    start: right.start,
    end: right.end
  }) + ") is still open");
}

// node_modules/.pnpm/remark-parse@11.0.0/node_modules/remark-parse/lib/index.js
function remarkParse(options) {
  const self2 = this;
  self2.parser = parser;
  function parser(doc) {
    return fromMarkdown(doc, {
      ...self2.data("settings"),
      ...options,
      // Note: these options are not in the readme.
      // The goal is for them to be set by plugins on `data` instead of being
      // passed by users.
      extensions: self2.data("micromarkExtensions") || [],
      mdastExtensions: self2.data("fromMarkdownExtensions") || []
    });
  }
}

// node_modules/.pnpm/mdast-util-to-hast@13.2.2/node_modules/mdast-util-to-hast/lib/handlers/blockquote.js
function blockquote(state, node2) {
  const result = {
    type: "element",
    tagName: "blockquote",
    properties: {},
    children: state.wrap(state.all(node2), true)
  };
  state.patch(node2, result);
  return state.applyData(node2, result);
}

// node_modules/.pnpm/mdast-util-to-hast@13.2.2/node_modules/mdast-util-to-hast/lib/handlers/break.js
function hardBreak(state, node2) {
  const result = { type: "element", tagName: "br", properties: {}, children: [] };
  state.patch(node2, result);
  return [state.applyData(node2, result), { type: "text", value: "\n" }];
}

// node_modules/.pnpm/mdast-util-to-hast@13.2.2/node_modules/mdast-util-to-hast/lib/handlers/code.js
function code(state, node2) {
  const value = node2.value ? node2.value + "\n" : "";
  const properties = {};
  const language = node2.lang ? node2.lang.split(/\s+/) : [];
  if (language.length > 0) {
    properties.className = ["language-" + language[0]];
  }
  let result = {
    type: "element",
    tagName: "code",
    properties,
    children: [{ type: "text", value }]
  };
  if (node2.meta) {
    result.data = { meta: node2.meta };
  }
  state.patch(node2, result);
  result = state.applyData(node2, result);
  result = { type: "element", tagName: "pre", properties: {}, children: [result] };
  state.patch(node2, result);
  return result;
}

// node_modules/.pnpm/mdast-util-to-hast@13.2.2/node_modules/mdast-util-to-hast/lib/handlers/delete.js
function strikethrough(state, node2) {
  const result = {
    type: "element",
    tagName: "del",
    properties: {},
    children: state.all(node2)
  };
  state.patch(node2, result);
  return state.applyData(node2, result);
}

// node_modules/.pnpm/mdast-util-to-hast@13.2.2/node_modules/mdast-util-to-hast/lib/handlers/emphasis.js
function emphasis(state, node2) {
  const result = {
    type: "element",
    tagName: "em",
    properties: {},
    children: state.all(node2)
  };
  state.patch(node2, result);
  return state.applyData(node2, result);
}

// node_modules/.pnpm/mdast-util-to-hast@13.2.2/node_modules/mdast-util-to-hast/lib/handlers/footnote-reference.js
function footnoteReference(state, node2) {
  const clobberPrefix = typeof state.options.clobberPrefix === "string" ? state.options.clobberPrefix : "user-content-";
  const id = String(node2.identifier).toUpperCase();
  const safeId = normalizeUri(id.toLowerCase());
  const index3 = state.footnoteOrder.indexOf(id);
  let counter;
  let reuseCounter = state.footnoteCounts.get(id);
  if (reuseCounter === void 0) {
    reuseCounter = 0;
    state.footnoteOrder.push(id);
    counter = state.footnoteOrder.length;
  } else {
    counter = index3 + 1;
  }
  reuseCounter += 1;
  state.footnoteCounts.set(id, reuseCounter);
  const link3 = {
    type: "element",
    tagName: "a",
    properties: {
      href: "#" + clobberPrefix + "fn-" + safeId,
      id: clobberPrefix + "fnref-" + safeId + (reuseCounter > 1 ? "-" + reuseCounter : ""),
      dataFootnoteRef: true,
      ariaDescribedBy: ["footnote-label"]
    },
    children: [{ type: "text", value: String(counter) }]
  };
  state.patch(node2, link3);
  const sup = {
    type: "element",
    tagName: "sup",
    properties: {},
    children: [link3]
  };
  state.patch(node2, sup);
  return state.applyData(node2, sup);
}

// node_modules/.pnpm/mdast-util-to-hast@13.2.2/node_modules/mdast-util-to-hast/lib/handlers/heading.js
function heading(state, node2) {
  const result = {
    type: "element",
    tagName: "h" + node2.depth,
    properties: {},
    children: state.all(node2)
  };
  state.patch(node2, result);
  return state.applyData(node2, result);
}

// node_modules/.pnpm/mdast-util-to-hast@13.2.2/node_modules/mdast-util-to-hast/lib/handlers/html.js
function html3(state, node2) {
  if (state.options.allowDangerousHtml) {
    const result = { type: "raw", value: node2.value };
    state.patch(node2, result);
    return state.applyData(node2, result);
  }
  return void 0;
}

// node_modules/.pnpm/mdast-util-to-hast@13.2.2/node_modules/mdast-util-to-hast/lib/revert.js
function revert(state, node2) {
  const subtype = node2.referenceType;
  let suffix = "]";
  if (subtype === "collapsed") {
    suffix += "[]";
  } else if (subtype === "full") {
    suffix += "[" + (node2.label || node2.identifier) + "]";
  }
  if (node2.type === "imageReference") {
    return [{ type: "text", value: "![" + node2.alt + suffix }];
  }
  const contents = state.all(node2);
  const head = contents[0];
  if (head && head.type === "text") {
    head.value = "[" + head.value;
  } else {
    contents.unshift({ type: "text", value: "[" });
  }
  const tail = contents[contents.length - 1];
  if (tail && tail.type === "text") {
    tail.value += suffix;
  } else {
    contents.push({ type: "text", value: suffix });
  }
  return contents;
}

// node_modules/.pnpm/mdast-util-to-hast@13.2.2/node_modules/mdast-util-to-hast/lib/handlers/image-reference.js
function imageReference(state, node2) {
  const id = String(node2.identifier).toUpperCase();
  const definition3 = state.definitionById.get(id);
  if (!definition3) {
    return revert(state, node2);
  }
  const properties = { src: normalizeUri(definition3.url || "") };
  if (node2.alt !== null && node2.alt !== void 0) {
    properties.alt = node2.alt;
  }
  if (definition3.title !== null && definition3.title !== void 0) {
    properties.title = definition3.title;
  }
  const result = { type: "element", tagName: "img", properties, children: [] };
  state.patch(node2, result);
  return state.applyData(node2, result);
}

// node_modules/.pnpm/mdast-util-to-hast@13.2.2/node_modules/mdast-util-to-hast/lib/handlers/image.js
function image(state, node2) {
  const properties = { src: normalizeUri(node2.url) };
  if (node2.alt !== null && node2.alt !== void 0) {
    properties.alt = node2.alt;
  }
  if (node2.title !== null && node2.title !== void 0) {
    properties.title = node2.title;
  }
  const result = { type: "element", tagName: "img", properties, children: [] };
  state.patch(node2, result);
  return state.applyData(node2, result);
}

// node_modules/.pnpm/mdast-util-to-hast@13.2.2/node_modules/mdast-util-to-hast/lib/handlers/inline-code.js
function inlineCode(state, node2) {
  const text7 = { type: "text", value: node2.value.replace(/\r?\n|\r/g, " ") };
  state.patch(node2, text7);
  const result = {
    type: "element",
    tagName: "code",
    properties: {},
    children: [text7]
  };
  state.patch(node2, result);
  return state.applyData(node2, result);
}

// node_modules/.pnpm/mdast-util-to-hast@13.2.2/node_modules/mdast-util-to-hast/lib/handlers/link-reference.js
function linkReference(state, node2) {
  const id = String(node2.identifier).toUpperCase();
  const definition3 = state.definitionById.get(id);
  if (!definition3) {
    return revert(state, node2);
  }
  const properties = { href: normalizeUri(definition3.url || "") };
  if (definition3.title !== null && definition3.title !== void 0) {
    properties.title = definition3.title;
  }
  const result = {
    type: "element",
    tagName: "a",
    properties,
    children: state.all(node2)
  };
  state.patch(node2, result);
  return state.applyData(node2, result);
}

// node_modules/.pnpm/mdast-util-to-hast@13.2.2/node_modules/mdast-util-to-hast/lib/handlers/link.js
function link(state, node2) {
  const properties = { href: normalizeUri(node2.url) };
  if (node2.title !== null && node2.title !== void 0) {
    properties.title = node2.title;
  }
  const result = {
    type: "element",
    tagName: "a",
    properties,
    children: state.all(node2)
  };
  state.patch(node2, result);
  return state.applyData(node2, result);
}

// node_modules/.pnpm/mdast-util-to-hast@13.2.2/node_modules/mdast-util-to-hast/lib/handlers/list-item.js
function listItem(state, node2, parent) {
  const results = state.all(node2);
  const loose = parent ? listLoose(parent) : listItemLoose(node2);
  const properties = {};
  const children = [];
  if (typeof node2.checked === "boolean") {
    const head = results[0];
    let paragraph3;
    if (head && head.type === "element" && head.tagName === "p") {
      paragraph3 = head;
    } else {
      paragraph3 = { type: "element", tagName: "p", properties: {}, children: [] };
      results.unshift(paragraph3);
    }
    if (paragraph3.children.length > 0) {
      paragraph3.children.unshift({ type: "text", value: " " });
    }
    paragraph3.children.unshift({
      type: "element",
      tagName: "input",
      properties: { type: "checkbox", checked: node2.checked, disabled: true },
      children: []
    });
    properties.className = ["task-list-item"];
  }
  let index3 = -1;
  while (++index3 < results.length) {
    const child = results[index3];
    if (loose || index3 !== 0 || child.type !== "element" || child.tagName !== "p") {
      children.push({ type: "text", value: "\n" });
    }
    if (child.type === "element" && child.tagName === "p" && !loose) {
      children.push(...child.children);
    } else {
      children.push(child);
    }
  }
  const tail = results[results.length - 1];
  if (tail && (loose || tail.type !== "element" || tail.tagName !== "p")) {
    children.push({ type: "text", value: "\n" });
  }
  const result = { type: "element", tagName: "li", properties, children };
  state.patch(node2, result);
  return state.applyData(node2, result);
}
function listLoose(node2) {
  let loose = false;
  if (node2.type === "list") {
    loose = node2.spread || false;
    const { children } = node2;
    let index3 = -1;
    while (!loose && ++index3 < children.length) {
      loose = listItemLoose(children[index3]);
    }
  }
  return loose;
}
function listItemLoose(node2) {
  const { spread } = node2;
  return spread === null || spread === void 0 ? node2.children.length > 1 : spread;
}

// node_modules/.pnpm/mdast-util-to-hast@13.2.2/node_modules/mdast-util-to-hast/lib/handlers/list.js
function list2(state, node2) {
  const properties = {};
  const results = state.all(node2);
  let index3 = -1;
  if (typeof node2.start === "number" && node2.start !== 1) {
    properties.start = node2.start;
  }
  while (++index3 < results.length) {
    const child = results[index3];
    if (child.type === "element" && child.tagName === "li" && child.properties && Array.isArray(child.properties.className) && child.properties.className.includes("task-list-item")) {
      properties.className = ["contains-task-list"];
      break;
    }
  }
  const result = {
    type: "element",
    tagName: node2.ordered ? "ol" : "ul",
    properties,
    children: state.wrap(results, true)
  };
  state.patch(node2, result);
  return state.applyData(node2, result);
}

// node_modules/.pnpm/mdast-util-to-hast@13.2.2/node_modules/mdast-util-to-hast/lib/handlers/paragraph.js
function paragraph(state, node2) {
  const result = {
    type: "element",
    tagName: "p",
    properties: {},
    children: state.all(node2)
  };
  state.patch(node2, result);
  return state.applyData(node2, result);
}

// node_modules/.pnpm/mdast-util-to-hast@13.2.2/node_modules/mdast-util-to-hast/lib/handlers/root.js
function root2(state, node2) {
  const result = { type: "root", children: state.wrap(state.all(node2)) };
  state.patch(node2, result);
  return state.applyData(node2, result);
}

// node_modules/.pnpm/mdast-util-to-hast@13.2.2/node_modules/mdast-util-to-hast/lib/handlers/strong.js
function strong(state, node2) {
  const result = {
    type: "element",
    tagName: "strong",
    properties: {},
    children: state.all(node2)
  };
  state.patch(node2, result);
  return state.applyData(node2, result);
}

// node_modules/.pnpm/mdast-util-to-hast@13.2.2/node_modules/mdast-util-to-hast/lib/handlers/table.js
function table(state, node2) {
  const rows = state.all(node2);
  const firstRow = rows.shift();
  const tableContent = [];
  if (firstRow) {
    const head = {
      type: "element",
      tagName: "thead",
      properties: {},
      children: state.wrap([firstRow], true)
    };
    state.patch(node2.children[0], head);
    tableContent.push(head);
  }
  if (rows.length > 0) {
    const body = {
      type: "element",
      tagName: "tbody",
      properties: {},
      children: state.wrap(rows, true)
    };
    const start2 = pointStart(node2.children[1]);
    const end = pointEnd(node2.children[node2.children.length - 1]);
    if (start2 && end) body.position = { start: start2, end };
    tableContent.push(body);
  }
  const result = {
    type: "element",
    tagName: "table",
    properties: {},
    children: state.wrap(tableContent, true)
  };
  state.patch(node2, result);
  return state.applyData(node2, result);
}

// node_modules/.pnpm/mdast-util-to-hast@13.2.2/node_modules/mdast-util-to-hast/lib/handlers/table-row.js
function tableRow(state, node2, parent) {
  const siblings = parent ? parent.children : void 0;
  const rowIndex = siblings ? siblings.indexOf(node2) : 1;
  const tagName = rowIndex === 0 ? "th" : "td";
  const align = parent && parent.type === "table" ? parent.align : void 0;
  const length = align ? align.length : node2.children.length;
  let cellIndex = -1;
  const cells = [];
  while (++cellIndex < length) {
    const cell = node2.children[cellIndex];
    const properties = {};
    const alignValue = align ? align[cellIndex] : void 0;
    if (alignValue) {
      properties.align = alignValue;
    }
    let result2 = { type: "element", tagName, properties, children: [] };
    if (cell) {
      result2.children = state.all(cell);
      state.patch(cell, result2);
      result2 = state.applyData(cell, result2);
    }
    cells.push(result2);
  }
  const result = {
    type: "element",
    tagName: "tr",
    properties: {},
    children: state.wrap(cells, true)
  };
  state.patch(node2, result);
  return state.applyData(node2, result);
}

// node_modules/.pnpm/mdast-util-to-hast@13.2.2/node_modules/mdast-util-to-hast/lib/handlers/table-cell.js
function tableCell(state, node2) {
  const result = {
    type: "element",
    tagName: "td",
    // Assume body cell.
    properties: {},
    children: state.all(node2)
  };
  state.patch(node2, result);
  return state.applyData(node2, result);
}

// node_modules/.pnpm/trim-lines@3.0.1/node_modules/trim-lines/index.js
var tab = 9;
var space = 32;
function trimLines(value) {
  const source = String(value);
  const search2 = /\r?\n|\r/g;
  let match = search2.exec(source);
  let last = 0;
  const lines = [];
  while (match) {
    lines.push(
      trimLine(source.slice(last, match.index), last > 0, true),
      match[0]
    );
    last = match.index + match[0].length;
    match = search2.exec(source);
  }
  lines.push(trimLine(source.slice(last), last > 0, false));
  return lines.join("");
}
function trimLine(value, start2, end) {
  let startIndex = 0;
  let endIndex = value.length;
  if (start2) {
    let code4 = value.codePointAt(startIndex);
    while (code4 === tab || code4 === space) {
      startIndex++;
      code4 = value.codePointAt(startIndex);
    }
  }
  if (end) {
    let code4 = value.codePointAt(endIndex - 1);
    while (code4 === tab || code4 === space) {
      endIndex--;
      code4 = value.codePointAt(endIndex - 1);
    }
  }
  return endIndex > startIndex ? value.slice(startIndex, endIndex) : "";
}

// node_modules/.pnpm/mdast-util-to-hast@13.2.2/node_modules/mdast-util-to-hast/lib/handlers/text.js
function text4(state, node2) {
  const result = { type: "text", value: trimLines(String(node2.value)) };
  state.patch(node2, result);
  return state.applyData(node2, result);
}

// node_modules/.pnpm/mdast-util-to-hast@13.2.2/node_modules/mdast-util-to-hast/lib/handlers/thematic-break.js
function thematicBreak2(state, node2) {
  const result = {
    type: "element",
    tagName: "hr",
    properties: {},
    children: []
  };
  state.patch(node2, result);
  return state.applyData(node2, result);
}

// node_modules/.pnpm/mdast-util-to-hast@13.2.2/node_modules/mdast-util-to-hast/lib/handlers/index.js
var handlers = {
  blockquote,
  break: hardBreak,
  code,
  delete: strikethrough,
  emphasis,
  footnoteReference,
  heading,
  html: html3,
  imageReference,
  image,
  inlineCode,
  linkReference,
  link,
  listItem,
  list: list2,
  paragraph,
  // @ts-expect-error: root is different, but hard to type.
  root: root2,
  strong,
  table,
  tableCell,
  tableRow,
  text: text4,
  thematicBreak: thematicBreak2,
  toml: ignore,
  yaml: ignore,
  definition: ignore,
  footnoteDefinition: ignore
};
function ignore() {
  return void 0;
}

// node_modules/.pnpm/@ungap+structured-clone@1.4.1/node_modules/@ungap/structured-clone/esm/types.js
var VOID = -1;
var PRIMITIVE = 0;
var ARRAY = 1;
var OBJECT = 2;
var DATE = 3;
var REGEXP = 4;
var MAP2 = 5;
var SET = 6;
var ERROR = 7;
var BIGINT = 8;

// node_modules/.pnpm/@ungap+structured-clone@1.4.1/node_modules/@ungap/structured-clone/esm/deserialize.js
var { defineProperty } = Object;
var { hasOwnProperty: hasOwnProperty2 } = Object.prototype;
var env = typeof self === "object" ? self : globalThis;
var guard = (name2, init) => {
  switch (name2) {
    case "Function":
    case "SharedWorker":
    case "Worker":
    case "eval":
    case "setInterval":
    case "setTimeout":
      throw new TypeError("unable to deserialize " + name2);
    case "AggregateError":
      return new env[name2]([], init);
  }
  return new env[name2](init);
};
var deserializer = ($, _) => {
  const as = (out, index3) => {
    $.set(index3, out);
    return out;
  };
  const unpair = (index3) => {
    if ($.has(index3))
      return $.get(index3);
    const [type, value] = _[index3];
    switch (type) {
      case PRIMITIVE:
      case VOID:
        return as(value, index3);
      case ARRAY: {
        const arr = as([], index3);
        for (const index4 of value)
          arr.push(unpair(index4));
        return arr;
      }
      case OBJECT: {
        const object = as({}, index3);
        for (const [key, index4] of value) {
          const k = unpair(key), value2 = unpair(index4);
          if (k === "__proto__") defineProperty(object, k, {
            value: value2,
            configurable: true,
            enumerable: true,
            writable: true
          });
          else object[k] = value2;
        }
        return object;
      }
      case DATE:
        return as(new Date(value), index3);
      case REGEXP: {
        const { source, flags } = value;
        return as(new RegExp(source, flags), index3);
      }
      case MAP2: {
        const map4 = as(/* @__PURE__ */ new Map(), index3);
        for (const [key, index4] of value)
          map4.set(unpair(key), unpair(index4));
        return map4;
      }
      case SET: {
        const set2 = as(/* @__PURE__ */ new Set(), index3);
        for (const index4 of value)
          set2.add(unpair(index4));
        return set2;
      }
      case ERROR: {
        const { name: name2, message } = value;
        const error = as(
          typeof env[name2] === "function" ? guard(name2, message) : new Error(message),
          index3
        );
        if (hasOwnProperty2.call(value, "cause"))
          defineProperty(error, "cause", {
            value: unpair(value.cause),
            configurable: true,
            writable: true
          });
        return error;
      }
      case BIGINT:
        return as(BigInt(value), index3);
      case "BigInt":
        return as(Object(BigInt(value)), index3);
      case "ArrayBuffer":
        return as(new Uint8Array(value).buffer, value);
      case "DataView": {
        const { buffer } = new Uint8Array(value);
        return as(new DataView(buffer), value);
      }
      case "-0":
        return -0;
    }
    return as(guard(type, value), index3);
  };
  return unpair;
};
var deserialize = (serialized) => deserializer(/* @__PURE__ */ new Map(), serialized)(0);

// node_modules/.pnpm/@ungap+structured-clone@1.4.1/node_modules/@ungap/structured-clone/esm/serialize.js
var EMPTY = "";
var { toString: toString2 } = {};
var { keys, is, getOwnPropertyDescriptor } = Object;
var typeOf = (value) => {
  const type = typeof value;
  if (type !== "object" || !value)
    return [PRIMITIVE, type];
  const asString = toString2.call(value).slice(8, -1);
  switch (asString) {
    case "Array":
      return [ARRAY, EMPTY];
    case "Object":
      return [OBJECT, EMPTY];
    case "Date":
      return [DATE, EMPTY];
    case "RegExp":
      return [REGEXP, EMPTY];
    case "Map":
      return [MAP2, EMPTY];
    case "Set":
      return [SET, EMPTY];
    case "DataView":
      return [ARRAY, asString];
  }
  if (asString.includes("Array"))
    return [ARRAY, asString];
  if (value instanceof Error)
    return [ERROR, value.name || "Error"];
  return [OBJECT, asString];
};
var shouldSkip = ([TYPE, type]) => TYPE === PRIMITIVE && (type === "function" || type === "symbol");
var serializer = (strict, json, $, _) => {
  const as = (out, value) => {
    const index3 = _.push(out) - 1;
    $.set(value, index3);
    return index3;
  };
  const pair2 = (value) => {
    if ($.has(value))
      return $.get(value);
    let [TYPE, type] = typeOf(value);
    switch (TYPE) {
      case PRIMITIVE: {
        let entry = value;
        switch (type) {
          case "bigint":
            TYPE = BIGINT;
            entry = value.toString();
            break;
          case "number":
            if (!value && is(value, -0))
              return _.push(["-0"]) - 1;
            break;
          case "function":
          case "symbol":
            if (strict)
              throw new TypeError("unable to serialize " + type);
            entry = null;
            break;
          case "undefined":
            return as([VOID], value);
        }
        return as([TYPE, entry], value);
      }
      case ARRAY: {
        if (type) {
          let spread = value;
          if (type === "DataView") {
            spread = new Uint8Array(value.buffer);
          } else if (type === "ArrayBuffer") {
            spread = new Uint8Array(value);
          }
          return as([type, [...spread]], value);
        }
        const arr = [];
        const index4 = as([TYPE, arr], value);
        for (const entry of value)
          arr.push(pair2(entry));
        return index4;
      }
      case OBJECT: {
        if (type) {
          switch (type) {
            case "BigInt":
              return as([type, value.toString()], value);
            case "Boolean":
            case "Number":
            case "String":
              return as([type, value.valueOf()], value);
          }
        }
        if (json && "toJSON" in value)
          return pair2(value.toJSON());
        const entries = [];
        const index4 = as([TYPE, entries], value);
        for (const key of keys(value)) {
          if (strict || !shouldSkip(typeOf(value[key])))
            entries.push([pair2(key), pair2(value[key])]);
        }
        return index4;
      }
      case DATE:
        return as([TYPE, isNaN(value.getTime()) ? EMPTY : value.toISOString()], value);
      case REGEXP: {
        const { source, flags } = value;
        return as([TYPE, { source, flags }], value);
      }
      case MAP2: {
        const entries = [];
        const index4 = as([TYPE, entries], value);
        for (const [key, entry] of value) {
          if (strict || !(shouldSkip(typeOf(key)) || shouldSkip(typeOf(entry))))
            entries.push([pair2(key), pair2(entry)]);
        }
        return index4;
      }
      case SET: {
        const entries = [];
        const index4 = as([TYPE, entries], value);
        for (const entry of value) {
          if (strict || !shouldSkip(typeOf(entry)))
            entries.push(pair2(entry));
        }
        return index4;
      }
    }
    const { message } = value;
    const error = { name: type, message };
    const index3 = as([TYPE, error], value);
    const descriptor = getOwnPropertyDescriptor(value, "cause");
    if (descriptor && "value" in descriptor) {
      const cause = descriptor.value;
      if (strict || !shouldSkip(typeOf(cause)))
        error.cause = pair2(cause);
    }
    return index3;
  };
  return pair2;
};
var serialize = (value, { json, lossy } = {}) => {
  const _ = [];
  return serializer(!(json || lossy), !!json, /* @__PURE__ */ new Map(), _)(value), _;
};

// node_modules/.pnpm/@ungap+structured-clone@1.4.1/node_modules/@ungap/structured-clone/esm/index.js
var esm_default = typeof structuredClone === "function" ? (
  /* c8 ignore start */
  (any, options) => options && ("json" in options || "lossy" in options) ? deserialize(serialize(any, options)) : structuredClone(any)
) : (any, options) => deserialize(serialize(any, options));

// node_modules/.pnpm/mdast-util-to-hast@13.2.2/node_modules/mdast-util-to-hast/lib/footer.js
function defaultFootnoteBackContent(_, rereferenceIndex) {
  const result = [{ type: "text", value: "\u21A9" }];
  if (rereferenceIndex > 1) {
    result.push({
      type: "element",
      tagName: "sup",
      properties: {},
      children: [{ type: "text", value: String(rereferenceIndex) }]
    });
  }
  return result;
}
function defaultFootnoteBackLabel(referenceIndex, rereferenceIndex) {
  return "Back to reference " + (referenceIndex + 1) + (rereferenceIndex > 1 ? "-" + rereferenceIndex : "");
}
function footer(state) {
  const clobberPrefix = typeof state.options.clobberPrefix === "string" ? state.options.clobberPrefix : "user-content-";
  const footnoteBackContent = state.options.footnoteBackContent || defaultFootnoteBackContent;
  const footnoteBackLabel = state.options.footnoteBackLabel || defaultFootnoteBackLabel;
  const footnoteLabel = state.options.footnoteLabel || "Footnotes";
  const footnoteLabelTagName = state.options.footnoteLabelTagName || "h2";
  const footnoteLabelProperties = state.options.footnoteLabelProperties || {
    className: ["sr-only"]
  };
  const contents = [];
  const listItems = [];
  let referenceIndex = -1;
  while (++referenceIndex < state.footnoteOrder.length) {
    const definition3 = state.footnoteById.get(
      state.footnoteOrder[referenceIndex]
    );
    if (definition3) {
      contents[referenceIndex] = state.all(definition3);
    }
  }
  referenceIndex = -1;
  while (++referenceIndex < state.footnoteOrder.length) {
    const definition3 = state.footnoteById.get(
      state.footnoteOrder[referenceIndex]
    );
    if (!definition3) {
      continue;
    }
    const content3 = contents[referenceIndex];
    const id = String(definition3.identifier).toUpperCase();
    const safeId = normalizeUri(id.toLowerCase());
    let rereferenceIndex = 0;
    const backReferences = [];
    const counts = state.footnoteCounts.get(id);
    while (counts !== void 0 && ++rereferenceIndex <= counts) {
      if (backReferences.length > 0) {
        backReferences.push({ type: "text", value: " " });
      }
      let children = typeof footnoteBackContent === "string" ? footnoteBackContent : footnoteBackContent(referenceIndex, rereferenceIndex);
      if (typeof children === "string") {
        children = { type: "text", value: children };
      }
      backReferences.push({
        type: "element",
        tagName: "a",
        properties: {
          href: "#" + clobberPrefix + "fnref-" + safeId + (rereferenceIndex > 1 ? "-" + rereferenceIndex : ""),
          dataFootnoteBackref: "",
          ariaLabel: typeof footnoteBackLabel === "string" ? footnoteBackLabel : footnoteBackLabel(referenceIndex, rereferenceIndex),
          className: ["data-footnote-backref"]
        },
        children: Array.isArray(children) ? children : [children]
      });
    }
    const tail = content3[content3.length - 1];
    if (tail && tail.type === "element" && tail.tagName === "p") {
      const tailTail = tail.children[tail.children.length - 1];
      if (tailTail && tailTail.type === "text") {
        tailTail.value += " ";
      } else {
        tail.children.push({ type: "text", value: " " });
      }
      tail.children.push(...backReferences);
    } else {
      content3.push(...backReferences);
    }
    const listItem3 = {
      type: "element",
      tagName: "li",
      properties: { id: clobberPrefix + "fn-" + safeId },
      children: state.wrap(content3, true)
    };
    state.patch(definition3, listItem3);
    listItems.push(listItem3);
  }
  if (listItems.length === 0) {
    return;
  }
  return {
    type: "element",
    tagName: "section",
    properties: { dataFootnotes: true, className: ["footnotes"] },
    children: [
      {
        type: "element",
        tagName: footnoteLabelTagName,
        properties: {
          ...esm_default(footnoteLabelProperties),
          id: "footnote-label"
        },
        children: [{ type: "text", value: footnoteLabel }]
      },
      { type: "text", value: "\n" },
      {
        type: "element",
        tagName: "ol",
        properties: {},
        children: state.wrap(listItems, true)
      },
      { type: "text", value: "\n" }
    ]
  };
}

// node_modules/.pnpm/unist-util-is@6.0.2/node_modules/unist-util-is/lib/index.js
var convert = (
  // Note: overloads in JSDoc can’t yet use different `@template`s.
  /**
   * @type {(
   *   (<Condition extends ReadonlyArray<string>>(test: Condition) => string extends Condition[number] ? Check : (node: unknown, index?: number | null | undefined, parent?: Parent | null | undefined, context?: unknown) => node is Node & {type: Condition[number]}) &
   *   (<Condition extends string>(test: Condition) => (node: unknown, index?: number | null | undefined, parent?: Parent | null | undefined, context?: unknown) => node is Node & {type: Condition}) &
   *   (<Condition extends Props>(test: Condition) => (node: unknown, index?: number | null | undefined, parent?: Parent | null | undefined, context?: unknown) => node is Node & Condition) &
   *   (<Thing extends Node>(test: (node: Node, index?: number | undefined, parent?: Parent | undefined) => node is Thing) => (node: unknown, index?: number | null | undefined, parent?: Parent | null | undefined, context?: unknown) => node is Thing) &
   *   ((test?: null | undefined) => (node?: unknown, index?: number | null | undefined, parent?: Parent | null | undefined, context?: unknown) => node is Node) &
   *   ((test?: Test) => Check)
   * )}
   */
  /**
   * Generate a check from a test.
   *
   * @param {Test} [test]
   *   Test for a specific node.
   * @returns {Check}
   *   Check.
   */
  (function(test) {
    if (test === null || test === void 0) {
      return ok2;
    }
    if (typeof test === "function") {
      return castFactory(test);
    }
    if (typeof test === "object") {
      return Array.isArray(test) ? anyFactory(test) : (
        // Cast because `ReadonlyArray` goes into the above but `isArray`
        // narrows to `Array`.
        propertiesFactory(
          /** @type {Props} */
          test
        )
      );
    }
    if (typeof test === "string") {
      return typeFactory(test);
    }
    throw new Error("Expected function, string, or object as test");
  })
);
function anyFactory(tests) {
  const checks2 = [];
  let index3 = -1;
  while (++index3 < tests.length) {
    checks2[index3] = convert(tests[index3]);
  }
  return castFactory(any);
  function any(...parameters) {
    let index4 = -1;
    while (++index4 < checks2.length) {
      if (checks2[index4].apply(this, parameters)) return true;
    }
    return false;
  }
}
function propertiesFactory(check2) {
  const checkAsRecord = (
    /** @type {Record<string, unknown>} */
    check2
  );
  return castFactory(all2);
  function all2(node2) {
    const nodeAsRecord = (
      /** @type {Record<string, unknown>} */
      /** @type {unknown} */
      node2
    );
    let key;
    for (key in check2) {
      if (nodeAsRecord[key] !== checkAsRecord[key]) return false;
    }
    return true;
  }
}
function typeFactory(check2) {
  return castFactory(type);
  function type(node2) {
    return node2 && node2.type === check2;
  }
}
function castFactory(testFunction) {
  return check2;
  function check2(value, index3, parent) {
    return Boolean(
      looksLikeANode(value) && testFunction.call(
        this,
        value,
        typeof index3 === "number" ? index3 : void 0,
        parent || void 0
      )
    );
  }
}
function ok2() {
  return true;
}
function looksLikeANode(value) {
  return value !== null && typeof value === "object" && "type" in value;
}

// node_modules/.pnpm/unist-util-visit-parents@6.1.0/node_modules/unist-util-visit-parents/lib/color.js
function color(d) {
  return d;
}

// node_modules/.pnpm/unist-util-visit-parents@6.1.0/node_modules/unist-util-visit-parents/lib/index.js
var empty2 = [];
var CONTINUE = true;
var EXIT = false;
var SKIP3 = "skip";
function visitParents(tree, testOrEnterOrVisitors, enterOrVisitorsOrReverse, reverse) {
  if (!tree || typeof tree !== "object") {
    throw new Error("Unexpected value `" + tree + "` for `tree`, expected node");
  }
  let preorder = true;
  let check2;
  let visitors;
  let enter;
  let exit3;
  if (typeof enterOrVisitorsOrReverse === "function" || enterOrVisitorsOrReverse && typeof enterOrVisitorsOrReverse === "object") {
    check2 = /** @type {Test} */
    testOrEnterOrVisitors;
    visitors = enterOrVisitorsOrReverse;
    if (reverse) preorder = false;
  } else {
    visitors = /** @type {Visitors | Visitor} */
    testOrEnterOrVisitors;
    if (enterOrVisitorsOrReverse) preorder = false;
  }
  if (typeof visitors === "function") {
    enter = visitors;
  } else if (visitors && typeof visitors === "object") {
    if (visitors.enter === null || visitors.enter === void 0) {
    } else if (typeof visitors.enter === "function") {
      enter = visitors.enter;
    } else {
      throw new Error(
        "Unexpected value `" + visitors.enter + "` for `visitors.enter`, expected optional visitor"
      );
    }
    if (typeof visitors.exit === "function") {
      exit3 = visitors.exit;
    } else {
      throw new Error(
        "Unexpected value `" + visitors.exit + "` for `visitors.exit`, expected visitor (pass a visitor directly if you only want an enter visitor)"
      );
    }
  } else {
    throw new Error(
      "Unexpected value `" + visitors + "` for `enter` or `visitors`, expected visitor or object with visitors"
    );
  }
  const is3 = convert(check2);
  const step = preorder ? 1 : -1;
  factory(tree, void 0, [])();
  function factory(node2, index3, parents) {
    const value = (
      /** @type {Record<string, unknown>} */
      node2 && typeof node2 === "object" ? node2 : {}
    );
    if (typeof value.type === "string") {
      const name2 = (
        // `hast`
        typeof value.tagName === "string" ? value.tagName : (
          // `xast`
          typeof value.name === "string" ? value.name : void 0
        )
      );
      Object.defineProperty(visit4, "name", {
        value: "node (" + color(node2.type + (name2 ? "<" + name2 + ">" : "")) + ")"
      });
    }
    return visit4;
    function visit4() {
      const matches = !check2 || is3(node2, index3, parents[parents.length - 1] || void 0);
      let result = empty2;
      if (enter && matches) {
        result = toResult(enter(node2, parents, index3));
        if (result[0] === EXIT) {
          return result;
        }
      }
      if ("children" in node2 && node2.children) {
        const nodeAsParent = (
          /** @type {UnistParent} */
          node2
        );
        if (nodeAsParent.children && result[0] !== SKIP3) {
          let offset = (preorder ? -1 : nodeAsParent.children.length) + step;
          const grandparents = [...parents, nodeAsParent];
          while (offset > -1 && offset < nodeAsParent.children.length) {
            const child = nodeAsParent.children[offset];
            const subresult = factory(child, offset, grandparents)();
            if (subresult[0] === EXIT) {
              return subresult;
            }
            offset = typeof subresult[1] === "number" ? subresult[1] : offset + step;
          }
        }
      }
      if (exit3 && matches) {
        const exitResult = toResult(exit3(node2, parents, index3));
        if (exitResult[0] === SKIP3) {
          throw new Error(
            "Unexpected value `" + exitResult[0] + "` from `exit`, expected `CONTINUE`, `EXIT`, index, or nothing"
          );
        }
        if (exitResult[0] === EXIT || typeof exitResult[1] === "number") {
          return exitResult;
        }
      }
      return result;
    }
  }
}
function toResult(value) {
  if (Array.isArray(value)) {
    return value;
  }
  if (typeof value === "number") {
    return [CONTINUE, value];
  }
  return value === null || value === void 0 ? empty2 : [value];
}

// node_modules/.pnpm/unist-util-visit@5.2.0/node_modules/unist-util-visit/lib/index.js
function visit3(tree, testOrEnterOrVisitors, enterOrVisitorsOrReverse, maybeReverse) {
  let check2;
  let visitors;
  let reverse;
  if (typeof enterOrVisitorsOrReverse === "function" || enterOrVisitorsOrReverse && typeof enterOrVisitorsOrReverse === "object") {
    check2 = /** @type {Test} */
    testOrEnterOrVisitors;
    visitors = enterOrVisitorsOrReverse;
    reverse = maybeReverse;
  } else {
    visitors = /** @type {Visitor | Visitors} */
    testOrEnterOrVisitors;
    reverse = enterOrVisitorsOrReverse;
  }
  if (typeof visitors === "function") {
    visitParents(tree, check2, wrap(visitors), reverse);
  } else {
    visitParents(tree, check2, wrapVisitors(visitors), reverse);
  }
}
function wrapVisitors(visitors) {
  if (!visitors || typeof visitors !== "object") return visitors;
  return {
    enter: typeof visitors.enter === "function" ? wrap(visitors.enter) : visitors.enter,
    exit: typeof visitors.exit === "function" ? wrap(visitors.exit) : visitors.exit
  };
}
function wrap(visitor) {
  return overload;
  function overload(node2, parents, index3) {
    return visitor(node2, index3, parents[parents.length - 1]);
  }
}

// node_modules/.pnpm/mdast-util-to-hast@13.2.2/node_modules/mdast-util-to-hast/lib/state.js
var own3 = {}.hasOwnProperty;
var emptyOptions3 = {};
function createState(tree, options) {
  const settings = options || emptyOptions3;
  const definitionById = /* @__PURE__ */ new Map();
  const footnoteById = /* @__PURE__ */ new Map();
  const footnoteCounts = /* @__PURE__ */ new Map();
  const handlers2 = { ...handlers, ...settings.handlers };
  const state = {
    all: all2,
    applyData,
    definitionById,
    footnoteById,
    footnoteCounts,
    footnoteOrder: [],
    handlers: handlers2,
    one: one3,
    options: settings,
    patch,
    wrap: wrap2
  };
  visit3(tree, function(node2) {
    if (node2.type === "definition" || node2.type === "footnoteDefinition") {
      const id = String(node2.identifier).toUpperCase();
      if (node2.type === "definition") {
        if (!definitionById.has(id)) {
          definitionById.set(id, node2);
        }
      } else if (!footnoteById.has(id)) {
        footnoteById.set(id, node2);
      }
    }
  });
  return state;
  function one3(node2, parent) {
    const { type } = node2;
    const handle2 = state.handlers[type];
    if (own3.call(state.handlers, type) && handle2) {
      return handle2(state, node2, parent);
    }
    if (state.options.passThrough && state.options.passThrough.includes(type)) {
      if ("children" in node2) {
        const { children, ...shallow } = node2;
        return { ...esm_default(shallow), children: state.all(node2) };
      }
      return esm_default(node2);
    }
    const unknown = state.options.unknownHandler || defaultUnknownHandler;
    return unknown(state, node2, parent);
  }
  function all2(parent) {
    const values = [];
    if ("children" in parent) {
      const nodes = parent.children;
      let index3 = -1;
      while (++index3 < nodes.length) {
        const result = state.one(nodes[index3], parent);
        if (result) {
          if (index3 && nodes[index3 - 1].type === "break") {
            if (!Array.isArray(result) && result.type === "text") {
              result.value = trimMarkdownSpaceStart(result.value);
            }
            if (!Array.isArray(result) && result.type === "element") {
              const head = result.children[0];
              if (head && head.type === "text") {
                head.value = trimMarkdownSpaceStart(head.value);
              }
            }
          }
          if (Array.isArray(result)) {
            values.push(...result);
          } else {
            values.push(result);
          }
        }
      }
    }
    return values;
  }
}
function patch(from, to) {
  if (from.position) to.position = position(from);
}
function applyData(from, to) {
  let result = to;
  if (from && from.data) {
    const { hChildren, hName, hProperties } = from.data;
    if (typeof hName === "string") {
      if (result.type === "element") {
        result.tagName = hName;
      } else {
        const children = "children" in result ? result.children : [result];
        result = { type: "element", tagName: hName, properties: {}, children };
      }
    }
    if (result.type === "element" && hProperties) {
      Object.assign(result.properties, esm_default(hProperties));
    }
    if ("children" in result && result.children && hChildren !== null && hChildren !== void 0) {
      result.children = hChildren;
    }
  }
  return result;
}
function defaultUnknownHandler(state, node2) {
  const data = node2.data || {};
  const result = "value" in node2 && !(own3.call(data, "hProperties") || own3.call(data, "hChildren")) ? { type: "text", value: node2.value } : {
    type: "element",
    tagName: "div",
    properties: {},
    children: state.all(node2)
  };
  state.patch(node2, result);
  return state.applyData(node2, result);
}
function wrap2(nodes, loose) {
  const result = [];
  let index3 = -1;
  if (loose) {
    result.push({ type: "text", value: "\n" });
  }
  while (++index3 < nodes.length) {
    if (index3) result.push({ type: "text", value: "\n" });
    result.push(nodes[index3]);
  }
  if (loose && nodes.length > 0) {
    result.push({ type: "text", value: "\n" });
  }
  return result;
}
function trimMarkdownSpaceStart(value) {
  let index3 = 0;
  let code4 = value.charCodeAt(index3);
  while (code4 === 9 || code4 === 32) {
    index3++;
    code4 = value.charCodeAt(index3);
  }
  return value.slice(index3);
}

// node_modules/.pnpm/mdast-util-to-hast@13.2.2/node_modules/mdast-util-to-hast/lib/index.js
function toHast(tree, options) {
  const state = createState(tree, options);
  const node2 = state.one(tree, void 0);
  const foot = footer(state);
  const result = Array.isArray(node2) ? { type: "root", children: node2 } : node2 || { type: "root", children: [] };
  if (foot) {
    ok("children" in result);
    result.children.push({ type: "text", value: "\n" }, foot);
  }
  return result;
}

// node_modules/.pnpm/remark-rehype@11.1.2/node_modules/remark-rehype/lib/index.js
function remarkRehype(destination, options) {
  if (destination && "run" in destination) {
    return async function(tree, file) {
      const hastTree = (
        /** @type {HastRoot} */
        toHast(tree, { file, ...options })
      );
      await destination.run(hastTree, file);
    };
  }
  return function(tree, file) {
    return (
      /** @type {HastRoot} */
      toHast(tree, { file, ...destination || options })
    );
  };
}

// node_modules/.pnpm/bail@2.0.2/node_modules/bail/index.js
function bail(error) {
  if (error) {
    throw error;
  }
}

// node_modules/.pnpm/unified@11.0.6/node_modules/unified/lib/index.js
var import_extend = __toESM(require_extend(), 1);

// node_modules/.pnpm/is-plain-obj@4.1.0/node_modules/is-plain-obj/index.js
function isPlainObject(value) {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const prototype = Object.getPrototypeOf(value);
  return (prototype === null || prototype === Object.prototype || Object.getPrototypeOf(prototype) === null) && !(Symbol.toStringTag in value) && !(Symbol.iterator in value);
}

// node_modules/.pnpm/trough@2.2.0/node_modules/trough/lib/index.js
function trough() {
  const fns = [];
  const pipeline = { run, use };
  return pipeline;
  function run(...values) {
    let middlewareIndex = -1;
    const callback = values.pop();
    if (typeof callback !== "function") {
      throw new TypeError("Expected function as last argument, not " + callback);
    }
    next(null, ...values);
    function next(error, ...output) {
      const fn = fns[++middlewareIndex];
      let index3 = -1;
      if (error) {
        callback(error);
        return;
      }
      while (++index3 < values.length) {
        if (output[index3] === null || output[index3] === void 0) {
          output[index3] = values[index3];
        }
      }
      values = output;
      if (fn) {
        wrap3(fn, next)(...output);
      } else {
        callback(null, ...output);
      }
    }
  }
  function use(middelware) {
    if (typeof middelware !== "function") {
      throw new TypeError(
        "Expected `middelware` to be a function, not " + middelware
      );
    }
    fns.push(middelware);
    return pipeline;
  }
}
function wrap3(middleware, callback) {
  let called;
  return wrapped;
  function wrapped(...parameters) {
    const fnExpectsCallback = middleware.length > parameters.length;
    let result;
    if (fnExpectsCallback) {
      parameters.push(done);
    }
    try {
      result = middleware.apply(this, parameters);
    } catch (error) {
      const exception = (
        /** @type {Error} */
        error
      );
      if (fnExpectsCallback && called) {
        throw exception;
      }
      return done(exception);
    }
    if (!fnExpectsCallback) {
      if (result && result.then && typeof result.then === "function") {
        result.then(then, done);
      } else if (result instanceof Error) {
        done(result);
      } else {
        then(result);
      }
    }
  }
  function done(error, ...output) {
    if (!called) {
      called = true;
      callback(error, ...output);
    }
  }
  function then(value) {
    done(null, value);
  }
}

// node_modules/.pnpm/vfile@6.0.4/node_modules/vfile/lib/minpath.browser.js
var minpath = { basename, dirname, extname, join, sep: "/" };
function basename(path2, extname2) {
  if (extname2 !== void 0 && typeof extname2 !== "string") {
    throw new TypeError('"ext" argument must be a string');
  }
  assertPath(path2);
  let start2 = 0;
  let end = -1;
  let index3 = path2.length;
  let seenNonSlash;
  if (extname2 === void 0 || extname2.length === 0 || extname2.length > path2.length) {
    while (index3--) {
      if (path2.codePointAt(index3) === 47) {
        if (seenNonSlash) {
          start2 = index3 + 1;
          break;
        }
      } else if (end < 0) {
        seenNonSlash = true;
        end = index3 + 1;
      }
    }
    return end < 0 ? "" : path2.slice(start2, end);
  }
  if (extname2 === path2) {
    return "";
  }
  let firstNonSlashEnd = -1;
  let extnameIndex = extname2.length - 1;
  while (index3--) {
    if (path2.codePointAt(index3) === 47) {
      if (seenNonSlash) {
        start2 = index3 + 1;
        break;
      }
    } else {
      if (firstNonSlashEnd < 0) {
        seenNonSlash = true;
        firstNonSlashEnd = index3 + 1;
      }
      if (extnameIndex > -1) {
        if (path2.codePointAt(index3) === extname2.codePointAt(extnameIndex--)) {
          if (extnameIndex < 0) {
            end = index3;
          }
        } else {
          extnameIndex = -1;
          end = firstNonSlashEnd;
        }
      }
    }
  }
  if (start2 === end) {
    end = firstNonSlashEnd;
  } else if (end < 0) {
    end = path2.length;
  }
  return path2.slice(start2, end);
}
function dirname(path2) {
  assertPath(path2);
  if (path2.length === 0) {
    return ".";
  }
  let end = -1;
  let index3 = path2.length;
  let unmatchedSlash;
  while (--index3) {
    if (path2.codePointAt(index3) === 47) {
      if (unmatchedSlash) {
        end = index3;
        break;
      }
    } else if (!unmatchedSlash) {
      unmatchedSlash = true;
    }
  }
  return end < 0 ? path2.codePointAt(0) === 47 ? "/" : "." : end === 1 && path2.codePointAt(0) === 47 ? "//" : path2.slice(0, end);
}
function extname(path2) {
  assertPath(path2);
  let index3 = path2.length;
  let end = -1;
  let startPart = 0;
  let startDot = -1;
  let preDotState = 0;
  let unmatchedSlash;
  while (index3--) {
    const code4 = path2.codePointAt(index3);
    if (code4 === 47) {
      if (unmatchedSlash) {
        startPart = index3 + 1;
        break;
      }
      continue;
    }
    if (end < 0) {
      unmatchedSlash = true;
      end = index3 + 1;
    }
    if (code4 === 46) {
      if (startDot < 0) {
        startDot = index3;
      } else if (preDotState !== 1) {
        preDotState = 1;
      }
    } else if (startDot > -1) {
      preDotState = -1;
    }
  }
  if (startDot < 0 || end < 0 || // We saw a non-dot character immediately before the dot.
  preDotState === 0 || // The (right-most) trimmed path component is exactly `..`.
  preDotState === 1 && startDot === end - 1 && startDot === startPart + 1) {
    return "";
  }
  return path2.slice(startDot, end);
}
function join(...segments) {
  let index3 = -1;
  let joined;
  while (++index3 < segments.length) {
    assertPath(segments[index3]);
    if (segments[index3]) {
      joined = joined === void 0 ? segments[index3] : joined + "/" + segments[index3];
    }
  }
  return joined === void 0 ? "." : normalize2(joined);
}
function normalize2(path2) {
  assertPath(path2);
  const absolute = path2.codePointAt(0) === 47;
  let value = normalizeString(path2, !absolute);
  if (value.length === 0 && !absolute) {
    value = ".";
  }
  if (value.length > 0 && path2.codePointAt(path2.length - 1) === 47) {
    value += "/";
  }
  return absolute ? "/" + value : value;
}
function normalizeString(path2, allowAboveRoot) {
  let result = "";
  let lastSegmentLength = 0;
  let lastSlash = -1;
  let dots = 0;
  let index3 = -1;
  let code4;
  while (++index3 <= path2.length) {
    if (index3 < path2.length) {
      code4 = path2.codePointAt(index3);
    } else if (code4 === 47) {
      break;
    } else {
      code4 = 47;
    }
    if (code4 === 47) {
      if (lastSlash === index3 - 1 || dots === 1) {
      } else if (lastSlash !== index3 - 1 && dots === 2) {
        if (result.length < 2 || lastSegmentLength !== 2 || result.codePointAt(result.length - 1) !== 46 || result.codePointAt(result.length - 2) !== 46) {
          if (result.length > 2) {
            const lastSlashIndex = result.lastIndexOf("/");
            if (lastSlashIndex !== result.length - 1) {
              if (lastSlashIndex === -1) {
                result = "";
                lastSegmentLength = 0;
              } else {
                result = result.slice(0, lastSlashIndex);
                lastSegmentLength = result.length - 1 - result.lastIndexOf("/");
              }
              lastSlash = index3;
              dots = 0;
              continue;
            }
          } else if (result.length > 0) {
            result = "";
            lastSegmentLength = 0;
            lastSlash = index3;
            dots = 0;
            continue;
          }
        }
        if (allowAboveRoot) {
          result = result.length > 0 ? result + "/.." : "..";
          lastSegmentLength = 2;
        }
      } else {
        if (result.length > 0) {
          result += "/" + path2.slice(lastSlash + 1, index3);
        } else {
          result = path2.slice(lastSlash + 1, index3);
        }
        lastSegmentLength = index3 - lastSlash - 1;
      }
      lastSlash = index3;
      dots = 0;
    } else if (code4 === 46 && dots > -1) {
      dots++;
    } else {
      dots = -1;
    }
  }
  return result;
}
function assertPath(path2) {
  if (typeof path2 !== "string") {
    throw new TypeError(
      "Path must be a string. Received " + JSON.stringify(path2)
    );
  }
}

// node_modules/.pnpm/vfile@6.0.4/node_modules/vfile/lib/minproc.browser.js
var minproc = { cwd };
function cwd() {
  return "/";
}

// node_modules/.pnpm/vfile@6.0.4/node_modules/vfile/lib/minurl.shared.js
function isUrl(fileUrlOrPath) {
  return Boolean(
    fileUrlOrPath !== null && typeof fileUrlOrPath === "object" && "href" in fileUrlOrPath && fileUrlOrPath.href && "protocol" in fileUrlOrPath && fileUrlOrPath.protocol && // @ts-expect-error: indexing is fine.
    fileUrlOrPath.auth === void 0
  );
}

// node_modules/.pnpm/vfile@6.0.4/node_modules/vfile/lib/minurl.browser.js
function urlToPath(path2) {
  if (typeof path2 === "string") {
    path2 = new URL(path2);
  } else if (!isUrl(path2)) {
    const error = new TypeError(
      'The "path" argument must be of type string or an instance of URL. Received `' + path2 + "`"
    );
    error.code = "ERR_INVALID_ARG_TYPE";
    throw error;
  }
  if (path2.protocol !== "file:") {
    const error = new TypeError("The URL must be of scheme file");
    error.code = "ERR_INVALID_URL_SCHEME";
    throw error;
  }
  return getPathFromURLPosix(path2);
}
function getPathFromURLPosix(url) {
  if (url.hostname !== "") {
    const error = new TypeError(
      'File URL host must be "localhost" or empty on darwin'
    );
    error.code = "ERR_INVALID_FILE_URL_HOST";
    throw error;
  }
  const { pathname } = url;
  let index3 = -1;
  while (++index3 < pathname.length) {
    if (pathname.codePointAt(index3) === 37 && pathname.codePointAt(index3 + 1) === 50) {
      const third = pathname.codePointAt(index3 + 2);
      if (third === 70 || third === 102) {
        const error = new TypeError(
          "File URL path must not include encoded / characters"
        );
        error.code = "ERR_INVALID_FILE_URL_PATH";
        throw error;
      }
    }
  }
  return decodeURIComponent(pathname);
}

// node_modules/.pnpm/vfile@6.0.4/node_modules/vfile/lib/index.js
var order = (
  /** @type {const} */
  [
    "cwd",
    "data",
    "value",
    "history",
    "path",
    "basename",
    "stem",
    "extname",
    "dirname"
  ]
);
var VFile = class {
  /**
   * Create a new virtual file.
   *
   * `options` is treated as:
   *
   * *   `string` or `Uint8Array` — `{value: options}`
   * *   `URL` — `{path: options}`
   * *   `VFile` — shallow copies its data over to the new file
   * *   `object` — all fields are shallow copied over to the new file
   *
   * Path related fields are set in the following order
   * (least specific to most specific):
   * `history`,
   * `path`,
   * `basename`,
   * `stem`,
   * `extname`,
   * `dirname`.
   *
   * You cannot set `dirname` or `extname` without setting either `history`,
   * `path`,
   * `basename`,
   * or `stem` too.
   *
   * @param {Compatible | null | undefined} [value]
   *   File value.
   * @returns
   *   New instance.
   */
  constructor(value) {
    let options;
    if (!value) {
      options = {};
    } else if (isUrl(value)) {
      options = { path: value };
    } else if (typeof value === "string" || isUint8Array(value)) {
      options = { value };
    } else {
      options = value;
    }
    this.cwd = typeof options.cwd === "string" ? "" : minproc.cwd();
    this.data = {};
    this.history = [];
    this.messages = [];
    this.value;
    this.map;
    this.result;
    this.stored;
    let index3 = -1;
    while (++index3 < order.length) {
      const field2 = order[index3];
      if (field2 in options && options[field2] !== void 0 && options[field2] !== null) {
        this[field2] = field2 === "history" ? [...options[field2]] : options[field2];
      }
    }
    let field;
    for (field in options) {
      if (!order.includes(field)) {
        this[field] = options[field];
      }
    }
  }
  /**
   * Get the basename (including extname) (example: `'index.min.js'`).
   *
   * @returns {string | undefined}
   *   Basename.
   */
  get basename() {
    return typeof this.path === "string" ? minpath.basename(this.path) : void 0;
  }
  /**
   * Set basename (including extname) (`'index.min.js'`).
   *
   * Cannot contain path separators
   * (`'/'` on unix, macOS, and browsers, `'\'` on windows).
   * Cannot be nullified (use `file.path = file.dirname` instead).
   *
   * @param {string} basename
   *   Basename.
   * @returns {undefined}
   *   Nothing.
   */
  set basename(basename2) {
    assertNonEmpty(basename2, "basename");
    assertPart(basename2, "basename");
    assertNonTraversal(basename2, "basename");
    this.path = minpath.join(this.dirname || "", basename2);
  }
  /**
   * Get the parent path (example: `'~'`).
   *
   * @returns {string | undefined}
   *   Dirname.
   */
  get dirname() {
    return typeof this.path === "string" ? minpath.dirname(this.path) : void 0;
  }
  /**
   * Set the parent path (example: `'~'`).
   *
   * Cannot be set if there’s no `path` yet.
   *
   * @param {string | undefined} dirname
   *   Dirname.
   * @returns {undefined}
   *   Nothing.
   */
  set dirname(dirname2) {
    assertPath2(this.basename, "dirname");
    this.path = minpath.join(dirname2 || "", this.basename);
  }
  /**
   * Get the extname (including dot) (example: `'.js'`).
   *
   * @returns {string | undefined}
   *   Extname.
   */
  get extname() {
    return typeof this.path === "string" ? minpath.extname(this.path) : void 0;
  }
  /**
   * Set the extname (including dot) (example: `'.js'`).
   *
   * Cannot contain path separators
   * (`'/'` on unix, macOS, and browsers, `'\'` on windows).
   * Cannot be set if there’s no `path` yet.
   *
   * @param {string | undefined} extname
   *   Extname.
   * @returns {undefined}
   *   Nothing.
   */
  set extname(extname2) {
    assertPart(extname2, "extname");
    assertPath2(this.dirname, "extname");
    if (extname2) {
      if (extname2.codePointAt(0) !== 46) {
        throw new Error("`extname` must start with `.`");
      }
      if (extname2.includes(".", 1)) {
        throw new Error("`extname` cannot contain multiple dots");
      }
    }
    this.path = minpath.join(this.dirname, this.stem + (extname2 || ""));
  }
  /**
   * Get the full path (example: `'~/index.min.js'`).
   *
   * @returns {string}
   *   Path.
   */
  get path() {
    return this.history[this.history.length - 1];
  }
  /**
   * Set the full path (example: `'~/index.min.js'`).
   *
   * Cannot be nullified.
   * You can set a file URL
   * (a `URL` object with a `file:` protocol)
   * which will be turned into a path with `url.fileURLToPath`.
   *
   * @param {URL | string} path
   *   Path.
   * @returns {undefined}
   *   Nothing.
   */
  set path(path2) {
    if (isUrl(path2)) {
      path2 = urlToPath(path2);
    }
    assertNonEmpty(path2, "path");
    if (this.path !== path2) {
      this.history.push(path2);
    }
  }
  /**
   * Get the stem (basename w/o extname) (example: `'index.min'`).
   *
   * @returns {string | undefined}
   *   Stem.
   */
  get stem() {
    return typeof this.path === "string" ? minpath.basename(this.path, this.extname) : void 0;
  }
  /**
   * Set the stem (basename w/o extname) (example: `'index.min'`).
   *
   * Cannot contain path separators
   * (`'/'` on unix, macOS, and browsers, `'\'` on windows).
   * Cannot be nullified (use `file.path = file.dirname` instead).
   *
   * @param {string} stem
   *   Stem.
   * @returns {undefined}
   *   Nothing.
   */
  set stem(stem) {
    assertNonEmpty(stem, "stem");
    assertPart(stem, "stem");
    assertNonTraversal(stem, "stem");
    this.path = minpath.join(this.dirname || "", stem + (this.extname || ""));
  }
  // Normal prototypal methods.
  /**
   * Create a fatal message for `reason` associated with the file.
   *
   * The `fatal` field of the message is set to `true`
   * (error; file not usable)
   * and the `file` field is set to the current file path.
   * The message is added to the `messages` field on `file`.
   *
   * > 🪦 **Note**: also has obsolete signatures.
   *
   * @overload
   * @param {string} reason
   *   Reason for message, should use markdown.
   * @param {MessageOptions | null | undefined} [options]
   *   Configuration (optional).
   * @returns {never}
   *   Never.
   * @throws {VFileMessage}
   *   Message.
   */
  /**
   * Create a fatal message for `reason` associated with the file.
   *
   * @overload
   * @param {string} reason
   * @param {Node | NodeLike | null | undefined} parent
   * @param {string | null | undefined} [origin]
   * @returns {never}
   */
  /**
   * Create a fatal message for `reason` associated with the file.
   *
   * @overload
   * @param {string} reason
   * @param {Point | Position | null | undefined} place
   * @param {string | null | undefined} [origin]
   * @returns {never}
   */
  /**
   * Create a fatal message for `reason` associated with the file.
   *
   * @overload
   * @param {string} reason
   * @param {string | null | undefined} [origin]
   * @returns {never}
   */
  /**
   * Create a fatal message for `reason` associated with the file.
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {Node | NodeLike | null | undefined} parent
   * @param {string | null | undefined} [origin]
   * @returns {never}
   */
  /**
   * Create a fatal message for `reason` associated with the file.
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {Point | Position | null | undefined} place
   * @param {string | null | undefined} [origin]
   * @returns {never}
   */
  /**
   * Create a fatal message for `reason` associated with the file.
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {string | null | undefined} [origin]
   * @returns {never}
   */
  /**
   * Create a fatal message for `reason` associated with the file.
   *
   * @param {Error | VFileMessage | string} causeOrReason
   *   Reason for message, should use markdown.
   * @param {Node | NodeLike | MessageOptions | Point | Position | string | null | undefined} [optionsOrParentOrPlace]
   *   Configuration (optional).
   * @param {string | null | undefined} [origin]
   *   Place in code where the message originates (example:
   *   `'my-package:my-rule'` or `'my-rule'`).
   * @returns {never}
   *   Never.
   * @throws {VFileMessage}
   *   Message.
   */
  fail(causeOrReason, optionsOrParentOrPlace, origin) {
    const message = this.message(causeOrReason, optionsOrParentOrPlace, origin);
    message.fatal = true;
    throw message;
  }
  /**
   * Create an info message for `reason` associated with the file.
   *
   * The `fatal` field of the message is set to `undefined`
   * (info; change likely not needed)
   * and the `file` field is set to the current file path.
   * The message is added to the `messages` field on `file`.
   *
   * > 🪦 **Note**: also has obsolete signatures.
   *
   * @overload
   * @param {string} reason
   *   Reason for message, should use markdown.
   * @param {MessageOptions | null | undefined} [options]
   *   Configuration (optional).
   * @returns {VFileMessage}
   *   Message.
   */
  /**
   * Create an info message for `reason` associated with the file.
   *
   * @overload
   * @param {string} reason
   * @param {Node | NodeLike | null | undefined} parent
   * @param {string | null | undefined} [origin]
   * @returns {VFileMessage}
   */
  /**
   * Create an info message for `reason` associated with the file.
   *
   * @overload
   * @param {string} reason
   * @param {Point | Position | null | undefined} place
   * @param {string | null | undefined} [origin]
   * @returns {VFileMessage}
   */
  /**
   * Create an info message for `reason` associated with the file.
   *
   * @overload
   * @param {string} reason
   * @param {string | null | undefined} [origin]
   * @returns {VFileMessage}
   */
  /**
   * Create an info message for `reason` associated with the file.
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {Node | NodeLike | null | undefined} parent
   * @param {string | null | undefined} [origin]
   * @returns {VFileMessage}
   */
  /**
   * Create an info message for `reason` associated with the file.
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {Point | Position | null | undefined} place
   * @param {string | null | undefined} [origin]
   * @returns {VFileMessage}
   */
  /**
   * Create an info message for `reason` associated with the file.
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {string | null | undefined} [origin]
   * @returns {VFileMessage}
   */
  /**
   * Create an info message for `reason` associated with the file.
   *
   * @param {Error | VFileMessage | string} causeOrReason
   *   Reason for message, should use markdown.
   * @param {Node | NodeLike | MessageOptions | Point | Position | string | null | undefined} [optionsOrParentOrPlace]
   *   Configuration (optional).
   * @param {string | null | undefined} [origin]
   *   Place in code where the message originates (example:
   *   `'my-package:my-rule'` or `'my-rule'`).
   * @returns {VFileMessage}
   *   Message.
   */
  info(causeOrReason, optionsOrParentOrPlace, origin) {
    const message = this.message(causeOrReason, optionsOrParentOrPlace, origin);
    message.fatal = void 0;
    return message;
  }
  /**
   * Create a message for `reason` associated with the file.
   *
   * The `fatal` field of the message is set to `false`
   * (warning; change may be needed)
   * and the `file` field is set to the current file path.
   * The message is added to the `messages` field on `file`.
   *
   * > 🪦 **Note**: also has obsolete signatures.
   *
   * @overload
   * @param {string} reason
   *   Reason for message, should use markdown.
   * @param {MessageOptions | null | undefined} [options]
   *   Configuration (optional).
   * @returns {VFileMessage}
   *   Message.
   */
  /**
   * Create a message for `reason` associated with the file.
   *
   * @overload
   * @param {string} reason
   * @param {Node | NodeLike | null | undefined} parent
   * @param {string | null | undefined} [origin]
   * @returns {VFileMessage}
   */
  /**
   * Create a message for `reason` associated with the file.
   *
   * @overload
   * @param {string} reason
   * @param {Point | Position | null | undefined} place
   * @param {string | null | undefined} [origin]
   * @returns {VFileMessage}
   */
  /**
   * Create a message for `reason` associated with the file.
   *
   * @overload
   * @param {string} reason
   * @param {string | null | undefined} [origin]
   * @returns {VFileMessage}
   */
  /**
   * Create a message for `reason` associated with the file.
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {Node | NodeLike | null | undefined} parent
   * @param {string | null | undefined} [origin]
   * @returns {VFileMessage}
   */
  /**
   * Create a message for `reason` associated with the file.
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {Point | Position | null | undefined} place
   * @param {string | null | undefined} [origin]
   * @returns {VFileMessage}
   */
  /**
   * Create a message for `reason` associated with the file.
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {string | null | undefined} [origin]
   * @returns {VFileMessage}
   */
  /**
   * Create a message for `reason` associated with the file.
   *
   * @param {Error | VFileMessage | string} causeOrReason
   *   Reason for message, should use markdown.
   * @param {Node | NodeLike | MessageOptions | Point | Position | string | null | undefined} [optionsOrParentOrPlace]
   *   Configuration (optional).
   * @param {string | null | undefined} [origin]
   *   Place in code where the message originates (example:
   *   `'my-package:my-rule'` or `'my-rule'`).
   * @returns {VFileMessage}
   *   Message.
   */
  message(causeOrReason, optionsOrParentOrPlace, origin) {
    const message = new VFileMessage(
      // @ts-expect-error: the overloads are fine.
      causeOrReason,
      optionsOrParentOrPlace,
      origin
    );
    if (this.path) {
      message.name = this.path + ":" + message.name;
      message.file = this.path;
    }
    message.fatal = false;
    this.messages.push(message);
    return message;
  }
  /**
   * Serialize the file.
   *
   * > 👉 **Note**: which encodings are supported depends on the engine.
   * > For info on Node.js,
   * > see:
   * > <https://nodejs.org/api/globals.html#whatwg-supported-encodings>.
   *
   * @param {string | null | undefined} [encoding='utf-8']
   *   Character encoding to understand `value` as when it’s a `Uint8Array`
   *   (default: `'utf-8'`).
   * @returns {string}
   *   Serialized file.
   */
  toString(encoding) {
    if (this.value === void 0) {
      return "";
    }
    if (typeof this.value === "string") {
      return this.value;
    }
    const decoder = new TextDecoder(encoding || void 0);
    return decoder.decode(this.value);
  }
};
function assertPart(part, name2) {
  if (part && part.includes(minpath.sep)) {
    throw new Error(
      "`" + name2 + "` cannot be a path: did not expect `" + minpath.sep + "`"
    );
  }
}
function assertNonTraversal(part, name2) {
  if (part === "." || part === "..") {
    throw new Error("`" + name2 + "` cannot be `.` or `..`");
  }
}
function assertNonEmpty(part, name2) {
  if (!part) {
    throw new Error("`" + name2 + "` cannot be empty");
  }
}
function assertPath2(path2, name2) {
  if (!path2) {
    throw new Error("Setting `" + name2 + "` requires `path` to be set too");
  }
}
function isUint8Array(value) {
  return Boolean(
    value && typeof value === "object" && "byteLength" in value && "byteOffset" in value
  );
}

// node_modules/.pnpm/unified@11.0.6/node_modules/unified/lib/callable-instance.js
var CallableInstance = (
  /**
   * @type {new <Parameters extends Array<unknown>, Result>(property: string | symbol) => (...parameters: Parameters) => Result}
   */
  /** @type {unknown} */
  /**
   * Create a callable instance.
   *
   * @this {Function}
   * @param {string | symbol} property
   *   Name of the method to call.
   * @returns {(...parameters: Array<unknown>) => unknown}
   *   Callable instance.
   */
  (function(property) {
    const self2 = this;
    const constr = self2.constructor;
    const proto = (
      /** @type {Record<string | symbol, Function>} */
      // Prototypes do exist.
      // type-coverage:ignore-next-line
      constr.prototype
    );
    const value = proto[property];
    const apply2 = function(...parameters) {
      return value.apply(apply2, parameters);
    };
    Object.setPrototypeOf(apply2, proto);
    return apply2;
  })
);

// node_modules/.pnpm/unified@11.0.6/node_modules/unified/lib/index.js
var own4 = {}.hasOwnProperty;
var Processor = class _Processor extends CallableInstance {
  /**
   * Create a processor.
   */
  constructor() {
    super("copy");
    this.Compiler = void 0;
    this.Parser = void 0;
    this.attachers = [];
    this.compiler = void 0;
    this.freezeError = void 0;
    this.freezeIndex = -1;
    this.frozen = void 0;
    this.namespace = {};
    this.parser = void 0;
    this.transformers = trough();
  }
  /**
   * Copy a processor.
   *
   * @deprecated
   *   This is a private internal method and should not be used.
   * @returns {Processor<ParseTree, HeadTree, TailTree, CompileTree, CompileResult>}
   *   New *unfrozen* processor ({@linkcode Processor}) that is configured to
   *   work the same as its ancestor.
   *   When the descendant processor is configured in the future it does not
   *   affect the ancestral processor.
   */
  copy() {
    const destination = (
      /** @type {Processor<ParseTree, HeadTree, TailTree, CompileTree, CompileResult>} */
      new _Processor()
    );
    let index3 = -1;
    while (++index3 < this.attachers.length) {
      const attacher = this.attachers[index3];
      destination.use(...attacher);
    }
    destination.data((0, import_extend.default)(true, {}, this.namespace));
    return destination;
  }
  /**
   * Configure the processor with info available to all plugins.
   * Information is stored in an object.
   *
   * Typically, options can be given to a specific plugin,
   * but sometimes it makes sense to have information shared with several
   * plugins.
   * For example, a list of HTML elements that are self-closing,
   * which is needed during all phases.
   *
   * > **Note**: setting information cannot occur on *frozen* processors.
   * > Call the processor first to create a new unfrozen processor.
   *
   * > **Note**: to register custom data in TypeScript,
   * > augment the {@linkcode Data} interface.
   *
   * @example
   *   This example shows how to get and set info:
   *
   *   ```js
   *   import {unified} from 'unified'
   *
   *   const processor = unified().data('alpha', 'bravo')
   *
   *   processor.data('alpha') // => 'bravo'
   *
   *   processor.data() // => {alpha: 'bravo'}
   *
   *   processor.data({charlie: 'delta'})
   *
   *   processor.data() // => {charlie: 'delta'}
   *   ```
   *
   * @overload
   * @returns {Data}
   *   Entire dataset.
   */
  /**
   * Configure the processor with info available to all plugins.
   *
   * @overload
   * @param {Data} dataset
   * @returns {Processor<ParseTree, HeadTree, TailTree, CompileTree, CompileResult>}
   */
  /**
   * Configure the processor with info available to all plugins.
   *
   * @template {keyof Data} Key
   *
   * @overload
   * @param {Key} key
   * @returns {Data[Key]}
   */
  /**
   * Configure the processor with info available to all plugins.
   *
   * @template {keyof Data} Key
   *
   * @overload
   * @param {Key} key
   * @param {Data[Key]} value
   * @returns {Processor<ParseTree, HeadTree, TailTree, CompileTree, CompileResult>}
   */
  /**
   * Configure the processor with info available to all plugins.
   *
   * @template {keyof Data} Key
   *
   * @param {Data | Key} [key]
   *   Key to get or set,
   *   or entire dataset to set,
   *   or nothing to get the entire dataset (optional).
   * @param {Data[Key]} [value]
   *   Value to set (optional).
   * @returns {unknown}
   *   The current processor when setting,
   *   the value at `key` when getting,
   *   or the entire dataset when getting without key.
   */
  data(key, value) {
    if (typeof key === "string") {
      if (arguments.length === 2) {
        assertUnfrozen("data", this.frozen);
        this.namespace[key] = value;
        return this;
      }
      return own4.call(this.namespace, key) ? this.namespace[key] : void 0;
    }
    if (key) {
      assertUnfrozen("data", this.frozen);
      this.namespace = key;
      return this;
    }
    return this.namespace;
  }
  /**
   * Freeze a processor.
   *
   * Frozen processors are meant to be extended and not to be configured
   * directly.
   *
   * When a processor is frozen it cannot be unfrozen.
   * New processors working the same way can be created by calling the
   * processor.
   *
   * It’s possible to freeze processors explicitly by calling `.freeze()`.
   * Processors freeze automatically when `.parse()`, `.run()`, `.runSync()`,
   * `.stringify()`, `.process()`, or `.processSync()` are called.
   *
   * @returns {Processor<ParseTree, HeadTree, TailTree, CompileTree, CompileResult>}
   *   The current processor.
   */
  freeze() {
    if (this.freezeError) {
      throw this.freezeError;
    }
    if (this.frozen) {
      return this;
    }
    const self2 = (
      /** @type {Processor} */
      /** @type {unknown} */
      this
    );
    while (++this.freezeIndex < this.attachers.length) {
      const [attacher, ...options] = this.attachers[this.freezeIndex];
      if (options[0] === false) {
        continue;
      }
      if (options[0] === true) {
        options[0] = void 0;
      }
      try {
        const transformer = attacher.call(self2, ...options);
        if (typeof transformer === "function") {
          this.transformers.use(transformer);
        }
      } catch (error) {
        this.freezeError = error;
        throw error;
      }
    }
    this.frozen = true;
    this.freezeIndex = Infinity;
    return this;
  }
  /**
   * Parse text to a syntax tree.
   *
   * > **Note**: `parse` freezes the processor if not already *frozen*.
   *
   * > **Note**: `parse` performs the parse phase,
   * > not the run phase or other phases.
   *
   * @param {Compatible | undefined} [file]
   *   File to parse (optional);
   *   typically `string` or `VFile`;
   *   any value accepted as `x` in `new VFile(x)`.
   * @returns {ParseTree extends undefined ? Node : ParseTree}
   *   Syntax tree representing `file`.
   */
  parse(file) {
    this.freeze();
    const realFile = vfile(file);
    const parser = this.parser || this.Parser;
    assertParser("parse", parser);
    return parser(String(realFile), realFile);
  }
  /**
   * Process the given file as configured on the processor.
   *
   * > **Note**: `process` freezes the processor if not already *frozen*.
   *
   * > **Note**: `process` performs the parse, run, and stringify phases.
   *
   * The parsed, transformed,
   * and compiled value is available at `file.value` (see note).
   *
   * > **Note**: unified typically compiles by serializing: most compilers
   * > return `string` (or `Uint8Array`).
   * > Some compilers,
   * > such as the one configured with [`rehype-react`][github-rehype-react],
   * > return other values (in this case, a React tree).
   * > If you’re using a compiler that doesn’t serialize,
   * > expect different result values.
   * >
   * > To register custom results in TypeScript,
   * > add them to {@linkcode CompileResultMap}.
   *
   * [github-rehype-react]: https://github.com/rehypejs/rehype-react
   *
   * @overload
   * @param {Compatible | undefined} file
   *   File; any value accepted as `x` in `new VFile(x)`.
   * @param {ProcessCallback<VFileWithOutput<CompileResult>>} done
   *   Callback.
   * @returns {undefined}
   *   Nothing.
   */
  /**
   * Process the given file as configured on the processor.
   *
   * @overload
   * @param {Compatible | undefined} [file]
   * @returns {Promise<VFileWithOutput<CompileResult>>}
   */
  /**
   * Process the given file as configured on the processor.
   *
   * @param {Compatible | undefined} [file]
   *   File (optional); typically `string` or `VFile`;
   *   any value accepted as `x` in `new VFile(x)`.
   * @param {ProcessCallback<VFileWithOutput<CompileResult>> | undefined} [done]
   *   Callback (optional).
   * @returns {Promise<VFile> | undefined}
   *   Nothing if `done` is given.
   *   Otherwise a promise,
   *   rejected with a fatal error or resolved with the processed file.
   */
  process(file, done) {
    const self2 = this;
    try {
      this.freeze();
    } catch (error) {
      const exception = (
        /** @type {Error} */
        error
      );
      return done ? done(exception) : Promise.reject(exception);
    }
    assertParser("process", this.parser || this.Parser);
    assertCompiler("process", this.compiler || this.Compiler);
    return done ? executor(void 0, done) : new Promise(executor);
    function executor(resolve, reject) {
      const realFile = vfile(file);
      let parseTree;
      try {
        parseTree = self2.parse(realFile);
      } catch (error) {
        return realDone(
          /** @type {Error} */
          error
        );
      }
      const headTree = (
        /** @type {HeadTree extends undefined ? Node : HeadTree} */
        parseTree
      );
      self2.run(headTree, realFile, function(error, tree, file2) {
        if (error || !tree || !file2) {
          return realDone(error);
        }
        const compileTree = (
          /** @type {CompileTree extends undefined ? Node : CompileTree} */
          /** @type {unknown} */
          tree
        );
        try {
          const compileResult = self2.stringify(compileTree, file2);
          if (looksLikeAValue(compileResult)) {
            file2.value = compileResult;
          } else {
            file2.result = compileResult;
          }
        } catch (error2) {
          return realDone(
            /** @type {Error} */
            error2
          );
        }
        realDone(
          error,
          /** @type {VFileWithOutput<CompileResult>} */
          file2
        );
      });
      function realDone(error, file2) {
        if (error || !file2) {
          reject(error);
        } else if (resolve) {
          resolve(file2);
        } else {
          ok(done, "`done` is defined if `resolve` is not");
          done(void 0, file2);
        }
      }
    }
  }
  /**
   * Process the given file as configured on the processor.
   *
   * An error is thrown if asynchronous transforms are configured.
   *
   * > **Note**: `processSync` freezes the processor if not already *frozen*.
   *
   * > **Note**: `processSync` performs the parse, run, and stringify phases.
   *
   * @param {Compatible | undefined} [file]
   *   File (optional); typically `string` or `VFile`;
   *   any value accepted as `x` in `new VFile(x)`.
   * @returns {VFileWithOutput<CompileResult>}
   *   The processed file.
   *
   *   The parsed, transformed,
   *   and compiled value is available at `file.value` (see note).
   *
   *   > **Note**: unified typically compiles by serializing: most compilers
   *   > return `string` (or `Uint8Array`).
   *   > Some compilers,
   *   > such as the one configured with [`rehype-react`][github-rehype-react],
   *   > return other values (in this case, a React tree).
   *   > If you’re using a compiler that doesn’t serialize,
   *   > expect different result values.
   *   >
   *   > To register custom results in TypeScript,
   *   > add them to {@linkcode CompileResultMap}.
   *
   *   [github-rehype-react]: https://github.com/rehypejs/rehype-react
   */
  processSync(file) {
    let complete = false;
    let result;
    this.freeze();
    assertParser("processSync", this.parser || this.Parser);
    assertCompiler("processSync", this.compiler || this.Compiler);
    this.process(file, realDone);
    assertDone("processSync", "process", complete);
    ok(result, "we either bailed on an error or have a tree");
    return result;
    function realDone(error, file2) {
      complete = true;
      bail(error);
      result = file2;
    }
  }
  /**
   * Run *transformers* on a syntax tree.
   *
   * > **Note**: `run` freezes the processor if not already *frozen*.
   *
   * > **Note**: `run` performs the run phase, not other phases.
   *
   * @overload
   * @param {HeadTree extends undefined ? Node : HeadTree} tree
   *   Tree to transform and inspect.
   * @param {RunCallback<TailTree extends undefined ? Node : TailTree>} done
   *   Callback.
   * @returns {undefined}
   *   Nothing.
   */
  /**
   * Run *transformers* on a syntax tree.
   *
   * @overload
   * @param {HeadTree extends undefined ? Node : HeadTree} tree
   * @param {Compatible | undefined} file
   * @param {RunCallback<TailTree extends undefined ? Node : TailTree>} done
   * @returns {undefined}
   */
  /**
   * Run *transformers* on a syntax tree.
   *
   * @overload
   * @param {HeadTree extends undefined ? Node : HeadTree} tree
   * @param {Compatible | undefined} [file]
   * @returns {Promise<TailTree extends undefined ? Node : TailTree>}
   */
  /**
   * Run *transformers* on a syntax tree.
   *
   * @param {HeadTree extends undefined ? Node : HeadTree} tree
   *   Tree to transform and inspect.
   * @param {(
   *   RunCallback<TailTree extends undefined ? Node : TailTree> |
   *   Compatible
   * )} [file]
   *   File associated with `tree` (optional);
   *   any value accepted as `x` in `new VFile(x)`.
   * @param {RunCallback<TailTree extends undefined ? Node : TailTree>} [done]
   *   Callback (optional).
   * @returns {Promise<TailTree extends undefined ? Node : TailTree> | undefined}
   *   Nothing if `done` is given.
   *   Otherwise,
   *   a promise rejected with a fatal error or resolved with the transformed
   *   tree.
   */
  run(tree, file, done) {
    assertNode(tree);
    const { transformers } = this;
    if (!done && typeof file === "function") {
      done = file;
      file = void 0;
    }
    try {
      this.freeze();
    } catch (error) {
      const exception = (
        /** @type {Error} */
        error
      );
      return done ? done(exception) : Promise.reject(exception);
    }
    return done ? executor(void 0, done) : new Promise(executor);
    function executor(resolve, reject) {
      ok(
        typeof file !== "function",
        "`file` can\u2019t be a `done` anymore, we checked"
      );
      const realFile = vfile(file);
      transformers.run(tree, realFile, realDone);
      function realDone(error, outputTree, file2) {
        const resultingTree = (
          /** @type {TailTree extends undefined ? Node : TailTree} */
          outputTree || tree
        );
        if (error) {
          reject(error);
        } else if (resolve) {
          resolve(resultingTree);
        } else {
          ok(done, "`done` is defined if `resolve` is not");
          done(void 0, resultingTree, file2);
        }
      }
    }
  }
  /**
   * Run *transformers* on a syntax tree.
   *
   * An error is thrown if asynchronous transforms are configured.
   *
   * > **Note**: `runSync` freezes the processor if not already *frozen*.
   *
   * > **Note**: `runSync` performs the run phase, not other phases.
   *
   * @param {HeadTree extends undefined ? Node : HeadTree} tree
   *   Tree to transform and inspect.
   * @param {Compatible | undefined} [file]
   *   File associated with `tree` (optional);
   *   any value accepted as `x` in `new VFile(x)`.
   * @returns {TailTree extends undefined ? Node : TailTree}
   *   Transformed tree.
   */
  runSync(tree, file) {
    let complete = false;
    let result;
    this.run(tree, file, realDone);
    assertDone("runSync", "run", complete);
    ok(result, "we either bailed on an error or have a tree");
    return result;
    function realDone(error, tree2) {
      bail(error);
      result = tree2;
      complete = true;
    }
  }
  /**
   * Compile a syntax tree.
   *
   * > **Note**: `stringify` freezes the processor if not already *frozen*.
   *
   * > **Note**: `stringify` performs the stringify phase,
   * > not the run phase or other phases.
   *
   * @param {CompileTree extends undefined ? Node : CompileTree} tree
   *   Tree to compile.
   * @param {Compatible | undefined} [file]
   *   File associated with `tree` (optional);
   *   any value accepted as `x` in `new VFile(x)`.
   * @returns {CompileResult extends undefined ? Value : CompileResult}
   *   Textual representation of the tree (see note).
   *
   *   > **Note**: unified typically compiles by serializing: most compilers
   *   > return `string` (or `Uint8Array`).
   *   > Some compilers,
   *   > such as the one configured with [`rehype-react`][github-rehype-react],
   *   > return other values (in this case, a React tree).
   *   > If you’re using a compiler that doesn’t serialize,
   *   > expect different result values.
   *   >
   *   > To register custom results in TypeScript,
   *   > add them to {@linkcode CompileResultMap}.
   *
   *   [github-rehype-react]: https://github.com/rehypejs/rehype-react
   */
  stringify(tree, file) {
    this.freeze();
    const realFile = vfile(file);
    const compiler2 = this.compiler || this.Compiler;
    assertCompiler("stringify", compiler2);
    assertNode(tree);
    return compiler2(tree, realFile);
  }
  /**
   * Configure the processor to use a plugin,
   * a list of usable values,
   * or a preset.
   *
   * If the processor is already using a plugin,
   * the previous plugin configuration is changed based on the options that are
   * passed in.
   * In other words, the plugin is not added a second time.
   *
   * > **Note**: `use` cannot be called on *frozen* processors.
   * > Call the processor first to create a new unfrozen processor.
   *
   * @example
   *   There are many ways to pass plugins to `.use()`.
   *   This example gives an overview:
   *
   *   ```js
   *   import {unified} from 'unified'
   *
   *   unified()
   *     // Plugin with options:
   *     .use(pluginA, {x: true, y: true})
   *     // Passing the same plugin again merges configuration (to `{x: true, y: false, z: true}`):
   *     .use(pluginA, {y: false, z: true})
   *     // Plugins:
   *     .use([pluginB, pluginC])
   *     // Two plugins, the second with options:
   *     .use([pluginD, [pluginE, {}]])
   *     // Preset with plugins and settings:
   *     .use({plugins: [pluginF, [pluginG, {}]], settings: {position: false}})
   *     // Settings only:
   *     .use({settings: {position: false}})
   *   ```
   *
   * @overload
   * @param {Preset | null | undefined} [preset]
   *   Preset (optional).
   * @returns {Processor<ParseTree, HeadTree, TailTree, CompileTree, CompileResult>}
   *   Current processor.
   */
  /**
   * Configure the processor to use a plugin,
   * a list of usable values,
   * or a preset.
   *
   * @overload
   * @param {PluggableList} list
   * @returns {Processor<ParseTree, HeadTree, TailTree, CompileTree, CompileResult>}
   */
  /**
   * Configure the processor to use a plugin,
   * a list of usable values,
   * or a preset.
   *
   * @template {Array<unknown>} [Parameters=[]]
   * @template {Node | string | undefined} [Input=undefined]
   * @template [Output=Input]
   *
   * @overload
   * @param {Plugin<Parameters, Input, Output>} plugin
   * @param {...(Parameters | [boolean])} parameters
   * @returns {UsePlugin<ParseTree, HeadTree, TailTree, CompileTree, CompileResult, Input, Output>}
   */
  /**
   * Configure the processor to use a plugin,
   * a list of usable values,
   * or a preset.
   *
   * @param {PluggableList | Plugin | Preset | null | undefined} value
   *   Usable value.
   * @param {...unknown} parameters
   *   Parameters, when a plugin is given as a usable value.
   * @returns {Processor<ParseTree, HeadTree, TailTree, CompileTree, CompileResult>}
   *   Current processor.
   */
  use(value, ...parameters) {
    const { attachers, namespace } = this;
    assertUnfrozen("use", this.frozen);
    if (value === null || value === void 0) {
    } else if (typeof value === "function") {
      addPlugin(value, parameters);
    } else if (typeof value === "object") {
      if (Array.isArray(value)) {
        addList(value);
      } else {
        addPreset(value);
      }
    } else {
      throw new TypeError("Expected usable value, not `" + value + "`");
    }
    return this;
    function add(value2) {
      if (typeof value2 === "function") {
        addPlugin(value2, []);
      } else if (typeof value2 === "object") {
        if (Array.isArray(value2)) {
          const [plugin, ...parameters2] = (
            /** @type {PluginTuple<Array<unknown>>} */
            value2
          );
          addPlugin(plugin, parameters2);
        } else {
          addPreset(value2);
        }
      } else {
        throw new TypeError("Expected usable value, not `" + value2 + "`");
      }
    }
    function addPreset(result) {
      if (!("plugins" in result) && !("settings" in result)) {
        throw new Error(
          "Expected usable value but received an empty preset, which is probably a mistake: presets typically come with `plugins` and sometimes with `settings`, but this has neither"
        );
      }
      addList(result.plugins);
      if (result.settings) {
        namespace.settings = (0, import_extend.default)(
          true,
          {},
          namespace.settings,
          result.settings
        );
      }
    }
    function addList(plugins) {
      let index3 = -1;
      if (plugins === null || plugins === void 0) {
      } else if (Array.isArray(plugins)) {
        while (++index3 < plugins.length) {
          const thing = plugins[index3];
          add(thing);
        }
      } else {
        throw new TypeError("Expected a list of plugins, not `" + plugins + "`");
      }
    }
    function addPlugin(plugin, parameters2) {
      let index3 = -1;
      let entryIndex = -1;
      while (++index3 < attachers.length) {
        if (attachers[index3][0] === plugin) {
          entryIndex = index3;
          break;
        }
      }
      if (entryIndex === -1) {
        attachers.push([plugin, ...parameters2]);
      } else if (parameters2.length > 0) {
        let [primary, ...rest] = parameters2;
        const currentPrimary = attachers[entryIndex][1];
        if (isPlainObject(currentPrimary) && isPlainObject(primary)) {
          primary = (0, import_extend.default)(true, {}, currentPrimary, primary);
        }
        attachers[entryIndex] = [plugin, primary, ...rest];
      }
    }
  }
};
var unified = new Processor().freeze();
function assertParser(name2, value) {
  if (typeof value !== "function") {
    throw new TypeError("Cannot `" + name2 + "` without `parser`");
  }
}
function assertCompiler(name2, value) {
  if (typeof value !== "function") {
    throw new TypeError("Cannot `" + name2 + "` without `compiler`");
  }
}
function assertUnfrozen(name2, frozen) {
  if (frozen) {
    throw new Error(
      "Cannot call `" + name2 + "` on a frozen processor.\nCreate a new processor first, by calling it: use `processor()` instead of `processor`."
    );
  }
}
function assertNode(node2) {
  if (!isPlainObject(node2) || typeof node2.type !== "string") {
    throw new TypeError("Expected node, got `" + node2 + "`");
  }
}
function assertDone(name2, asyncName, complete) {
  if (!complete) {
    throw new Error(
      "`" + name2 + "` finished async. Use `" + asyncName + "` instead"
    );
  }
}
function vfile(value) {
  return looksLikeAVFile(value) ? value : new VFile(value);
}
function looksLikeAVFile(value) {
  return Boolean(
    value && typeof value === "object" && "message" in value && "messages" in value
  );
}
function looksLikeAValue(value) {
  return typeof value === "string" || isUint8Array2(value);
}
function isUint8Array2(value) {
  return Boolean(
    value && typeof value === "object" && "byteLength" in value && "byteOffset" in value
  );
}

// node_modules/.pnpm/react-markdown@10.1.0_@types+react@19.3.4_react@19.3.1/node_modules/react-markdown/lib/index.js
var changelog = "https://github.com/remarkjs/react-markdown/blob/main/changelog.md";
var emptyPlugins = [];
var emptyRemarkRehypeOptions = { allowDangerousHtml: true };
var safeProtocol = /^(https?|ircs?|mailto|xmpp)$/i;
var deprecations = [
  { from: "astPlugins", id: "remove-buggy-html-in-markdown-parser" },
  { from: "allowDangerousHtml", id: "remove-buggy-html-in-markdown-parser" },
  {
    from: "allowNode",
    id: "replace-allownode-allowedtypes-and-disallowedtypes",
    to: "allowElement"
  },
  {
    from: "allowedTypes",
    id: "replace-allownode-allowedtypes-and-disallowedtypes",
    to: "allowedElements"
  },
  { from: "className", id: "remove-classname" },
  {
    from: "disallowedTypes",
    id: "replace-allownode-allowedtypes-and-disallowedtypes",
    to: "disallowedElements"
  },
  { from: "escapeHtml", id: "remove-buggy-html-in-markdown-parser" },
  { from: "includeElementIndex", id: "#remove-includeelementindex" },
  {
    from: "includeNodeIndex",
    id: "change-includenodeindex-to-includeelementindex"
  },
  { from: "linkTarget", id: "remove-linktarget" },
  { from: "plugins", id: "change-plugins-to-remarkplugins", to: "remarkPlugins" },
  { from: "rawSourcePos", id: "#remove-rawsourcepos" },
  { from: "renderers", id: "change-renderers-to-components", to: "components" },
  { from: "source", id: "change-source-to-children", to: "children" },
  { from: "sourcePos", id: "#remove-sourcepos" },
  { from: "transformImageUri", id: "#add-urltransform", to: "urlTransform" },
  { from: "transformLinkUri", id: "#add-urltransform", to: "urlTransform" }
];
function Markdown(options) {
  const processor = createProcessor(options);
  const file = createFile(options);
  return post(processor.runSync(processor.parse(file), file), options);
}
function createProcessor(options) {
  const rehypePlugins = options.rehypePlugins || emptyPlugins;
  const remarkPlugins = options.remarkPlugins || emptyPlugins;
  const remarkRehypeOptions = options.remarkRehypeOptions ? { ...options.remarkRehypeOptions, ...emptyRemarkRehypeOptions } : emptyRemarkRehypeOptions;
  const processor = unified().use(remarkParse).use(remarkPlugins).use(remarkRehype, remarkRehypeOptions).use(rehypePlugins);
  return processor;
}
function createFile(options) {
  const children = options.children || "";
  const file = new VFile();
  if (typeof children === "string") {
    file.value = children;
  } else {
    unreachable(
      "Unexpected value `" + children + "` for `children` prop, expected `string`"
    );
  }
  return file;
}
function post(tree, options) {
  const allowedElements = options.allowedElements;
  const allowElement = options.allowElement;
  const components2 = options.components;
  const disallowedElements = options.disallowedElements;
  const skipHtml = options.skipHtml;
  const unwrapDisallowed = options.unwrapDisallowed;
  const urlTransform = options.urlTransform || defaultUrlTransform;
  for (const deprecation of deprecations) {
    if (Object.hasOwn(options, deprecation.from)) {
      unreachable(
        "Unexpected `" + deprecation.from + "` prop, " + (deprecation.to ? "use `" + deprecation.to + "` instead" : "remove it") + " (see <" + changelog + "#" + deprecation.id + "> for more info)"
      );
    }
  }
  if (allowedElements && disallowedElements) {
    unreachable(
      "Unexpected combined `allowedElements` and `disallowedElements`, expected one or the other"
    );
  }
  visit3(tree, transform);
  return toJsxRuntime(tree, {
    Fragment: import_jsx_runtime5.Fragment,
    components: components2,
    ignoreInvalidStyle: true,
    jsx: import_jsx_runtime5.jsx,
    jsxs: import_jsx_runtime5.jsxs,
    passKeys: true,
    passNode: true
  });
  function transform(node2, index3, parent) {
    if (node2.type === "raw" && parent && typeof index3 === "number") {
      if (skipHtml) {
        parent.children.splice(index3, 1);
      } else {
        parent.children[index3] = { type: "text", value: node2.value };
      }
      return index3;
    }
    if (node2.type === "element") {
      let key;
      for (key in urlAttributes) {
        if (Object.hasOwn(urlAttributes, key) && Object.hasOwn(node2.properties, key)) {
          const value = node2.properties[key];
          const test = urlAttributes[key];
          if (test === null || test.includes(node2.tagName)) {
            node2.properties[key] = urlTransform(String(value || ""), key, node2);
          }
        }
      }
    }
    if (node2.type === "element") {
      let remove = allowedElements ? !allowedElements.includes(node2.tagName) : disallowedElements ? disallowedElements.includes(node2.tagName) : false;
      if (!remove && allowElement && typeof index3 === "number") {
        remove = !allowElement(node2, index3, parent);
      }
      if (remove && parent && typeof index3 === "number") {
        if (unwrapDisallowed && node2.children) {
          parent.children.splice(index3, 1, ...node2.children);
        } else {
          parent.children.splice(index3, 1);
        }
        return index3;
      }
    }
  }
}
function defaultUrlTransform(value) {
  const colon = value.indexOf(":");
  const questionMark = value.indexOf("?");
  const numberSign = value.indexOf("#");
  const slash = value.indexOf("/");
  if (
    // If there is no protocol, it’s relative.
    colon === -1 || // If the first colon is after a `?`, `#`, or `/`, it’s not a protocol.
    slash !== -1 && colon > slash || questionMark !== -1 && colon > questionMark || numberSign !== -1 && colon > numberSign || // It is a protocol, it should be allowed.
    safeProtocol.test(value.slice(0, colon))
  ) {
    return value;
  }
  return "";
}

// node_modules/.pnpm/ccount@2.0.1/node_modules/ccount/index.js
function ccount(value, character) {
  const source = String(value);
  if (typeof character !== "string") {
    throw new TypeError("Expected character");
  }
  let count = 0;
  let index3 = source.indexOf(character);
  while (index3 !== -1) {
    count++;
    index3 = source.indexOf(character, index3 + character.length);
  }
  return count;
}

// node_modules/.pnpm/escape-string-regexp@5.0.0/node_modules/escape-string-regexp/index.js
function escapeStringRegexp(string4) {
  if (typeof string4 !== "string") {
    throw new TypeError("Expected a string");
  }
  return string4.replace(/[|\\{}()[\]^$+*?.]/g, "\\$&").replace(/-/g, "\\x2d");
}

// node_modules/.pnpm/mdast-util-find-and-replace@3.0.5/node_modules/mdast-util-find-and-replace/lib/index.js
function findAndReplace(tree, list4, options) {
  const settings = options || {};
  const ignored = convert(settings.ignore || []);
  const pairs2 = toPairs(list4);
  let pairIndex = -1;
  while (++pairIndex < pairs2.length) {
    visitParents(tree, visitor);
  }
  function visitor(node2, parents, index3) {
    if (node2.type === "text" && typeof index3 === "number") {
      return handler(node2, parents, index3);
    }
    if (ignored(node2, index3, parents[parents.length - 1])) return SKIP3;
  }
  function handler(node2, parents, index3) {
    const parent = parents[parents.length - 1];
    const find2 = pairs2[pairIndex][0];
    const replace2 = pairs2[pairIndex][1];
    let start2 = 0;
    let change = false;
    let nodes = [];
    find2.lastIndex = 0;
    let match = find2.exec(node2.value);
    while (match) {
      const position3 = match.index;
      const matchObject = {
        index: match.index,
        input: match.input,
        stack: [...parents, node2]
      };
      let value = replace2(...match, matchObject);
      if (typeof value === "string") {
        value = value.length > 0 ? { type: "text", value } : void 0;
      }
      if (value !== false) {
        if (start2 !== position3) {
          add({ type: "text", value: node2.value.slice(start2, position3) });
        }
        if (Array.isArray(value)) {
          for (const child of value) add(child);
        } else if (value) {
          add(value);
        }
        start2 = position3 + match[0].length;
        change = true;
      }
      if (value === false || match[0].length === 0) {
        const code4 = node2.value.codePointAt(position3) || 0;
        find2.lastIndex = position3 + (/[uv]/.test(find2.flags) && code4 > 65535 ? 2 : 1);
      }
      if (!find2.global) {
        break;
      }
      match = find2.exec(node2.value);
    }
    if (change) {
      if (start2 < node2.value.length) {
        add({ type: "text", value: node2.value.slice(start2) });
      }
      parent.children.splice(index3, 1, ...nodes);
    } else {
      nodes = [node2];
    }
    return index3 + nodes.length;
    function add(child) {
      const previous3 = nodes[nodes.length - 1];
      if (previous3 && previous3.type === "text" && child.type === "text") {
        previous3.value += child.value;
      } else {
        nodes.push(child);
      }
    }
  }
}
function toPairs(tupleOrList) {
  if (!Array.isArray(tupleOrList)) {
    throw new TypeError("Expected find and replace tuple or list of tuples");
  }
  const result = [];
  const list4 = !tupleOrList[0] || Array.isArray(tupleOrList[0]) ? (
    /** @type {FindAndReplaceList} */
    tupleOrList
  ) : [
    /** @type {FindAndReplaceTuple} */
    tupleOrList
  ];
  let index3 = -1;
  while (++index3 < list4.length) {
    const tuple = list4[index3];
    result.push([toExpression(tuple[0]), toFunction(tuple[1])]);
  }
  return result;
}
function toExpression(find2) {
  return typeof find2 === "string" ? new RegExp(escapeStringRegexp(find2), "g") : find2;
}
function toFunction(replace2) {
  return typeof replace2 === "function" ? replace2 : function() {
    return replace2;
  };
}

// node_modules/.pnpm/mdast-util-gfm-autolink-literal@2.1.2/node_modules/mdast-util-gfm-autolink-literal/lib/index.js
var inConstruct = "phrasing";
var notInConstruct = ["autolink", "link", "image", "label"];
function gfmAutolinkLiteralFromMarkdown() {
  return {
    transforms: [transformGfmAutolinkLiterals],
    enter: {
      literalAutolink: enterLiteralAutolink,
      literalAutolinkEmail: enterLiteralAutolinkValue,
      literalAutolinkHttp: enterLiteralAutolinkValue,
      literalAutolinkWww: enterLiteralAutolinkValue
    },
    exit: {
      literalAutolink: exitLiteralAutolink,
      literalAutolinkEmail: exitLiteralAutolinkEmail,
      literalAutolinkHttp: exitLiteralAutolinkHttp,
      literalAutolinkWww: exitLiteralAutolinkWww
    }
  };
}
function gfmAutolinkLiteralToMarkdown() {
  return {
    unsafe: [
      {
        character: "@",
        before: "[+\\-.\\w]",
        after: "[\\-.\\w]",
        inConstruct,
        notInConstruct
      },
      {
        character: ".",
        before: "[Ww]{3}",
        inConstruct,
        notInConstruct
      },
      {
        character: ":",
        before: "[PSps]",
        after: "\\/",
        inConstruct,
        notInConstruct
      }
    ]
  };
}
function enterLiteralAutolink(token) {
  this.enter(
    { type: "link", title: null, url: "", children: [], position: void 0 },
    token
  );
}
function enterLiteralAutolinkValue(token) {
  this.config.enter.autolinkProtocol.call(this, token);
}
function exitLiteralAutolinkHttp(token) {
  this.config.exit.autolinkProtocol.call(this, token);
}
function exitLiteralAutolinkWww(token) {
  this.config.exit.data.call(this, token);
  const node2 = this.stack[this.stack.length - 1];
  ok(node2.type === "link");
  node2.url = "http://" + this.sliceSerialize(token);
}
function exitLiteralAutolinkEmail(token) {
  this.config.exit.autolinkEmail.call(this, token);
}
function exitLiteralAutolink(token) {
  this.exit(token);
}
function transformGfmAutolinkLiterals(tree) {
  findAndReplace(
    tree,
    [
      [
        /(?<![\da-z])(https?:\/\/|www(?=\.))([\w-]*\.[\w\-.]*)([^\t\n\r ]*)/gi,
        findUrl
      ],
      [
        /(?<![\w+\-.@])xmpp:([\w+\-.]+)@([\w-]+(?:\.[\w-]+)+)(\/(?:[\w\-/]|\.(?=[\dA-Za-z]))*)?/g,
        findXmpp
      ],
      [/(?<![\w+\-.@])mailto:([\w+\-.]+)@([\w-]+(?:\.[\w-]+)+)/g, findMailto],
      [
        /(?<![\w+\-.]|(?:^|[^\d@A-Za-z])(?:mailto|xmpp):)([\w+\-.]+)@([\w-]+(?:\.[\w-]+)+)/g,
        findEmail
      ]
    ],
    { ignore: ["link", "linkReference"] }
  );
}
function findUrl(_, protocol, domain2, path2, match) {
  if (!previous2(match)) {
    return false;
  }
  let prefix = "";
  if (/^w/i.test(protocol)) {
    domain2 = protocol + domain2;
    protocol = "";
    prefix = "http://";
  }
  if (unicodePunctuation(domain2.charCodeAt(0)) || !isCorrectDomain(domain2)) {
    return false;
  }
  const parts = splitUrl(domain2 + path2);
  const result = {
    type: "link",
    title: null,
    url: prefix + protocol + parts[0],
    children: [{ type: "text", value: protocol + parts[0], position: void 0 }],
    position: void 0
  };
  if (parts[1]) {
    return [result, { type: "text", value: parts[1], position: void 0 }];
  }
  return result;
}
function findEmail(_, atext, label) {
  if (/[\d\-_]$/.test(label)) {
    return false;
  }
  return {
    type: "link",
    title: null,
    url: "mailto:" + atext + "@" + label,
    children: [{ type: "text", value: atext + "@" + label, position: void 0 }],
    position: void 0
  };
}
function findMailto(_, atext, label) {
  if (/[\d\-_]$/.test(label)) {
    return false;
  }
  const value = "mailto:" + atext + "@" + label;
  return {
    type: "link",
    title: null,
    url: value,
    children: [{ type: "text", value, position: void 0 }],
    position: void 0
  };
}
function findXmpp(matchValue, atext, label, resource, match) {
  if (/[\d\-_]$/.test(label) || resource && (!/[A-Za-z]$/.test(resource) || match.input.charAt(match.index + matchValue.length) === "@")) {
    return false;
  }
  const value = "xmpp:" + atext + "@" + label + (resource || "");
  return {
    type: "link",
    title: null,
    url: value,
    children: [{ type: "text", value, position: void 0 }],
    position: void 0
  };
}
function isCorrectDomain(domain2) {
  const parts = domain2.split(".");
  if (parts.length < 2 || parts[parts.length - 1] && (/_/.test(parts[parts.length - 1]) || !/[\dA-Za-z]/.test(parts[parts.length - 1])) || parts[parts.length - 2] && (/_/.test(parts[parts.length - 2]) || !/[\dA-Za-z]/.test(parts[parts.length - 2]))) {
    return false;
  }
  return true;
}
function splitUrl(url) {
  let index3 = url.length;
  while (index3 > 0) {
    const code4 = url.charCodeAt(index3 - 1);
    if (code4 === 33 || code4 === 34 || code4 === 38 || code4 === 39 || code4 === 41 || code4 === 44 || code4 === 46 || code4 === 58 || code4 === 59 || code4 === 60 || code4 === 62 || code4 === 63 || code4 === 93 || code4 === 125) {
      index3--;
    } else {
      break;
    }
  }
  if (index3 === url.length) {
    return [url, void 0];
  }
  let trail2 = url.slice(index3);
  url = url.slice(0, index3);
  let closingParenIndex = trail2.indexOf(")");
  const openingParens = ccount(url, "(");
  let closingParens = ccount(url, ")");
  while (closingParenIndex !== -1 && openingParens > closingParens) {
    url += trail2.slice(0, closingParenIndex + 1);
    trail2 = trail2.slice(closingParenIndex + 1);
    closingParenIndex = trail2.indexOf(")");
    closingParens++;
  }
  return [url, trail2];
}
function previous2(match) {
  const code4 = match.input.charCodeAt(match.index - 1);
  return match.index === 0 || unicodeWhitespace(code4) || unicodePunctuation(code4);
}

// node_modules/.pnpm/mdast-util-gfm-footnote@2.1.0/node_modules/mdast-util-gfm-footnote/lib/index.js
footnoteReference2.peek = footnoteReferencePeek;
function enterFootnoteCallString() {
  this.buffer();
}
function enterFootnoteCall(token) {
  this.enter({ type: "footnoteReference", identifier: "", label: "" }, token);
}
function enterFootnoteDefinitionLabelString() {
  this.buffer();
}
function enterFootnoteDefinition(token) {
  this.enter(
    { type: "footnoteDefinition", identifier: "", label: "", children: [] },
    token
  );
}
function exitFootnoteCallString(token) {
  const label = this.resume();
  const node2 = this.stack[this.stack.length - 1];
  ok(node2.type === "footnoteReference");
  node2.identifier = normalizeIdentifier(
    this.sliceSerialize(token)
  ).toLowerCase();
  node2.label = label;
}
function exitFootnoteCall(token) {
  this.exit(token);
}
function exitFootnoteDefinitionLabelString(token) {
  const label = this.resume();
  const node2 = this.stack[this.stack.length - 1];
  ok(node2.type === "footnoteDefinition");
  node2.identifier = normalizeIdentifier(
    this.sliceSerialize(token)
  ).toLowerCase();
  node2.label = label;
}
function exitFootnoteDefinition(token) {
  this.exit(token);
}
function footnoteReferencePeek() {
  return "[";
}
function footnoteReference2(node2, _, state, info) {
  const tracker = state.createTracker(info);
  let value = tracker.move("[^");
  const exit3 = state.enter("footnoteReference");
  const subexit = state.enter("reference");
  value += tracker.move(
    state.safe(state.associationId(node2), { after: "]", before: value })
  );
  subexit();
  exit3();
  value += tracker.move("]");
  return value;
}
function gfmFootnoteFromMarkdown() {
  return {
    enter: {
      gfmFootnoteCallString: enterFootnoteCallString,
      gfmFootnoteCall: enterFootnoteCall,
      gfmFootnoteDefinitionLabelString: enterFootnoteDefinitionLabelString,
      gfmFootnoteDefinition: enterFootnoteDefinition
    },
    exit: {
      gfmFootnoteCallString: exitFootnoteCallString,
      gfmFootnoteCall: exitFootnoteCall,
      gfmFootnoteDefinitionLabelString: exitFootnoteDefinitionLabelString,
      gfmFootnoteDefinition: exitFootnoteDefinition
    }
  };
}
function gfmFootnoteToMarkdown(options) {
  let firstLineBlank = false;
  if (options && options.firstLineBlank) {
    firstLineBlank = true;
  }
  return {
    handlers: { footnoteDefinition, footnoteReference: footnoteReference2 },
    // This is on by default already.
    unsafe: [{ character: "[", inConstruct: ["label", "phrasing", "reference"] }]
  };
  function footnoteDefinition(node2, _, state, info) {
    const tracker = state.createTracker(info);
    let value = tracker.move("[^");
    const exit3 = state.enter("footnoteDefinition");
    const subexit = state.enter("label");
    value += tracker.move(
      state.safe(state.associationId(node2), { before: value, after: "]" })
    );
    subexit();
    value += tracker.move("]:");
    if (node2.children && node2.children.length > 0) {
      tracker.shift(4);
      value += tracker.move(
        (firstLineBlank ? "\n" : " ") + state.indentLines(
          state.containerFlow(node2, tracker.current()),
          firstLineBlank ? mapAll : mapExceptFirst
        )
      );
    }
    exit3();
    return value;
  }
}
function mapExceptFirst(line, index3, blank) {
  return index3 === 0 ? line : mapAll(line, index3, blank);
}
function mapAll(line, index3, blank) {
  return (blank ? "" : "    ") + line;
}

// node_modules/.pnpm/mdast-util-gfm-strikethrough@2.0.1/node_modules/mdast-util-gfm-strikethrough/lib/index.js
var constructsWithoutStrikethrough = [
  "autolink",
  "destinationLiteral",
  "destinationRaw",
  "reference",
  "titleQuote",
  "titleApostrophe"
];
handleDelete.attention = attentionDelete;
handleDelete.peek = peekDelete;
function gfmStrikethroughFromMarkdown() {
  return {
    canContainEols: ["delete"],
    enter: { strikethrough: enterStrikethrough },
    exit: { strikethrough: exitStrikethrough }
  };
}
function gfmStrikethroughToMarkdown() {
  return {
    handlers: { delete: handleDelete },
    unsafe: [
      {
        character: "~",
        inConstruct: "phrasing",
        notInConstruct: constructsWithoutStrikethrough
      }
    ]
  };
}
function enterStrikethrough(token) {
  this.enter({ type: "delete", children: [], position: void 0 }, token);
}
function exitStrikethrough(token) {
  this.exit(token);
}
function handleDelete(node2, _, state, info) {
  const tracker = state.createTracker(info);
  const sequence = state.stack.includes("strikethrough") ? "~" : "~~";
  const exit3 = state.enter("strikethrough");
  let value = tracker.move(sequence);
  value += state.containerPhrasing(node2, {
    ...tracker.current(),
    before: value,
    after: "~"
  });
  value += tracker.move(sequence);
  exit3();
  return value;
}
function attentionDelete() {
  return { construct: "strikethrough", markers: ["~"], sizes: [2, 1] };
}
function peekDelete() {
  return "~";
}

// node_modules/.pnpm/markdown-table@3.1.0/node_modules/markdown-table/index.js
function defaultStringLength(value) {
  return value.length;
}
function markdownTable(table2, options) {
  const settings = options || {};
  const align = (settings.align || []).concat();
  const stringLength = settings.stringLength || defaultStringLength;
  const alignments = [];
  const cellMatrix = [];
  const sizeMatrix = [];
  const longestCellByColumn = [];
  let mostCellsPerRow = 0;
  let rowIndex = -1;
  while (++rowIndex < table2.length) {
    const row2 = [];
    const sizes2 = [];
    let columnIndex2 = -1;
    if (table2[rowIndex].length > mostCellsPerRow) {
      mostCellsPerRow = table2[rowIndex].length;
    }
    while (++columnIndex2 < table2[rowIndex].length) {
      const cell = serialize2(table2[rowIndex][columnIndex2]);
      if (settings.alignDelimiters !== false) {
        const size = stringLength(cell);
        sizes2[columnIndex2] = size;
        if (longestCellByColumn[columnIndex2] === void 0 || size > longestCellByColumn[columnIndex2]) {
          longestCellByColumn[columnIndex2] = size;
        }
      }
      row2.push(cell);
    }
    cellMatrix[rowIndex] = row2;
    sizeMatrix[rowIndex] = sizes2;
  }
  let columnIndex = -1;
  if (typeof align === "object" && "length" in align) {
    while (++columnIndex < mostCellsPerRow) {
      alignments[columnIndex] = toAlignment(align[columnIndex]);
    }
  } else {
    const code4 = toAlignment(align);
    while (++columnIndex < mostCellsPerRow) {
      alignments[columnIndex] = code4;
    }
  }
  columnIndex = -1;
  const row = [];
  const sizes = [];
  while (++columnIndex < mostCellsPerRow) {
    const code4 = alignments[columnIndex];
    let before = "";
    let after = "";
    if (code4 === 99) {
      before = ":";
      after = ":";
    } else if (code4 === 108) {
      before = ":";
    } else if (code4 === 114) {
      after = ":";
    }
    let size = settings.alignDelimiters === false ? 1 : Math.max(
      1,
      longestCellByColumn[columnIndex] - before.length - after.length
    );
    const cell = before + "-".repeat(size) + after;
    if (settings.alignDelimiters !== false) {
      size = before.length + size + after.length;
      if (size > longestCellByColumn[columnIndex]) {
        longestCellByColumn[columnIndex] = size;
      }
      sizes[columnIndex] = size;
    }
    row[columnIndex] = cell;
  }
  cellMatrix.splice(1, 0, row);
  sizeMatrix.splice(1, 0, sizes);
  rowIndex = -1;
  const lines = [];
  while (++rowIndex < cellMatrix.length) {
    const row2 = cellMatrix[rowIndex];
    const sizes2 = sizeMatrix[rowIndex];
    const cellsInRow = settings.fillRows === false ? Math.max(1, cellMatrix[rowIndex === 1 ? 0 : rowIndex].length) : mostCellsPerRow;
    columnIndex = -1;
    const line = [];
    while (++columnIndex < cellsInRow) {
      const cell = row2[columnIndex] || "";
      let before = "";
      let after = "";
      if (settings.alignDelimiters !== false) {
        const size = longestCellByColumn[columnIndex] - (sizes2[columnIndex] || 0);
        const code4 = alignments[columnIndex];
        if (code4 === 114) {
          before = " ".repeat(size);
        } else if (code4 === 99) {
          const half = size / 2;
          if (size % 2) {
            before = " ".repeat(half + 0.5);
            after = " ".repeat(half - 0.5);
          } else {
            before = " ".repeat(half);
            after = before;
          }
        } else {
          after = " ".repeat(size);
        }
      }
      if (settings.delimiterStart !== false && !columnIndex) {
        line.push("|");
      }
      if (settings.padding !== false && // Don’t add the opening space if we’re not aligning and the cell is
      // empty: there will be a closing space.
      !(settings.alignDelimiters === false && cell === "") && (settings.delimiterStart !== false || columnIndex)) {
        line.push(" ");
      }
      if (settings.alignDelimiters !== false) {
        line.push(before);
      }
      line.push(cell);
      if (settings.alignDelimiters !== false) {
        line.push(after);
      }
      if (settings.padding !== false) {
        line.push(" ");
      }
      if (settings.delimiterEnd !== false || columnIndex !== cellsInRow - 1) {
        line.push("|");
      }
    }
    lines.push(
      settings.delimiterEnd === false ? line.join("").replace(/ +$/, "") : line.join("")
    );
  }
  return lines.join("\n");
}
function serialize2(value) {
  return value === null || value === void 0 ? "" : String(value);
}
function toAlignment(value) {
  const code4 = typeof value === "string" ? value.codePointAt(0) : 0;
  return code4 === 67 || code4 === 99 ? 99 : code4 === 76 || code4 === 108 ? 108 : code4 === 82 || code4 === 114 ? 114 : 0;
}

// node_modules/.pnpm/mdast-util-phrasing@4.1.0/node_modules/mdast-util-phrasing/lib/index.js
var phrasing = (
  /** @type {(node?: unknown) => node is Exclude<PhrasingContent, Html>} */
  convert([
    "break",
    "delete",
    "emphasis",
    // To do: next major: removed since footnotes were added to GFM.
    "footnote",
    "footnoteReference",
    "image",
    "imageReference",
    "inlineCode",
    // Enabled by `mdast-util-math`:
    "inlineMath",
    "link",
    "linkReference",
    // Enabled by `mdast-util-mdx`:
    "mdxJsxTextElement",
    // Enabled by `mdast-util-mdx`:
    "mdxTextExpression",
    "strong",
    "text",
    // Enabled by `mdast-util-directive`:
    "textDirective"
  ])
);

// node_modules/.pnpm/mdast-util-to-markdown@2.2.6/node_modules/mdast-util-to-markdown/lib/handle/blockquote.js
function blockquote2(node2, _, state, info) {
  const exit3 = state.enter("blockquote");
  const tracker = state.createTracker(info);
  tracker.move("> ");
  tracker.shift(2);
  const value = state.indentLines(
    state.containerFlow(node2, tracker.current()),
    map2
  );
  exit3();
  return value;
}
function map2(line, _, blank) {
  return ">" + (blank ? "" : " ") + line;
}

// node_modules/.pnpm/mdast-util-to-markdown@2.2.6/node_modules/mdast-util-to-markdown/lib/util/pattern-in-scope.js
function patternInScope(stack, pattern) {
  return listInScope(stack, pattern.inConstruct, true) && !listInScope(stack, pattern.notInConstruct, false);
}
function listInScope(stack, list4, none) {
  if (typeof list4 === "string") {
    list4 = [list4];
  }
  if (!list4 || list4.length === 0) {
    return none;
  }
  let index3 = -1;
  while (++index3 < list4.length) {
    if (stack.includes(list4[index3])) {
      return true;
    }
  }
  return false;
}

// node_modules/.pnpm/mdast-util-to-markdown@2.2.6/node_modules/mdast-util-to-markdown/lib/handle/break.js
function hardBreak2(_, _1, state, info) {
  let index3 = -1;
  while (++index3 < state.unsafe.length) {
    const pattern = state.unsafe[index3];
    if (pattern.character === "\n" && !pattern.before && !pattern.after && patternInScope(state.stack, pattern)) {
      return /[\t ]/.test(info.before) ? "" : " ";
    }
  }
  return "\\\n";
}

// node_modules/.pnpm/longest-streak@3.1.0/node_modules/longest-streak/index.js
function longestStreak(value, substring) {
  const source = String(value);
  let index3 = source.indexOf(substring);
  let expected = index3;
  let count = 0;
  let max = 0;
  if (typeof substring !== "string") {
    throw new TypeError("Expected substring");
  }
  while (index3 !== -1) {
    if (index3 === expected) {
      if (++count > max) {
        max = count;
      }
    } else {
      count = 1;
    }
    expected = index3 + substring.length;
    index3 = source.indexOf(substring, expected);
  }
  return max;
}

// node_modules/.pnpm/mdast-util-to-markdown@2.2.6/node_modules/mdast-util-to-markdown/lib/util/format-code-as-indented.js
function formatCodeAsIndented(node2, state) {
  return Boolean(
    state.options.fences === false && node2.value && // If there’s no info…
    !node2.lang && // And there’s a non-whitespace character…
    /[^\n\r ]/.test(node2.value) && // And the value doesn’t start or end in a blank…
    !/^[\t ]*(?:[\n\r]|$)|(?:^|[\n\r])[\t ]*$/.test(node2.value)
  );
}

// node_modules/.pnpm/mdast-util-to-markdown@2.2.6/node_modules/mdast-util-to-markdown/lib/util/check-fence.js
function checkFence(state) {
  const marker2 = state.options.fence || "`";
  if (marker2 !== "`" && marker2 !== "~") {
    throw new Error(
      "Cannot serialize code with `" + marker2 + "` for `options.fence`, expected `` ` `` or `~`"
    );
  }
  return marker2;
}

// node_modules/.pnpm/mdast-util-to-markdown@2.2.6/node_modules/mdast-util-to-markdown/lib/handle/code.js
function code2(node2, _, state, info) {
  const marker2 = checkFence(state);
  const raw = node2.value || "";
  if (formatCodeAsIndented(node2, state)) {
    const exit4 = state.enter("codeIndented");
    const value2 = state.indentLines(raw, map3);
    exit4();
    return value2;
  }
  const tracker = state.createTracker(info);
  const sequence = marker2.repeat(Math.max(longestStreak(raw, marker2) + 1, 3));
  const exit3 = state.enter("codeFenced");
  const suffix = marker2 === "`" ? "GraveAccent" : "Tilde";
  let value = tracker.move(sequence);
  if (node2.lang) {
    const subexit = state.enter(`codeFencedLang${suffix}`);
    value += tracker.move(
      state.safe(node2.lang, {
        before: value,
        after: " ",
        encode: ["`"],
        ...tracker.current()
      })
    );
    subexit();
  }
  if (node2.lang && node2.meta) {
    const subexit = state.enter(`codeFencedMeta${suffix}`);
    value += tracker.move(" ");
    value += tracker.move(
      state.safe(node2.meta, {
        before: value,
        after: "\n",
        encode: ["`"],
        ...tracker.current()
      })
    );
    subexit();
  }
  value += tracker.move("\n");
  if (raw) {
    value += tracker.move(raw + "\n");
  }
  value += tracker.move(sequence);
  exit3();
  return value;
}
function map3(line, _, blank) {
  return (blank ? "" : "    ") + line;
}

// node_modules/.pnpm/mdast-util-to-markdown@2.2.6/node_modules/mdast-util-to-markdown/lib/util/check-quote.js
function checkQuote(state) {
  const marker2 = state.options.quote || '"';
  if (marker2 !== '"' && marker2 !== "'") {
    throw new Error(
      "Cannot serialize title with `" + marker2 + "` for `options.quote`, expected `\"`, or `'`"
    );
  }
  return marker2;
}

// node_modules/.pnpm/mdast-util-to-markdown@2.2.6/node_modules/mdast-util-to-markdown/lib/handle/definition.js
function definition2(node2, _, state, info) {
  const quote = checkQuote(state);
  const suffix = quote === '"' ? "Quote" : "Apostrophe";
  const exit3 = state.enter("definition");
  let subexit = state.enter("label");
  const tracker = state.createTracker(info);
  let value = tracker.move("[");
  value += tracker.move(
    state.safe(state.associationId(node2), {
      before: value,
      after: "]",
      ...tracker.current()
    })
  );
  value += tracker.move("]: ");
  subexit();
  if (
    // If there’s no url, or…
    !node2.url || // If there are control characters, whitespace, or a leading `<`.
    /^<|[\0- \u007F]/.test(node2.url)
  ) {
    subexit = state.enter("destinationLiteral");
    value += tracker.move("<");
    value += tracker.move(
      state.safe(node2.url, { before: value, after: ">", ...tracker.current() })
    );
    value += tracker.move(">");
  } else {
    subexit = state.enter("destinationRaw");
    value += tracker.move(
      state.safe(node2.url, {
        before: value,
        after: node2.title ? " " : "\n",
        ...tracker.current()
      })
    );
  }
  subexit();
  if (node2.title) {
    subexit = state.enter(`title${suffix}`);
    value += tracker.move(" " + quote);
    value += tracker.move(
      state.safe(node2.title, {
        before: value,
        after: quote,
        ...tracker.current()
      })
    );
    value += tracker.move(quote);
    subexit();
  }
  exit3();
  return value;
}

// node_modules/.pnpm/mdast-util-to-markdown@2.2.6/node_modules/mdast-util-to-markdown/lib/util/check-emphasis.js
function checkEmphasis(state) {
  const marker2 = state.options.emphasis || "*";
  if (marker2 !== "*" && marker2 !== "_") {
    throw new Error(
      "Cannot serialize emphasis with `" + marker2 + "` for `options.emphasis`, expected `*`, or `_`"
    );
  }
  return marker2;
}

// node_modules/.pnpm/mdast-util-to-markdown@2.2.6/node_modules/mdast-util-to-markdown/lib/util/character.js
function firstCharacter(value) {
  const code4 = value.codePointAt(0);
  return code4 === void 0 ? "" : String.fromCodePoint(code4);
}
function lastCharacter(value) {
  const code4 = value.codePointAt(value.length - 2);
  return code4 !== void 0 && code4 > 65535 ? value.slice(-2) : value.slice(-1);
}

// node_modules/.pnpm/mdast-util-to-markdown@2.2.6/node_modules/mdast-util-to-markdown/lib/util/encode-character-reference.js
function encodeCharacterReference(code4) {
  return "&#x" + code4.toString(16).toUpperCase() + ";";
}

// node_modules/.pnpm/mdast-util-to-markdown@2.2.6/node_modules/mdast-util-to-markdown/lib/util/encode-info.js
function encodeInfo(outside, inside, marker2) {
  const outsideKind = classifyCharacter(outside);
  const insideKind = classifyCharacter(inside);
  if (outsideKind === void 0) {
    return insideKind === void 0 ? (
      // Letter inside:
      // we have to encode *both* letters for `_` as it is looser.
      // it already forms for `*` (and GFMs `~`).
      marker2 === "_" ? { inside: true, outside: true } : { inside: false, outside: false }
    ) : insideKind === 1 ? (
      // Whitespace inside: encode both (letter, whitespace).
      { inside: true, outside: true }
    ) : (
      // Punctuation inside: encode outer (letter)
      { inside: false, outside: true }
    );
  }
  if (outsideKind === 1) {
    return insideKind === void 0 ? (
      // Letter inside: already forms.
      { inside: false, outside: false }
    ) : insideKind === 1 ? (
      // Whitespace inside: encode both (whitespace).
      { inside: true, outside: true }
    ) : (
      // Punctuation inside: already forms.
      { inside: false, outside: false }
    );
  }
  return insideKind === void 0 ? (
    // Letter inside: already forms.
    { inside: false, outside: false }
  ) : insideKind === 1 ? (
    // Whitespace inside: encode inner (whitespace).
    { inside: true, outside: false }
  ) : (
    // Punctuation inside: already forms.
    { inside: false, outside: false }
  );
}

// node_modules/.pnpm/mdast-util-to-markdown@2.2.6/node_modules/mdast-util-to-markdown/lib/util/html-kind.js
function htmlKind(value) {
  let index3 = 0;
  let code4 = value.charCodeAt(index3);
  while (code4 === 9 || code4 === 32) {
    code4 = value.charCodeAt(++index3);
  }
  if (code4 !== 60) return;
  code4 = value.charCodeAt(++index3);
  if (code4 === 33) {
    code4 = value.charCodeAt(++index3);
    if (code4 === 45) return 2;
    if (code4 === 91) return 5;
    if (asciiAlpha(code4)) return 4;
    return;
  }
  if (code4 === 63) return 3;
  const closing = code4 === 47;
  if (closing) code4 = value.charCodeAt(++index3);
  if (!asciiAlpha(code4)) return;
  const start2 = index3;
  while (code4 === 45 || asciiAlphanumeric(code4)) {
    code4 = value.charCodeAt(++index3);
  }
  const name2 = value.slice(start2, index3).toLowerCase();
  if (!closing && code4 !== 47 && htmlRawNames.includes(name2)) {
    return 1;
  }
  return htmlBlockNames.includes(name2) ? 6 : 7;
}

// node_modules/.pnpm/mdast-util-to-markdown@2.2.6/node_modules/mdast-util-to-markdown/lib/util/container-phrasing.js
var builtins = /* @__PURE__ */ new Map([
  ["*", false],
  ["_", true]
]);
function candidates(tokens, involved, runOf) {
  const related = /* @__PURE__ */ new Set();
  for (const token of tokens) {
    const siblings = runOf.get(token);
    if (siblings && token.attention && involved.some((d) => d.attention === token.attention)) {
      for (const sibling of siblings.tokens) {
        related.add(sibling.attention);
      }
    }
  }
  const ordered = [];
  for (const token of tokens) {
    if (token.attention && related.delete(token.attention)) {
      ordered.push(token.attention);
    }
  }
  ordered.reverse();
  return ordered;
}
function check(tokens, before, after) {
  const runs = [];
  const wrong = /* @__PURE__ */ new Map();
  const runOf = /* @__PURE__ */ new Map();
  let index3 = 0;
  while (index3 < tokens.length) {
    if (!tokens[index3].attention) {
      index3++;
      continue;
    }
    const marker2 = tokens[index3].value.charAt(0);
    const strict = builtins.get(marker2);
    let end = index3 + 1;
    while (end < tokens.length && tokens[end].attention && tokens[end].value.charAt(0) === marker2) {
      end++;
    }
    const head = index3 ? tokens[index3 - 1].value : before;
    const previous3 = classifyCharacter(head.charCodeAt(head.length - 1));
    const next = classifyCharacter(
      (end < tokens.length ? tokens[end].value : after).charCodeAt(0)
    );
    const open = !next || next === 2 && Boolean(previous3);
    const close = !previous3 || previous3 === 2 && Boolean(next);
    const run = {
      tokens: tokens.slice(index3, end),
      markers: [],
      start: 0,
      end: 0,
      // Underscores are strict, they cannot open or close inside words.
      open: strict ? open && (Boolean(previous3) || !close) : open,
      close: strict ? close && (Boolean(next) || !open) : close,
      // All builtins can split runs.
      split: strict !== void 0
    };
    for (const token of run.tokens) {
      wrong.set(token, [...run.tokens]);
      runOf.set(token, run);
      let size = token.value.length;
      while (size--) run.markers.push(token);
    }
    run.end = run.markers.length;
    runs.push(run);
    index3 = end;
  }
  pair(runs, wrong);
  index3 = -1;
  while (++index3 < tokens.length) {
    const involved = wrong.get(tokens[index3]);
    if (involved) return { attention: candidates(tokens, involved, runOf), index: index3 };
  }
}
function encode(tokens, start2) {
  const token = tokens[start2 ? 0 : tokens.length - 1];
  if (!token || token.attention) return;
  const character = start2 ? firstCharacter(token.value) : lastCharacter(token.value);
  const reference = encodeCharacterReference(
    /** @type {number} */
    character.codePointAt(0)
  );
  if (start2) {
    token.value = reference + token.value.slice(character.length);
  } else {
    let value = token.value.slice(0, token.value.length - character.length);
    let escapes = 0;
    while (value.charCodeAt(value.length - 1 - escapes) === 92) {
      escapes++;
    }
    if (escapes % 2) value += "\\";
    token.value = value + reference;
  }
}
function improve(items, chosen, mistake, before, after) {
  for (const attention4 of mistake.attention) {
    const current = chosen.get(attention4) || attention4.sequences[0];
    for (const sequence of attention4.sequences) {
      if (sequence === current) continue;
      const trial = new Map(chosen);
      trial.set(attention4, sequence);
      const tokens = render(items, trial, before, after);
      const next = check(tokens, before, after);
      if (!next || next.index > mistake.index) {
        return { chosen: trial, mistake: next, tokens };
      }
    }
  }
}
function pair(runs, wrong) {
  const openersByMarker = /* @__PURE__ */ new Map();
  for (const closer of runs) {
    const marker2 = closer.tokens[0].value.charAt(0);
    let openers = openersByMarker.get(marker2);
    if (!openers) {
      openers = [];
      openersByMarker.set(marker2, openers);
    }
    let open = closer.close ? openers.length : 0;
    while (open-- && closer.start < closer.end) {
      const opener = openers[open];
      const openerSize = opener.end - opener.start;
      const closerSize = closer.end - closer.start;
      if (closer.split ? (
        // The rule of 3, on the sizes that are left.
        (opener.close || closer.open) && closerSize % 3 && !((openerSize + closerSize) % 3)
      ) : (
        // Others pair whole runs of the same size.
        openerSize !== opener.markers.length || openerSize !== closerSize
      )) {
        continue;
      }
      const size = closer.split ? openerSize > 1 && closerSize > 1 ? 2 : 1 : closerSize;
      const opening = opener.markers.slice(opener.end - size, opener.end);
      const closing = closer.markers.slice(closer.start, closer.start + size);
      const openToken = opening[0];
      const closeToken = closing[0];
      if (
        // Whole sequences:
        // the markers of a sequence are next to each other,
        // so if the first and last marker are of one sequence of that size,
        // all markers are exactly that sequence.
        openToken === opening[size - 1] && openToken.value.length === size && closeToken === closing[size - 1] && closeToken.value.length === size && // Of the same attention, so its opening and closing sequence.
        openToken.attention === closeToken.attention
      ) {
        wrong.delete(openToken);
        wrong.delete(closeToken);
      } else {
        const involved = [.../* @__PURE__ */ new Set([...opening, ...closing])];
        for (const token of involved) {
          const list4 = wrong.get(token);
          if (list4) list4.push(...involved);
        }
      }
      opener.end -= size;
      closer.start += size;
      if (opener.start === opener.end) openers.splice(open, 1);
      open = openers.length;
    }
    if (closer.open && closer.start < closer.end) openers.push(closer);
  }
}
function attentionSequences(type, markers, sizes) {
  if (markers.length === 0) {
    throw new Error(
      "Cannot serialize `" + type + "` as attention without markers, expected one or more markers"
    );
  }
  if (sizes.length === 0) {
    throw new Error(
      "Cannot serialize `" + type + "` as attention without sizes, expected one or more sizes"
    );
  }
  for (const size of sizes) {
    if (!Number.isSafeInteger(size) || size < 1) {
      throw new Error(
        "Cannot serialize `" + type + "` as attention with `" + size + "` as size, expected positive integer"
      );
    }
  }
  const sequences = [];
  for (const marker2 of markers) {
    if (marker2.length !== 1) {
      throw new Error(
        "Cannot serialize `" + type + "` as attention with `" + marker2 + "` as marker, expected a single ascii character"
      );
    }
    if (!asciiPunctuation(marker2.charCodeAt(0))) {
      throw new Error(
        "Cannot serialize `" + type + "` as attention with `" + marker2 + "` as marker, expected ascii punctuation"
      );
    }
    for (const size of sizes) {
      sequences.push(marker2.repeat(size));
    }
  }
  return sequences;
}
function phrasing2(parent, state, info) {
  const indexStack = state.indexStack;
  const children = parent.children || [];
  const results = [];
  let index3 = -1;
  let before = info.before;
  indexStack.push(-1);
  let tracker = state.createTracker(info);
  while (++index3 < children.length) {
    const child = children[index3];
    let after;
    indexStack[indexStack.length - 1] = index3;
    if (index3 + 1 < children.length) {
      let handle3 = state.handle.handlers[children[index3 + 1].type];
      if (handle3 && handle3.peek) handle3 = handle3.peek;
      after = handle3 ? firstCharacter(
        handle3(children[index3 + 1], parent, state, {
          before: "",
          after: "",
          ...tracker.current()
        })
      ) : "";
    } else {
      after = info.after;
    }
    const previous3 = results[results.length - 1];
    if (typeof previous3 === "string" && (before === "\r" || before === "\n") && child.type === "html" && htmlKind(child.value) !== 7) {
      results[results.length - 1] = previous3.replace(/(\r?\n|\r)$/, " ");
      before = " ";
      tracker = state.createTracker(info);
      tracker.move(serialize3(results, info.before, info.after));
    }
    const handle2 = state.handle.handlers[child.type];
    if (handle2 && handle2.attention) {
      const item = attentionItem(
        /** @type {PhrasingParents} */
        child,
        handle2.attention,
        state,
        tracker
      );
      if (!item) continue;
      results.push(item);
      before = lastCharacter(item.sequences[0]);
    } else {
      const value = state.handle(child, parent, state, {
        ...tracker.current(),
        after,
        before
      });
      if (!value) continue;
      tracker.move(value);
      results.push(value);
      before = lastCharacter(value);
    }
  }
  indexStack.pop();
  return results;
}
function attentionItem(node2, attention4, state, tracker) {
  const { construct, markers, sizes } = attention4(node2, state);
  const sequences = attentionSequences(node2.type, markers, sizes);
  const sequence = sequences[0];
  const exit3 = state.enter(construct);
  const inside = state.createTracker(tracker.current());
  inside.move(sequence);
  const children = phrasing2(node2, state, {
    ...inside.current(),
    before: sequence,
    after: sequence
  });
  exit3();
  if (children.length === 0) return;
  tracker.move(sequence);
  tracker.move(serialize3(children, sequence, sequence));
  tracker.move(sequence);
  return { children, sequences };
}
function fix(items, chosen, before, after) {
  let tokens = render(items, chosen, before, after);
  let mistake = check(tokens, before, after);
  while (mistake) {
    const next = improve(items, chosen, mistake, before, after);
    if (!next) return;
    chosen = next.chosen;
    tokens = next.tokens;
    mistake = next.mistake;
  }
  return tokens;
}
function guess(items, chosen, before, after) {
  let previous3 = before;
  let index3 = -1;
  while (++index3 < items.length) {
    const item = items[index3];
    if (typeof item === "string") {
      previous3 = "";
      continue;
    }
    const next = index3 === items.length - 1 ? after : "";
    const sequence = item.sequences.find(function(value) {
      const marker2 = value.charAt(0);
      return marker2 !== previous3.charAt(0) && marker2 !== next.charAt(0) || items.length === 1 && builtins.has(marker2) && value.length > before.length;
    }) || item.sequences[0];
    if (sequence !== item.sequences[0]) chosen.set(item, sequence);
    guess(item.children, chosen, sequence, sequence);
    previous3 = sequence;
  }
}
function render(items, chosen, before, after) {
  const tokens = [];
  let encodeAfter;
  let previous3 = lastCharacter(before);
  let index3 = -1;
  while (++index3 < items.length) {
    const item = items[index3];
    if (typeof item === "string") {
      const token = { value: item, attention: void 0 };
      if (encodeAfter && encodeAfter === firstCharacter(item)) {
        encode([token], true);
      }
      encodeAfter = void 0;
      tokens.push(token);
      if (token.value) previous3 = lastCharacter(token.value);
      continue;
    }
    const sequence = chosen.get(item) || item.sequences[0];
    const marker2 = sequence.charAt(0);
    const next = items[index3 + 1];
    const outsideBefore = previous3;
    let outsideAfter = firstCharacter(
      next === void 0 ? after : typeof next === "string" ? next : chosen.get(next) || next.sequences[0]
    );
    const inside = render(item.children, chosen, sequence, sequence);
    let end = inside.length;
    while (end && inside[end - 1].value === "\\\n") end--;
    const breaks = inside.splice(end);
    if (breaks.length > 0) outsideAfter = "\\";
    if (inside.length === 0) {
      tokens.push(...breaks);
      previous3 = "\n";
      continue;
    }
    const head = inside[0].value;
    const open = encodeInfo(
      outsideBefore.charCodeAt(outsideBefore.length - 1),
      head.charCodeAt(0),
      marker2
    );
    if (open.inside) encode(inside, true);
    const tail = lastCharacter(inside[inside.length - 1].value);
    const close = encodeInfo(
      outsideAfter.charCodeAt(0),
      tail.charCodeAt(tail.length - 1),
      marker2
    );
    if (close.inside) encode(inside, false);
    if (open.outside && outsideBefore !== "\n" && outsideBefore !== "\r") {
      encode(tokens, false);
    }
    if (close.outside) encodeAfter = outsideAfter;
    tokens.push(
      { value: sequence, attention: item },
      ...inside,
      { value: sequence, attention: item },
      ...breaks
    );
    previous3 = breaks.length > 0 ? "\n" : sequence.charAt(sequence.length - 1);
  }
  return tokens;
}
function serialize3(items, before, after) {
  const guessed = /* @__PURE__ */ new Map();
  guess(items, guessed, before, after);
  const tokens = (
    // Start from guesses (based on the preferred sequences).
    (guessed.size > 0 ? fix(items, guessed, before, after) : void 0) || // If stuck, start from the preferred sequences instead.
    fix(items, /* @__PURE__ */ new Map(), before, after) || // If stuck again, use the preferred sequences as they are.
    render(items, /* @__PURE__ */ new Map(), before, after)
  );
  let result = "";
  for (const token of tokens) result += token.value;
  return result;
}

// node_modules/.pnpm/mdast-util-to-markdown@2.2.6/node_modules/mdast-util-to-markdown/lib/handle/emphasis.js
emphasis2.attention = attention2;
emphasis2.peek = peek;
function emphasis2(node2, _, state, info) {
  const exit3 = state.enter("phrasing");
  const item = attentionItem(node2, attention2, state, state.createTracker(info));
  const value = item ? serialize3([item], info.before, info.after) : "";
  exit3();
  return value;
}
function attention2(_, state) {
  const marker2 = checkEmphasis(state);
  return {
    construct: "emphasis",
    markers: marker2 === "*" ? ["*", "_"] : ["_", "*"],
    sizes: [1]
  };
}
function peek(_, _1, state) {
  return state.options.emphasis || "*";
}

// node_modules/.pnpm/mdast-util-to-markdown@2.2.6/node_modules/mdast-util-to-markdown/lib/util/format-heading-as-setext.js
function formatHeadingAsSetext(node2, state) {
  let literalWithBreak = false;
  visit3(node2, function(node3) {
    if ("value" in node3 && /\r?\n|\r/.test(node3.value) || node3.type === "break") {
      literalWithBreak = true;
      return EXIT;
    }
  });
  return Boolean(
    (!node2.depth || node2.depth < 3) && toString(node2) && (state.options.setext || literalWithBreak)
  );
}

// node_modules/.pnpm/mdast-util-to-markdown@2.2.6/node_modules/mdast-util-to-markdown/lib/handle/heading.js
function heading2(node2, _, state, info) {
  const rank = Math.max(Math.min(6, node2.depth || 1), 1);
  const tracker = state.createTracker(info);
  if (formatHeadingAsSetext(node2, state)) {
    const exit4 = state.enter("headingSetext");
    const subexit2 = state.enter("phrasing");
    const value2 = state.containerPhrasing(node2, {
      ...tracker.current(),
      before: "\n",
      after: "\n"
    });
    subexit2();
    exit4();
    return value2 + "\n" + (rank === 1 ? "=" : "-").repeat(
      // The whole size…
      value2.length - // Minus the position of the character after the last EOL (or
      // 0 if there is none)…
      (Math.max(value2.lastIndexOf("\r"), value2.lastIndexOf("\n")) + 1)
    );
  }
  const sequence = "#".repeat(rank);
  const exit3 = state.enter("headingAtx");
  const subexit = state.enter("phrasing");
  tracker.move(sequence + " ");
  let value = state.containerPhrasing(node2, {
    before: "# ",
    after: "\n",
    ...tracker.current()
  });
  const head = value.charCodeAt(0);
  if (head === 9 || head === 32) {
    value = encodeCharacterReference(head) + value.slice(1);
  }
  value = value ? sequence + " " + value : sequence;
  if (state.options.closeAtx) {
    value += " " + sequence;
  }
  subexit();
  exit3();
  return value;
}

// node_modules/.pnpm/mdast-util-to-markdown@2.2.6/node_modules/mdast-util-to-markdown/lib/handle/html.js
html4.peek = htmlPeek;
function html4(node2) {
  return node2.value || "";
}
function htmlPeek() {
  return "<";
}

// node_modules/.pnpm/mdast-util-to-markdown@2.2.6/node_modules/mdast-util-to-markdown/lib/handle/image.js
image2.peek = imagePeek;
function image2(node2, _, state, info) {
  const quote = checkQuote(state);
  const suffix = quote === '"' ? "Quote" : "Apostrophe";
  const exit3 = state.enter("image");
  let subexit = state.enter("label");
  const tracker = state.createTracker(info);
  let value = tracker.move("![");
  value += tracker.move(
    state.safe(node2.alt, { before: value, after: "]", ...tracker.current() })
  );
  value += tracker.move("](");
  subexit();
  if (
    // If there’s no url but there is a title…
    !node2.url && node2.title || // If there are control characters, whitespace, or a leading `<`.
    /^<|[\0- \u007F]/.test(node2.url)
  ) {
    subexit = state.enter("destinationLiteral");
    value += tracker.move("<");
    value += tracker.move(
      state.safe(node2.url, { before: value, after: ">", ...tracker.current() })
    );
    value += tracker.move(">");
  } else {
    subexit = state.enter("destinationRaw");
    value += tracker.move(
      state.safe(node2.url, {
        before: value,
        after: node2.title ? " " : ")",
        ...tracker.current()
      })
    );
  }
  subexit();
  if (node2.title) {
    subexit = state.enter(`title${suffix}`);
    value += tracker.move(" " + quote);
    value += tracker.move(
      state.safe(node2.title, {
        before: value,
        after: quote,
        ...tracker.current()
      })
    );
    value += tracker.move(quote);
    subexit();
  }
  value += tracker.move(")");
  exit3();
  return value;
}
function imagePeek() {
  return "!";
}

// node_modules/.pnpm/mdast-util-to-markdown@2.2.6/node_modules/mdast-util-to-markdown/lib/handle/image-reference.js
imageReference2.peek = imageReferencePeek;
function imageReference2(node2, _, state, info) {
  const type = node2.referenceType;
  const exit3 = state.enter("imageReference");
  let subexit = state.enter("label");
  const tracker = state.createTracker(info);
  let value = tracker.move("![");
  const alt = state.safe(node2.alt, {
    before: value,
    after: "]",
    ...tracker.current()
  });
  value += tracker.move(alt + "][");
  subexit();
  const stack = state.stack;
  state.stack = stack.filter(function(d) {
    return d !== "phrasing";
  });
  subexit = state.enter("reference");
  const reference = state.safe(state.associationId(node2), {
    before: value,
    after: "]",
    ...tracker.current()
  });
  subexit();
  state.stack = stack;
  exit3();
  if (type === "full" || !alt || alt !== reference) {
    value += tracker.move(reference + "]");
  } else if (type === "shortcut") {
    value = value.slice(0, -1);
  } else {
    value += tracker.move("]");
  }
  return value;
}
function imageReferencePeek() {
  return "!";
}

// node_modules/.pnpm/mdast-util-to-markdown@2.2.6/node_modules/mdast-util-to-markdown/lib/handle/inline-code.js
inlineCode2.peek = inlineCodePeek;
function inlineCode2(node2, _, state) {
  let value = node2.value || "";
  let sequence = "`";
  let index3 = -1;
  while (new RegExp("(^|[^`])" + sequence + "([^`]|$)").test(value)) {
    sequence += "`";
  }
  if (/[^\n\r ]/.test(value) && (/^[\n\r ]/.test(value) && /[\n\r ]$/.test(value) || /^`|`$/.test(value))) {
    value = " " + value + " ";
  }
  while (++index3 < state.unsafe.length) {
    const pattern = state.unsafe[index3];
    const expression = state.compilePattern(pattern);
    if (!pattern.atBreak) continue;
    let match;
    while (match = expression.exec(value)) {
      let position3 = match.index;
      if (value.charCodeAt(position3) === 10 && value.charCodeAt(position3 - 1) === 13) {
        position3--;
      }
      value = value.slice(0, position3) + " " + value.slice(match.index + 1);
    }
  }
  return sequence + value + sequence;
}
function inlineCodePeek() {
  return "`";
}

// node_modules/.pnpm/mdast-util-to-markdown@2.2.6/node_modules/mdast-util-to-markdown/lib/util/format-link-as-autolink.js
function formatLinkAsAutolink(node2, state) {
  const raw = toString(node2);
  return Boolean(
    !state.options.resourceLink && // If there’s a url…
    node2.url && // And there’s no title…
    !node2.title && // And the content of `node` is a single text node…
    node2.children && node2.children.length === 1 && node2.children[0].type === "text" && // And if the url is the same as the content…
    (raw === node2.url || "mailto:" + raw === node2.url) && // And that starts w/ a protocol…
    /^[a-z][+\-.a-z]+:/i.test(node2.url) && // And that doesn’t contain ASCII control codes (character escapes and
    // references don’t work), space, or angle brackets…
    !/[\0- <>\u007F]/.test(node2.url)
  );
}

// node_modules/.pnpm/mdast-util-to-markdown@2.2.6/node_modules/mdast-util-to-markdown/lib/handle/link.js
link2.peek = linkPeek;
function link2(node2, _, state, info) {
  const quote = checkQuote(state);
  const suffix = quote === '"' ? "Quote" : "Apostrophe";
  const tracker = state.createTracker(info);
  if (formatLinkAsAutolink(node2, state)) {
    const stack = state.stack;
    state.stack = stack.filter(function(d) {
      return d !== "phrasing";
    });
    const exit4 = state.enter("autolink");
    let value2 = tracker.move("<");
    value2 += tracker.move(
      state.containerPhrasing(node2, {
        before: value2,
        after: ">",
        ...tracker.current()
      })
    );
    value2 += tracker.move(">");
    exit4();
    state.stack = stack;
    return value2;
  }
  const exit3 = state.enter("link");
  let subexit = state.enter("label");
  let value = tracker.move("[");
  const text7 = state.containerPhrasing(node2, {
    before: value,
    after: "](",
    ...tracker.current()
  });
  value += tracker.move(text7);
  subexit();
  value += tracker.move("](");
  const enclose = /^<|[\0- \u007F]/.test(node2.url);
  const last = info.before.charAt(info.before.length - 1);
  let title = node2.title || void 0;
  if (!title && !enclose && (last === "\n" || last === "\r")) {
    let index3 = 0;
    while (index3 < text7.length && text7.charCodeAt(index3) !== 93) {
      index3 += text7.charCodeAt(index3) === 92 ? 2 : 1;
    }
    if (text7.charCodeAt(index3 + 1) === 58) title = "";
  }
  if (
    // If there’s no url but there is a title…
    !node2.url && typeof title === "string" || // If there are control characters or whitespace.
    enclose
  ) {
    subexit = state.enter("destinationLiteral");
    value += tracker.move("<");
    value += tracker.move(
      state.safe(node2.url, { before: value, after: ">", ...tracker.current() })
    );
    value += tracker.move(">");
  } else {
    subexit = state.enter("destinationRaw");
    value += tracker.move(
      state.safe(node2.url, {
        before: value,
        after: typeof title === "string" ? " " : ")",
        ...tracker.current()
      })
    );
  }
  subexit();
  if (typeof title === "string") {
    subexit = state.enter(`title${suffix}`);
    value += tracker.move(" " + quote);
    value += tracker.move(
      state.safe(title, {
        before: value,
        after: quote,
        ...tracker.current()
      })
    );
    value += tracker.move(quote);
    subexit();
  }
  value += tracker.move(")");
  exit3();
  return value;
}
function linkPeek(node2, _, state) {
  return formatLinkAsAutolink(node2, state) ? "<" : "[";
}

// node_modules/.pnpm/mdast-util-to-markdown@2.2.6/node_modules/mdast-util-to-markdown/lib/handle/link-reference.js
linkReference2.peek = linkReferencePeek;
function linkReference2(node2, _, state, info) {
  const type = node2.referenceType;
  const exit3 = state.enter("linkReference");
  let subexit = state.enter("label");
  const tracker = state.createTracker(info);
  let value = tracker.move("[");
  const text7 = state.containerPhrasing(node2, {
    before: value,
    after: "]",
    ...tracker.current()
  });
  value += tracker.move(text7 + "][");
  subexit();
  const stack = state.stack;
  state.stack = stack.filter(function(d) {
    return d !== "phrasing";
  });
  subexit = state.enter("reference");
  const reference = state.safe(state.associationId(node2), {
    before: value,
    after: "]",
    ...tracker.current()
  });
  subexit();
  state.stack = stack;
  exit3();
  if (type === "full" || !text7 || text7 !== reference) {
    value += tracker.move(reference + "]");
  } else if (type === "shortcut") {
    value = value.slice(0, -1);
  } else {
    value += tracker.move("]");
  }
  return value;
}
function linkReferencePeek() {
  return "[";
}

// node_modules/.pnpm/mdast-util-to-markdown@2.2.6/node_modules/mdast-util-to-markdown/lib/util/check-bullet.js
function checkBullet(state) {
  const marker2 = state.options.bullet || "*";
  if (marker2 !== "*" && marker2 !== "+" && marker2 !== "-") {
    throw new Error(
      "Cannot serialize items with `" + marker2 + "` for `options.bullet`, expected `*`, `+`, or `-`"
    );
  }
  return marker2;
}

// node_modules/.pnpm/mdast-util-to-markdown@2.2.6/node_modules/mdast-util-to-markdown/lib/util/check-bullet-other.js
function checkBulletOther(state) {
  const bullet = checkBullet(state);
  const bulletOther = state.options.bulletOther;
  if (!bulletOther) {
    return bullet === "*" ? "-" : "*";
  }
  if (bulletOther !== "*" && bulletOther !== "+" && bulletOther !== "-") {
    throw new Error(
      "Cannot serialize items with `" + bulletOther + "` for `options.bulletOther`, expected `*`, `+`, or `-`"
    );
  }
  if (bulletOther === bullet) {
    throw new Error(
      "Expected `bullet` (`" + bullet + "`) and `bulletOther` (`" + bulletOther + "`) to be different"
    );
  }
  return bulletOther;
}

// node_modules/.pnpm/mdast-util-to-markdown@2.2.6/node_modules/mdast-util-to-markdown/lib/util/check-bullet-ordered.js
function checkBulletOrdered(state) {
  const marker2 = state.options.bulletOrdered || ".";
  if (marker2 !== "." && marker2 !== ")") {
    throw new Error(
      "Cannot serialize items with `" + marker2 + "` for `options.bulletOrdered`, expected `.` or `)`"
    );
  }
  return marker2;
}

// node_modules/.pnpm/mdast-util-to-markdown@2.2.6/node_modules/mdast-util-to-markdown/lib/util/check-rule.js
function checkRule(state) {
  const marker2 = state.options.rule || "*";
  if (marker2 !== "*" && marker2 !== "-" && marker2 !== "_") {
    throw new Error(
      "Cannot serialize rules with `" + marker2 + "` for `options.rule`, expected `*`, `-`, or `_`"
    );
  }
  return marker2;
}

// node_modules/.pnpm/mdast-util-to-markdown@2.2.6/node_modules/mdast-util-to-markdown/lib/handle/list.js
function list3(node2, parent, state, info) {
  const exit3 = state.enter("list");
  const bulletCurrent = state.bulletCurrent;
  let bullet = node2.ordered ? checkBulletOrdered(state) : checkBullet(state);
  const bulletOther = node2.ordered ? bullet === "." ? ")" : "." : checkBulletOther(state);
  let useDifferentMarker = parent && state.bulletLastUsed ? bullet === state.bulletLastUsed : false;
  if (!node2.ordered) {
    const firstListItem = node2.children ? node2.children[0] : void 0;
    if (
      // Bullet could be used as a thematic break marker:
      (bullet === "*" || bullet === "-") && // Empty first list item:
      firstListItem && (!firstListItem.children || !firstListItem.children[0]) && // Directly in two other list items:
      state.stack[state.stack.length - 1] === "list" && state.stack[state.stack.length - 2] === "listItem" && state.stack[state.stack.length - 3] === "list" && state.stack[state.stack.length - 4] === "listItem" && // That are each the first child.
      state.indexStack[state.indexStack.length - 1] === 0 && state.indexStack[state.indexStack.length - 2] === 0 && state.indexStack[state.indexStack.length - 3] === 0
    ) {
      useDifferentMarker = true;
    }
    if (checkRule(state) === bullet && firstListItem) {
      let index3 = -1;
      while (++index3 < node2.children.length) {
        const item = node2.children[index3];
        if (item && item.type === "listItem" && item.children && item.children[0] && item.children[0].type === "thematicBreak") {
          useDifferentMarker = true;
          break;
        }
      }
    }
  }
  if (useDifferentMarker) {
    bullet = bulletOther;
  }
  state.bulletCurrent = bullet;
  const value = state.containerFlow(node2, info);
  state.bulletLastUsed = bullet;
  state.bulletCurrent = bulletCurrent;
  exit3();
  return value;
}

// node_modules/.pnpm/mdast-util-to-markdown@2.2.6/node_modules/mdast-util-to-markdown/lib/util/check-list-item-indent.js
function checkListItemIndent(state) {
  const style = state.options.listItemIndent || "one";
  if (style !== "tab" && style !== "one" && style !== "mixed") {
    throw new Error(
      "Cannot serialize items with `" + style + "` for `options.listItemIndent`, expected `tab`, `one`, or `mixed`"
    );
  }
  return style;
}

// node_modules/.pnpm/mdast-util-to-markdown@2.2.6/node_modules/mdast-util-to-markdown/lib/handle/list-item.js
function listItem2(node2, parent, state, info) {
  const listItemIndent = checkListItemIndent(state);
  let bullet = state.bulletCurrent || checkBullet(state);
  if (parent && parent.type === "list" && parent.ordered) {
    bullet = (typeof parent.start === "number" && parent.start > -1 ? parent.start : 1) + (state.options.incrementListMarker === false ? 0 : parent.children.indexOf(node2)) + bullet;
  }
  let size = bullet.length + 1;
  if (listItemIndent === "tab" || listItemIndent === "mixed" && (parent && parent.type === "list" && parent.spread || node2.spread)) {
    size = Math.ceil(size / 4) * 4;
  }
  const tracker = state.createTracker(info);
  tracker.move(bullet + " ".repeat(size - bullet.length));
  tracker.shift(size);
  const exit3 = state.enter("listItem");
  const value = state.indentLines(
    state.containerFlow(node2, tracker.current()),
    map4
  );
  exit3();
  return value;
  function map4(line, index3, blank) {
    if (index3) {
      return (blank ? "" : " ".repeat(size)) + line;
    }
    return (blank ? bullet : bullet + " ".repeat(size - bullet.length)) + line;
  }
}

// node_modules/.pnpm/mdast-util-to-markdown@2.2.6/node_modules/mdast-util-to-markdown/lib/handle/paragraph.js
function paragraph2(node2, _, state, info) {
  const exit3 = state.enter("paragraph");
  const subexit = state.enter("phrasing");
  const value = state.containerPhrasing(node2, info);
  subexit();
  exit3();
  return value;
}

// node_modules/.pnpm/mdast-util-to-markdown@2.2.6/node_modules/mdast-util-to-markdown/lib/handle/root.js
function root3(node2, _, state, info) {
  const hasPhrasing = node2.children.some(function(d) {
    return phrasing(d);
  });
  if (!hasPhrasing) return state.containerFlow(node2, info);
  const exit3 = state.enter("phrasing");
  const value = state.containerPhrasing(node2, info);
  exit3();
  return value;
}

// node_modules/.pnpm/mdast-util-to-markdown@2.2.6/node_modules/mdast-util-to-markdown/lib/util/check-strong.js
function checkStrong(state) {
  const marker2 = state.options.strong || "*";
  if (marker2 !== "*" && marker2 !== "_") {
    throw new Error(
      "Cannot serialize strong with `" + marker2 + "` for `options.strong`, expected `*`, or `_`"
    );
  }
  return marker2;
}

// node_modules/.pnpm/mdast-util-to-markdown@2.2.6/node_modules/mdast-util-to-markdown/lib/handle/strong.js
strong2.attention = attention3;
strong2.peek = peek2;
function strong2(node2, _, state, info) {
  const exit3 = state.enter("phrasing");
  const item = attentionItem(node2, attention3, state, state.createTracker(info));
  const value = item ? serialize3([item], info.before, info.after) : "";
  exit3();
  return value;
}
function attention3(_, state) {
  const marker2 = checkStrong(state);
  return {
    construct: "strong",
    markers: marker2 === "*" ? ["*", "_"] : ["_", "*"],
    sizes: [2]
  };
}
function peek2(_, _1, state) {
  return state.options.strong || "*";
}

// node_modules/.pnpm/mdast-util-to-markdown@2.2.6/node_modules/mdast-util-to-markdown/lib/handle/text.js
function text5(node2, parent, state, info) {
  const siblings = parent ? parent.children : [];
  const index3 = state.indexStack[state.indexStack.length - 1];
  return state.safe(node2.value, {
    ...info,
    afterNode: siblings[index3 + 1],
    beforeNode: siblings[index3 - 1]
  });
}

// node_modules/.pnpm/mdast-util-to-markdown@2.2.6/node_modules/mdast-util-to-markdown/lib/util/check-rule-repetition.js
function checkRuleRepetition(state) {
  const repetition = state.options.ruleRepetition || 3;
  if (repetition < 3) {
    throw new Error(
      "Cannot serialize rules with repetition `" + repetition + "` for `options.ruleRepetition`, expected `3` or more"
    );
  }
  return repetition;
}

// node_modules/.pnpm/mdast-util-to-markdown@2.2.6/node_modules/mdast-util-to-markdown/lib/handle/thematic-break.js
function thematicBreak3(_, _1, state) {
  const value = (checkRule(state) + (state.options.ruleSpaces ? " " : "")).repeat(checkRuleRepetition(state));
  return state.options.ruleSpaces ? value.slice(0, -1) : value;
}

// node_modules/.pnpm/mdast-util-to-markdown@2.2.6/node_modules/mdast-util-to-markdown/lib/handle/index.js
var handle = {
  blockquote: blockquote2,
  break: hardBreak2,
  code: code2,
  definition: definition2,
  emphasis: emphasis2,
  hardBreak: hardBreak2,
  heading: heading2,
  html: html4,
  image: image2,
  imageReference: imageReference2,
  inlineCode: inlineCode2,
  link: link2,
  linkReference: linkReference2,
  list: list3,
  listItem: listItem2,
  paragraph: paragraph2,
  root: root3,
  strong: strong2,
  text: text5,
  thematicBreak: thematicBreak3
};

// node_modules/.pnpm/mdast-util-gfm-table@2.0.1/node_modules/mdast-util-gfm-table/lib/index.js
function gfmTableFromMarkdown() {
  return {
    enter: {
      table: enterTable,
      tableData: enterCell,
      tableHeader: enterCell,
      tableRow: enterRow
    },
    exit: {
      codeText: exitCodeText,
      table: exitTable,
      tableData: exit2,
      tableHeader: exit2,
      tableRow: exit2
    }
  };
}
function enterTable(token) {
  const align = token._align;
  ok(align, "expected `_align` on table");
  this.enter(
    {
      type: "table",
      align: align.map(function(d) {
        return d === "none" ? null : d;
      }),
      children: [],
      position: void 0
    },
    token
  );
  this.data.inTable = true;
}
function exitTable(token) {
  this.exit(token);
  this.data.inTable = void 0;
}
function enterRow(token) {
  this.enter({ type: "tableRow", children: [], position: void 0 }, token);
}
function exit2(token) {
  this.exit(token);
}
function enterCell(token) {
  this.enter({ type: "tableCell", children: [], position: void 0 }, token);
}
function exitCodeText(token) {
  let value = this.resume();
  if (this.data.inTable) {
    value = value.replace(/\\([\\|])/g, replace);
  }
  const node2 = this.stack[this.stack.length - 1];
  ok(node2.type === "inlineCode");
  node2.value = value;
  this.exit(token);
}
function replace($0, $1) {
  return $1 === "|" ? $1 : $0;
}
function gfmTableToMarkdown(options) {
  const settings = options || {};
  const {
    tableCellPadding: padding,
    tablePipeAlign: alignDelimiters,
    stringLength
  } = settings;
  const around = padding ? " " : "|";
  return {
    handlers: {
      inlineCode: inlineCodeWithTable,
      table: handleTable,
      tableCell: handleTableCell,
      tableRow: handleTableRow
    },
    join: [joinTable],
    unsafe: [
      { character: "\r", inConstruct: "tableCell" },
      { character: "\n", inConstruct: "tableCell" },
      // A pipe, when followed by a tab or space (padding), or a dash or colon
      // (unpadded delimiter row), could result in a table.
      { atBreak: true, character: "|", after: "[	 :-]" },
      // A pipe in a cell must be encoded.
      { character: "|", inConstruct: "tableCell" },
      // A colon must be followed by a dash, in which case it could start a
      // delimiter row.
      { atBreak: true, character: ":", after: "-" },
      // A delimiter row can also start with a dash, when followed by more
      // dashes, a colon, or a pipe.
      // This is a stricter version than the built in check for lists, thematic
      // breaks, and setex heading underlines though:
      // <https://github.com/syntax-tree/mdast-util-to-markdown/blob/51a2038/lib/unsafe.js#L57>
      { atBreak: true, character: "-", after: "[:|-]" }
    ]
  };
  function handleTable(node2, _, state, info) {
    const matrix = handleTableAsData(node2, state, info);
    const head = matrix[0];
    if (head) {
      let columns = node2.align ? node2.align.length : 0;
      let index3 = -1;
      if (!columns) {
        while (++index3 < matrix.length) {
          if (matrix[index3].length > columns) columns = matrix[index3].length;
        }
      }
      while (head.length < columns) head.push("");
    }
    return serializeData(matrix, node2.align);
  }
  function handleTableRow(node2, _, state, info) {
    const row = handleTableRowAsData(node2, state, info);
    const value = serializeData([row]);
    return value.slice(0, value.indexOf("\n"));
  }
  function handleTableCell(node2, _, state, info) {
    const exit3 = state.enter("tableCell");
    const subexit = state.enter("phrasing");
    const value = state.containerPhrasing(node2, {
      ...info,
      before: around,
      after: around
    });
    subexit();
    exit3();
    return value;
  }
  function serializeData(matrix, align) {
    return markdownTable(matrix, {
      align,
      alignDelimiters,
      fillRows: false,
      padding,
      stringLength
    });
  }
  function handleTableAsData(node2, state, info) {
    const { children } = node2;
    let index3 = -1;
    const result = [];
    const subexit = state.enter("table");
    while (++index3 < children.length) {
      result[index3] = handleTableRowAsData(children[index3], state, info);
    }
    subexit();
    return result;
  }
  function handleTableRowAsData(node2, state, info) {
    const { children } = node2;
    let index3 = -1;
    const result = [];
    const subexit = state.enter("tableRow");
    while (++index3 < children.length) {
      result[index3] = handleTableCell(children[index3], node2, state, info);
    }
    subexit();
    return result;
  }
  function inlineCodeWithTable(node2, parent, state) {
    const value = handle.inlineCode(node2, parent, state);
    if (!state.stack.includes("tableCell")) return value;
    const result = [];
    let start2 = 0;
    let index3 = value.indexOf("|");
    while (index3 !== -1) {
      let before = index3;
      while (before > start2 && value.charCodeAt(before - 1) === 92) {
        before--;
      }
      result.push(value.slice(start2, index3));
      if ((index3 - before) % 2 === 0) result.push("\\");
      start2 = index3;
      index3 = value.indexOf("|", index3 + 1);
    }
    result.push(value.slice(start2));
    return result.join("");
  }
}
function joinTable(left, right, parent, state) {
  if (left.type === "table" && parent.type === "listItem" && parent.spread === false && (right.type === "definition" || right.type === "heading" && formatHeadingAsSetext2(right, state) || right.type === "paragraph" || right.type === "table")) {
    return 1;
  }
}
function formatHeadingAsSetext2(node2, state) {
  let literalWithBreak = false;
  visit3(node2, function(node3) {
    if (node3.type === "break" || "value" in node3 && /\r?\n|\r/.test(node3.value)) {
      literalWithBreak = true;
      return EXIT;
    }
  });
  return Boolean(
    (!node2.depth || node2.depth < 3) && toString(node2) && (state.options.setext || literalWithBreak)
  );
}

// node_modules/.pnpm/mdast-util-gfm-task-list-item@2.0.1/node_modules/mdast-util-gfm-task-list-item/lib/index.js
function gfmTaskListItemFromMarkdown() {
  return {
    exit: {
      taskListCheckValueChecked: exitCheck,
      taskListCheckValueUnchecked: exitCheck,
      paragraph: exitParagraphWithTaskListItem
    }
  };
}
function gfmTaskListItemToMarkdown() {
  return {
    handlers: { paragraph: paragraphWithTaskListItem },
    join: [joinDefinitionsBeforeTaskListItemParagraph]
  };
}
function exitCheck(token) {
  const node2 = this.stack[this.stack.length - 2];
  ok(node2.type === "listItem");
  node2.checked = token.type === "taskListCheckValueChecked";
}
function exitParagraphWithTaskListItem(token) {
  const parent = this.stack[this.stack.length - 2];
  if (parent && parent.type === "listItem" && typeof parent.checked === "boolean") {
    const node2 = this.stack[this.stack.length - 1];
    ok(node2.type === "paragraph");
    const head = node2.children[0];
    if (head && head.type === "text") {
      const siblings = parent.children;
      let index3 = -1;
      let firstParagraph;
      while (++index3 < siblings.length) {
        const sibling = siblings[index3];
        if (sibling.type === "paragraph") {
          firstParagraph = sibling;
          break;
        }
      }
      if (firstParagraph === node2) {
        head.value = head.value.slice(1);
        if (head.value.length === 0) {
          node2.children.shift();
        } else if (node2.position && head.position && typeof head.position.start.offset === "number") {
          head.position.start.column++;
          head.position.start.offset++;
          node2.position.start = { ...head.position.start };
        }
      }
    }
  }
  this.exit(token);
}
function paragraphWithTaskListItem(node2, parent, state, info) {
  if (!parent || parent.type !== "listItem" || taskListItemParagraph(parent) !== node2) {
    return handle.paragraph(node2, parent, state, info);
  }
  const checkbox = "[" + (parent.checked ? "x" : " ") + "] ";
  const tracker = state.createTracker(info);
  tracker.move(checkbox);
  const value = handle.paragraph(
    node2.children.length > 0 ? node2 : { type: "paragraph", children: [{ type: "text", value: " " }] },
    parent,
    state,
    { ...info, ...tracker.current() }
  );
  return checkbox + value;
}
function joinDefinitionsBeforeTaskListItemParagraph(left, _, parent) {
  if (!(left.type === "definition" && parent.type === "listItem")) {
    return;
  }
  const paragraph3 = taskListItemParagraph(parent);
  if (paragraph3 && parent.children.indexOf(left) < parent.children.indexOf(paragraph3)) {
    return 0;
  }
}
function taskListItemParagraph(node2) {
  if (typeof node2.checked !== "boolean") {
    return;
  }
  for (const child of node2.children) {
    if (child.type === "paragraph") {
      return child;
    }
    if (child.type !== "definition") {
      return;
    }
  }
}

// node_modules/.pnpm/mdast-util-gfm@3.1.0/node_modules/mdast-util-gfm/lib/index.js
function gfmFromMarkdown() {
  return [
    gfmAutolinkLiteralFromMarkdown(),
    gfmFootnoteFromMarkdown(),
    gfmStrikethroughFromMarkdown(),
    gfmTableFromMarkdown(),
    gfmTaskListItemFromMarkdown()
  ];
}
function gfmToMarkdown(options) {
  return {
    extensions: [
      gfmAutolinkLiteralToMarkdown(),
      gfmFootnoteToMarkdown(options),
      gfmStrikethroughToMarkdown(),
      gfmTableToMarkdown(options),
      gfmTaskListItemToMarkdown()
    ]
  };
}

// node_modules/.pnpm/micromark-extension-gfm-autolink-literal@2.1.0/node_modules/micromark-extension-gfm-autolink-literal/lib/syntax.js
var wwwPrefix = {
  tokenize: tokenizeWwwPrefix,
  partial: true
};
var domain = {
  tokenize: tokenizeDomain,
  partial: true
};
var path = {
  tokenize: tokenizePath,
  partial: true
};
var trail = {
  tokenize: tokenizeTrail,
  partial: true
};
var emailDomainDotTrail = {
  tokenize: tokenizeEmailDomainDotTrail,
  partial: true
};
var wwwAutolink = {
  name: "wwwAutolink",
  tokenize: tokenizeWwwAutolink,
  previous: previousWww
};
var protocolAutolink = {
  name: "protocolAutolink",
  tokenize: tokenizeProtocolAutolink,
  previous: previousProtocol
};
var emailAutolink = {
  name: "emailAutolink",
  tokenize: tokenizeEmailAutolink,
  previous: previousEmail
};
var text6 = {};
function gfmAutolinkLiteral() {
  return {
    text: text6
  };
}
var code3 = 48;
while (code3 < 123) {
  text6[code3] = emailAutolink;
  code3++;
  if (code3 === 58) code3 = 65;
  else if (code3 === 91) code3 = 97;
}
text6[43] = emailAutolink;
text6[45] = emailAutolink;
text6[46] = emailAutolink;
text6[95] = emailAutolink;
text6[72] = [emailAutolink, protocolAutolink];
text6[104] = [emailAutolink, protocolAutolink];
text6[87] = [emailAutolink, wwwAutolink];
text6[119] = [emailAutolink, wwwAutolink];
function tokenizeEmailAutolink(effects, ok3, nok) {
  const self2 = this;
  let dot;
  let data;
  return start2;
  function start2(code4) {
    if (!gfmAtext(code4) || !previousEmail.call(self2, self2.previous) || previousUnbalanced(self2.events)) {
      return nok(code4);
    }
    effects.enter("literalAutolink");
    effects.enter("literalAutolinkEmail");
    return atext(code4);
  }
  function atext(code4) {
    if (gfmAtext(code4)) {
      effects.consume(code4);
      return atext;
    }
    if (code4 === 64) {
      effects.consume(code4);
      return emailDomain;
    }
    return nok(code4);
  }
  function emailDomain(code4) {
    if (code4 === 46) {
      return effects.check(emailDomainDotTrail, emailDomainAfter, emailDomainDot)(code4);
    }
    if (code4 === 45 || code4 === 95 || asciiAlphanumeric(code4)) {
      data = true;
      effects.consume(code4);
      return emailDomain;
    }
    return emailDomainAfter(code4);
  }
  function emailDomainDot(code4) {
    effects.consume(code4);
    dot = true;
    return emailDomain;
  }
  function emailDomainAfter(code4) {
    if (data && dot && asciiAlpha(self2.previous)) {
      effects.exit("literalAutolinkEmail");
      effects.exit("literalAutolink");
      return ok3(code4);
    }
    return nok(code4);
  }
}
function tokenizeWwwAutolink(effects, ok3, nok) {
  const self2 = this;
  return wwwStart;
  function wwwStart(code4) {
    if (code4 !== 87 && code4 !== 119 || !previousWww.call(self2, self2.previous) || previousUnbalanced(self2.events)) {
      return nok(code4);
    }
    effects.enter("literalAutolink");
    effects.enter("literalAutolinkWww");
    return effects.check(wwwPrefix, effects.attempt(domain, effects.attempt(path, wwwAfter), nok), nok)(code4);
  }
  function wwwAfter(code4) {
    effects.exit("literalAutolinkWww");
    effects.exit("literalAutolink");
    return ok3(code4);
  }
}
function tokenizeProtocolAutolink(effects, ok3, nok) {
  const self2 = this;
  let buffer = "";
  let seen = false;
  return protocolStart;
  function protocolStart(code4) {
    if ((code4 === 72 || code4 === 104) && previousProtocol.call(self2, self2.previous) && !previousUnbalanced(self2.events)) {
      effects.enter("literalAutolink");
      effects.enter("literalAutolinkHttp");
      buffer += String.fromCodePoint(code4);
      effects.consume(code4);
      return protocolPrefixInside;
    }
    return nok(code4);
  }
  function protocolPrefixInside(code4) {
    if (asciiAlpha(code4) && buffer.length < 5) {
      buffer += String.fromCodePoint(code4);
      effects.consume(code4);
      return protocolPrefixInside;
    }
    if (code4 === 58) {
      const protocol = buffer.toLowerCase();
      if (protocol === "http" || protocol === "https") {
        effects.consume(code4);
        return protocolSlashesInside;
      }
    }
    return nok(code4);
  }
  function protocolSlashesInside(code4) {
    if (code4 === 47) {
      effects.consume(code4);
      if (seen) {
        return afterProtocol;
      }
      seen = true;
      return protocolSlashesInside;
    }
    return nok(code4);
  }
  function afterProtocol(code4) {
    return code4 === null || asciiControl(code4) || markdownLineEndingOrSpace(code4) || unicodeWhitespace(code4) || unicodePunctuation(code4) ? nok(code4) : effects.attempt(domain, effects.attempt(path, protocolAfter), nok)(code4);
  }
  function protocolAfter(code4) {
    effects.exit("literalAutolinkHttp");
    effects.exit("literalAutolink");
    return ok3(code4);
  }
}
function tokenizeWwwPrefix(effects, ok3, nok) {
  let size = 0;
  return wwwPrefixInside;
  function wwwPrefixInside(code4) {
    if ((code4 === 87 || code4 === 119) && size < 3) {
      size++;
      effects.consume(code4);
      return wwwPrefixInside;
    }
    if (code4 === 46 && size === 3) {
      effects.consume(code4);
      return wwwPrefixAfter;
    }
    return nok(code4);
  }
  function wwwPrefixAfter(code4) {
    return code4 === null ? nok(code4) : ok3(code4);
  }
}
function tokenizeDomain(effects, ok3, nok) {
  let underscoreInLastSegment;
  let underscoreInLastLastSegment;
  let seen;
  return domainInside;
  function domainInside(code4) {
    if (code4 === 46 || code4 === 95) {
      return effects.check(trail, domainAfter, domainAtPunctuation)(code4);
    }
    if (code4 === null || markdownLineEndingOrSpace(code4) || unicodeWhitespace(code4) || code4 !== 45 && unicodePunctuation(code4)) {
      return domainAfter(code4);
    }
    seen = true;
    effects.consume(code4);
    return domainInside;
  }
  function domainAtPunctuation(code4) {
    if (code4 === 95) {
      underscoreInLastSegment = true;
    } else {
      underscoreInLastLastSegment = underscoreInLastSegment;
      underscoreInLastSegment = void 0;
    }
    effects.consume(code4);
    return domainInside;
  }
  function domainAfter(code4) {
    if (underscoreInLastLastSegment || underscoreInLastSegment || !seen) {
      return nok(code4);
    }
    return ok3(code4);
  }
}
function tokenizePath(effects, ok3) {
  let sizeOpen = 0;
  let sizeClose = 0;
  return pathInside;
  function pathInside(code4) {
    if (code4 === 40) {
      sizeOpen++;
      effects.consume(code4);
      return pathInside;
    }
    if (code4 === 41 && sizeClose < sizeOpen) {
      return pathAtPunctuation(code4);
    }
    if (code4 === 33 || code4 === 34 || code4 === 38 || code4 === 39 || code4 === 41 || code4 === 42 || code4 === 44 || code4 === 46 || code4 === 58 || code4 === 59 || code4 === 60 || code4 === 63 || code4 === 93 || code4 === 95 || code4 === 126) {
      return effects.check(trail, ok3, pathAtPunctuation)(code4);
    }
    if (code4 === null || markdownLineEndingOrSpace(code4) || unicodeWhitespace(code4)) {
      return ok3(code4);
    }
    effects.consume(code4);
    return pathInside;
  }
  function pathAtPunctuation(code4) {
    if (code4 === 41) {
      sizeClose++;
    }
    effects.consume(code4);
    return pathInside;
  }
}
function tokenizeTrail(effects, ok3, nok) {
  return trail2;
  function trail2(code4) {
    if (code4 === 33 || code4 === 34 || code4 === 39 || code4 === 41 || code4 === 42 || code4 === 44 || code4 === 46 || code4 === 58 || code4 === 59 || code4 === 63 || code4 === 95 || code4 === 126) {
      effects.consume(code4);
      return trail2;
    }
    if (code4 === 38) {
      effects.consume(code4);
      return trailCharacterReferenceStart;
    }
    if (code4 === 93) {
      effects.consume(code4);
      return trailBracketAfter;
    }
    if (
      // `<` is an end.
      code4 === 60 || // So is whitespace.
      code4 === null || markdownLineEndingOrSpace(code4) || unicodeWhitespace(code4)
    ) {
      return ok3(code4);
    }
    return nok(code4);
  }
  function trailBracketAfter(code4) {
    if (code4 === null || code4 === 40 || code4 === 91 || markdownLineEndingOrSpace(code4) || unicodeWhitespace(code4)) {
      return ok3(code4);
    }
    return trail2(code4);
  }
  function trailCharacterReferenceStart(code4) {
    return asciiAlpha(code4) ? trailCharacterReferenceInside(code4) : nok(code4);
  }
  function trailCharacterReferenceInside(code4) {
    if (code4 === 59) {
      effects.consume(code4);
      return trail2;
    }
    if (asciiAlpha(code4)) {
      effects.consume(code4);
      return trailCharacterReferenceInside;
    }
    return nok(code4);
  }
}
function tokenizeEmailDomainDotTrail(effects, ok3, nok) {
  return start2;
  function start2(code4) {
    effects.consume(code4);
    return after;
  }
  function after(code4) {
    return asciiAlphanumeric(code4) ? nok(code4) : ok3(code4);
  }
}
function previousWww(code4) {
  return code4 === null || code4 === 40 || code4 === 42 || code4 === 95 || code4 === 91 || code4 === 93 || code4 === 126 || markdownLineEndingOrSpace(code4);
}
function previousProtocol(code4) {
  return !asciiAlpha(code4);
}
function previousEmail(code4) {
  return !(code4 === 47 || gfmAtext(code4));
}
function gfmAtext(code4) {
  return code4 === 43 || code4 === 45 || code4 === 46 || code4 === 95 || asciiAlphanumeric(code4);
}
function previousUnbalanced(events) {
  let index3 = events.length;
  let result = false;
  while (index3--) {
    const token = events[index3][1];
    if ((token.type === "labelLink" || token.type === "labelImage") && !token._balanced) {
      result = true;
      break;
    }
    if (token._gfmAutolinkLiteralWalkedInto) {
      result = false;
      break;
    }
  }
  if (events.length > 0 && !result) {
    events[events.length - 1][1]._gfmAutolinkLiteralWalkedInto = true;
  }
  return result;
}

// node_modules/.pnpm/micromark-extension-gfm-footnote@2.1.0/node_modules/micromark-extension-gfm-footnote/lib/syntax.js
var indent = {
  tokenize: tokenizeIndent2,
  partial: true
};
function gfmFootnote() {
  return {
    document: {
      [91]: {
        name: "gfmFootnoteDefinition",
        tokenize: tokenizeDefinitionStart,
        continuation: {
          tokenize: tokenizeDefinitionContinuation
        },
        exit: gfmFootnoteDefinitionEnd
      }
    },
    text: {
      [91]: {
        name: "gfmFootnoteCall",
        tokenize: tokenizeGfmFootnoteCall
      },
      [93]: {
        name: "gfmPotentialFootnoteCall",
        add: "after",
        tokenize: tokenizePotentialGfmFootnoteCall,
        resolveTo: resolveToPotentialGfmFootnoteCall
      }
    }
  };
}
function tokenizePotentialGfmFootnoteCall(effects, ok3, nok) {
  const self2 = this;
  let index3 = self2.events.length;
  const defined = self2.parser.gfmFootnotes || (self2.parser.gfmFootnotes = []);
  let labelStart;
  while (index3--) {
    const token = self2.events[index3][1];
    if (token.type === "labelImage") {
      labelStart = token;
      break;
    }
    if (token.type === "gfmFootnoteCall" || token.type === "labelLink" || token.type === "label" || token.type === "image" || token.type === "link") {
      break;
    }
  }
  return start2;
  function start2(code4) {
    if (!labelStart || !labelStart._balanced) {
      return nok(code4);
    }
    const id = normalizeIdentifier(self2.sliceSerialize({
      start: labelStart.end,
      end: self2.now()
    }));
    if (id.codePointAt(0) !== 94 || !defined.includes(id.slice(1))) {
      return nok(code4);
    }
    effects.enter("gfmFootnoteCallLabelMarker");
    effects.consume(code4);
    effects.exit("gfmFootnoteCallLabelMarker");
    return ok3(code4);
  }
}
function resolveToPotentialGfmFootnoteCall(events, context) {
  let index3 = events.length;
  let labelStart;
  while (index3--) {
    if (events[index3][1].type === "labelImage" && events[index3][0] === "enter") {
      labelStart = events[index3][1];
      break;
    }
  }
  events[index3 + 1][1].type = "data";
  events[index3 + 3][1].type = "gfmFootnoteCallLabelMarker";
  const call = {
    type: "gfmFootnoteCall",
    start: Object.assign({}, events[index3 + 3][1].start),
    end: Object.assign({}, events[events.length - 1][1].end)
  };
  const marker2 = {
    type: "gfmFootnoteCallMarker",
    start: Object.assign({}, events[index3 + 3][1].end),
    end: Object.assign({}, events[index3 + 3][1].end)
  };
  marker2.end.column++;
  marker2.end.offset++;
  marker2.end._bufferIndex++;
  const string4 = {
    type: "gfmFootnoteCallString",
    start: Object.assign({}, marker2.end),
    end: Object.assign({}, events[events.length - 1][1].start)
  };
  const chunk = {
    type: "chunkString",
    contentType: "string",
    start: Object.assign({}, string4.start),
    end: Object.assign({}, string4.end)
  };
  const replacement = [
    // Take the `labelImageMarker` (now `data`, the `!`)
    events[index3 + 1],
    events[index3 + 2],
    ["enter", call, context],
    // The `[`
    events[index3 + 3],
    events[index3 + 4],
    // The `^`.
    ["enter", marker2, context],
    ["exit", marker2, context],
    // Everything in between.
    ["enter", string4, context],
    ["enter", chunk, context],
    ["exit", chunk, context],
    ["exit", string4, context],
    // The ending (`]`, properly parsed and labelled).
    events[events.length - 2],
    events[events.length - 1],
    ["exit", call, context]
  ];
  events.splice(index3, events.length - index3 + 1, ...replacement);
  return events;
}
function tokenizeGfmFootnoteCall(effects, ok3, nok) {
  const self2 = this;
  const defined = self2.parser.gfmFootnotes || (self2.parser.gfmFootnotes = []);
  let size = 0;
  let data;
  return start2;
  function start2(code4) {
    effects.enter("gfmFootnoteCall");
    effects.enter("gfmFootnoteCallLabelMarker");
    effects.consume(code4);
    effects.exit("gfmFootnoteCallLabelMarker");
    return callStart;
  }
  function callStart(code4) {
    if (code4 !== 94) return nok(code4);
    effects.enter("gfmFootnoteCallMarker");
    effects.consume(code4);
    effects.exit("gfmFootnoteCallMarker");
    effects.enter("gfmFootnoteCallString");
    effects.enter("chunkString").contentType = "string";
    return callData;
  }
  function callData(code4) {
    if (
      // Too long.
      size > 999 || // Closing brace with nothing.
      code4 === 93 && !data || // Space or tab is not supported by GFM for some reason.
      // `\n` and `[` not being supported makes sense.
      code4 === null || code4 === 91 || markdownLineEndingOrSpace(code4)
    ) {
      return nok(code4);
    }
    if (code4 === 93) {
      effects.exit("chunkString");
      const token = effects.exit("gfmFootnoteCallString");
      if (!defined.includes(normalizeIdentifier(self2.sliceSerialize(token)))) {
        return nok(code4);
      }
      effects.enter("gfmFootnoteCallLabelMarker");
      effects.consume(code4);
      effects.exit("gfmFootnoteCallLabelMarker");
      effects.exit("gfmFootnoteCall");
      return ok3;
    }
    if (!markdownLineEndingOrSpace(code4)) {
      data = true;
    }
    size++;
    effects.consume(code4);
    return code4 === 92 ? callEscape : callData;
  }
  function callEscape(code4) {
    if (code4 === 91 || code4 === 92 || code4 === 93) {
      effects.consume(code4);
      size++;
      return callData;
    }
    return callData(code4);
  }
}
function tokenizeDefinitionStart(effects, ok3, nok) {
  const self2 = this;
  const defined = self2.parser.gfmFootnotes || (self2.parser.gfmFootnotes = []);
  let identifier;
  let size = 0;
  let data;
  return start2;
  function start2(code4) {
    effects.enter("gfmFootnoteDefinition")._container = true;
    effects.enter("gfmFootnoteDefinitionLabel");
    effects.enter("gfmFootnoteDefinitionLabelMarker");
    effects.consume(code4);
    effects.exit("gfmFootnoteDefinitionLabelMarker");
    return labelAtMarker;
  }
  function labelAtMarker(code4) {
    if (code4 === 94) {
      effects.enter("gfmFootnoteDefinitionMarker");
      effects.consume(code4);
      effects.exit("gfmFootnoteDefinitionMarker");
      effects.enter("gfmFootnoteDefinitionLabelString");
      effects.enter("chunkString").contentType = "string";
      return labelInside;
    }
    return nok(code4);
  }
  function labelInside(code4) {
    if (
      // Too long.
      size > 999 || // Closing brace with nothing.
      code4 === 93 && !data || // Space or tab is not supported by GFM for some reason.
      // `\n` and `[` not being supported makes sense.
      code4 === null || code4 === 91 || markdownLineEndingOrSpace(code4)
    ) {
      return nok(code4);
    }
    if (code4 === 93) {
      effects.exit("chunkString");
      const token = effects.exit("gfmFootnoteDefinitionLabelString");
      identifier = normalizeIdentifier(self2.sliceSerialize(token));
      effects.enter("gfmFootnoteDefinitionLabelMarker");
      effects.consume(code4);
      effects.exit("gfmFootnoteDefinitionLabelMarker");
      effects.exit("gfmFootnoteDefinitionLabel");
      return labelAfter;
    }
    if (!markdownLineEndingOrSpace(code4)) {
      data = true;
    }
    size++;
    effects.consume(code4);
    return code4 === 92 ? labelEscape : labelInside;
  }
  function labelEscape(code4) {
    if (code4 === 91 || code4 === 92 || code4 === 93) {
      effects.consume(code4);
      size++;
      return labelInside;
    }
    return labelInside(code4);
  }
  function labelAfter(code4) {
    if (code4 === 58) {
      effects.enter("definitionMarker");
      effects.consume(code4);
      effects.exit("definitionMarker");
      if (!defined.includes(identifier)) {
        defined.push(identifier);
      }
      return factorySpace(effects, whitespaceAfter, "gfmFootnoteDefinitionWhitespace");
    }
    return nok(code4);
  }
  function whitespaceAfter(code4) {
    return ok3(code4);
  }
}
function tokenizeDefinitionContinuation(effects, ok3, nok) {
  return effects.check(blankLine, ok3, effects.attempt(indent, ok3, nok));
}
function gfmFootnoteDefinitionEnd(effects) {
  effects.exit("gfmFootnoteDefinition");
}
function tokenizeIndent2(effects, ok3, nok) {
  const self2 = this;
  return factorySpace(effects, afterPrefix, "gfmFootnoteDefinitionIndent", 4 + 1);
  function afterPrefix(code4) {
    const tail = self2.events[self2.events.length - 1];
    return tail && tail[1].type === "gfmFootnoteDefinitionIndent" && tail[2].sliceSerialize(tail[1], true).length === 4 ? ok3(code4) : nok(code4);
  }
}

// node_modules/.pnpm/micromark-extension-gfm-strikethrough@2.1.0/node_modules/micromark-extension-gfm-strikethrough/lib/syntax.js
function gfmStrikethrough(options) {
  const options_ = options || {};
  let single = options_.singleTilde;
  const tokenizer = {
    name: "strikethrough",
    tokenize: tokenizeStrikethrough,
    resolveAll: resolveAllStrikethrough
  };
  if (single === null || single === void 0) {
    single = true;
  }
  return {
    text: {
      [126]: tokenizer
    },
    insideSpan: {
      null: [tokenizer]
    },
    attentionMarkers: {
      null: [126]
    }
  };
  function resolveAllStrikethrough(events, context) {
    let index3 = -1;
    while (++index3 < events.length) {
      if (events[index3][0] === "enter" && events[index3][1].type === "strikethroughSequenceTemporary" && events[index3][1]._close) {
        let open = index3;
        while (open--) {
          if (events[open][0] === "exit" && events[open][1].type === "strikethroughSequenceTemporary" && events[open][1]._open && // If the sizes are the same:
          events[index3][1].end.offset - events[index3][1].start.offset === events[open][1].end.offset - events[open][1].start.offset) {
            events[index3][1].type = "strikethroughSequence";
            events[open][1].type = "strikethroughSequence";
            const strikethrough2 = {
              type: "strikethrough",
              start: Object.assign({}, events[open][1].start),
              end: Object.assign({}, events[index3][1].end)
            };
            const text7 = {
              type: "strikethroughText",
              start: Object.assign({}, events[open][1].end),
              end: Object.assign({}, events[index3][1].start)
            };
            const nextEvents = [["enter", strikethrough2, context], ["enter", events[open][1], context], ["exit", events[open][1], context], ["enter", text7, context]];
            const insideSpan2 = context.parser.constructs.insideSpan.null;
            if (insideSpan2) {
              splice(nextEvents, nextEvents.length, 0, resolveAll(insideSpan2, events.slice(open + 1, index3), context));
            }
            splice(nextEvents, nextEvents.length, 0, [["exit", text7, context], ["enter", events[index3][1], context], ["exit", events[index3][1], context], ["exit", strikethrough2, context]]);
            splice(events, open - 1, index3 - open + 3, nextEvents);
            index3 = open + nextEvents.length - 2;
            break;
          }
        }
      }
    }
    index3 = -1;
    while (++index3 < events.length) {
      if (events[index3][1].type === "strikethroughSequenceTemporary") {
        events[index3][1].type = "data";
      }
    }
    return events;
  }
  function tokenizeStrikethrough(effects, ok3, nok) {
    const previous3 = this.previous;
    const events = this.events;
    let size = 0;
    return start2;
    function start2(code4) {
      if (previous3 === 126 && events[events.length - 1][1].type !== "characterEscape") {
        return nok(code4);
      }
      effects.enter("strikethroughSequenceTemporary");
      return more(code4);
    }
    function more(code4) {
      const before = classifyCharacter(previous3);
      if (code4 === 126) {
        if (size > 1) return nok(code4);
        effects.consume(code4);
        size++;
        return more;
      }
      if (size < 2 && !single) return nok(code4);
      const token = effects.exit("strikethroughSequenceTemporary");
      const after = classifyCharacter(code4);
      token._open = !after || after === 2 && Boolean(before);
      token._close = !before || before === 2 && Boolean(after);
      return ok3(code4);
    }
  }
}

// node_modules/.pnpm/micromark-extension-gfm-table@2.1.2/node_modules/micromark-extension-gfm-table/lib/edit-map.js
var EditMap2 = class {
  /**
   * Create a new edit map.
   */
  constructor() {
    this.map = [];
    this.index = /* @__PURE__ */ new Map();
  }
  /**
   * Create an edit: a remove and/or add at a certain place.
   *
   * @param {number} index
   *   Index at which to apply the edit.
   * @param {number} remove
   *   Count of items to remove at the index.
   * @param {Array<Event>} add
   *   Items to add at the index.
   * @returns {undefined}
   *   Nothing.
   */
  add(index3, remove, add) {
    addImplementation2(this, index3, remove, add);
  }
  // To do: add this when moving to `micromark`.
  // /**
  //  * Create an edit: but insert `add` before existing additions.
  //  *
  //  * @param {number} index
  //  * @param {number} remove
  //  * @param {Array<Event>} add
  //  * @returns {undefined}
  //  */
  // addBefore(index, remove, add) {
  //   addImplementation(this, index, remove, add, true)
  // }
  /**
   * Done, change the events.
   *
   * @param {Array<Event>} events
   *   List of events to apply the edits to.
   * @returns {undefined}
   *   Nothing.
   */
  consume(events) {
    this.map.sort(function(a, b) {
      return a[0] - b[0];
    });
    if (this.map.length === 0) {
      return;
    }
    let index3 = this.map.length;
    const vecs = [];
    while (index3 > 0) {
      index3 -= 1;
      vecs.push(events.slice(this.map[index3][0] + this.map[index3][1]), this.map[index3][2]);
      events.length = this.map[index3][0];
    }
    vecs.push(events.slice());
    events.length = 0;
    let slice = vecs.pop();
    while (slice) {
      for (const element3 of slice) {
        events.push(element3);
      }
      slice = vecs.pop();
    }
    this.map.length = 0;
    this.index.clear();
  }
};
function addImplementation2(editMap, at, remove, add) {
  if (remove === 0 && add.length === 0) {
    return;
  }
  const existing = editMap.index.get(at);
  if (existing) {
    existing[1] += remove;
    existing[2].push(...add);
    return;
  }
  const change = [at, remove, add];
  editMap.map.push(change);
  editMap.index.set(at, change);
}

// node_modules/.pnpm/micromark-extension-gfm-table@2.1.2/node_modules/micromark-extension-gfm-table/lib/infer.js
function gfmTableAlign(events, index3) {
  let inDelimiterRow = false;
  const align = [];
  while (index3 < events.length) {
    const event = events[index3];
    if (inDelimiterRow) {
      if (event[0] === "enter") {
        if (event[1].type === "tableContent") {
          align.push(events[index3 + 1][1].type === "tableDelimiterMarker" ? "left" : "none");
        }
      } else if (event[1].type === "tableContent") {
        if (events[index3 - 1][1].type === "tableDelimiterMarker") {
          const alignIndex = align.length - 1;
          align[alignIndex] = align[alignIndex] === "left" ? "center" : "right";
        }
      } else if (event[1].type === "tableDelimiterRow") {
        break;
      }
    } else if (event[0] === "enter" && event[1].type === "tableDelimiterRow") {
      inDelimiterRow = true;
    }
    index3 += 1;
  }
  return align;
}

// node_modules/.pnpm/micromark-extension-gfm-table@2.1.2/node_modules/micromark-extension-gfm-table/lib/syntax.js
function gfmTable() {
  return {
    flow: {
      null: {
        name: "table",
        tokenize: tokenizeTable,
        resolveAll: resolveTable
      }
    }
  };
}
function tokenizeTable(effects, ok3, nok) {
  const self2 = this;
  let size = 0;
  let sizeB = 0;
  let seen;
  return start2;
  function start2(code4) {
    let index3 = self2.events.length - 1;
    while (index3 > -1) {
      const {
        type
      } = self2.events[index3][1];
      if (type === "lineEnding" || // Note: markdown-rs uses `whitespace` instead of `linePrefix`
      type === "linePrefix") {
        index3--;
      } else {
        break;
      }
    }
    const tail = index3 > -1 ? self2.events[index3][1].type : null;
    const next = tail === "tableHead" || tail === "tableRow" ? bodyRowStart : headRowBefore;
    if (next === bodyRowStart && self2.parser.lazy[self2.now().line]) {
      return nok(code4);
    }
    return next(code4);
  }
  function headRowBefore(code4) {
    effects.enter("tableHead");
    effects.enter("tableRow");
    return headRowStart(code4);
  }
  function headRowStart(code4) {
    if (code4 === 124) {
      return headRowBreak(code4);
    }
    seen = true;
    sizeB += 1;
    return headRowBreak(code4);
  }
  function headRowBreak(code4) {
    if (code4 === null) {
      return nok(code4);
    }
    if (markdownLineEnding(code4)) {
      if (sizeB > 1) {
        sizeB = 0;
        self2.interrupt = true;
        effects.exit("tableRow");
        effects.enter("lineEnding");
        effects.consume(code4);
        effects.exit("lineEnding");
        return headDelimiterStart;
      }
      return nok(code4);
    }
    if (markdownSpace(code4)) {
      return factorySpace(effects, headRowBreak, "whitespace")(code4);
    }
    sizeB += 1;
    if (seen) {
      seen = false;
      size += 1;
    }
    if (code4 === 124) {
      effects.enter("tableCellDivider");
      effects.consume(code4);
      effects.exit("tableCellDivider");
      seen = true;
      return headRowBreak;
    }
    effects.enter("data");
    return headRowData(code4);
  }
  function headRowData(code4) {
    if (code4 === null || code4 === 124 || markdownLineEndingOrSpace(code4)) {
      effects.exit("data");
      return headRowBreak(code4);
    }
    effects.consume(code4);
    return code4 === 92 ? headRowEscape : headRowData;
  }
  function headRowEscape(code4) {
    if (code4 === 92 || code4 === 124) {
      effects.consume(code4);
      return headRowData;
    }
    return headRowData(code4);
  }
  function headDelimiterStart(code4) {
    self2.interrupt = false;
    if (self2.parser.lazy[self2.now().line]) {
      return nok(code4);
    }
    effects.enter("tableDelimiterRow");
    seen = false;
    if (markdownSpace(code4)) {
      return factorySpace(effects, headDelimiterBefore, "linePrefix", self2.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(code4);
    }
    return headDelimiterBefore(code4);
  }
  function headDelimiterBefore(code4) {
    if (code4 === 45 || code4 === 58) {
      return headDelimiterValueBefore(code4);
    }
    if (code4 === 124) {
      seen = true;
      effects.enter("tableCellDivider");
      effects.consume(code4);
      effects.exit("tableCellDivider");
      return headDelimiterCellBefore;
    }
    return headDelimiterNok(code4);
  }
  function headDelimiterCellBefore(code4) {
    if (markdownSpace(code4)) {
      return factorySpace(effects, headDelimiterValueBefore, "whitespace")(code4);
    }
    return headDelimiterValueBefore(code4);
  }
  function headDelimiterValueBefore(code4) {
    if (code4 === 58) {
      sizeB += 1;
      seen = true;
      effects.enter("tableDelimiterMarker");
      effects.consume(code4);
      effects.exit("tableDelimiterMarker");
      return headDelimiterLeftAlignmentAfter;
    }
    if (code4 === 45) {
      sizeB += 1;
      return headDelimiterLeftAlignmentAfter(code4);
    }
    if (code4 === null || markdownLineEnding(code4)) {
      return headDelimiterCellAfter(code4);
    }
    return headDelimiterNok(code4);
  }
  function headDelimiterLeftAlignmentAfter(code4) {
    if (code4 === 45) {
      effects.enter("tableDelimiterFiller");
      return headDelimiterFiller(code4);
    }
    return headDelimiterNok(code4);
  }
  function headDelimiterFiller(code4) {
    if (code4 === 45) {
      effects.consume(code4);
      return headDelimiterFiller;
    }
    if (code4 === 58) {
      seen = true;
      effects.exit("tableDelimiterFiller");
      effects.enter("tableDelimiterMarker");
      effects.consume(code4);
      effects.exit("tableDelimiterMarker");
      return headDelimiterRightAlignmentAfter;
    }
    effects.exit("tableDelimiterFiller");
    return headDelimiterRightAlignmentAfter(code4);
  }
  function headDelimiterRightAlignmentAfter(code4) {
    if (markdownSpace(code4)) {
      return factorySpace(effects, headDelimiterCellAfter, "whitespace")(code4);
    }
    return headDelimiterCellAfter(code4);
  }
  function headDelimiterCellAfter(code4) {
    if (code4 === 124) {
      return headDelimiterBefore(code4);
    }
    if (code4 === null || markdownLineEnding(code4)) {
      if (!seen || size !== sizeB) {
        return headDelimiterNok(code4);
      }
      effects.exit("tableDelimiterRow");
      effects.exit("tableHead");
      return ok3(code4);
    }
    return headDelimiterNok(code4);
  }
  function headDelimiterNok(code4) {
    return nok(code4);
  }
  function bodyRowStart(code4) {
    effects.enter("tableRow");
    return bodyRowBreak(code4);
  }
  function bodyRowBreak(code4) {
    if (code4 === 124) {
      effects.enter("tableCellDivider");
      effects.consume(code4);
      effects.exit("tableCellDivider");
      return bodyRowBreak;
    }
    if (code4 === null || markdownLineEnding(code4)) {
      effects.exit("tableRow");
      return ok3(code4);
    }
    if (markdownSpace(code4)) {
      return factorySpace(effects, bodyRowBreak, "whitespace")(code4);
    }
    effects.enter("data");
    return bodyRowData(code4);
  }
  function bodyRowData(code4) {
    if (code4 === null || code4 === 124 || markdownLineEndingOrSpace(code4)) {
      effects.exit("data");
      return bodyRowBreak(code4);
    }
    effects.consume(code4);
    return code4 === 92 ? bodyRowEscape : bodyRowData;
  }
  function bodyRowEscape(code4) {
    if (code4 === 92 || code4 === 124) {
      effects.consume(code4);
      return bodyRowData;
    }
    return bodyRowData(code4);
  }
}
function resolveTable(events, context) {
  let index3 = -1;
  let inFirstCellAwaitingPipe = true;
  let rowKind = 0;
  let lastCell = [0, 0, 0, 0];
  let cell = [0, 0, 0, 0];
  let afterHeadAwaitingFirstBodyRow = false;
  let lastTableEnd = 0;
  let currentTable;
  let currentBody;
  let currentCell;
  const map4 = new EditMap2();
  while (++index3 < events.length) {
    const event = events[index3];
    const token = event[1];
    if (event[0] === "enter") {
      if (token.type === "tableHead") {
        afterHeadAwaitingFirstBodyRow = false;
        if (lastTableEnd !== 0) {
          flushTableEnd(map4, context, lastTableEnd, currentTable, currentBody);
          currentBody = void 0;
          lastTableEnd = 0;
        }
        currentTable = {
          type: "table",
          start: Object.assign({}, token.start),
          // Note: correct end is set later.
          end: Object.assign({}, token.end)
        };
        map4.add(index3, 0, [["enter", currentTable, context]]);
      } else if (token.type === "tableRow" || token.type === "tableDelimiterRow") {
        inFirstCellAwaitingPipe = true;
        currentCell = void 0;
        lastCell = [0, 0, 0, 0];
        cell = [0, index3 + 1, 0, 0];
        if (afterHeadAwaitingFirstBodyRow) {
          afterHeadAwaitingFirstBodyRow = false;
          currentBody = {
            type: "tableBody",
            start: Object.assign({}, token.start),
            // Note: correct end is set later.
            end: Object.assign({}, token.end)
          };
          map4.add(index3, 0, [["enter", currentBody, context]]);
        }
        rowKind = token.type === "tableDelimiterRow" ? 2 : currentBody ? 3 : 1;
      } else if (rowKind && (token.type === "data" || token.type === "tableDelimiterMarker" || token.type === "tableDelimiterFiller")) {
        inFirstCellAwaitingPipe = false;
        if (cell[2] === 0) {
          if (lastCell[1] !== 0) {
            cell[0] = cell[1];
            currentCell = flushCell(map4, context, lastCell, rowKind, void 0, currentCell);
            lastCell = [0, 0, 0, 0];
          }
          cell[2] = index3;
        }
      } else if (token.type === "tableCellDivider") {
        if (inFirstCellAwaitingPipe) {
          inFirstCellAwaitingPipe = false;
        } else {
          if (lastCell[1] !== 0) {
            cell[0] = cell[1];
            currentCell = flushCell(map4, context, lastCell, rowKind, void 0, currentCell);
          }
          lastCell = cell;
          cell = [lastCell[1], index3, 0, 0];
        }
      }
    } else if (token.type === "tableHead") {
      afterHeadAwaitingFirstBodyRow = true;
      lastTableEnd = index3;
    } else if (token.type === "tableRow" || token.type === "tableDelimiterRow") {
      lastTableEnd = index3;
      if (lastCell[1] !== 0) {
        cell[0] = cell[1];
        currentCell = flushCell(map4, context, lastCell, rowKind, index3, currentCell);
      } else if (cell[1] !== 0) {
        currentCell = flushCell(map4, context, cell, rowKind, index3, currentCell);
      }
      rowKind = 0;
    } else if (rowKind && (token.type === "data" || token.type === "tableDelimiterMarker" || token.type === "tableDelimiterFiller")) {
      cell[3] = index3;
    }
  }
  if (lastTableEnd !== 0) {
    flushTableEnd(map4, context, lastTableEnd, currentTable, currentBody);
  }
  map4.consume(context.events);
  index3 = -1;
  while (++index3 < context.events.length) {
    const event = context.events[index3];
    if (event[0] === "enter" && event[1].type === "table") {
      event[1]._align = gfmTableAlign(context.events, index3);
    }
  }
  return events;
}
function flushCell(map4, context, range, rowKind, rowEnd, previousCell) {
  const groupName = rowKind === 1 ? "tableHeader" : rowKind === 2 ? "tableDelimiter" : "tableData";
  const valueName = "tableContent";
  if (range[0] !== 0) {
    previousCell.end = Object.assign({}, getPoint(context.events, range[0]));
    map4.add(range[0], 0, [["exit", previousCell, context]]);
  }
  const now = getPoint(context.events, range[1]);
  previousCell = {
    type: groupName,
    start: Object.assign({}, now),
    // Note: correct end is set later.
    end: Object.assign({}, now)
  };
  map4.add(range[1], 0, [["enter", previousCell, context]]);
  if (range[2] !== 0) {
    const relatedStart = getPoint(context.events, range[2]);
    const relatedEnd = getPoint(context.events, range[3]);
    const valueToken = {
      type: valueName,
      start: Object.assign({}, relatedStart),
      end: Object.assign({}, relatedEnd)
    };
    map4.add(range[2], 0, [["enter", valueToken, context]]);
    if (rowKind !== 2) {
      const start2 = context.events[range[2]];
      const end = context.events[range[3]];
      start2[1].end = Object.assign({}, end[1].end);
      start2[1].type = "chunkText";
      start2[1].contentType = "text";
      if (range[3] > range[2] + 1) {
        const a = range[2] + 1;
        const b = range[3] - range[2] - 1;
        map4.add(a, b, []);
      }
    }
    map4.add(range[3] + 1, 0, [["exit", valueToken, context]]);
  }
  if (rowEnd !== void 0) {
    previousCell.end = Object.assign({}, getPoint(context.events, rowEnd));
    map4.add(rowEnd, 0, [["exit", previousCell, context]]);
    previousCell = void 0;
  }
  return previousCell;
}
function flushTableEnd(map4, context, index3, table2, tableBody) {
  const exits = [];
  const related = getPoint(context.events, index3);
  if (tableBody) {
    tableBody.end = Object.assign({}, related);
    exits.push(["exit", tableBody, context]);
  }
  table2.end = Object.assign({}, related);
  exits.push(["exit", table2, context]);
  map4.add(index3 + 1, 0, exits);
}
function getPoint(events, index3) {
  const event = events[index3];
  const side = event[0] === "enter" ? "start" : "end";
  return event[1][side];
}

// node_modules/.pnpm/micromark-extension-gfm-task-list-item@2.1.0/node_modules/micromark-extension-gfm-task-list-item/lib/syntax.js
var tasklistCheck = {
  name: "tasklistCheck",
  tokenize: tokenizeTasklistCheck
};
function gfmTaskListItem() {
  return {
    text: {
      [91]: tasklistCheck
    }
  };
}
function tokenizeTasklistCheck(effects, ok3, nok) {
  const self2 = this;
  return open;
  function open(code4) {
    if (
      // Exit if there’s stuff before.
      self2.previous !== null || // Exit if not in the first content that is the first child of a list
      // item.
      !self2._gfmTasklistFirstContentOfListItem
    ) {
      return nok(code4);
    }
    effects.enter("taskListCheck");
    effects.enter("taskListCheckMarker");
    effects.consume(code4);
    effects.exit("taskListCheckMarker");
    return inside;
  }
  function inside(code4) {
    if (markdownLineEndingOrSpace(code4)) {
      effects.enter("taskListCheckValueUnchecked");
      effects.consume(code4);
      effects.exit("taskListCheckValueUnchecked");
      return close;
    }
    if (code4 === 88 || code4 === 120) {
      effects.enter("taskListCheckValueChecked");
      effects.consume(code4);
      effects.exit("taskListCheckValueChecked");
      return close;
    }
    return nok(code4);
  }
  function close(code4) {
    if (code4 === 93) {
      effects.enter("taskListCheckMarker");
      effects.consume(code4);
      effects.exit("taskListCheckMarker");
      effects.exit("taskListCheck");
      return after;
    }
    return nok(code4);
  }
  function after(code4) {
    if (markdownLineEnding(code4)) {
      return ok3(code4);
    }
    if (markdownSpace(code4)) {
      return effects.check({
        tokenize: spaceThenNonSpace
      }, ok3, nok)(code4);
    }
    return nok(code4);
  }
}
function spaceThenNonSpace(effects, ok3, nok) {
  return factorySpace(effects, after, "whitespace");
  function after(code4) {
    return code4 === null ? nok(code4) : ok3(code4);
  }
}

// node_modules/.pnpm/micromark-extension-gfm@3.0.0/node_modules/micromark-extension-gfm/index.js
function gfm(options) {
  return combineExtensions([
    gfmAutolinkLiteral(),
    gfmFootnote(),
    gfmStrikethrough(options),
    gfmTable(),
    gfmTaskListItem()
  ]);
}

// node_modules/.pnpm/remark-gfm@4.0.1/node_modules/remark-gfm/lib/index.js
var emptyOptions4 = {};
function remarkGfm(options) {
  const self2 = (
    /** @type {Processor<Root>} */
    this
  );
  const settings = options || emptyOptions4;
  const data = self2.data();
  const micromarkExtensions = data.micromarkExtensions || (data.micromarkExtensions = []);
  const fromMarkdownExtensions = data.fromMarkdownExtensions || (data.fromMarkdownExtensions = []);
  const toMarkdownExtensions = data.toMarkdownExtensions || (data.toMarkdownExtensions = []);
  micromarkExtensions.push(gfm(settings));
  fromMarkdownExtensions.push(gfmFromMarkdown());
  toMarkdownExtensions.push(gfmToMarkdown(settings));
}

// src/ui/MarkdownReader.tsx
var import_jsx_runtime6 = require("react/jsx-runtime");
function stripFrontmatter(markdown) {
  const match = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!match) return { frontmatter: null, body: markdown };
  return { frontmatter: match[1], body: markdown.slice(match[0].length) };
}
var components = {
  a({ href, children }) {
    return href && isSafeHref(href) ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("a", { href, target: "_blank", rel: "noopener noreferrer", children }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_jsx_runtime6.Fragment, { children });
  },
  img({ src, alt }) {
    return src && isSafeHref(src) ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("a", { href: src, target: "_blank", rel: "noopener noreferrer", children: alt || "\u56FE\u7247" }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_jsx_runtime6.Fragment, { children: alt });
  },
  table({ node: _node, ...props }) {
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "cc-md-table", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("table", { ...props }) });
  }
};
function MarkdownReader({ content: content3 }) {
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("article", { className: "cc-md-reader", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Markdown, { remarkPlugins: [remarkGfm], components, skipHtml: true, children: stripFrontmatter(content3).body }) });
}

// src/ui/KnowledgeView.tsx
var import_jsx_runtime7 = require("react/jsx-runtime");
var typeLabels = {
  fact: "\u4E8B\u5B9E",
  preference: "\u504F\u597D",
  constraint: "\u7EA6\u675F",
  expression: "\u8868\u8FBE",
  decision: "\u51B3\u7B56",
  assessment: "\u5224\u65AD"
};
var actors = { user: "\u672C\u4EBA", agent: "Agent", third_party: "\u7B2C\u4E09\u65B9", record: "\u8BB0\u5F55" };
var states = { proposed: "\u5F85\u786E\u8BA4", confirmed: "\u5DF2\u786E\u8BA4", disputed: "\u6709\u4E89\u8BAE", retracted: "\u5DF2\u64A4\u56DE" };
var scopeLabels = {
  internship: "\u5B9E\u4E60",
  full_time: "\u6B63\u5F0F\u5DE5\u4F5C",
  discover_jobs: "\u5C97\u4F4D\u53D1\u73B0",
  tailor_resume: "\u7B80\u5386",
  fill_form: "\u7F51\u7533",
  interview: "\u9762\u8BD5",
  explore: "\u63A2\u7D22"
};
var profileLabels = {
  name: "\u59D3\u540D",
  school: "\u5B66\u6821",
  degree: "\u5B66\u5386",
  graduation_year: "\u6BD5\u4E1A\u5E74\u4EFD",
  location_preferences: "\u610F\u5411\u57CE\u5E02",
  email: "\u90AE\u7BB1",
  phone: "\u7535\u8BDD",
  constraints: "\u6C42\u804C\u7EA6\u675F",
  english_name: "\u82F1\u6587\u540D",
  area: "\u4E13\u4E1A\u65B9\u5411",
  graduation_date: "\u6BD5\u4E1A\u65E5\u671F",
  url: "\u94FE\u63A5",
  profiles: "\u4E2A\u4EBA\u4E3B\u9875",
  username: "\u7528\u6237\u540D"
};
function Profile({ text: text7 }) {
  try {
    const profile = parse(text7);
    if (!profile || typeof profile !== "object" || Array.isArray(profile)) return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { children: "\u4E2A\u4EBA\u8D44\u6599\u5F85\u6838" });
    const value = (field) => Array.isArray(field) ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("ul", { children: field.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("li", { children: value(item) }, i)) }) : field && typeof field === "object" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("dl", { children: Object.entries(field).map(([key, item]) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("dt", { children: profileLabels[key] || key.replaceAll("_", " ") }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("dd", { children: value(item) })
    ] }, key)) }) : String(field ?? "");
    const { schema_version, ...fields } = profile;
    return value(fields);
  } catch {
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { children: "\u4E2A\u4EBA\u8D44\u6599\u5F85\u6838" });
  }
}
function TextDocument({ path: path2, adapter, version, archivedJd }) {
  const [text7, setText] = (0, import_react5.useState)("");
  (0, import_react5.useEffect)(() => {
    let live = true;
    setText("");
    void adapter.readText(path2).then((value) => {
      if (live) setText(value ?? "\u6587\u4EF6\u7F3A\u5931");
    }).catch(() => {
      if (live) setText("\u8BFB\u53D6\u5931\u8D25");
    });
    return () => {
      live = false;
    };
  }, [path2, adapter, version]);
  if (!text7) return null;
  if (path2 === "career/profile.yml") return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Profile, { text: text7 });
  if (archivedJd) {
    const description = readDescription(text7);
    if (description.text || description.rules) return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h2", { children: JD_LABELS[description.kind] }),
      description.date && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: description.date }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(MarkdownReader, { content: description.text }),
      description.rules && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h3", { children: "\u5F53\u6279\u89C4\u5219\u4E0E\u95E8\u69DB" }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(MarkdownReader, { content: description.rules })
      ] })
    ] });
  }
  const outcome = path2.endsWith("/outcome.md");
  const journal = outcome ? text7.match(/^## 跟进与反馈日志\s*$/m) : null;
  const body = outcome ? journalText(journal ? text7.slice(journal.index + journal[0].length) : text7).trim() || "\u6682\u65E0\u8DDF\u8FDB\u8BB0\u5F55" : text7;
  if (/\.(?:ya?ml|json|csv)$/i.test(path2)) return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { children: "\u7ED3\u6784\u5316\u539F\u4EF6\u53EF\u4E0B\u8F7D\u3002" });
  return path2.endsWith(".md") ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(MarkdownReader, { content: body.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "").replaceAll("<!-- end:jd -->", "") }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("pre", { className: "cc-code", children: text7 });
}
function Entry({ entry, data, open }) {
  const key = `${entry.id}@${entry.revision}`;
  const linked = data.materials.filter((m) => m.claims.some((c) => [...c.supports ?? [], c.expression].some((p) => p?.id === entry.id && p.revision === entry.revision)));
  const scope = entry.scope;
  const current = data.current.includes(key);
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("article", { className: "cc-record", children: [
    /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "cc-inline", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("strong", { children: typeLabels[entry.kind] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("small", { children: [
        actors[entry.author],
        " \xB7 ",
        current ? states[entry.status] : "\u5386\u53F2"
      ] }),
      scope?.job && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: jobTitle(data, scope.job) || "\u5C97\u4F4D\u5F85\u5173\u8054" }),
      scope?.employment && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: scopeLabels[scope.employment] }),
      scope?.task && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: scopeLabels[scope.task] }),
      (entry.valid_from || entry.valid_until) && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("small", { children: [
        entry.valid_from || "\u2026",
        " \u2014 ",
        entry.valid_until || "\u2026"
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { children: entry.text }),
    entry.reason && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { children: entry.reason }),
    entry.limits?.map((limit) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "cc-warn", children: limit }, limit)),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("details", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("summary", { children: [
        "\u6765\u6E90\u4E0E\u5F15\u7528 \xB7 ",
        linked.length
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: entry.recorded_at.slice(0, 10) }),
      entry.origin && (entry.origin.startsWith("career/") ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("button", { onClick: () => open(entry.origin.split("#")[0]), children: [
        documentTitle(data, entry.origin.split("#")[0]),
        " \u2197"
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { children: entry.origin })),
      entry.sources?.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("blockquote", { children: [
        s.quote,
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("button", { onClick: () => open(`career/experiences/${s.id}.md`), children: [
          experienceTitle(data, s.id),
          " \u2197"
        ] })
      ] }, i)),
      entry.supports?.map((pin) => {
        return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("blockquote", { children: recordText(data, pin.id, pin.revision) }, pin.id);
      }),
      linked.map((m) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("button", { className: "cc-line", onClick: () => open(m.path), children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: m.title }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: materialSubtitle(data, m) })
      ] }, m.path))
    ] })
  ] });
}
var groups = ["\u5B8C\u6574\u7ECF\u5386", "\u4E8B\u5B9E\u4E0E\u8BC1\u636E", "\u5224\u65AD", "\u8BA4\u53EF\u8868\u8FBE", "\u4F7F\u7528\u5386\u53F2", "\u4FEE\u8BA2"];
function KnowledgeView({ data, adapter, initial, trace }) {
  const [filter, setFilter] = (0, import_react5.useState)("");
  const [selected, setSelected] = (0, import_react5.useState)(initial || data.experiences[0]?.id || "");
  const [tab2, setTab] = (0, import_react5.useState)(data.experiences.some((e) => e.id === selected) ? "\u5B8C\u6574\u7ECF\u5386" : "\u5224\u65AD");
  const selectedDoc = data.experiences.find((e) => e.id === selected);
  const query = filter.trim().toLowerCase();
  const found = data.experiences.filter((e) => [
    e.id,
    e.title,
    ...e.tags,
    ...data.records.filter((r) => r.sources?.some((s) => s.id === e.id)).map((r) => r.text)
  ].join(" ").toLowerCase().includes(query));
  const records = [...data.records].reverse().filter((r) => !selectedDoc || r.sources?.some((s) => s.id === selectedDoc.id) || r.supports?.some((pin) => data.records.find((ref) => ref.id === pin.id && ref.revision === pin.revision)?.sources?.some((s) => s.id === selectedDoc.id)));
  const history = data.materials.filter((m) => m.claims.some((c) => c.sources.some((s) => s.id === selected)));
  const current = records.filter((r) => data.current.includes(`${r.id}@${r.revision}`));
  const list4 = tab2 === "\u4FEE\u8BA2" ? records : current.filter((r) => tab2 === "\u4E8B\u5B9E\u4E0E\u8BC1\u636E" ? r.kind === "fact" : tab2 === "\u8BA4\u53EF\u8868\u8FBE" ? r.kind === "expression" && r.status === "confirmed" : !["fact", "expression"].includes(r.kind));
  const keys2 = new Set(data.materials.flatMap((m) => m.claims.flatMap((c) => c.sources.map((s) => s.id))));
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("section", { className: "cc-split", children: [
    /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("aside", { className: "cc-index cc-scroll", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("input", { type: "search", placeholder: "\u641C\u7D22\u7ECF\u5386\u6216\u53C2\u8003\u6587\u4EF6\u540D", "aria-label": "\u641C\u7D22\u7ECF\u5386\u6216\u53C2\u8003\u6587\u4EF6\u540D", value: filter, onChange: (e) => setFilter(e.target.value) }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { "aria-pressed": !selectedDoc, onClick: () => {
        setSelected("");
        setTab("\u5224\u65AD");
      }, children: "\u4E2A\u4EBA\u5224\u65AD\u4E0E\u7EA6\u675F" }),
      found.map((e) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
        "button",
        {
          "aria-pressed": selected === e.id,
          onClick: () => {
            setSelected(e.id);
            setTab("\u5B8C\u6574\u7ECF\u5386");
          },
          children: [
            e.title,
            keys2.has(e.id) && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("small", { children: [
              data.materials.filter((m) => m.claims.some((c) => c.sources.some((s) => s.id === e.id))).length,
              " \u4EFD\u6750\u6599"
            ] })
          ]
        },
        e.id
      )),
      !!data.references.length && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("details", { open: !!query, children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("summary", { children: "\u53C2\u8003\u539F\u4EF6" }),
        data.references.filter((path2) => path2.toLowerCase().includes(query)).map((path2) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("button", { onClick: () => adapter.openDocument(path2), children: [
          path2.split("/").at(-1),
          " \u2197"
        ] }, path2))
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "cc-pane", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "cc-bar", children: [
        groups.filter((g) => selectedDoc || !["\u5B8C\u6574\u7ECF\u5386", "\u4F7F\u7528\u5386\u53F2"].includes(g)).map((g) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { "aria-pressed": g === tab2, onClick: () => setTab(g), children: g }, g)),
        selectedDoc && keys2.has(selected) && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "cc-action", onClick: () => trace(selected), children: "\u5F15\u6587\u8FFD\u8E2A \u2192" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "cc-scroll cc-content", children: selectedDoc && tab2 === "\u5B8C\u6574\u7ECF\u5386" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(TextDocument, { adapter, path: selectedDoc.path }) : tab2 === "\u4F7F\u7528\u5386\u53F2" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h2", { children: selectedDoc?.title }),
        history.map((m) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("details", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("summary", { children: [
            m.title,
            " \xB7 ",
            materialSubtitle(data, m)
          ] }),
          m.claims.filter((c) => c.sources.some((s) => s.id === selected)).map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { children: c.text }, i)),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { onClick: () => adapter.openDocument(m.path), children: "\u6253\u5F00\u6750\u6599 \u2197" })
        ] }, m.path)),
        !history.length && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "cc-empty", children: "\u65E0\u5F15\u7528" })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h2", { children: selectedDoc?.title ?? "\u4E2A\u4EBA\u5224\u65AD\u4E0E\u7EA6\u675F" }),
        list4.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Entry, { entry, data, open: adapter.openDocument }, `${entry.id}@${entry.revision}`)),
        !list4.length && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "cc-empty", children: "\u6682\u65E0\u8BB0\u5F55" }),
        !selectedDoc && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "cc-inline", children: [
          data.originals.prior_search_scope && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("small", { children: [
            "\u6B64\u524D\u7684\u6C42\u804C\u8303\u56F4\uFF1A",
            data.originals.prior_search_scope.text
          ] }),
          data.originals.preferences && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { onClick: () => adapter.openDocument(data.originals.preferences), children: "\u504F\u597D\u539F\u6587 \u2197" }),
          data.originals.profile && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { onClick: () => adapter.openDocument(data.originals.profile), children: "\u4E2A\u4EBA\u8D44\u6599 \u2197" })
        ] })
      ] }) }, selected + tab2)
    ] })
  ] });
}

// src/ui/MaterialsView.tsx
var import_react6 = require("react");
var import_jsx_runtime8 = require("react/jsx-runtime");
var states2 = { submitted: "\u5B9E\u9645\u63D0\u4EA4", draft: "\u5F53\u65F6\u8349\u7A3F", read_back: "\u9875\u9762\u56DE\u8BFB", unconfirmed: "\u5F85\u6838\u5B9E", snapshot: "\u6295\u9012\u65F6\u4FDD\u5B58" };
var coverage = { complete: "\u5168\u90E8\u5B57\u6BB5", partial: "\u90E8\u5206\u5B57\u6BB5", unknown: "\u8303\u56F4\u5F85\u6838" };
function HistoryView({ data, adapter, initial }) {
  const [selected, setSelected] = (0, import_react6.useState)(initial);
  const app = data.applications.find((a) => a.application_id === selected) ?? data.applications[0];
  if (!app) return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "cc-empty", children: "\u6682\u65E0\u6295\u9012" });
  const base = `career/applications/${app.application_id}`;
  const damaged = new Set(data.issues.filter((i) => i.code === "archive_drift").map((i) => i.path));
  const artifacts = (app.artifacts ?? []).filter((a) => Object.hasOwn(artifactLabels, a.kind));
  const forms = artifacts.filter((a) => a.kind === "web_form" && !damaged.has(`${base}/${a.file}`));
  const ordered = ["pdf", "resume", "jd", "web_form", "receipt", "rules"].flatMap((kind) => artifacts.filter((a) => a.kind === kind));
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("section", { className: "cc-split", children: [
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("aside", { className: "cc-scroll cc-index", children: data.applications.map((a) => /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
      "button",
      {
        "aria-pressed": app.application_id === a.application_id,
        onClick: () => setSelected(a.application_id),
        children: [
          applicationTitle(data, a),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("small", { children: a.applied_at || "\u65E5\u671F\u5F85\u6838" })
        ]
      },
      a.application_id
    )) }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "cc-scroll cc-content", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h2", { children: applicationTitle(data, app) }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "cc-inline", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("strong", { children: app.applied_at || "\u65E5\u671F\u5F85\u6838" }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: app.confirmation === "user" ? "\u5DF2\u6295\u9012" : "\u5386\u53F2\u6295\u9012" }),
        app.cities?.join("\u3001"),
        " ",
        app.channel
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "cc-artifacts", children: ordered.map((a) => {
        const path2 = `${base}/${a.file}`;
        const changed = damaged.has(path2);
        return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("button", { className: "cc-line", onClick: () => adapter.openDocument(path2), children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("strong", { children: artifactLabels[a.kind] }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("small", { children: [
            changed ? "\u9644\u4EF6\u5DF2\u4FEE\u6539" : states2[a.state],
            a.coverage && ` \xB7 ${coverage[a.coverage]}`
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: "\u67E5\u770B \u2197" })
        ] }, a.file);
      }) }),
      forms.map((form) => /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("section", { className: "cc-form-preview", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("h3", { children: [
          "\u7F51\u7533\u5B57\u6BB5 \xB7 ",
          states2[form.state]
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(TextDocument, { path: `${base}/${form.file}`, adapter }),
        data.materials.some((m) => m.path === `${base}/${form.file}` && m.claims.some((c) => c.sources.length)) && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { onClick: () => adapter.openDocument(`${base}/${form.file}`), children: "\u67E5\u770B\u5B57\u6BB5\u51FA\u5904 \u2197" })
      ] }, form.file)),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h3", { children: "\u8DDF\u8FDB" }),
      app.latest_note && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { children: journalText(app.latest_note) }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { className: "cc-action", onClick: () => adapter.openDocument(app.outcome_rel_path), children: "\u5168\u90E8\u8BB0\u5F55 \u2197" })
    ] }, app.application_id)
  ] });
}
function Compare({ data, materials, first, open }) {
  const [left, setLeft] = (0, import_react6.useState)(first);
  const [right, setRight] = (0, import_react6.useState)("");
  const [changes, setChanges] = (0, import_react6.useState)(false);
  const a = materials.find((m) => m.path === left) ?? materials[0];
  const b = materials.find((m) => m.path === right && m !== a) ?? materials.find((m) => m !== a);
  if (!a || !b) return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "cc-empty", children: "\u4E0D\u8DB3\u4E24\u4EFD" });
  const common = new Set(a.claims.filter((c) => b.claims.some((o) => o.text === c.text)).map((c) => c.text));
  const side = (item, other, change) => /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("section", { className: "cc-scroll", children: [
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "cc-bar", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("select", { value: item.path, "aria-label": item === a ? "\u5DE6\u7A3F" : "\u53F3\u7A3F", onChange: (e) => change(e.target.value), children: materials.filter((m) => m !== other).map((m) => /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("option", { value: m.path, children: [
        m.title,
        " \xB7 ",
        materialSubtitle(data, m)
      ] }, m.path)) }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { onClick: () => open(item.path), children: "\u6253\u5F00 \u2197" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "cc-inset", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { children: item.focus?.join(" \xB7 ") }),
      item.reason && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("blockquote", { children: item.reason }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "cc-order", children: item.order.join("  \u2192  ") }),
      item.claims.map((claim, i) => {
        const shared = common.has(claim.text);
        if (changes && shared) return null;
        return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("details", { className: shared ? "cc-equal" : "cc-different", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("summary", { children: claim.text }),
          claim.reason && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { children: claim.reason }),
          claim.sources.map((s, j) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("blockquote", { children: s.quote }, j))
        ] }, i);
      })
    ] })
  ] });
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "cc-pane", children: [
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "cc-bar", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("strong", { children: [
        "\u76F8\u540C\u539F\u53E5 ",
        common.size
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { "aria-pressed": changes, onClick: () => setChanges(!changes), children: "\u4EC5\u770B\u5DEE\u5F02" }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { onClick: () => {
        setLeft(b.path);
        setRight(a.path);
      }, children: "\u4EA4\u6362 \u2194" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "cc-compare", children: [
      side(a, b, setLeft),
      side(b, a, setRight)
    ] })
  ] });
}
function Resume({ data, adapter, material, trace }) {
  const [bytes, setBytes] = (0, import_react6.useState)(null);
  const [error, setError] = (0, import_react6.useState)("");
  (0, import_react6.useEffect)(() => {
    let live = true;
    void adapter.readBytes(material.path).then((value) => {
      if (live) {
        setBytes(value);
        setError(value ? "" : "\u6587\u4EF6\u7F3A\u5931");
      }
    }).catch(() => {
      if (live) setError("\u8BFB\u53D6\u5931\u8D25");
    });
    return () => {
      live = false;
    };
  }, [adapter, material.path, material.updatedAt]);
  if (error) return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "cc-empty", children: error });
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
    ResumePreviewView,
    {
      adapter,
      resumeRelPath: material.path,
      rawBytes: bytes,
      impacts: data.impacts,
      records: data.records,
      trace,
      mapping: material.mapping ?? null
    }
  );
}
function MaterialsView({ data, adapter, selected, setSelected, trace }) {
  const [mode, setMode] = (0, import_react6.useState)(
    data.materials.find((m) => m.path === selected)?.kind ?? "resume"
  );
  const [query, setQuery] = (0, import_react6.useState)("");
  const items = data.materials.filter((m) => m.kind === mode);
  const current = items.find((m) => m.path === selected) ?? items[0];
  const shown = items.filter((m) => `${m.title} ${m.id}`.toLowerCase().includes(query.toLowerCase()));
  const choose = (path2) => {
    const item = data.materials.find((m) => m.path === path2);
    if (item) setMode(item.kind);
    setSelected(path2);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "cc-pane", children: [
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "cc-bar", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { "aria-pressed": mode === "resume", onClick: () => {
        setMode("resume");
        setQuery("");
      }, children: "\u7B80\u5386" }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { "aria-pressed": mode === "form", onClick: () => {
        setMode("form");
        setQuery("");
      }, children: "\u7F51\u7533" }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { "aria-pressed": mode === "compare", onClick: () => setMode("compare"), children: "\u7A3F\u4EF6\u5BF9\u7167" }),
      current && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("select", { className: "cc-mobile-picker", "aria-label": "\u9009\u62E9\u6750\u6599", value: current.path, onChange: (e) => choose(e.target.value), children: items.map((m) => /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("option", { value: m.path, children: [
        m.title,
        " \xB7 ",
        materialSubtitle(data, m)
      ] }, m.path)) })
    ] }),
    mode === "compare" ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Compare, { data, materials: data.materials.filter((m) => m.kind === "resume"), first: selected, open: choose }) : current ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("section", { className: "cc-split cc-materials", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("aside", { className: "cc-index cc-scroll", "data-testid": "resume-sidebar", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("input", { type: "search", value: query, placeholder: "\u641C\u7D22\u6750\u6599", onChange: (e) => setQuery(e.target.value) }),
        [false, true].map((frozen) => {
          const list4 = shown.filter((m) => !!m.application === frozen);
          if (!list4.length) return null;
          return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("h3", { children: [
              frozen ? "\u5386\u53F2\u6295\u9012" : "\u5F53\u524D\u6750\u6599",
              " \xB7 ",
              list4.length
            ] }),
            list4.map((m) => /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("button", { "aria-pressed": current.path === m.path, onClick: () => choose(m.path), children: [
              m.title,
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("small", { children: materialSubtitle(data, m) })
            ] }, m.path))
          ] }, String(frozen));
        })
      ] }),
      current.kind === "resume" ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Resume, { material: current, adapter, data, trace }, current.path) : /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "cc-content cc-scroll", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(TextDocument, { path: current.path, adapter, version: current.updatedAt }),
        current.claims.some((c) => c.sources.length) && /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("section", { className: "cc-form-preview", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h3", { children: "\u5B57\u6BB5\u51FA\u5904" }),
          current.claims.filter((c) => c.sources.length).map((claim, i) => /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("details", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("summary", { children: claim.text }),
            claim.sources.map((source, j) => /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("blockquote", { children: [
              source.quote,
              /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("button", { onClick: () => adapter.openDocument(`career/experiences/${source.id}.md`), children: [
                experienceTitle(data, source.id),
                current.application ? "\uFF08\u5F53\u524D\u7ECF\u5386\uFF09" : "",
                " \u2197"
              ] })
            ] }, j))
          ] }, i))
        ] })
      ] })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "cc-empty", children: "\u6682\u65E0\u6750\u6599" })
  ] });
}

// src/ui/Relations.tsx
var import_react7 = require("react");
var import_jsx_runtime9 = require("react/jsx-runtime");
function network(data, materials, source) {
  const sources = /* @__PURE__ */ new Map();
  const sentences = /* @__PURE__ */ new Map();
  const drafts = /* @__PURE__ */ new Map();
  const links = [];
  for (const material of materials) {
    for (const claim of material.claims) {
      const seen = /* @__PURE__ */ new Set();
      for (const ref of claim.sources) {
        if (source && ref.id !== source) continue;
        const key = source ? "quote:" + ref.quote : ref.id;
        if (seen.has(key)) continue;
        seen.add(key);
        const sentence = "sentence:" + claim.text;
        sources.set(key, { key, label: source ? ref.quote : experienceTitle(data, ref.id) });
        if (source) sentences.set(sentence, { key: sentence, label: claim.text });
        drafts.set(material.path, { key: material.path, label: material.title, sub: materialSubtitle(data, material) });
        links.push({ source: key, sentence, material, claim });
      }
    }
  }
  for (const node2 of [...sources.values(), ...sentences.values()]) {
    const paths = links.filter((link3) => link3.source === node2.key || link3.sentence === node2.key).map((link3) => link3.material.path);
    node2.sub = `${new Set(paths).size} \u4EFD`;
  }
  return { sources: [...sources.values()], sentences: [...sentences.values()], drafts: [...drafts.values()], links };
}
function connected(link3, key) {
  return link3.source === key || link3.sentence === key || link3.material.path === key;
}
function Network({ sources, sentences, drafts, links, selected, pick }) {
  const [hover, setHover] = (0, import_react7.useState)("");
  const focus = hover || selected;
  const height = Math.max(320, Math.max(sources.length, sentences.length, drafts.length) * 42);
  const lit = new Set(links.filter((link3) => connected(link3, focus)).flatMap((link3) => [link3.source, link3.sentence, link3.material.path]));
  const column = (nodes) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "cc-nodes", children: nodes.map((node2) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
    "button",
    {
      "aria-pressed": node2.key === selected,
      className: lit.has(node2.key) ? "cc-near" : "",
      title: node2.label,
      onMouseEnter: () => setHover(node2.key),
      onMouseLeave: () => setHover(""),
      onFocus: () => setHover(node2.key),
      onBlur: () => setHover(""),
      onClick: () => {
        pick(node2.key);
        setHover("");
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: node2.label }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { children: node2.sub })
      ]
    },
    node2.key
  )) });
  function curves(left, right) {
    const positions = (nodes) => new Map(nodes.map((n, i) => [n.key, height * (i + 0.5) / nodes.length]));
    const from = positions(left);
    const to = positions(right);
    const edges = /* @__PURE__ */ new Map();
    for (const link3 of links) {
      const start2 = from.get(left === sources ? link3.source : link3.sentence);
      const end = to.get(right === drafts ? link3.material.path : link3.sentence);
      const d = `M0 ${start2} C46 ${start2} 54 ${end} 100 ${end}`;
      const edge = edges.get(d) ?? { d, count: 0, active: false };
      edge.count++;
      edge.active ||= connected(link3, focus);
      edges.set(d, edge);
    }
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("svg", { viewBox: `0 0 100 ${height}`, preserveAspectRatio: "none", "aria-hidden": "true", children: [...edges.values()].sort((a, b) => Number(a.active) - Number(b.active)).map(({ d, active, count }) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
      "path",
      {
        d,
        className: active ? "cc-lit" : "",
        fill: "none",
        strokeWidth: active ? 1.5 + Math.min(3, Math.sqrt(count) / 1.5) : 1,
        vectorEffect: "non-scaling-stroke"
      },
      d
    )) });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: sentences.length ? "cc-network cc-trace" : "cc-network", style: { height }, children: [
    column(sources),
    sentences.length ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
      curves(sources, sentences),
      column(sentences),
      curves(sentences, drafts)
    ] }) : curves(sources, drafts),
    column(drafts)
  ] });
}
function Relations({ data, initial, open, read }) {
  const [source, setSource] = (0, import_react7.useState)(initial);
  const [focus, setFocus] = (0, import_react7.useState)("");
  const [history, setHistory] = (0, import_react7.useState)(false);
  const [filter, setFilter] = (0, import_react7.useState)("");
  const graph = (0, import_react7.useMemo)(() => network(data, data.materials.filter((m) => !!m.application === history && `${m.title} ${m.id}`.toLowerCase().includes(filter.toLowerCase())), source), [data, history, filter, source]);
  const { sources, sentences, drafts, links } = graph;
  const selected = links.some((link3) => connected(link3, focus)) ? focus : (source ? sources[0] : drafts[0])?.key ?? "";
  const draft = drafts.find((m) => m.key === selected);
  const doc = data.experiences.find((e) => e.id === (source || selected));
  const related = links.filter((link3) => connected(link3, selected));
  const groups2 = Object.groupBy(related, (link3) => draft ? link3.source : link3.material.path);
  const detail = source && [...sources, ...sentences].find((n) => n.key === selected)?.label;
  const count = new Set(links.map((link3) => JSON.stringify([link3.source, link3.material.path]))).size;
  function trace(id) {
    setFocus("");
    setSource(id);
  }
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("section", { className: "cc-pane", children: [
    /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "cc-bar", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { "aria-pressed": !source, onClick: () => trace(""), children: "\u5173\u7CFB\u603B\u89C8" }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("select", { "aria-label": "\u8FFD\u8E2A\u5F15\u6587", value: source, onChange: (e) => trace(e.target.value), children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("option", { value: "", children: "\u5F15\u6587\u8FFD\u8E2A" }),
        data.experiences.map((e) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("option", { value: e.id, children: e.title }, e.id))
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { "aria-pressed": history, onClick: () => setHistory(!history), children: "\u5386\u53F2\u6295\u9012" }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("input", { type: "search", placeholder: "\u7B5B\u9009\u6750\u6599", "aria-label": "\u7B5B\u9009\u6750\u6599", value: filter, onChange: (e) => setFilter(e.target.value) }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "cc-count", children: [
        count,
        " \u7EC4\u5173\u8054"
      ] })
    ] }),
    links.length ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "cc-graph-grid", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "cc-scroll cc-net-stage", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "cc-net-labels", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("strong", { children: [
            source ? "\u6458\u5F55" : "\u7ECF\u5386",
            " \xB7 ",
            sources.length
          ] }),
          !!source && /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("strong", { children: [
            "\u539F\u53E5 \xB7 ",
            sentences.length
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("strong", { children: [
            history ? "\u5386\u53F2\u6295\u9012" : "\u5F53\u524D\u6750\u6599",
            " \xB7 ",
            drafts.length
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Network, { ...graph, selected, pick: setFocus })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("aside", { className: "cc-scroll cc-graph-detail", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h2", { children: draft?.label || doc?.title || "\u7ECF\u5386\u539F\u6587" }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "cc-inline", children: [
          draft && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { onClick: () => open(draft.key), children: "\u6253\u5F00\u6750\u6599 \u2197" }),
          doc && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { onClick: () => read(doc.id), children: "\u5B8C\u6574\u7ECF\u5386 \u2197" }),
          !draft && !source && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { onClick: () => trace(selected), children: "\u8FFD\u8E2A\u5F15\u6587 \u2192" })
        ] }),
        detail && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("blockquote", { children: detail }),
        Object.entries(groups2).map(([key, group]) => {
          const material = group[0].material;
          const label = draft ? sources.find((n) => n.key === key)?.label : material.title;
          const claims = [...new Set(group.map((item) => item.claim))];
          return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("details", { open: Object.keys(groups2).length < 3 || !!detail, children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("summary", { children: [
              label || "\u7ECF\u5386\u539F\u6587",
              " ",
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("small", { children: [
                "\xB7 ",
                claims.length
              ] })
            ] }),
            claims.map((claim, index3) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "cc-citation", children: [
              claim.text !== detail && claim.text,
              claim.expression && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { children: recordText(data, claim.expression.id, claim.expression.revision) }),
              claim.supports?.map((pin) => {
                return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { children: recordText(data, pin.id, pin.revision) }, pin.id);
              }),
              claim.reason && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { children: claim.reason })
            ] }, index3)),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "cc-inline", children: [
              !draft && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { onClick: () => open(material.path), children: "\u6253\u5F00\u6750\u6599 \u2197" }),
              draft && !source && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { onClick: () => trace(key), children: "\u8FFD\u8E2A\u5F15\u6587 \u2192" })
            ] })
          ] }, key);
        })
      ] }, selected)
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "cc-empty", children: "\u65E0\u5173\u8054" })
  ] });
}

// src/ui/Today.tsx
var import_react8 = require("react");
var import_jsx_runtime10 = require("react/jsx-runtime");
var labels = {
  invalid_profile: "\u4E2A\u4EBA\u8D44\u6599\u683C\u5F0F",
  employment_conflict: "\u5DE5\u4F5C\u7C7B\u578B\u51B2\u7A81",
  invalid_library: "\u77E5\u8BC6\u5E93\u683C\u5F0F",
  invalid_archive: "\u5F52\u6863\u683C\u5F0F",
  invalid_jobs: "\u5C97\u4F4D\u683C\u5F0F",
  missing_evidence: "\u7F3A\u5C11\u8BC1\u636E",
  metadata_drift: "\u6863\u6848\u5DEE\u5F02",
  missing_jd: "\u7F3A\u5C11 JD",
  orphan_evidence: "\u5B64\u7ACB\u8BC1\u636E",
  orphan_dossier: "\u5B64\u7ACB\u6863\u6848",
  stage_drift: "\u8FDB\u5EA6\u4E0D\u4E00\u81F4",
  missing_application: "\u7F3A\u5C11\u5F52\u6863",
  unknown_job: "\u5C97\u4F4D\u672A\u5173\u8054",
  missing_dossier: "\u7F3A\u5C11\u6863\u6848",
  source_changed: "\u539F\u6587\u5DF2\u53D8",
  invalid_resume: "\u7B80\u5386\u683C\u5F0F",
  missing_output: "\u5F85\u751F\u6210",
  edited_output: "\u751F\u6210\u7A3F\u5DF2\u53D8",
  pending_render: "\u9009\u6750\u5DF2\u53D8",
  quote_changed: "\u5F15\u6587\u5DF2\u53D8",
  invalid_evidence: "\u8BC1\u636E\u683C\u5F0F",
  evidence_drift: "\u8BC1\u636E\u5DF2\u8FC7\u671F",
  missing_source: "\u6765\u6E90\u7F3A\u5931",
  unverified: "\u5F85\u6838\u5BF9",
  unlisted_artifact: "\u672A\u767B\u8BB0\u9644\u4EF6",
  archive_drift: "\u9644\u4EF6\u5DF2\u53D8",
  unmapped_claim: "\u9648\u8FF0\u5F85\u6838",
  identity_mismatch: "\u6807\u8BC6\u51B2\u7A81",
  invalid_plan: "\u9009\u6750\u683C\u5F0F",
  duplicate_job: "\u91CD\u590D\u5C97\u4F4D",
  missing_log: "\u7F3A\u5C11\u8DDF\u8FDB\u8BB0\u5F55",
  orphan_claim: "\u5B64\u7ACB\u9648\u8FF0",
  invalid_frontmatter: "\u5143\u6570\u636E\u683C\u5F0F"
};
function ReviewRow({ item, data, adapter, refresh }) {
  const [reason, setReason] = (0, import_react8.useState)(item.reason ?? "");
  const [busy, setBusy] = (0, import_react8.useState)(false);
  const [message, setMessage] = (0, import_react8.useState)("");
  const versions = data.records.filter((r) => r.id === item.id && r.revision <= item.revision);
  async function save(verdict) {
    if (!adapter.review) return;
    setBusy(true);
    try {
      const result = await adapter.review(item.fingerprint, verdict, reason);
      if (result.ok) await refresh();
      else setMessage(result.message || "\u4FDD\u5B58\u5931\u8D25");
    } catch (error) {
      setMessage(String(error));
    } finally {
      setBusy(false);
    }
  }
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("details", { children: [
    /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("summary", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("small", { children: [
        item.state === "rewrite" ? "\u5F85\u6539\u5199" : item.state === "accurate" ? "\u5DF2\u590D\u6838" : item.relation === "direct" ? "\u76F4\u63A5\u4F9D\u8D56" : "\u53EF\u80FD\u76F8\u5173",
        " \xB7 ",
        data.materials.find((m) => m.path === item.path)?.title
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { children: item.text })
    ] }),
    versions.slice(-2).map((r) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("blockquote", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { children: r.recorded_at.slice(0, 10) }),
      " ",
      r.text
    ] }, r.revision)),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "cc-bar", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { onClick: () => adapter.openDocument(item.path), children: "\u6253\u5F00\u6750\u6599 \u2197" }),
      adapter.review && /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("input", { placeholder: "\u8865\u5145\u7406\u7531\uFF08\u53EF\u9009\uFF09", value: reason, onChange: (e) => setReason(e.target.value) }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { disabled: busy, onClick: () => void save("accurate"), children: "\u4ECD\u51C6\u786E" }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { disabled: busy, onClick: () => void save("rewrite"), children: "\u5F85\u6539\u5199" })
      ] })
    ] }),
    message && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { role: "alert", children: message })
  ] });
}
function Today({ data, adapter, openJob, openApp, refresh }) {
  const [showDone, setShowDone] = (0, import_react8.useState)(false);
  const pending = data.impacts.filter((i) => ["review", "rewrite"].includes(i.state));
  const reviews = showDone ? data.impacts.filter((i) => i.state === "accurate") : pending;
  const rows = decorateAndSortJobs(data.jobs).filter(({ job, badge }) => data.eligible.includes(job.job_key) && (job.followed || job.stage === "preparing" || !!badge) || badge === "due_follow_up" && ["applied", "interview"].includes(job.stage));
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "cc-scroll", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "cc-today", children: [
    /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "cc-inline", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h2", { children: getLocalTodayIso() }),
        data.constraints.map((rule) => rule.origin?.startsWith("career/") ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("button", { onClick: () => adapter.openDocument(rule.origin.split("#")[0]), children: [
          rule.text,
          " \u2197"
        ] }, rule.id) : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { children: rule.text }, rule.id))
      ] }),
      data.unresolved.map((id) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("p", { className: "cc-warn", children: [
        "\u6C42\u804C\u8303\u56F4\u5F85\u786E\u8BA4 \xB7 ",
        data.records.find((r) => r.id === id)?.text || "\u8BF7\u6838\u5BF9\u4E2A\u4EBA\u7EA6\u675F"
      ] }, id)),
      !!data.conditional?.length && /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("small", { children: [
        "\u5DE5\u4F5C\u7C7B\u578B\u5F85\u6838 \xB7 ",
        data.conditional.length
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("h3", { children: [
        "\u5F85\u529E \xB7 ",
        rows.length
      ] }),
      rows.map(({ job, badgeLabel }) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("button", { className: "cc-line", onClick: () => openJob(job.job_key), children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("span", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("strong", { children: job.company }),
          " \xB7 ",
          job.role,
          job.next_action && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { children: job.next_action })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { children: badgeLabel ?? (job.stage === "preparing" ? "\u51C6\u5907\u4E2D" : "\u5DF2\u5173\u6CE8") })
      ] }, job.job_key)),
      !!data.recheck.length && /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("h3", { children: [
          "\u5F85\u590D\u67E5 \xB7 ",
          data.recheck.length
        ] }),
        data.recheck.map(({ job, reason }) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("button", { className: "cc-line", onClick: () => openJob(job.job_key), children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("span", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("strong", { children: job.company }),
            " \xB7 ",
            job.role
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { children: reason === "deadline_passed" ? "\u5DF2\u8FC7\u539F\u622A\u6B62\u65E5" : reason === "archive_unverified" ? "\u6295\u9012\u5F52\u6863\u5F85\u6838" : "\u5730\u70B9\u6216\u8FDC\u7A0B\u6761\u4EF6\u5F85\u6838" })
        ] }, job.job_key))
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h3", { children: "\u6700\u8FD1\u6295\u9012" }),
      data.applications.slice(0, 5).map((app) => {
        return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("button", { className: "cc-line", onClick: () => openApp(app.application_id), children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: applicationTitle(data, app) }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { children: app.applied_at || "\u65E5\u671F\u5F85\u6838" })
        ] }, app.application_id);
      })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "cc-inline", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h2", { children: "\u4FEE\u8BA2\u5F71\u54CD" }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("button", { "aria-pressed": !showDone, onClick: () => setShowDone(false), children: [
          "\u5F85\u590D\u6838 ",
          pending.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { "aria-pressed": showDone, onClick: () => setShowDone(true), children: "\u5DF2\u590D\u6838" })
      ] }),
      reviews.map((item) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ReviewRow, { item, data, adapter, refresh }, item.fingerprint)),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("h3", { children: [
        "\u8D44\u6599\u68C0\u67E5 \xB7 ",
        data.issues.length
      ] }),
      data.issues.map((issue, i) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("button", { className: "cc-line", onClick: () => {
        const app = data.applications.find((a) => issue.path.startsWith(`career/applications/${a.application_id}/`));
        if (app) openApp(app.application_id);
        else if (issue.job_key) openJob(issue.job_key);
        else adapter.openDocument(issue.path);
      }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("span", { children: [
          labels[issue.code] ?? "\u8D44\u6599\u5F85\u6838",
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { children: documentTitle(data, issue.path) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { children: issue.severity === "error" ? "\u5F02\u5E38" : "\u5F85\u6838" })
      ] }, i)),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h3", { children: "\u8FD1\u671F\u6750\u6599" }),
      data.materials.filter((m) => !m.application).slice(0, 5).map((m) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("button", { className: "cc-line", onClick: () => adapter.openDocument(m.path), children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: m.title }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("small", { children: [
          m.kind === "resume" ? "\u7B80\u5386" : "\u7F51\u7533",
          " \u2197"
        ] })
      ] }, m.path))
    ] })
  ] }) });
}

// src/ui/routes.ts
function normalizeResumeQueryParam(raw) {
  const cleaned = raw.trim().replaceAll("\\", "/").replace(/^\.\//, "").replace(/^\/+/, "");
  if (!cleaned) return "";
  if (cleaned.startsWith("resumes/") || cleaned.startsWith("applications/")) {
    return `career/${cleaned}`;
  }
  return cleaned;
}
function resolveResumeSelection(current, items) {
  const norm = normalizeResumeQueryParam(current);
  if (!norm) return items[0]?.path ?? "";
  if (items.length === 0) return norm;
  const exact = items.find((item) => item.path === current || item.path === norm);
  if (exact) return exact.path;
  const byDraftPrefix = items.find(
    (item) => item.path === `career/resumes/${norm}` || item.path === `career/resumes/${norm}.resume.yml` || item.path === `career/resumes/${norm}.resume.yaml`
  );
  if (byDraftPrefix) return byDraftPrefix.path;
  const byFilename = items.find((item) => item.path.split("/").pop() === norm);
  if (byFilename) return byFilename.path;
  const byStemOrDir = items.find((item) => {
    if (item.kind === "draft") {
      const stem = item.path.split("/").pop()?.replace(/\.resume\.ya?ml$/i, "") ?? "";
      return stem === norm;
    }
    return item.sublabel === norm;
  });
  if (byStemOrDir) return byStemOrDir.path;
  return norm;
}

// src/ui/Workbench.tsx
var import_jsx_runtime11 = require("react/jsx-runtime");
var tabs = { today: "\u4ECA\u65E5", jobs: "\u5C97\u4F4D", knowledge: "\u77E5\u8BC6\u5E93", graph: "\u56FE\u8C31", resume: "\u6750\u6599", history: "\u6295\u9012" };
function initialRoute(web) {
  if (!web) return { tab: "jobs", id: "" };
  const query = new URLSearchParams(window.location.search);
  const tab2 = query.get("tab") ?? "";
  if (query.get("resume")) return { tab: "resume", id: query.get("resume") };
  return { tab: Object.hasOwn(tabs, tab2) ? tab2 : "today", id: query.get("id") ?? "" };
}
function Reader({ adapter, path: path2, title, close, version, archivedJd }) {
  const dialog = (0, import_react9.useRef)(null);
  const [url, setUrl] = (0, import_react9.useState)("");
  const [error, setError] = (0, import_react9.useState)("");
  const binary2 = path2.match(/\.(pdf|png|jpe?g|webp)$/i)?.[1].toLowerCase();
  const name2 = path2.split("/").at(-1);
  (0, import_react9.useEffect)(() => {
    const el = dialog.current;
    el.showModal();
    return () => el.close();
  }, []);
  (0, import_react9.useEffect)(() => {
    if (!binary2) return;
    let live = true;
    let blob = "";
    void adapter.readBytes(path2).then((bytes) => {
      if (!live) return;
      if (!bytes) {
        setError("\u9644\u4EF6\u7F3A\u5931");
        return;
      }
      const type = binary2 === "pdf" ? "application/pdf" : `image/${binary2 === "jpg" ? "jpeg" : binary2}`;
      blob = URL.createObjectURL(new Blob([Uint8Array.from(bytes)], { type }));
      setUrl(blob);
    }).catch(() => {
      if (live) setError("\u8BFB\u53D6\u5931\u8D25");
    });
    return () => {
      live = false;
      if (blob) URL.revokeObjectURL(blob);
    };
  }, [adapter, binary2, path2]);
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
    "dialog",
    {
      ref: dialog,
      className: "cc-reader",
      onCancel: close,
      "data-testid": "dossier-reader-modal",
      onClick: (event) => {
        if (event.target === dialog.current) close();
      },
      "aria-label": title,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "cc-bar", children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("strong", { children: title }),
          url && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("a", { href: url, download: name2, children: "\u4E0B\u8F7D" }),
          !binary2 && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", { onClick: async () => {
            try {
              const bytes = await adapter.readBytes(path2);
              if (!bytes) {
                setError("\u539F\u4EF6\u6682\u4E0D\u53EF\u7528");
                return;
              }
              const objectUrl = URL.createObjectURL(new Blob([Uint8Array.from(bytes)]));
              const link3 = document.createElement("a");
              link3.href = objectUrl;
              link3.download = name2 || "document";
              link3.click();
              setTimeout(() => URL.revokeObjectURL(objectUrl), 0);
            } catch {
              setError("\u4E0B\u8F7D\u5931\u8D25");
            }
          }, children: "\u4E0B\u8F7D\u539F\u4EF6" }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", { className: "cc-end", onClick: close, children: "\u5173\u95ED" })
        ] }),
        binary2 ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
          error,
          url && (binary2 === "pdf" ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("iframe", { title, src: url }) : /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("img", { alt: title, src: url }))
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "cc-scroll cc-content", children: [
          error && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { role: "alert", children: error }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(TextDocument, { adapter, path: path2, version, archivedJd })
        ] })
      ]
    }
  );
}
function Workbench({ adapter, picker }) {
  const web = adapter.mode === "web";
  const [route, setRoute] = (0, import_react9.useState)(() => initialRoute(web));
  const [data, setData] = (0, import_react9.useState)();
  const [error, setError] = (0, import_react9.useState)("");
  const [reader, setReader] = (0, import_react9.useState)("");
  const seq2 = (0, import_react9.useRef)(0);
  const refresh = (0, import_react9.useCallback)(async () => {
    const version = ++seq2.current;
    try {
      const result = await adapter.loadWorkspace();
      if (version === seq2.current) {
        setData(result);
        setError("");
      }
    } catch (e) {
      if (version === seq2.current) setError(String(e));
    }
  }, [adapter]);
  (0, import_react9.useEffect)(() => {
    void refresh();
    const paths = web ? ["career"] : [
      "career/jobs/jobs.csv",
      "career/knowledge.yml",
      "career/resumes",
      "career/experiences",
      "career/materials",
      "career/applications",
      "career/forms",
      "career/profile.yml",
      "career/preferences.md",
      "career/reference",
      "career/references",
      "career/campus-knowledge"
    ];
    const stops = paths.map((path2) => adapter.watchPath(path2, () => {
      void refresh();
    }));
    return () => {
      seq2.current++;
      stops.forEach((stop) => stop());
    };
  }, [adapter, web, refresh]);
  (0, import_react9.useEffect)(() => {
    if (!web) return;
    const url = new URL(window.location.href);
    for (const key of ["tab", "resume", "id"]) url.searchParams.delete(key);
    if (route.tab === "resume" && route.id) url.searchParams.set("resume", route.id);
    else {
      url.searchParams.set("tab", route.tab);
      if (route.id) url.searchParams.set("id", route.id);
    }
    window.history.replaceState(null, "", url);
  }, [route, web]);
  const navigate = (0, import_react9.useCallback)((tab2, id = "") => {
    setReader("");
    setRoute({ tab: tab2, id });
  }, []);
  const view = (0, import_react9.useMemo)(() => ({
    ...adapter,
    openDocument(path2) {
      const material = data?.materials.find((m) => m.path === path2 || m.mapping === path2 || m.source === path2);
      if (material) navigate("resume", material.path);
      else if (path2 === "career/knowledge.yml") navigate("knowledge", "personal");
      else if (path2 === "career/jobs/jobs.csv") navigate("jobs");
      else setReader(path2);
    }
  }), [adapter, data, navigate]);
  const trace = (id) => navigate("graph", id);
  const pending = data?.impacts.filter((i) => ["review", "rewrite"].includes(i.state)).length;
  const selected = data && route.id && !data.materials.some((m) => m.path === route.id) ? resolveResumeSelection(route.id, data.resumeItems) : route.id;
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "cc-shell", children: [
    /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("header", { className: "cc-header", children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "cc-brand", children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("i", { "aria-hidden": "true" }),
        "Career Compass"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("nav", { children: Object.keys(tabs).map((key) => /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
        "button",
        {
          "aria-current": route.tab === key ? "page" : void 0,
          onClick: () => navigate(key),
          children: [
            tabs[key],
            key === "today" && !!pending && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("sup", { children: pending })
          ]
        },
        key
      )) }),
      picker,
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", { onClick: () => void refresh(), children: "\u5237\u65B0" })
    ] }),
    error && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { role: "alert", className: "cc-warn", children: error }),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("main", { children: data && /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
      route.tab === "today" && (data.jobs.length || data.materials.length || data.experiences.length ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
        Today,
        {
          adapter: view,
          data,
          refresh,
          openJob: (id) => navigate("jobs", id),
          openApp: (id) => navigate("history", id)
        }
      ) : /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(JobsBoard, { adapter: view, data, refresh })),
      route.tab === "jobs" && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(JobsBoard, { adapter: view, data, refresh, initialJob: route.id }),
      route.tab === "knowledge" && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(KnowledgeView, { data, adapter: view, initial: route.id, trace }),
      route.tab === "graph" && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
        Relations,
        {
          data,
          initial: route.id,
          open: view.openDocument,
          read: (id) => navigate("knowledge", id)
        }
      ),
      route.tab === "resume" && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
        MaterialsView,
        {
          data,
          adapter: view,
          selected,
          setSelected: (id) => navigate("resume", id),
          trace
        }
      ),
      route.tab === "history" && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(HistoryView, { data, adapter: view, initial: route.id })
    ] }) }),
    reader && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
      Reader,
      {
        path: reader,
        title: data ? documentTitle(data, reader) : "\u539F\u4EF6",
        archivedJd: !!data?.applications.some((a) => a.artifacts?.some((file) => file.kind === "jd" && reader === `career/applications/${a.application_id}/${file.file}`)),
        adapter: view,
        close: () => setReader(""),
        version: seq2.current
      },
      reader
    )
  ] });
}

// src/dsh/client/CareerMainPage.tsx
var import_jsx_runtime12 = require("react/jsx-runtime");
var CAREER_PANEL_ID = "career-compass";
function CareerNavIcon({ size = 16 }) {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.7",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("circle", { cx: "12", cy: "12", r: "9" }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("polygon", { points: "16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" })
      ]
    }
  );
}
function getWorkspacesService(ctx) {
  return getClientService(ctx, "workspaces");
}
function getUiWorkspaceService(ctx) {
  return getClientService(ctx, "uiWorkspace");
}
function workspaceDisplayName(ws) {
  const title = ws.title?.trim();
  if (title) return title;
  const parts = ws.path.split(/[\\/]+/).filter(Boolean);
  return parts.at(-1) ?? ws.path ?? ws.workspaceId;
}
function sortWorkspacesByRecent(items) {
  return [...items].sort((a, b) => {
    const bt = Date.parse(b.updatedAt) || 0;
    const at = Date.parse(a.updatedAt) || 0;
    return bt - at;
  });
}
function pickSessionId(ws, archivedSet) {
  return ws.sessionIds.find((sid) => !archivedSet.has(sid)) ?? ws.sessionIds[0];
}
var EMPTY_SNAPSHOT = {
  items: [],
  archivedSessionIds: [],
  pinnedSessionIds: [],
  state: "idle",
  phase: "ready",
  error: null
};
function CareerMainPage({ ctx }) {
  const workspacesService = (0, import_react10.useMemo)(() => getWorkspacesService(ctx), [ctx]);
  const uiWorkspace = (0, import_react10.useMemo)(() => getUiWorkspaceService(ctx), [ctx]);
  const [snapshot, setSnapshot] = (0, import_react10.useState)(
    () => workspacesService ? workspacesService.list.getSnapshot() : EMPTY_SNAPSHOT
  );
  (0, import_react10.useEffect)(() => {
    if (!workspacesService) return;
    setSnapshot(workspacesService.list.getSnapshot());
    return workspacesService.list.subscribe(() => {
      setSnapshot(workspacesService.list.getSnapshot());
    });
  }, [workspacesService]);
  const sortedWorkspaces = (0, import_react10.useMemo)(
    () => sortWorkspacesByRecent(snapshot.items),
    [snapshot.items]
  );
  const archivedSet = (0, import_react10.useMemo)(
    () => new Set(snapshot.archivedSessionIds),
    [snapshot.archivedSessionIds]
  );
  const [selectedWorkspaceId, setSelectedWorkspaceId] = (0, import_react10.useState)("");
  const userPickedWorkspaceRef = (0, import_react10.useRef)(false);
  const probedCareerRef = (0, import_react10.useRef)(false);
  const workspaceIdsKey = (0, import_react10.useMemo)(
    () => sortedWorkspaces.map((ws) => `${ws.workspaceId}:${ws.sessionIds.join(",")}`).join("|"),
    [sortedWorkspaces]
  );
  const archivedIdsKey = (0, import_react10.useMemo)(
    () => snapshot.archivedSessionIds.join(","),
    [snapshot.archivedSessionIds]
  );
  (0, import_react10.useEffect)(() => {
    if (sortedWorkspaces.length === 0) {
      if (selectedWorkspaceId) setSelectedWorkspaceId("");
      return;
    }
    const stillExists = sortedWorkspaces.some((ws) => ws.workspaceId === selectedWorkspaceId);
    if (!selectedWorkspaceId || !stillExists) {
      setSelectedWorkspaceId(sortedWorkspaces[0].workspaceId);
    }
  }, [selectedWorkspaceId, sortedWorkspaces]);
  (0, import_react10.useEffect)(() => {
    if (userPickedWorkspaceRef.current || probedCareerRef.current) return;
    if (sortedWorkspaces.length <= 1 || !ctx.remote.workspaceFiles.list) return;
    probedCareerRef.current = true;
    let cancelled = false;
    const archivedLookup = new Set(archivedIdsKey ? archivedIdsKey.split(",") : []);
    void (async () => {
      for (const ws of sortedWorkspaces) {
        const sid = pickSessionId(ws, archivedLookup);
        if (!sid) continue;
        try {
          const listing = await ctx.remote.workspaceFiles.list(sid, "career");
          if (!cancelled && listing.ok && listing.value.entries.length > 0) {
            if (!userPickedWorkspaceRef.current) {
              setSelectedWorkspaceId(ws.workspaceId);
            }
            return;
          }
        } catch {
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [archivedIdsKey, ctx, workspaceIdsKey]);
  const activeWorkspace = (0, import_react10.useMemo)(
    () => sortedWorkspaces.find((ws) => ws.workspaceId === selectedWorkspaceId) ?? sortedWorkspaces[0] ?? null,
    [selectedWorkspaceId, sortedWorkspaces]
  );
  const [connectedSessionId, setConnectedSessionId] = (0, import_react10.useState)(null);
  const [connecting, setConnecting] = (0, import_react10.useState)(false);
  const [connectError, setConnectError] = (0, import_react10.useState)(null);
  const directSessionId = activeWorkspace ? pickSessionId(activeWorkspace, archivedSet) : void 0;
  const activeSessionId = directSessionId ?? connectedSessionId;
  (0, import_react10.useEffect)(() => {
    setConnectedSessionId(null);
    setConnectError(null);
    if (!activeWorkspace || directSessionId) {
      setConnecting(false);
      return;
    }
    if (!uiWorkspace?.connectWorkspace) {
      setConnecting(false);
      setConnectError("\u65E0\u53EF\u7528\u4F1A\u8BDD");
      return;
    }
    let cancelled = false;
    setConnecting(true);
    void uiWorkspace.connectWorkspace(activeWorkspace.workspaceId).then((sid) => {
      if (!cancelled) {
        setConnectedSessionId(sid);
        setConnecting(false);
      }
    }).catch((err) => {
      if (!cancelled) {
        setConnectError(err instanceof Error ? err.message : String(err));
        setConnecting(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [activeWorkspace?.workspaceId, directSessionId, uiWorkspace]);
  const adapter = (0, import_react10.useMemo)(() => activeSessionId ? createDshCareerAdapter(ctx, activeSessionId) : null, [activeSessionId, ctx]);
  const picker = sortedWorkspaces.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
    "select",
    {
      "aria-label": "\u9009\u62E9\u5DE5\u4F5C\u533A",
      "data-testid": "career-workspace-select",
      value: activeWorkspace?.workspaceId ?? "",
      onChange: (event) => {
        userPickedWorkspaceRef.current = true;
        setConnectedSessionId(null);
        setSelectedWorkspaceId(event.target.value);
      },
      children: sortedWorkspaces.map((ws) => /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("option", { value: ws.workspaceId, children: workspaceDisplayName(ws) }, ws.workspaceId))
    }
  );
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "cc-dsh-main-shell", "data-testid": "career-main-page", children: adapter ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Workbench, { adapter, picker }, activeSessionId) : /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "dsh-career-toolbar", children: [
    picker,
    connecting ? "\u8FDE\u63A5\u4E2D" : connectError || "\u65E0\u5DE5\u4F5C\u533A"
  ] }) });
}

// src/dsh/client/index.ts
var JOBS_TAB_ID = "career-compass/jobs";
var JOBS_TAB_KIND = "career-jobs";
var RESUME_PREVIEW_ID = "career-compass/resume-preview";
var ARCHIVED_RESUME_TAB_ID = "career-compass/archived-resume";
var ARCHIVED_RESUME_TAB_KIND = "career-resume";
var inject = [
  "slots",
  "remote",
  "remote.commands",
  "remote.workspaceFiles",
  "sidebarRight",
  "sidebarRightTabs",
  "documentPreviews",
  "resources",
  "workspaces",
  "uiWorkspace"
];
function JobsTab({ sessionId, ctx }) {
  const adapter = (0, import_react11.useMemo)(() => createDshCareerAdapter(ctx, sessionId), [ctx, sessionId]);
  return (0, import_react11.createElement)(JobsBoard, { adapter });
}
function ResumePreview({
  sessionId,
  resourceAddress,
  content: content3,
  addResource,
  ctx
}) {
  const parsedAddr = (0, import_react11.useMemo)(() => parseSessionFileAddress(resourceAddress), [resourceAddress]);
  const activeSessionId = sessionId ?? parsedAddr?.sessionId ?? "";
  const relPath = parsedAddr?.relPath ?? resourceAddress;
  const adapter = (0, import_react11.useMemo)(
    () => createDshCareerAdapter(ctx, activeSessionId),
    [ctx, activeSessionId]
  );
  const evidenceRelPath = (0, import_react11.useMemo)(() => deriveEvidenceRelPath(relPath), [relPath]);
  (0, import_react11.useEffect)(() => {
    if (evidenceRelPath && activeSessionId) {
      addResource(`dsh-resource://file/session/${activeSessionId}/${evidenceRelPath}`);
    }
  }, [activeSessionId, addResource, evidenceRelPath]);
  const [fallbackBytes, setFallbackBytes] = (0, import_react11.useState)(null);
  (0, import_react11.useEffect)(() => {
    if (content3.kind === "bytes") return;
    if (content3.kind === "text") {
      let cancelled = false;
      void adapter.readBytes(relPath).then((bytes) => {
        if (!cancelled) {
          setFallbackBytes(bytes ?? new TextEncoder().encode(content3.text));
        }
      });
      return () => {
        cancelled = true;
      };
    }
    setFallbackBytes(null);
  }, [adapter, content3, relPath]);
  const rawBytes = content3.kind === "bytes" ? content3.data : fallbackBytes;
  return (0, import_react11.createElement)(ResumePreviewView, {
    resumeRelPath: relPath,
    rawBytes,
    adapter
  });
}
function ArchivedResumeTabBody({
  sessionId,
  resourceAddress,
  ctx
}) {
  const parsedAddr = (0, import_react11.useMemo)(() => parseSessionFileAddress(resourceAddress), [resourceAddress]);
  const relPath = parsedAddr?.relPath ?? resourceAddress;
  const adapter = (0, import_react11.useMemo)(() => createDshCareerAdapter(ctx, sessionId), [ctx, sessionId]);
  const [rawBytes, setRawBytes] = (0, import_react11.useState)(null);
  (0, import_react11.useEffect)(() => {
    let cancelled = false;
    void adapter.readBytes(relPath).then((bytes) => {
      if (!cancelled) setRawBytes(bytes);
    });
    return () => {
      cancelled = true;
    };
  }, [adapter, relPath]);
  return (0, import_react11.createElement)(ResumePreviewView, {
    resumeRelPath: relPath,
    rawBytes,
    adapter
  });
}
function apply(ctx) {
  ctx.effect(
    () => ctx.sidebarRightTabs.register({
      id: JOBS_TAB_ID,
      kind: JOBS_TAB_KIND,
      priority: "extension",
      title: () => "\u5C97\u4F4D\u770B\u677F",
      guide: [
        {
          id: "career-jobs",
          order: 40,
          title: () => "\u5C97\u4F4D\u770B\u677F"
        }
      ]
    }),
    "career-compass: jobs tab definition"
  );
  ctx.effect(
    () => ctx.slots.inject(
      "sidebar.right.pane.tab",
      () => ctx.slots.register(
        {
          name: "sidebar.right.pane.tab",
          key: JOBS_TAB_ID,
          inject: (sessionId) => ({ sessionId, ctx })
        },
        (props) => (0, import_react11.createElement)(JobsTab, props)
      )
    ),
    "career-compass: jobs tab body"
  );
  ctx.effect(
    () => ctx.slots.inject(
      "sidebar.right.pane.tab.title",
      () => ctx.slots.register(
        {
          name: "sidebar.right.pane.tab.title",
          key: JOBS_TAB_ID
        },
        () => "\u5C97\u4F4D\u770B\u677F"
      )
    ),
    "career-compass: jobs tab title"
  );
  const documentPreviews = getClientService(ctx, "documentPreviews");
  if (documentPreviews) {
    ctx.effect(
      () => documentPreviews.register({
        id: RESUME_PREVIEW_ID,
        extensions: ["resume.yml", "resume.yaml"],
        priority: "extension",
        title: () => "\u7B80\u5386\u9884\u89C8",
        loading: "bytes-complete",
        wrap: false
      }),
      "career-compass: resume preview definition"
    );
    ctx.effect(
      () => ctx.slots.inject(
        "sidebar.right.tab.document",
        () => ctx.slots.register(
          {
            name: "sidebar.right.tab.document",
            key: RESUME_PREVIEW_ID,
            inject: (sessionId) => ({ sessionId, ctx })
          },
          (props) => (0, import_react11.createElement)(ResumePreview, props)
        )
      ),
      "career-compass: resume preview body"
    );
  }
  ctx.effect(
    () => ctx.sidebarRightTabs.register({
      id: ARCHIVED_RESUME_TAB_ID,
      kind: ARCHIVED_RESUME_TAB_KIND,
      priority: "extension",
      patterns: ["**/applications/*/resume.yml", "**/applications/*/resume.yaml"],
      canOpen: (address) => address.startsWith("dsh-resource://file/session/") && isArchivedResumePath(address),
      title: () => "\u5F52\u6863\u7B80\u5386"
    }),
    "career-compass: archived resume tab definition"
  );
  ctx.effect(
    () => ctx.slots.inject(
      "sidebar.right.pane.tab",
      () => ctx.slots.register(
        {
          name: "sidebar.right.pane.tab",
          key: ARCHIVED_RESUME_TAB_ID,
          inject: (sessionId) => ({ sessionId, ctx })
        },
        (props) => (0, import_react11.createElement)(ArchivedResumeTabBody, {
          sessionId: props.sessionId,
          ctx: props.ctx,
          resourceAddress: props.tab?.contentId ?? ""
        })
      )
    ),
    "career-compass: archived resume tab body"
  );
  ctx.effect(
    () => ctx.slots.inject(
      "sidebar.panellist",
      () => ctx.slots.register(
        {
          name: "sidebar.panellist",
          id: CAREER_PANEL_ID,
          order: 25,
          label: () => "\u6C42\u804C\u5DE5\u4F5C\u53F0"
        },
        (props) => (0, import_react11.createElement)(CareerNavIcon, props)
      )
    ),
    "career-compass: sidebar panel entry"
  );
  ctx.effect(
    () => ctx.slots.inject(
      "main",
      () => ctx.slots.register(
        {
          name: "main",
          key: CAREER_PANEL_ID,
          inject: () => ({ ctx })
        },
        (props) => (0, import_react11.createElement)(CareerMainPage, props)
      )
    ),
    "career-compass: main workbench page"
  );
}
return module.exports; }, meta: () => ({ stylesheets: { "src/ui/styles.css": { text: () => "/* Scoped styles for career-compass — shared by DSH Desktop plugin and local browser workbench */\n.dsh-career-root {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  min-height: 0;\n  font-size: 13px;\n  line-height: 1.5;\n  color: inherit;\n  overflow: hidden;\n}\n\n.dsh-career-toolbar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  padding: 8px 12px;\n  border-bottom: 1px solid rgba(148, 163, 184, 0.25);\n  flex-wrap: wrap;\n}\n\n.dsh-career-toolbar-left,\n.dsh-career-toolbar-right {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  flex-wrap: wrap;\n}\n\n.dsh-career-title {\n  font-weight: 600;\n  font-size: 13px;\n}\n\n.dsh-career-badge-count {\n  font-size: 11px;\n  opacity: 0.7;\n  padding: 0 5px;\n  border-radius: 999px;\n  border: 1px solid rgba(148, 163, 184, 0.35);\n}\n\n.dsh-career-badge-ok {\n  font-size: 11px;\n  color: #166534;\n  background: #dcfce7;\n  padding: 1px 6px;\n  border-radius: 4px;\n}\n\n.dsh-career-badge-archived {\n  font-size: 11px;\n  color: #095f56;\n  background: #dbf2ef;\n  padding: 1px 6px;\n  border-radius: 4px;\n}\n\n.dsh-career-badge-closed {\n  font-size: 11px;\n  color: #475569;\n  background: rgba(148, 163, 184, 0.22);\n  padding: 1px 6px;\n  border-radius: 4px;\n}\n\n.dsh-career-reminder {\n  font-size: 11px;\n  color: #92400e;\n  background: #fef3c7;\n  padding: 1px 6px;\n  border-radius: 4px;\n}\n\n.dsh-career-btn {\n  font-size: 12px;\n  padding: 4px 9px;\n  border-radius: 5px;\n  border: 1px solid rgba(148, 163, 184, 0.4);\n  background: transparent;\n  color: inherit;\n  cursor: pointer;\n}\n\n.dsh-career-btn:disabled {\n  opacity: 0.55;\n  cursor: default;\n}\n\n.dsh-career-btn-primary {\n  background: #00796f;\n  border-color: #00796f;\n  color: #ffffff;\n}\n\n.dsh-career-chip {\n  font-size: 12px;\n  padding: 2px 8px;\n  border-radius: 999px;\n  border: 1px solid rgba(148, 163, 184, 0.4);\n  background: transparent;\n  color: inherit;\n  cursor: pointer;\n}\n\n.dsh-career-chip.is-active {\n  border-color: #00796f;\n  color: #00796f;\n}\n\n.dsh-career-preset-group {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  margin-right: 4px;\n}\n\n.dsh-career-select {\n  font-size: 12px;\n  padding: 3px 6px;\n  border-radius: 5px;\n  border: 1px solid rgba(148, 163, 184, 0.4);\n  background: transparent;\n  color: inherit;\n}\n\n.dsh-career-notice {\n  font-size: 12px;\n  padding: 5px 12px;\n  background: rgba(37, 99, 235, 0.08);\n  border-bottom: 1px solid rgba(37, 99, 235, 0.18);\n}\n\n.dsh-career-copied-box {\n  margin-top: 6px;\n  padding: 6px 8px;\n  border-radius: 4px;\n  background: rgba(15, 23, 42, 0.06);\n  font-size: 11px;\n  word-break: break-word;\n}\n\n.dsh-career-error {\n  font-size: 12px;\n  padding: 6px 12px;\n  color: #991b1b;\n  background: #fee2e2;\n}\n\n.dsh-career-error-panel {\n  padding: 16px;\n  overflow: auto;\n}\n\n.dsh-career-error-title {\n  font-weight: 600;\n  color: #991b1b;\n  margin-bottom: 8px;\n}\n\n.dsh-career-issue-list {\n  margin: 0;\n  padding-left: 18px;\n  font-size: 12px;\n}\n\n.dsh-career-muted {\n  padding: 16px;\n  opacity: 0.7;\n}\n\n.dsh-career-meta {\n  font-size: 11px;\n  opacity: 0.72;\n}\n\n.dsh-career-link {\n  color: #00796f;\n  text-decoration: none;\n  background: transparent;\n  border: none;\n  padding: 0;\n  font-size: 12px;\n  cursor: pointer;\n}\n\n.dsh-career-bullet {\n  transition: background-color 120ms ease, outline-color 120ms ease;\n}\n\n.dsh-career-bullet.is-interactive {\n  position: relative;\n}\n\n.dsh-career-bullet.is-interactive:focus-within,\n.dsh-career-bullet.is-interactive:hover {\n  background-color: rgba(15, 23, 42, 0.04);\n}\n\n.dsh-career-bullet.is-needs-review {\n  background-color: rgba(217, 119, 6, 0.06);\n}\n\n.dsh-career-bullet.is-active {\n  background-color: rgba(37, 99, 235, 0.07);\n  outline: 1px solid rgba(37, 99, 235, 0.28);\n}\n\n.dsh-career-ev-dot {\n  width: 5px;\n  height: 5px;\n  border-radius: 999px;\n  margin-top: 7px;\n  margin-left: 2px;\n  flex-shrink: 0;\n  opacity: 0.45;\n  transition: opacity 120ms ease;\n}\n\n.dsh-career-bullet:hover .dsh-career-ev-dot,\n.dsh-career-bullet.is-active .dsh-career-ev-dot {\n  opacity: 1;\n}\n\n.dsh-career-ev-dot.is-verified {\n  background: rgba(22, 163, 74, 0.55);\n}\n\n.dsh-career-ev-dot.is-review {\n  background: rgba(217, 119, 6, 0.85);\n}\n\n/* Use the gutter beside the A4 page, never the text area. */\n.dsh-career-canvas {\n  container-type: inline-size;\n}\n\n.dsh-career-canvas .cc-paginated-stack {\n  --tool-space: 170px;\n  padding-right: clamp(0px, 794px + 2 * var(--tool-space) - 100%, var(--tool-space));\n}\n\n.dsh-career-bullet-tools {\n  position: absolute;\n  top: 50%;\n  left: calc(100% + 12px);\n  transform: translateY(-50%);\n  display: flex;\n  align-items: stretch;\n  gap: 3px;\n  padding: 4px;\n  background: #fff;\n  border: 1px solid #d5dce6;\n  border-radius: 10px;\n  box-shadow: 0 3px 10px rgb(15 23 42 / 10%), 0 1px 2px rgb(15 23 42 / 6%);\n  cursor: default;\n  user-select: none;\n  opacity: 0;\n  pointer-events: none;\n}\n\n/* Bridge the gap so moving from the line to its tools keeps it open. */\n.dsh-career-bullet-tools::before {\n  content: '';\n  position: absolute;\n  inset: 0 100% 0 -14px;\n}\n\n.dsh-career-bullet:hover > .dsh-career-bullet-tools,\n.dsh-career-bullet-tools:has(:focus-visible) {\n  opacity: 1;\n  pointer-events: auto;\n  z-index: 2;\n}\n\n.dsh-career-bullet-action {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 7px 9px;\n  white-space: nowrap;\n  border: 0;\n  border-radius: 6px;\n  font: 500 12px/16px system-ui, sans-serif;\n  background: transparent;\n  color: #334155;\n  cursor: pointer;\n}\n\n.dsh-career-bullet-action.is-copy {\n  color: #1d4ed8;\n  background: #eff6ff;\n}\n\n.dsh-career-bullet-action:hover,\n.dsh-career-bullet-action:focus-visible {\n  background: #dbf2ef;\n  color: #095f56;\n}\n\n.dsh-career-bullet-action:active { background: #bfdbfe; }\n\n@container (max-width: 970px) {\n  .dsh-career-canvas .cc-paginated-stack { --tool-space: 78px; }\n  .dsh-career-bullet-tools { flex-direction: column; }\n}\n\n@media (hover: none) {\n  .dsh-career-bullet.is-active > .dsh-career-bullet-tools {\n    opacity: 1;\n    pointer-events: auto;\n    z-index: 2;\n  }\n}\n\n.dsh-career-evidence-drawer {\n  max-height: 42%;\n  overflow: auto;\n  border-bottom: 1px solid rgba(37, 99, 235, 0.2);\n  background: rgba(37, 99, 235, 0.04);\n  padding: 10px 14px;\n  font-size: 12px;\n}\n\n.dsh-career-evidence-head {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 6px;\n}\n\n.dsh-career-evidence-title {\n  font-weight: 600;\n  font-size: 12.5px;\n}\n\n.dsh-career-quote blockquote {\n  margin: 2px 0 6px;\n  padding-left: 10px;\n  border-left: 2px solid rgba(37, 99, 235, 0.55);\n  opacity: 0.9;\n}\n\n.dsh-career-canvas {\n  flex: 1;\n  min-height: 0;\n  overflow: auto;\n  padding: 16px;\n  background: rgba(148, 163, 184, 0.14);\n}\n\n.cc-paginated-stack {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n}\n\n.cc-page-slot {\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n}\n\n.cc-page-divider {\n  width: 100%;\n  padding: 10px 0;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n\n.cc-page-divider-line {\n  flex: 1;\n  height: 0;\n  border-top: 1px dashed rgba(15, 23, 42, 0.25);\n}\n\n.cc-page-divider-label {\n  font-size: 11px;\n  color: rgba(15, 23, 42, 0.5);\n  white-space: nowrap;\n}\n\n.paginate-subsection {\n  break-inside: avoid;\n  page-break-inside: avoid;\n}\n\n.cc-md-reader h1,\n.cc-md-reader h2,\n.cc-md-reader h3,\n.cc-md-reader h4 {\n  color: #0f172a;\n  line-height: 1.35;\n  margin: 16px 0 8px;\n}\n\n.cc-md-reader > :first-child {\n  margin-top: 0;\n}\n\n.cc-md-reader h1 {\n  font-size: 18px;\n  font-weight: 700;\n  padding-bottom: 6px;\n  border-bottom: 1px solid rgba(148, 163, 184, 0.28);\n}\n\n.cc-md-reader h2 {\n  font-size: 14.5px;\n  font-weight: 600;\n}\n\n.cc-md-reader h3 {\n  font-size: 13.5px;\n  font-weight: 600;\n}\n\n.cc-md-reader p {\n  margin: 6px 0;\n}\n\n.cc-md-reader ul,\n.cc-md-reader ol {\n  margin: 6px 0;\n  padding-left: 20px;\n}\n\n.cc-md-reader li {\n  margin: 3px 0;\n}\n\n.cc-md-reader blockquote {\n  margin: 8px 0;\n  padding: 4px 12px;\n  border-left: 3px solid rgba(148, 163, 184, 0.55);\n  background: rgba(148, 163, 184, 0.08);\n  color: #475569;\n  border-radius: 0 4px 4px 0;\n}\n\n.cc-md-reader blockquote p {\n  margin: 2px 0;\n}\n\n.cc-md-reader code {\n  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;\n  font-size: 12px;\n  background: rgba(148, 163, 184, 0.16);\n  padding: 1px 4px;\n  border-radius: 3px;\n}\n\n.cc-md-reader pre {\n  background: #f1f5f9;\n  padding: 10px 12px;\n  border-radius: 6px;\n  overflow: auto;\n  margin: 8px 0;\n}\n\n.cc-md-reader pre code {\n  background: transparent;\n  padding: 0;\n}\n\n.cc-md-reader a {\n  color: #00796f;\n  text-decoration: none;\n}\n\n.cc-md-reader a:hover {\n  text-decoration: underline;\n}\n\n.cc-md-table {\n  margin: 12px 0 18px;\n  overflow-x: auto;\n  border: 1px solid var(--line, #dbe4e8);\n  border-radius: 6px;\n}\n\n.cc-md-table table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 0.94em;\n  line-height: 1.65;\n}\n\n.cc-md-table th,\n.cc-md-table td {\n  padding: 9px 12px;\n  text-align: left;\n  vertical-align: top;\n  border-bottom: 1px solid var(--line, #dbe4e8);\n}\n\n.cc-md-table th {\n  background: #f0f5f6;\n  font-weight: 600;\n}\n\n.cc-md-table tr:last-child td {\n  border-bottom: 0;\n}\n\n.cc-md-reader hr {\n  border: none;\n  border-top: 1px solid rgba(148, 163, 184, 0.3);\n  margin: 14px 0;\n}\n\n/* Shared workbench. Print typography stays inside the resume renderer. */\n.cc-dsh-main-shell { height:100%; min-height:0; }\n.cc-shell, .cc-board {\n  --ink:#182d39;\n  --muted:#627580;\n  --line:#dde6e8;\n  --wash:#f3f7f8;\n  --accent:#006f65;\n  --selected:#def3ef;\n  --violet:#6154a5;\n  box-sizing:border-box;\n  background:white;\n  color:var(--ink);\n  height:100%;\n  min-height:0;\n  min-width:0;\n  display:flex;\n  flex-direction:column;\n  font:14px/1.6 -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif;\n  font-variant-numeric:tabular-nums;\n  container-type:inline-size;\n}\n.cc-shell :where(button, select, input):where(:not(.dsh-career-root *)),\n.cc-board :where(button, select, input) {\n  box-sizing:border-box;\n  border:1px solid transparent;\n  border-radius:7px;\n  background:transparent;\n  font:inherit;\n  font-size:13px;\n  line-height:1.5;\n  color:inherit;\n  padding:6px 10px;\n  cursor:pointer;\n  max-width:100%;\n  overflow-wrap:anywhere;\n}\n:is(.cc-shell, .cc-board) :where(input, select) {\n  border:1px solid var(--line);\n  background:white;\n  min-width:0;\n  text-overflow:ellipsis;\n}\n:is(.cc-shell, .cc-board) input { cursor:text; width:195px; }\n:is(.cc-shell, .cc-board) button:disabled { opacity:.48; cursor:default; }\n:is(.cc-shell, .cc-board) button:not(:disabled):hover { background:var(--wash); color:var(--accent); }\n:is(.cc-shell, .cc-board) :focus-visible { outline:2px solid var(--accent); outline-offset:-2px; }\n:is(.cc-shell, .cc-board) button[aria-pressed=\"true\"] { color:var(--accent); background:var(--selected); font-weight:600; }\n:is(.cc-shell, .cc-board) button.cc-action { border:1px solid var(--line); color:var(--accent); white-space:nowrap; }\n:is(.cc-shell, .cc-board) button.cc-action:hover { background:var(--accent); color:white; }\n:is(.cc-shell, .cc-board) small, .cc-count { font-size:12px; font-weight:400; line-height:1.55; color:var(--muted); overflow-wrap:anywhere; }\n.cc-count { margin-left:auto; }\n.cc-shell h2 { font-size:20px; font-weight:650; letter-spacing:-.03em; margin:0; line-height:1.5; }\n.cc-shell h3 { font-size:13px; font-weight:600; margin:24px 0 8px; color:var(--muted); }\n.cc-shell :where(details) { padding:14px 0; border-bottom:1px solid var(--line); }\n.cc-shell :where(summary) { cursor:pointer; line-height:1.65; overflow-wrap:anywhere; }\n.cc-shell :where(summary):hover { color:var(--accent); }\n.cc-shell :where(blockquote):not(.dsh-career-root *) {\n  margin:14px 0; padding:10px 16px; line-height:1.8;\n  background:var(--wash); border-left:2px solid var(--accent); overflow-wrap:anywhere;\n}\n.cc-shell :where(.cc-line, .cc-index) small { display:block; margin-top:3px; }\n.cc-header, .cc-brand, .cc-header nav, .cc-bar, .cc-inline, .cc-empty {\n  display:flex; align-items:center; gap:8px;\n}\n.cc-header { padding:0 28px; gap:22px; min-height:64px; border-bottom:1px solid var(--line); flex-shrink:0; }\n.cc-brand { font-size:17px; letter-spacing:-.55px; font-weight:680; white-space:nowrap; }\n.cc-brand i { width:21px; height:21px; border:2px solid var(--accent); border-radius:50%; position:relative; }\n.cc-brand i:before { content:\"\"; position:absolute; inset:2px 6px; transform:rotate(36deg);\n  clip-path:polygon(50% 0, 100% 62%, 50% 100%, 0 62%); background:linear-gradient(var(--accent) 62%, #85bfb5 62%); }\n.cc-header nav { margin-right:auto; gap:3px; }\n.cc-header nav button { font-size:14px; position:relative; min-width:56px; padding:9px 13px; white-space:nowrap; }\n.cc-header nav button[aria-current=\"page\"] { color:var(--accent); font-weight:650; background:var(--selected); }\n.cc-header nav sup { font-size:10px; color:#ac521d; margin-left:3px; }\n.cc-header select { max-width:170px; }\n.cc-shell main, .cc-pane { display:flex; flex:1; flex-direction:column; min-width:0; min-height:0; }\n.cc-shell main { overflow:hidden; }\n.cc-scroll { min-height:0; min-width:0; overflow:auto; overscroll-behavior:contain; }\n.cc-bar { padding:13px 22px; border-bottom:1px solid var(--line); gap:6px; flex-wrap:wrap; }\n.cc-bar select { max-width:min(320px,100%); }\n.cc-bar a, .cc-inline button { color:var(--accent); text-decoration:none; }\n.cc-inline { flex-wrap:wrap; }\n.cc-end { margin-left:auto; }\n.cc-empty { flex:1; padding:30px; justify-content:center; color:var(--muted); flex-wrap:wrap; }\n.cc-warn { color:#984214; padding:8px 12px; overflow-wrap:anywhere; }\n.cc-line { width:100%; display:flex; align-items:center; justify-content:space-between; gap:12px; }\n.cc-shell button.cc-line { text-align:left; padding:13px 6px; font-size:14px; border-radius:0; border-bottom:1px solid var(--line); }\n.cc-line > small:last-child { flex-shrink:0; text-align:right; max-width:45%; }\n.cc-today { display:grid; grid-template-columns:1.25fr 1fr; gap:6%; max-width:1310px; padding:35px 5%; margin:auto; }\n.cc-today section, .cc-today span { min-width:0; }\n.cc-today summary div { display:block; font-size:14px; margin-top:5px; }\n.cc-today .cc-bar { padding:10px 0 0; border:0; }\n.cc-today .cc-bar input { flex:1; min-width:90px; }\n.cc-index { background:var(--wash); border-right:1px solid var(--line); padding:16px 12px 32px; }\n.cc-index > input { width:100%; margin-bottom:12px; }\n.cc-index button { display:block; text-align:left; width:100%; margin:2px 0; padding:10px 12px; }\n.cc-index button:not(:disabled):hover { background:#e7eff0; }\n.cc-index button small { line-height:1.4; }\n.cc-index h3 { padding-left:12px; margin-top:14px; }\n.cc-split { display:grid; grid-template-columns:clamp(225px,24%,318px) minmax(0,1fr); flex:1; min-height:0; }\n.cc-content { padding:28px clamp(20px,4vw,58px) 60px; line-height:1.85; overflow-wrap:anywhere; }\n.cc-content > .cc-md-reader { max-width:860px; margin:auto; }\n.cc-md-reader h1 { font-size:22px; padding-bottom:14px; }\n.cc-md-reader h2 { font-size:17px; margin:26px 0 10px; }\n.cc-md-reader li { margin-bottom:9px; }\n.cc-content .cc-inline { margin:12px 0; }\n.cc-record { padding:16px 0; border-bottom:1px solid var(--line); }\n.cc-record details { border:0; padding:4px 0; }\n.cc-record summary { color:var(--accent); }\n.cc-form-preview, .cc-artifacts { margin-top:24px; }\n.cc-form-preview { border-top:1px solid var(--line); padding-top:22px; }\n.cc-artifacts button { display:grid; grid-template-columns:minmax(110px,1fr) minmax(100px,1fr) auto; }\n.cc-artifacts button span { text-align:right; color:var(--accent); }\n.cc-reader { width:min(860px,92vw); max-height:86vh; padding:0; color:var(--ink);\n  border:1px solid var(--line); border-radius:12px; box-shadow:0 18px 88px #122e3c38; }\n.cc-reader[open] { display:flex; flex-direction:column; }\n.cc-reader::backdrop { background:#10243455; }\n.cc-reader iframe { width:100%; height:76vh; border:0; }\n.cc-reader img { max-width:100%; max-height:72vh; object-fit:contain; }\n.cc-reader strong { overflow-wrap:anywhere; }\n.cc-code { white-space:pre-wrap; font:13px/1.75 ui-monospace, SFMono-Regular, monospace; }\n.cc-board .cc-notice { align-self:center; background:var(--wash); }\n.cc-board textarea { min-height:60px; }\n.cc-job-list { padding:0 clamp(10px,2.2vw,34px) 48px; }\n.dsh-career-row { border-bottom:1px solid var(--line); }\n.cc-job-row { display:flex; gap:8px; align-items:center; padding:6px 0; }\n.cc-job-row .cc-star { font-size:20px; padding:5px; color:var(--muted); }\n.cc-job-row .cc-star[aria-pressed=\"true\"] { background:none; color:#aa6417; }\n.cc-job-row .cc-job-summary { flex:1; display:grid; grid-template-columns:minmax(100px,22%) minmax(120px,1fr) 75px 105px;\n  gap:16px; text-align:left; align-items:center; min-height:56px; font-size:14px; }\n.cc-job-summary small { display:block; }\n.cc-job-date, .cc-stage { font-size:12px; color:var(--muted); text-align:right; }\n.cc-job-summary[aria-expanded=\"true\"] { background:var(--wash); }\n.cc-job-detail { padding:0 30px 20px 54px; }\n.cc-job-detail .cc-bar { padding:8px 0; border:0; }\n.cc-job-detail p { max-width:940px; line-height:1.8; margin:6px 0; }\n.cc-job-detail .cc-bar small { margin-left:auto; }\n.cc-graph-grid { display:grid; min-height:0; flex:1; grid-template-columns:minmax(0,2.4fr) minmax(310px,1fr); }\n.cc-net-stage { padding:14px clamp(14px,2.1vw,36px) 18px; }\n.cc-net-labels { display:flex; justify-content:space-between; padding:0 12px 12px; color:var(--accent); }\n.cc-net-labels strong:last-child { color:var(--violet); }\n.cc-network { display:grid; grid-template-columns:32% 34% 34%; grid-template-rows:minmax(0,1fr); }\n.cc-network.cc-trace { grid-template-columns:24% 12% 26% 12% 26%; }\n.cc-nodes { display:flex; justify-content:space-around; flex-direction:column; min-width:0; }\n.cc-nodes button { position:relative; display:flex; flex-direction:column; align-items:flex-start;\n  justify-content:center; text-align:left; padding:0 12px; height:42px; color:var(--muted); }\n.cc-nodes button > * { width:100%; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }\n.cc-nodes button::after, .cc-trace .cc-nodes:nth-child(3) button::before { position:absolute; right:-4px; top:calc(50% - 3px); width:7px; height:7px;\n  content:\"\"; background:#bed1d7; border-radius:50%; }\n.cc-nodes:last-child button::after, .cc-trace .cc-nodes:nth-child(3) button::before { left:-4px; right:auto; }\n.cc-nodes button.cc-near { color:var(--ink); }\n.cc-nodes button.cc-near::after, .cc-trace .cc-nodes:nth-child(3) button.cc-near::before { background:var(--accent); }\n.cc-nodes:last-child button.cc-near::after { background:var(--violet); }\n.cc-nodes:last-child button[aria-pressed=\"true\"] { background:#efecfb; color:var(--violet); }\n.cc-nodes small { font-size:11px; }\n.cc-network svg { width:100%; height:100%; min-height:0; min-width:0; overflow:visible; }\n.cc-network path { stroke:#9ab2b9; opacity:.2; }\n.cc-network path.cc-lit { stroke:var(--accent); opacity:.8; }\n.cc-graph-detail { padding:28px 24px 44px; border-left:1px solid var(--line); }\n.cc-graph-detail h2 { font-size:18px; }\n.cc-graph-detail .cc-inline { margin:6px 0; }\n.cc-citation { padding:10px 0; color:#3d5062; }\n.cc-citation small { display:block; }\n.cc-mobile-picker { display:none; }\n.cc-compare { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); min-height:0; flex:1; }\n.cc-compare section + section { border-left:1px solid var(--line); }\n.cc-compare .cc-bar { position:sticky; top:0; background:white; }\n.cc-compare select { flex:1; max-width:100%; }\n.cc-inset { padding:4px 25px 32px; }\n.cc-different { border-left:3px solid #6ab3a8; padding-left:12px!important; }\n.cc-equal { padding-left:15px!important; color:var(--muted); }\n.cc-order { color:var(--accent); padding-bottom:15px; }\n@container (max-width:900px) {\n  .cc-header { padding:10px 16px; gap:8px; flex-wrap:wrap; }\n  .cc-header nav { order:3; width:100%; overflow:auto; }\n  .cc-brand { margin-right:auto; }\n  .cc-header nav button { font-size:13px; min-width:auto; padding:7px 11px; }\n  .cc-graph-grid { grid-template-columns:1fr; overflow:auto; display:block; }\n  .cc-net-stage { max-height:48vh; }\n  .cc-graph-detail { overflow:visible; }\n  .cc-graph-detail { border-top:1px solid var(--line); border-left:none; }\n  .cc-today { grid-template-columns:1fr; gap:25px; padding:22px; }\n  .cc-job-row .cc-job-summary { grid-template-columns:1fr auto; gap:4px; }\n  .cc-job-summary > span:first-of-type { grid-column:1 / -1; grid-row:2; }\n  .cc-job-summary .cc-job-date { display:none; }\n  .cc-job-detail { padding:0 16px 20px; }\n  .cc-materials .cc-index { display:none; }\n  .cc-materials .cc-mobile-picker, .cc-mobile-picker { display:block; }\n  .cc-split.cc-materials { grid-template-columns:minmax(0,1fr); }\n}\n@container (max-width:660px) {\n  .cc-header { padding:8px; }\n  .cc-header nav button { padding:7px 9px; }\n  .cc-header select { max-width:110px; }\n  .cc-bar { padding:10px; gap:4px; }\n  .cc-bar select { max-width:100%; }\n  .cc-split:not(.cc-materials) { grid-template-columns:minmax(0,1fr); grid-template-rows:auto minmax(0,1fr); }\n  .cc-index { max-height:130px; border:0; border-bottom:1px solid var(--line); padding:8px; }\n  .cc-compare { display:block; overflow:auto; }\n  .cc-compare section { overflow:visible; }\n  .cc-compare section + section { border-top:2px solid var(--line); border-left:none; }\n  .cc-network { grid-template-columns:39% 21% 40%; }\n  .cc-trace .cc-nodes button { padding:0 6px; font-size:12px; }\n  .cc-content { padding:18px 14px 32px; }\n  .cc-job-row { gap:2px; }\n  .cc-job-row .cc-job-summary { padding:5px; font-size:13px; }\n  .cc-job-row .cc-action { font-size:12px; padding:5px; }\n  .cc-artifacts button { grid-template-columns:minmax(95px,1fr) minmax(90px,1fr) auto; }\n}\n" } } }) });
//# sourceMappingURL=client.js.map
