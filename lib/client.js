window.__ModuleLoader__.load({ id: "career-compass", factory: (require) => {
var module = { exports: {} }; var exports = module.exports;
"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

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
var import_react5 = require("react");

// src/ui/JobsBoard.tsx
var import_react = require("react");

// src/core/csv.ts
function parseCsvRows(raw) {
  const text = raw.replace(/^\uFEFF/, "");
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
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
      if (text[i + 1] === "\n") i++;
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
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows.filter((r) => r.some((cell) => cell.length > 0));
}
function parseCsvObjects(raw) {
  const rows = parseCsvRows(raw);
  if (rows.length === 0) return [];
  const headers = rows[0].map((h) => h.trim());
  return rows.slice(1).map((cells) => {
    const record = {};
    headers.forEach((header, idx) => {
      if (header) {
        record[header] = cells[idx] ?? "";
      }
    });
    return record;
  });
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
function parseDossierSummary(markdown) {
  const field = (label) => {
    const m = markdown.match(new RegExp(`^- ${label}:\\s*(.+)$`, "m"));
    return m ? m[1].trim() : "";
  };
  let jdExcerpt = "";
  const jdMatch = markdown.match(/## JD 原文\r?\n([\s\S]*?)(?:\r?\n## |\s*$)/);
  if (jdMatch) {
    const cleaned = jdMatch[1].replace(/^>.*$/gm, "").replace(/\s+/g, " ").trim();
    jdExcerpt = cleaned.length > 180 ? `${cleaned.slice(0, 180)}\u2026` : cleaned;
  }
  return {
    department: field("\u90E8\u95E8/\u56E2\u961F"),
    channel: field("\u6295\u9012\u6E20\u9053"),
    channelSource: field("\u6E20\u9053\u51FA\u5904"),
    jdExcerpt: jdExcerpt || "\u6682\u65E0\u539F\u6587\u6458\u8981\u3002"
  };
}

// src/ui/JobsBoard.tsx
var import_jsx_runtime = require("react/jsx-runtime");
function JobsBoard({ adapter }) {
  const [jobs, setJobs] = (0, import_react.useState)([]);
  const [loading, setLoading] = (0, import_react.useState)(true);
  const [error, setError] = (0, import_react.useState)(null);
  const [expandedKey, setExpandedKey] = (0, import_react.useState)(null);
  const [dossierCache, setDossierCache] = (0, import_react.useState)({});
  const [latestAppCache, setLatestAppCache] = (0, import_react.useState)({});
  const [onlyFollowed, setOnlyFollowed] = (0, import_react.useState)(false);
  const [hideClosed, setHideClosed] = (0, import_react.useState)(false);
  const [sortMode, setSortMode] = (0, import_react.useState)("priority");
  const [stageFilter, setStageFilter] = (0, import_react.useState)("all");
  const [pendingKeys, setPendingKeys] = (0, import_react.useState)({});
  const [statusNotice, setStatusNotice] = (0, import_react.useState)(null);
  const [copiedPrompt, setCopiedPrompt] = (0, import_react.useState)(null);
  const expandedKeyRef = (0, import_react.useRef)(null);
  const loadSeqRef = (0, import_react.useRef)(0);
  const jobsCsvPath = "career/jobs/jobs.csv";
  const loadJobs = (0, import_react.useCallback)(async () => {
    const seq2 = ++loadSeqRef.current;
    setError(null);
    try {
      const text = await adapter.readText(jobsCsvPath);
      if (seq2 !== loadSeqRef.current) return;
      if (!text) {
        setJobs([]);
      } else {
        const parsed = parseCsvObjects(text).map(jobFromCsvRow).filter((j) => j.job_key.length > 0);
        setJobs(parsed);
      }
      const currentExpanded = expandedKeyRef.current;
      if (currentExpanded) {
        const [dossierText, apps] = await Promise.all([
          adapter.readText(`career/jobs/dossiers/${currentExpanded}.md`),
          adapter.listApplications(currentExpanded)
        ]);
        if (seq2 !== loadSeqRef.current) return;
        setDossierCache({ [currentExpanded]: dossierText ?? "\u6682\u65E0\u539F\u6587\u6863\u6848\u3002" });
        setLatestAppCache({ [currentExpanded]: apps[0] ?? null });
      } else {
        setDossierCache({});
        setLatestAppCache({});
      }
    } catch (err) {
      if (seq2 !== loadSeqRef.current) return;
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      if (seq2 === loadSeqRef.current) {
        setLoading(false);
      }
    }
  }, [adapter]);
  (0, import_react.useEffect)(() => {
    void loadJobs();
    return adapter.watchPath(jobsCsvPath, () => {
      void loadJobs();
    });
  }, [adapter, loadJobs]);
  const triggerAgentAction = (0, import_react.useCallback)(
    async (req, pendingId) => {
      setPendingKeys((prev) => ({ ...prev, [pendingId]: true }));
      setStatusNotice(null);
      setCopiedPrompt(null);
      try {
        const res = await adapter.triggerAgent(req);
        setStatusNotice(res.message);
        if (res.mode === "copied") {
          setCopiedPrompt(res.prompt);
        }
      } catch (err) {
        setStatusNotice(`\u64CD\u4F5C\u5931\u8D25\uFF1A${err instanceof Error ? err.message : String(err)}`);
      } finally {
        setPendingKeys((prev) => {
          const next = { ...prev };
          delete next[pendingId];
          return next;
        });
      }
    },
    [adapter]
  );
  const runMutation = (0, import_react.useCallback)(
    async (fn) => {
      setStatusNotice(null);
      const res = await fn();
      if (!res.ok) {
        setStatusNotice(res.message ?? "\u64CD\u4F5C\u5931\u8D25");
        return false;
      }
      await loadJobs();
      return true;
    },
    [loadJobs]
  );
  const toggleExpand = (0, import_react.useCallback)(
    async (jobKey) => {
      if (expandedKey === jobKey) {
        expandedKeyRef.current = null;
        setExpandedKey(null);
        return;
      }
      expandedKeyRef.current = jobKey;
      setExpandedKey(jobKey);
      const needDossier = !(jobKey in dossierCache);
      const needApps = !(jobKey in latestAppCache);
      if (!needDossier && !needApps) return;
      const [dossierText, apps] = await Promise.all([
        needDossier ? adapter.readText(`career/jobs/dossiers/${jobKey}.md`) : Promise.resolve(void 0),
        needApps ? adapter.listApplications(jobKey) : Promise.resolve(void 0)
      ]);
      if (needDossier) {
        setDossierCache((prev) => ({
          ...prev,
          [jobKey]: dossierText ?? "\u6682\u65E0\u539F\u6587\u6863\u6848\u3002"
        }));
      }
      if (needApps && apps) {
        setLatestAppCache((prev) => ({
          ...prev,
          [jobKey]: apps[0] ?? null
        }));
      }
    },
    [adapter, dossierCache, expandedKey, latestAppCache]
  );
  const today = (0, import_react.useMemo)(() => getLocalTodayIso(), []);
  const decorated = (0, import_react.useMemo)(() => {
    const sorted = decorateAndSortJobs(jobs, today, sortMode);
    return sorted.filter((row) => {
      if (onlyFollowed && !row.job.followed) return false;
      if (hideClosed && row.job.availability === "closed") return false;
      if (stageFilter !== "all" && row.job.stage !== stageFilter) return false;
      return true;
    });
  }, [jobs, onlyFollowed, hideClosed, sortMode, stageFilter, today]);
  const followedCount = (0, import_react.useMemo)(() => jobs.filter((j) => j.followed).length, [jobs]);
  const closedCount = (0, import_react.useMemo)(() => jobs.filter((j) => j.availability === "closed").length, [jobs]);
  if (loading) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dsh-career-root dsh-career-muted", children: "\u6B63\u5728\u52A0\u8F7D\u672C\u5730\u5C97\u4F4D\u770B\u677F\u2026" });
  }
  if (jobs.length === 0) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-career-root dsh-career-empty", "data-testid": "career-empty-state", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dsh-career-empty-title", children: "\u8FD8\u6CA1\u6709\u5C97\u4F4D\u8BB0\u5F55" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dsh-career-empty-sub", children: "\u76F4\u63A5\u4ECE\u4E00\u6BB5\u7ECF\u5386\u6216\u4E00\u4EFD JD \u5F00\u59CB\uFF0C\u65E0\u9700\u9884\u586B\u8868\u683C\u3002" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-career-empty-actions", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            type: "button",
            className: "dsh-career-btn dsh-career-btn-primary",
            disabled: Boolean(pendingKeys.__empty_onboarding__),
            onClick: () => void triggerAgentAction(
              {
                kind: "onboarding",
                prompt: "\u5E2E\u6211\u68B3\u7406\u4E2A\u4EBA\u7ECF\u5386\u5E76\u63A2\u7D22\u5408\u9002\u7684\u771F\u5B9E\u6821\u62DB/\u5B9E\u4E60\u65B9\u5411\u3002"
              },
              "__empty_onboarding__"
            ),
            children: "\u804A\u7ECF\u5386\u627E\u65B9\u5411"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            type: "button",
            className: "dsh-career-btn",
            disabled: Boolean(pendingKeys.__empty_jd__),
            onClick: () => void triggerAgentAction(
              {
                kind: "jd_tailor",
                prompt: "\u6211\u6709\u4E00\u4EFD\u76EE\u6807 JD\uFF0C\u8BF7\u5E2E\u6211\u5BF9\u7167\u5DF2\u6709\u7ECF\u5386\u5E76\u5B9A\u5236\u7B80\u5386\u3002"
              },
              "__empty_jd__"
            ),
            children: "\u7C98\u8D34 JD \u6539\u7B80\u5386"
          }
        )
      ] }),
      statusNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dsh-career-notice", children: statusNotice }),
      copiedPrompt && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dsh-career-copied-box", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: copiedPrompt }) })
    ] });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-career-root", "data-testid": "career-jobs-board", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-career-toolbar", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-career-toolbar-left", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "dsh-career-title", children: "\u5C97\u4F4D\u770B\u677F" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "dsh-career-badge-count", children: [
          decorated.length,
          "/",
          jobs.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            type: "button",
            className: `dsh-career-chip ${onlyFollowed ? "is-active" : ""}`,
            onClick: () => setOnlyFollowed((v) => !v),
            children: [
              "\u5173\u6CE8 (",
              followedCount,
              ")"
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            type: "button",
            "data-testid": "toggle-hide-closed",
            "aria-pressed": hideClosed,
            className: `dsh-career-chip ${hideClosed ? "is-active" : ""}`,
            onClick: () => setHideClosed((v) => !v),
            children: closedCount > 0 ? `\u9690\u85CF\u5DF2\u5173\u95ED (${closedCount})` : "\u9690\u85CF\u5DF2\u5173\u95ED"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "select",
          {
            "aria-label": "\u6392\u5E8F\u65B9\u5F0F",
            "data-testid": "jobs-sort-select",
            className: "dsh-career-select",
            value: sortMode,
            onChange: (e) => setSortMode(e.target.value),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "priority", children: "\u9ED8\u8BA4\u4F18\u5148\u7EA7" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "verified_at", children: "\u6700\u8FD1\u6838\u9A8C" })
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "select",
          {
            "aria-label": "\u6309\u9636\u6BB5\u7B5B\u9009",
            className: "dsh-career-select",
            value: stageFilter,
            onChange: (e) => setStageFilter(e.target.value),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "all", children: "\u5168\u90E8\u9636\u6BB5" }),
              Object.keys(STAGE_LABELS).map((stage) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: stage, children: STAGE_LABELS[stage] }, stage))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-career-toolbar-right", children: [
        followedCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            type: "button",
            className: "dsh-career-btn",
            disabled: Boolean(pendingKeys.__recheck_followed__),
            onClick: () => void triggerAgentAction(
              {
                kind: "recheck_followed",
                prompt: `\u8BF7\u6279\u91CF\u590D\u67E5\u6211\u5173\u6CE8\u7684 ${followedCount} \u4E2A\u5C97\u4F4D\uFF08\u4EC5\u6C47\u603B\u53D8\u5316\u548C\u672A\u6838\u5B9E\u9879\uFF0C\u5931\u8D25\u4FDD\u7559\u4E0A\u6B21\u6838\u9A8C\u65E5\uFF0C\u4E0D\u628A\u5931\u8D25\u6807\u4E3A\u5173\u95ED\uFF09\u3002`
              },
              "__recheck_followed__"
            ),
            children: pendingKeys.__recheck_followed__ ? "\u53D1\u9001\u4E2D\u2026" : "\u590D\u67E5\u5173\u6CE8\u5C97\u4F4D"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "dsh-career-btn", onClick: () => void loadJobs(), children: "\u5237\u65B0" })
      ] })
    ] }),
    error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dsh-career-error", children: error }),
    statusNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-career-notice", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: statusNotice }),
      copiedPrompt && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          type: "button",
          className: "dsh-career-link",
          style: { marginLeft: 8 },
          onClick: () => {
            setStatusNotice(null);
            setCopiedPrompt(null);
          },
          children: "\u5173\u95ED"
        }
      ),
      copiedPrompt && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dsh-career-copied-box", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: copiedPrompt }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dsh-career-list", children: decorated.map(({ job, badgeLabel, primaryAction }) => {
      const isExpanded = expandedKey === job.job_key;
      const actionPendingId = `${job.job_key}:${primaryAction.kind}`;
      const isPending = Boolean(pendingKeys[actionPendingId]);
      const dossierRaw = dossierCache[job.job_key];
      const dossierSummary = dossierRaw ? parseDossierSummary(dossierRaw) : null;
      const latestApp = latestAppCache[job.job_key];
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-career-row", "data-job-key": job.job_key, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-career-row-main", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              type: "button",
              "aria-label": job.followed ? "\u53D6\u6D88\u5173\u6CE8" : "\u5173\u6CE8\u5C97\u4F4D",
              className: `dsh-career-star ${job.followed ? "is-followed" : ""}`,
              onClick: () => void runMutation(() => adapter.toggleFollow(job.job_key)),
              children: job.followed ? "\u2605" : "\u2606"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              type: "button",
              className: "dsh-career-row-summary",
              onClick: () => void toggleExpand(job.job_key),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-career-row-title", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: job.company }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "dsh-career-sep", children: "\xB7" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: job.role }),
                  job.location && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "dsh-career-meta", children: job.location }),
                  job.availability === "closed" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "dsh-career-badge-closed", children: "\u5DF2\u5173\u95ED" }),
                  badgeLabel && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "dsh-career-reminder", children: badgeLabel })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-career-row-sub", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "dsh-career-stage", children: STAGE_LABELS[job.stage] }),
                  job.deadline && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "dsh-career-meta", children: [
                    "\u622A\u6B62 ",
                    job.deadline
                  ] }),
                  job.assessment && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "dsh-career-assessment", children: job.assessment })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dsh-career-row-action", children: primaryAction.kind === "mark_applied" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              type: "button",
              className: "dsh-career-btn dsh-career-btn-primary",
              onClick: () => void runMutation(() => adapter.markApplied(job.job_key)),
              children: primaryAction.label
            }
          ) : primaryAction.kind === "tailor_resume" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              type: "button",
              className: "dsh-career-btn dsh-career-btn-primary",
              disabled: isPending,
              onClick: () => void triggerAgentAction(
                {
                  kind: "tailor_resume",
                  jobKey: job.job_key,
                  prompt: `\u8BF7\u4E3A\u5C97\u4F4D ${job.job_key}\uFF08${job.company} \xB7 ${job.role}\uFF09\u5B9A\u5236\u7B80\u5386\uFF0C\u8C03\u7528 career_validate_resume \u5E76\u6253\u5F00\u9884\u89C8\u3002`
                },
                actionPendingId
              ),
              children: isPending ? "\u53D1\u9001\u4E2D\u2026" : primaryAction.label
            }
          ) : primaryAction.kind === "mock_interview" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              type: "button",
              className: "dsh-career-btn",
              disabled: isPending,
              onClick: () => void triggerAgentAction(
                {
                  kind: "mock_interview",
                  jobKey: job.job_key,
                  prompt: `\u8BF7\u5E2E\u6211\u51C6\u5907\u5C97\u4F4D ${job.job_key}\uFF08${job.company} \xB7 ${job.role}\uFF09\u7684\u6A21\u62DF\u9762\u8BD5\uFF0C\u4F18\u5148\u4F7F\u7528\u6700\u8FD1\u4E00\u6B21\u7533\u8BF7\u6750\u6599\u5E76\u8FFD\u95EE\u8BC1\u636E\u8584\u5F31\u5904\u3002`
                },
                actionPendingId
              ),
              children: isPending ? "\u53D1\u9001\u4E2D\u2026" : primaryAction.label
            }
          ) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              type: "button",
              className: "dsh-career-btn",
              onClick: () => void toggleExpand(job.job_key),
              children: isExpanded ? "\u6536\u8D77" : primaryAction.label
            }
          ) })
        ] }),
        isExpanded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-career-row-detail", "data-testid": `job-detail-${job.job_key}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-career-detail-controls", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [
              "\u8FDB\u5EA6\uFF1A",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "select",
                {
                  className: "dsh-career-select",
                  value: job.stage,
                  onChange: (e) => void runMutation(
                    () => adapter.updateStage(job.job_key, e.target.value)
                  ),
                  children: Object.keys(STAGE_LABELS).map((stage) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: stage, children: STAGE_LABELS[stage] }, stage))
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                type: "button",
                className: "dsh-career-btn",
                onClick: () => adapter.openDocument(`career/resumes/${job.job_key}.resume.yml`),
                children: "\u6253\u5F00\u7B80\u5386\u9884\u89C8"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                type: "button",
                className: "dsh-career-btn",
                onClick: () => adapter.openDocument(`career/jobs/dossiers/${job.job_key}.md`),
                children: "\u6253\u5F00\u5B8C\u6574\u6863\u6848"
              }
            ),
            job.source_url && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "a",
              {
                className: "dsh-career-link",
                href: job.source_url,
                target: "_blank",
                rel: "noreferrer",
                children: "\u67E5\u770B\u539F\u94FE\u63A5"
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-career-detail-grid", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-career-detail-card", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dsh-career-detail-label", children: "\u5224\u65AD\u7ED3\u8BBA" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: job.assessment || "\u5F85\u8865\u5145" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-career-detail-card", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dsh-career-detail-label", children: "\u72B6\u6001\u4E0E\u6838\u9A8C\u65F6\u95F4" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                AVAILABILITY_LABELS[job.availability],
                " \xB7 \u4E0A\u6B21\u6838\u9A8C ",
                job.verified_at || "\u672A\u6838\u5B9E"
              ] }),
              job.next_action && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-career-meta", style: { marginTop: 2 }, children: [
                "\u4E0B\u4E00\u6B65\uFF1A",
                job.next_action
              ] })
            ] })
          ] }),
          dossierSummary && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-career-detail-card", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dsh-career-detail-label", children: "\u539F\u6587\u6458\u8981" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: dossierSummary.jdExcerpt }),
            (dossierSummary.department || dossierSummary.channel || dossierSummary.channelSource) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-career-meta", style: { marginTop: 4 }, children: [
              dossierSummary.department && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
                "\u90E8\u95E8\uFF1A",
                dossierSummary.department,
                " \xB7 "
              ] }),
              dossierSummary.channel && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
                "\u6E20\u9053\uFF1A",
                dossierSummary.channel,
                " \xB7 "
              ] }),
              dossierSummary.channelSource && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
                "\u51FA\u5904\uFF1A",
                dossierSummary.channelSource
              ] })
            ] })
          ] }),
          latestApp && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-career-detail-card", "data-testid": `latest-app-${job.job_key}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dsh-career-detail-label", children: "\u6700\u8FD1\u4E00\u6B21\u5386\u53F2\u7533\u8BF7" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-career-app-row", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: latestApp.application_id }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "dsh-career-meta", style: { marginLeft: 8 }, children: [
                  "\u6295\u9012\u65E5\uFF1A",
                  latestApp.applied_at || "\u672A\u6307\u5B9A",
                  " \xB7 ",
                  latestApp.material_source
                ] }),
                latestApp.latest_note && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dsh-career-meta", children: latestApp.latest_note })
              ] }),
              latestApp.has_resume && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  type: "button",
                  className: "dsh-career-btn",
                  onClick: () => adapter.openDocument(latestApp.resume_rel_path),
                  children: "\u67E5\u770B\u5F52\u6863\u7B80\u5386"
                }
              )
            ] })
          ] })
        ] })
      ] }, job.job_key);
    }) })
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
var isAlias = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === ALIAS;
var isDocument = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === DOC;
var isMap = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === MAP;
var isPair = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === PAIR;
var isScalar = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === SCALAR;
var isSeq = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === SEQ;
function isCollection(node) {
  if (node && typeof node === "object")
    switch (node[NODE_TYPE]) {
      case MAP:
      case SEQ:
        return true;
    }
  return false;
}
function isNode(node) {
  if (node && typeof node === "object")
    switch (node[NODE_TYPE]) {
      case ALIAS:
      case MAP:
      case SCALAR:
      case SEQ:
        return true;
    }
  return false;
}
var hasAnchor = (node) => (isScalar(node) || isCollection(node)) && !!node.anchor;

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/visit.js
var BREAK = /* @__PURE__ */ Symbol("break visit");
var SKIP = /* @__PURE__ */ Symbol("skip children");
var REMOVE = /* @__PURE__ */ Symbol("remove node");
function visit(node, visitor) {
  const visitor_ = initVisitor(visitor);
  if (isDocument(node)) {
    const cd = visit_(null, node.contents, visitor_, Object.freeze([node]));
    if (cd === REMOVE)
      node.contents = null;
  } else
    visit_(null, node, visitor_, Object.freeze([]));
}
visit.BREAK = BREAK;
visit.SKIP = SKIP;
visit.REMOVE = REMOVE;
function visit_(key, node, visitor, path) {
  const ctrl = callVisitor(key, node, visitor, path);
  if (isNode(ctrl) || isPair(ctrl)) {
    replaceNode(key, path, ctrl);
    return visit_(key, ctrl, visitor, path);
  }
  if (typeof ctrl !== "symbol") {
    if (isCollection(node)) {
      path = Object.freeze(path.concat(node));
      for (let i = 0; i < node.items.length; ++i) {
        const ci = visit_(i, node.items[i], visitor, path);
        if (typeof ci === "number")
          i = ci - 1;
        else if (ci === BREAK)
          return BREAK;
        else if (ci === REMOVE) {
          node.items.splice(i, 1);
          i -= 1;
        }
      }
    } else if (isPair(node)) {
      path = Object.freeze(path.concat(node));
      const ck = visit_("key", node.key, visitor, path);
      if (ck === BREAK)
        return BREAK;
      else if (ck === REMOVE)
        node.key = null;
      const cv = visit_("value", node.value, visitor, path);
      if (cv === BREAK)
        return BREAK;
      else if (cv === REMOVE)
        node.value = null;
    }
  }
  return ctrl;
}
async function visitAsync(node, visitor) {
  const visitor_ = initVisitor(visitor);
  if (isDocument(node)) {
    const cd = await visitAsync_(null, node.contents, visitor_, Object.freeze([node]));
    if (cd === REMOVE)
      node.contents = null;
  } else
    await visitAsync_(null, node, visitor_, Object.freeze([]));
}
visitAsync.BREAK = BREAK;
visitAsync.SKIP = SKIP;
visitAsync.REMOVE = REMOVE;
async function visitAsync_(key, node, visitor, path) {
  const ctrl = await callVisitor(key, node, visitor, path);
  if (isNode(ctrl) || isPair(ctrl)) {
    replaceNode(key, path, ctrl);
    return visitAsync_(key, ctrl, visitor, path);
  }
  if (typeof ctrl !== "symbol") {
    if (isCollection(node)) {
      path = Object.freeze(path.concat(node));
      for (let i = 0; i < node.items.length; ++i) {
        const ci = await visitAsync_(i, node.items[i], visitor, path);
        if (typeof ci === "number")
          i = ci - 1;
        else if (ci === BREAK)
          return BREAK;
        else if (ci === REMOVE) {
          node.items.splice(i, 1);
          i -= 1;
        }
      }
    } else if (isPair(node)) {
      path = Object.freeze(path.concat(node));
      const ck = await visitAsync_("key", node.key, visitor, path);
      if (ck === BREAK)
        return BREAK;
      else if (ck === REMOVE)
        node.key = null;
      const cv = await visitAsync_("value", node.value, visitor, path);
      if (cv === BREAK)
        return BREAK;
      else if (cv === REMOVE)
        node.value = null;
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
function callVisitor(key, node, visitor, path) {
  if (typeof visitor === "function")
    return visitor(key, node, path);
  if (isMap(node))
    return visitor.Map?.(key, node, path);
  if (isSeq(node))
    return visitor.Seq?.(key, node, path);
  if (isPair(node))
    return visitor.Pair?.(key, node, path);
  if (isScalar(node))
    return visitor.Scalar?.(key, node, path);
  if (isAlias(node))
    return visitor.Alias?.(key, node, path);
  return void 0;
}
function replaceNode(key, path, node) {
  const parent = path[path.length - 1];
  if (isCollection(parent)) {
    parent.items[key] = node;
  } else if (isPair(parent)) {
    if (key === "key")
      parent.key = node;
    else
      parent.value = node;
  } else if (isDocument(parent)) {
    parent.contents = node;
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
    const name = parts.shift();
    switch (name) {
      case "%TAG": {
        if (parts.length !== 2) {
          onError(0, "%TAG directive should contain exactly two parts");
          if (parts.length < 2)
            return false;
        }
        const [handle, prefix] = parts;
        this.tags[handle] = prefix;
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
        onError(0, `Unknown directive ${name}`, true);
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
    const [, handle, suffix] = source.match(/^(.*!)([^!]*)$/s);
    if (!suffix)
      onError(`The ${source} tag has no suffix`);
    const prefix = this.tags[handle];
    if (prefix) {
      try {
        return prefix + decodeURIComponent(suffix);
      } catch (error) {
        onError(String(error));
        return null;
      }
    }
    if (handle === "!")
      return source;
    onError(`Could not resolve tag: ${source}`);
    return null;
  }
  /**
   * Given a fully resolved tag, returns its printable string form,
   * taking into account current tag prefixes and defaults.
   */
  tagString(tag) {
    for (const [handle, prefix] of Object.entries(this.tags)) {
      if (tag.startsWith(prefix))
        return handle + escapeTagName(tag.substring(prefix.length));
    }
    return tag[0] === "!" ? tag : `!<${tag}>`;
  }
  toString(doc) {
    const lines = this.yaml.explicit ? [`%YAML ${this.yaml.version || "1.2"}`] : [];
    const tagEntries = Object.entries(this.tags);
    let tagNames;
    if (doc && tagEntries.length > 0 && isNode(doc.contents)) {
      const tags = {};
      visit(doc.contents, (_key, node) => {
        if (isNode(node) && node.tag)
          tags[node.tag] = true;
      });
      tagNames = Object.keys(tags);
    } else
      tagNames = [];
    for (const [handle, prefix] of tagEntries) {
      if (handle === "!!" && prefix === "tag:yaml.org,2002:")
        continue;
      if (!doc || tagNames.some((tn) => tn.startsWith(prefix)))
        lines.push(`%TAG ${handle} ${prefix}`);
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
function anchorNames(root) {
  const anchors = /* @__PURE__ */ new Set();
  visit(root, {
    Value(_key, node) {
      if (node.anchor)
        anchors.add(node.anchor);
    }
  });
  return anchors;
}
function findNewAnchor(prefix, exclude) {
  for (let i = 1; true; ++i) {
    const name = `${prefix}${i}`;
    if (!exclude.has(name))
      return name;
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
        Node: (_key, node) => {
          if (isAlias(node) || hasAnchor(node))
            nodes.push(node);
        }
      });
      if (ctx)
        ctx.aliasResolveCache = nodes;
    }
    let found = void 0;
    for (const node of nodes) {
      if (node === this)
        break;
      if (node.anchor === this.source)
        found = node;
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
function getAliasCount(doc, node, anchors) {
  if (isAlias(node)) {
    const source = node.resolve(doc);
    const anchor = anchors && source && anchors.get(source);
    return anchor ? anchor.count * anchor.aliasCount : 0;
  } else if (isCollection(node)) {
    let count = 0;
    for (const item of node.items) {
      const c = getAliasCount(doc, item, anchors);
      if (c > count)
        count = c;
    }
    return count;
  } else if (isPair(node)) {
    const kc = getAliasCount(doc, node.key, anchors);
    const vc = getAliasCount(doc, node.value, anchors);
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
    const map2 = ctx.schema[MAP].createNode?.(ctx.schema, null, ctx);
    map2.items.push(value);
    return map2;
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
      const node2 = new Scalar(value);
      if (ref)
        ref.node = node2;
      return node2;
    }
    tagObj = value instanceof Map ? schema4[MAP] : Symbol.iterator in Object(value) ? schema4[SEQ] : schema4[MAP];
  }
  if (onTagObj) {
    onTagObj(tagObj);
    delete ctx.onTagObj;
  }
  const node = tagObj?.createNode ? tagObj.createNode(ctx.schema, value, ctx) : typeof tagObj?.nodeClass?.from === "function" ? tagObj.nodeClass.from(ctx.schema, value, ctx) : new Scalar(value);
  if (tagName)
    node.tag = tagName;
  else if (!tagObj.default)
    node.tag = tagObj.tag;
  if (ref)
    ref.node = node;
  return node;
}

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/nodes/Collection.js
function collectionFromPath(schema4, path, value) {
  let v = value;
  for (let i = path.length - 1; i >= 0; --i) {
    const k = path[i];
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
var isEmptyPath = (path) => path == null || typeof path === "object" && !!path[Symbol.iterator]().next().done;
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
  addIn(path, value) {
    if (isEmptyPath(path))
      this.add(value);
    else {
      const [key, ...rest] = path;
      const node = this.get(key, true);
      if (isCollection(node))
        node.addIn(rest, value);
      else if (node === void 0 && this.schema)
        this.set(key, collectionFromPath(this.schema, rest, value));
      else
        throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
    }
  }
  /**
   * Removes a value from the collection.
   * @returns `true` if the item was found and removed.
   */
  deleteIn(path) {
    const [key, ...rest] = path;
    if (rest.length === 0)
      return this.delete(key);
    const node = this.get(key, true);
    if (isCollection(node))
      return node.deleteIn(rest);
    else
      throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
  }
  /**
   * Returns item at `key`, or `undefined` if not found. By default unwraps
   * scalar values from their surrounding node; to disable set `keepScalar` to
   * `true` (collections are always returned intact).
   */
  getIn(path, keepScalar) {
    const [key, ...rest] = path;
    const node = this.get(key, true);
    if (rest.length === 0)
      return !keepScalar && isScalar(node) ? node.value : node;
    else
      return isCollection(node) ? node.getIn(rest, keepScalar) : void 0;
  }
  hasAllNullValues(allowScalar) {
    return this.items.every((node) => {
      if (!isPair(node))
        return false;
      const n = node.value;
      return n == null || allowScalar && isScalar(n) && n.value == null && !n.commentBefore && !n.comment && !n.tag;
    });
  }
  /**
   * Checks if the collection includes a value with the key `key`.
   */
  hasIn(path) {
    const [key, ...rest] = path;
    if (rest.length === 0)
      return this.has(key);
    const node = this.get(key, true);
    return isCollection(node) ? node.hasIn(rest) : false;
  }
  /**
   * Sets a value in this collection. For `!!set`, `value` needs to be a
   * boolean to add/remove the item from the set.
   */
  setIn(path, value) {
    const [key, ...rest] = path;
    if (rest.length === 0) {
      this.set(key, value);
    } else {
      const node = this.get(key, true);
      if (isCollection(node))
        node.setIn(rest, value);
      else if (node === void 0 && this.schema)
        this.set(key, collectionFromPath(this.schema, rest, value));
      else
        throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
    }
  }
};

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/stringify/stringifyComment.js
var stringifyComment = (str) => str.replace(/^(?!$)(?: $)?/gm, "#");
function indentComment(comment, indent) {
  if (/^\n+$/.test(comment))
    return comment.substring(1);
  return indent ? comment.replace(/^(?! *$)/gm, indent) : comment;
}
var lineComment = (str, indent, comment) => str.endsWith("\n") ? indentComment(comment, indent) : comment.includes("\n") ? "\n" + indentComment(comment, indent) : (str.endsWith(" ") ? "" : " ") + comment;

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/stringify/foldFlowLines.js
var FOLD_FLOW = "flow";
var FOLD_BLOCK = "block";
var FOLD_QUOTED = "quoted";
function foldFlowLines(text, indent, mode = "flow", { indentAtStart, lineWidth = 80, minContentWidth = 20, onFold, onOverflow } = {}) {
  if (!lineWidth || lineWidth < 0)
    return text;
  if (lineWidth < minContentWidth)
    minContentWidth = 0;
  const endStep = Math.max(1 + minContentWidth, 1 + lineWidth - indent.length);
  if (text.length <= endStep)
    return text;
  const folds = [];
  const escapedFolds = {};
  let end = lineWidth - indent.length;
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
    i = consumeMoreIndentedLines(text, i, indent.length);
    if (i !== -1)
      end = i + endStep;
  }
  for (let ch; ch = text[i += 1]; ) {
    if (mode === FOLD_QUOTED && ch === "\\") {
      escStart = i;
      switch (text[i + 1]) {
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
        i = consumeMoreIndentedLines(text, i, indent.length);
      end = i + indent.length + endStep;
      split = void 0;
    } else {
      if (ch === " " && prev && prev !== " " && prev !== "\n" && prev !== "	") {
        const next = text[i + 1];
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
            ch = text[i += 1];
            overflow = true;
          }
          const j = i > escEnd + 1 ? i - 2 : escStart - 1;
          if (escapedFolds[j])
            return text;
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
    return text;
  if (onFold)
    onFold();
  let res = text.slice(0, folds[0]);
  for (let i2 = 0; i2 < folds.length; ++i2) {
    const fold = folds[i2];
    const end2 = folds[i2 + 1] || text.length;
    if (fold === 0)
      res = `
${indent}${text.slice(0, end2)}`;
    else {
      if (mode === FOLD_QUOTED && escapedFolds[fold])
        res += `${text[fold]}\\`;
      res += `
${indent}${text.slice(fold + 1, end2)}`;
    }
  }
  return res;
}
function consumeMoreIndentedLines(text, i, indent) {
  let end = i;
  let start = i + 1;
  let ch = text[start];
  while (ch === " " || ch === "	") {
    if (i < start + indent) {
      ch = text[++i];
    } else {
      do {
        ch = text[++i];
      } while (ch && ch !== "\n");
      end = i;
      start = i + 1;
      ch = text[start];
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
  for (let i = 0, start = 0; i < strLen; ++i) {
    if (str[i] === "\n") {
      if (i - start > limit)
        return true;
      start = i + 1;
      if (strLen - start <= limit)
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
  const indent = ctx.indent || (containsDocumentMarker(value) ? "  " : "");
  let str = "";
  let start = 0;
  for (let i = 0, ch = json[i]; ch; ch = json[++i]) {
    if (ch === " " && json[i + 1] === "\\" && json[i + 2] === "n") {
      str += json.slice(start, i) + "\\ ";
      i += 1;
      start = i;
      ch = "\\";
    }
    if (ch === "\\")
      switch (json[i + 1]) {
        case "u":
          {
            str += json.slice(start, i);
            const code = json.substr(i + 2, 4);
            switch (code) {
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
                if (code.substr(0, 2) === "00")
                  str += "\\x" + code.substr(2);
                else
                  str += json.substr(i, 6);
            }
            i += 5;
            start = i + 1;
          }
          break;
        case "n":
          if (implicitKey || json[i + 2] === '"' || json.length < minMultiLineLength) {
            i += 1;
          } else {
            str += json.slice(start, i) + "\n\n";
            while (json[i + 2] === "\\" && json[i + 3] === "n" && json[i + 4] !== '"') {
              str += "\n";
              i += 2;
            }
            str += indent;
            if (json[i + 2] === " ")
              str += "\\";
            i += 1;
            start = i + 1;
          }
          break;
        default:
          i += 1;
      }
  }
  str = start ? str + json.slice(start) : json;
  return implicitKey ? str : foldFlowLines(str, indent, FOLD_QUOTED, getFoldOptions(ctx, false));
}
function singleQuotedString(value, ctx) {
  if (ctx.options.singleQuote === false || ctx.implicitKey && value.includes("\n") || /[ \t]\n|\n[ \t]/.test(value))
    return doubleQuotedString(value, ctx);
  const indent = ctx.indent || (containsDocumentMarker(value) ? "  " : "");
  const res = "'" + value.replace(/'/g, "''").replace(/\n+/g, `$&
${indent}`) + "'";
  return ctx.implicitKey ? res : foldFlowLines(res, indent, FOLD_FLOW, getFoldOptions(ctx, false));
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
  const { blockQuote, commentString, lineWidth } = ctx.options;
  if (!blockQuote || /\n[\t ]+$/.test(value)) {
    return quotedString(value, ctx);
  }
  const indent = ctx.indent || (ctx.forceBlockIndent || containsDocumentMarker(value) ? "  " : "");
  const literal = blockQuote === "literal" ? true : blockQuote === "folded" || type === Scalar.BLOCK_FOLDED ? false : type === Scalar.BLOCK_LITERAL ? true : !lineLengthOverLimit(value, lineWidth, indent.length);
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
    end = end.replace(blockEndNewlines, `$&${indent}`);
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
  let start = value.substring(0, startNlPos < startEnd ? startNlPos + 1 : startEnd);
  if (start) {
    value = value.substring(start.length);
    start = start.replace(/\n+/g, `$&${indent}`);
  }
  const indentSize = indent ? "2" : "1";
  let header = (startWithSpace ? indentSize : "") + chomp;
  if (comment) {
    header += " " + commentString(comment.replace(/ ?[\r\n]+/g, " "));
    if (onComment)
      onComment();
  }
  if (!literal) {
    const foldedValue = value.replace(/\n+/g, "\n$&").replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2").replace(/\n+/g, `$&${indent}`);
    let literalFallback = false;
    const foldOptions = getFoldOptions(ctx, true);
    if (blockQuote !== "folded" && type !== Scalar.BLOCK_FOLDED) {
      foldOptions.onOverflow = () => {
        literalFallback = true;
      };
    }
    const body = foldFlowLines(`${start}${foldedValue}${end}`, indent, FOLD_BLOCK, foldOptions);
    if (!literalFallback)
      return `>${header}
${indent}${body}`;
  }
  value = value.replace(/\n+/g, `$&${indent}`);
  return `|${header}
${indent}${start}${value}${end}`;
}
function plainString(item, ctx, onComment, onChompKeep) {
  const { type, value } = item;
  const { actualString, implicitKey, indent, indentStep, inFlow } = ctx;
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
    if (indent === "") {
      ctx.forceBlockIndent = true;
      return blockString(item, ctx, onComment, onChompKeep);
    } else if (implicitKey && indent === indentStep) {
      return quotedString(value, ctx);
    }
  }
  const str = value.replace(/\n+/g, `$&
${indent}`);
  if (actualString) {
    const test = (tag) => tag.default && tag.tag !== "tag:yaml.org,2002:str" && tag.test?.test(str);
    const { compat, tags } = ctx.doc.schema;
    if (tags.some(test) || compat?.some(test))
      return quotedString(value, ctx);
  }
  return implicitKey ? str : foldFlowLines(str, indent, FOLD_FLOW, getFoldOptions(ctx, false));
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
    const name = obj?.constructor?.name ?? (obj === null ? "null" : typeof obj);
    throw new Error(`Tag not resolved for ${name} value`);
  }
  return tagObj;
}
function stringifyProps(node, tagObj, { anchors, doc }) {
  if (!doc.directives)
    return "";
  const props = [];
  const anchor = (isScalar(node) || isCollection(node)) && node.anchor;
  if (anchor && anchorIsValid(anchor)) {
    anchors.add(anchor);
    props.push(`&${anchor}`);
  }
  const tag = node.tag ?? (tagObj.default ? null : tagObj.tag);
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
  const node = isNode(item) ? item : ctx.doc.createNode(item, { onTagObj: (o) => tagObj = o });
  tagObj ?? (tagObj = getTagObject(ctx.doc.schema.tags, node));
  const props = stringifyProps(node, tagObj, ctx);
  if (props.length > 0)
    ctx.indentAtStart = (ctx.indentAtStart ?? 0) + props.length + 1;
  const str = typeof tagObj.stringify === "function" ? tagObj.stringify(node, ctx, onComment, onChompKeep) : isScalar(node) ? stringifyString(node, ctx, onComment, onChompKeep) : node.toString(ctx, onComment, onChompKeep);
  if (!props)
    return str;
  return isScalar(node) || str[0] === "{" || str[0] === "[" ? `${props} ${str}` : `${props}
${ctx.indent}${str}`;
}

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/stringify/stringifyPair.js
function stringifyPair({ key, value }, ctx, onComment, onChompKeep) {
  const { allNullValues, doc, indent, indentStep, options: { commentString, indentSeq, simpleKeys } } = ctx;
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
    indent: indent + indentStep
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
${indent}:`;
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
    const flow = ctx.inFlow ?? value.flow ?? value.items.length === 0;
    if (hasNewline || !flow) {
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
function addMergeToJSMap(ctx, map2, value) {
  const source = resolveAliasValue(ctx, value);
  if (isSeq(source))
    for (const it of source.items)
      mergeValue(ctx, map2, it);
  else if (Array.isArray(source))
    for (const it of source)
      mergeValue(ctx, map2, it);
  else
    mergeValue(ctx, map2, source);
}
function mergeValue(ctx, map2, value) {
  const source = resolveAliasValue(ctx, value);
  if (!isMap(source))
    throw new Error("Merge sources must be maps or map aliases");
  const srcMap = source.toJSON(null, ctx, Map);
  for (const [key, value2] of srcMap) {
    if (map2 instanceof Map) {
      if (!map2.has(key))
        map2.set(key, value2);
    } else if (map2 instanceof Set) {
      map2.add(key);
    } else if (!Object.prototype.hasOwnProperty.call(map2, key)) {
      Object.defineProperty(map2, key, {
        value: value2,
        writable: true,
        enumerable: true,
        configurable: true
      });
    }
  }
  return map2;
}
function resolveAliasValue(ctx, value) {
  return ctx && isAlias(value) ? value.resolve(ctx.doc, ctx) : value;
}

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/nodes/addPairToJSMap.js
function addPairToJSMap(ctx, map2, { key, value }) {
  if (isNode(key) && key.addToJSMap)
    key.addToJSMap(ctx, map2, value);
  else if (isMergeKey(ctx, key))
    addMergeToJSMap(ctx, map2, value);
  else {
    const jsKey = toJS(key, "", ctx);
    if (map2 instanceof Map) {
      map2.set(jsKey, toJS(value, jsKey, ctx));
    } else if (map2 instanceof Set) {
      map2.add(jsKey);
    } else {
      const stringKey = stringifyKey(key, jsKey, ctx);
      const jsValue = toJS(value, stringKey, ctx);
      if (stringKey in map2)
        Object.defineProperty(map2, stringKey, {
          value: jsValue,
          writable: true,
          enumerable: true,
          configurable: true
        });
      else
        map2[stringKey] = jsValue;
    }
  }
  return map2;
}
function stringifyKey(key, jsKey, ctx) {
  if (jsKey === null)
    return "";
  if (typeof jsKey !== "object")
    return String(jsKey);
  if (isNode(key) && ctx?.doc) {
    const strCtx = createStringifyContext(ctx.doc, {});
    strCtx.anchors = /* @__PURE__ */ new Set();
    for (const node of ctx.anchors.keys())
      strCtx.anchors.add(node.anchor);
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
    const pair = ctx?.mapAsMap ? /* @__PURE__ */ new Map() : {};
    return addPairToJSMap(ctx, pair, this);
  }
  toString(ctx, onComment, onChompKeep) {
    return ctx?.doc ? stringifyPair(this, ctx, onComment, onChompKeep) : JSON.stringify(this);
  }
};

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/stringify/stringifyCollection.js
function stringifyCollection(collection, ctx, options) {
  const flow = ctx.inFlow ?? collection.flow;
  const stringify4 = flow ? stringifyFlowCollection : stringifyBlockCollection;
  return stringify4(collection, ctx, options);
}
function stringifyBlockCollection({ comment, items }, ctx, { blockItemPrefix, flowChars, itemIndent, onChompKeep, onComment }) {
  const { indent, options: { commentString } } = ctx;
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
${indent}${line}` : "\n";
    }
  }
  if (comment) {
    str += "\n" + indentComment(commentString(comment), indent);
    if (onComment)
      onComment();
  } else if (chompKeep && onChompKeep)
    onChompKeep();
  return str;
}
function stringifyFlowCollection({ items }, ctx, { flowChars, itemIndent }) {
  const { indent, indentStep, flowCollectionPadding: fcPadding, options: { commentString } } = ctx;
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
  const { start, end } = flowChars;
  if (lines.length === 0) {
    return start + end;
  } else {
    if (!reqNewline) {
      const len = lines.reduce((sum, line) => sum + line.length + 2, 2);
      reqNewline = ctx.options.lineWidth > 0 && len > ctx.options.lineWidth;
    }
    if (reqNewline) {
      let str = start;
      for (const line of lines)
        str += line ? `
${indentStep}${indent}${line}` : "\n";
      return `${str}
${indent}${end}`;
    } else {
      return `${start}${fcPadding}${lines.join(" ")}${fcPadding}${end}`;
    }
  }
}
function addCommentBefore({ indent, options: { commentString } }, lines, comment, chompKeep) {
  if (comment && chompKeep)
    comment = comment.replace(/^\n+/, "");
  if (comment) {
    const ic = indentComment(commentString(comment), indent);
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
    const map2 = new this(schema4);
    const add = (key, value) => {
      if (typeof replacer === "function")
        value = replacer.call(obj, key, value);
      else if (Array.isArray(replacer) && !replacer.includes(key))
        return;
      if (value !== void 0 || keepUndefined)
        map2.items.push(createPair(key, value, ctx));
    };
    if (obj instanceof Map) {
      for (const [key, value] of obj)
        add(key, value);
    } else if (obj && typeof obj === "object") {
      for (const key of Object.keys(obj))
        add(key, obj[key]);
    }
    if (typeof schema4.sortMapEntries === "function") {
      map2.items.sort(schema4.sortMapEntries);
    }
    return map2;
  }
  /**
   * Adds a value to the collection.
   *
   * @param overwrite - If not set `true`, using a key that is already in the
   *   collection will throw. Otherwise, overwrites the previous value.
   */
  add(pair, overwrite) {
    let _pair;
    if (isPair(pair))
      _pair = pair;
    else if (!pair || typeof pair !== "object" || !("key" in pair)) {
      _pair = new Pair(pair, pair?.value);
    } else
      _pair = new Pair(pair.key, pair.value);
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
    const node = it?.value;
    return (!keepScalar && isScalar(node) ? node.value : node) ?? void 0;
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
    const map2 = Type ? new Type() : ctx?.mapAsMap ? /* @__PURE__ */ new Map() : {};
    if (ctx?.onCreate)
      ctx.onCreate(map2);
    for (const item of this.items)
      addPairToJSMap(ctx, map2, item);
    return map2;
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
  resolve(map2, onError) {
    if (!isMap(map2))
      onError("Expected a mapping for this tag");
    return map2;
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
  stringify(node) {
    const num = Number(node.value);
    return isFinite(num) ? num.toExponential() : stringifyNumber(node);
  }
};
var float = {
  identify: (value) => typeof value === "number",
  default: true,
  tag: "tag:yaml.org,2002:float",
  test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
  resolve(str) {
    const node = new Scalar(parseFloat(str));
    const dot = str.indexOf(".");
    if (dot !== -1 && str[str.length - 1] === "0")
      node.minFractionDigits = str.length - dot - 1;
    return node;
  },
  stringify: stringifyNumber
};

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/schema/core/int.js
var intIdentify = (value) => typeof value === "bigint" || Number.isInteger(value);
var intResolve = (str, offset, radix, { intAsBigInt }) => intAsBigInt ? BigInt(str) : parseInt(str.substring(offset), radix);
function intStringify(node, radix, prefix) {
  const { value } = node;
  if (intIdentify(value) && value >= 0)
    return prefix + value.toString(radix);
  return stringifyNumber(node);
}
var intOct = {
  identify: (value) => intIdentify(value) && value >= 0,
  default: true,
  tag: "tag:yaml.org,2002:int",
  format: "OCT",
  test: /^0o[0-7]+$/,
  resolve: (str, _onError, opt) => intResolve(str, 2, 8, opt),
  stringify: (node) => intStringify(node, 8, "0o")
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
  stringify: (node) => intStringify(node, 16, "0x")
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
        const pair = item.items[0] || new Pair(new Scalar(null));
        if (item.commentBefore)
          pair.key.commentBefore = pair.key.commentBefore ? `${item.commentBefore}
${pair.key.commentBefore}` : item.commentBefore;
        if (item.comment) {
          const cn = pair.value ?? pair.key;
          cn.comment = cn.comment ? `${item.comment}
${cn.comment}` : item.comment;
        }
        item = pair;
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
        const keys = Object.keys(it);
        if (keys.length === 1) {
          key = keys[0];
          value = it[key];
        } else {
          throw new TypeError(`Expected tuple with one key, not ${keys.length} keys`);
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
    const map2 = /* @__PURE__ */ new Map();
    if (ctx?.onCreate)
      ctx.onCreate(map2);
    for (const pair of this.items) {
      let key, value;
      if (isPair(pair)) {
        key = toJS(pair.key, "", ctx);
        value = toJS(pair.value, key, ctx);
      } else {
        key = toJS(pair, "", ctx);
      }
      if (map2.has(key))
        throw new Error("Ordered maps must not include duplicate keys");
      map2.set(key, value);
    }
    return map2;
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
  stringify(node) {
    const num = Number(node.value);
    return isFinite(num) ? num.toExponential() : stringifyNumber(node);
  }
};
var float2 = {
  identify: (value) => typeof value === "number",
  default: true,
  tag: "tag:yaml.org,2002:float",
  test: /^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,
  resolve(str) {
    const node = new Scalar(parseFloat(str.replace(/_/g, "")));
    const dot = str.indexOf(".");
    if (dot !== -1) {
      const f = str.substring(dot + 1).replace(/_/g, "");
      if (f[f.length - 1] === "0")
        node.minFractionDigits = f.length;
    }
    return node;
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
function intStringify2(node, radix, prefix) {
  const { value } = node;
  if (intIdentify3(value)) {
    const str = value.toString(radix);
    return value < 0 ? "-" + prefix + str.substr(1) : prefix + str;
  }
  return stringifyNumber(node);
}
var intBin = {
  identify: intIdentify3,
  default: true,
  tag: "tag:yaml.org,2002:int",
  format: "BIN",
  test: /^[-+]?0b[0-1_]+$/,
  resolve: (str, _onError, opt) => intResolve2(str, 2, 2, opt),
  stringify: (node) => intStringify2(node, 2, "0b")
};
var intOct2 = {
  identify: intIdentify3,
  default: true,
  tag: "tag:yaml.org,2002:int",
  format: "OCT",
  test: /^[-+]?0[0-7_]+$/,
  resolve: (str, _onError, opt) => intResolve2(str, 1, 8, opt),
  stringify: (node) => intStringify2(node, 8, "0")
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
  stringify: (node) => intStringify2(node, 16, "0x")
};

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/schema/yaml-1.1/set.js
var YAMLSet = class _YAMLSet extends YAMLMap {
  constructor(schema4) {
    super(schema4);
    this.tag = _YAMLSet.tag;
  }
  add(key) {
    let pair;
    if (isPair(key))
      pair = key;
    else if (key && typeof key === "object" && "key" in key && "value" in key && key.value === null)
      pair = new Pair(key.key, null);
    else
      pair = new Pair(key, null);
    const prev = findPair(this.items, pair.key);
    if (!prev)
      this.items.push(pair);
  }
  /**
   * If `keepPair` is `true`, returns the Pair matching `key`.
   * Otherwise, returns the value of that Pair's key.
   */
  get(key, keepPair) {
    const pair = findPair(this.items, key);
    return !keepPair && isPair(pair) ? isScalar(pair.key) ? pair.key.value : pair.key : pair;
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
  resolve(map2, onError) {
    if (isMap(map2)) {
      if (map2.hasAllNullValues(true))
        return Object.assign(new YAMLSet(), map2);
      else
        onError("Set items must all have null values");
    } else
      onError("Expected a mapping for this tag");
    return map2;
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
function stringifySexagesimal(node) {
  let { value } = node;
  let num = (n) => n;
  if (typeof value === "bigint")
    num = (n) => BigInt(n);
  else if (isNaN(value) || !isFinite(value))
    return stringifyNumber(node);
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
      const keys = Array.from(schemas.keys()).filter((key) => key !== "yaml11").map((key) => JSON.stringify(key)).join(", ");
      throw new Error(`Unknown schema "${schemaName}"; use one of ${keys} or define customTags array`);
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
      const keys = Object.keys(tagsByName).map((key) => JSON.stringify(key)).join(", ");
      throw new Error(`Unknown custom tag ${tagName}; use one of ${keys}`);
    }
    if (!tags2.includes(tagObj))
      tags2.push(tagObj);
    return tags2;
  }, []);
}

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/schema/Schema.js
var sortMapEntriesByKey = (a, b) => a.key < b.key ? -1 : a.key > b.key ? 1 : 0;
var Schema = class _Schema {
  constructor({ compat, customTags, merge: merge2, resolveKnownTags, schema: schema4, sortMapEntries, toStringDefaults }) {
    this.compat = Array.isArray(compat) ? getTags(compat, "compat") : compat ? getTags(null, compat) : null;
    this.name = typeof schema4 === "string" && schema4 || "core";
    this.knownTags = resolveKnownTags ? coreKnownTags : {};
    this.tags = getTags(customTags, this.name, merge2);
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
  addIn(path, value) {
    if (assertCollection(this.contents))
      this.contents.addIn(path, value);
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
  createAlias(node, name) {
    if (!node.anchor) {
      const prev = anchorNames(this);
      node.anchor = // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
      !name || prev.has(name) ? findNewAnchor(name || "a", prev) : name;
    }
    return new Alias(node.anchor);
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
    const { aliasDuplicateObjects, anchorPrefix, flow, keepUndefined, onTagObj, tag } = options ?? {};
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
    const node = createNode(value, tag, ctx);
    if (flow && isCollection(node))
      node.flow = true;
    setAnchors();
    return node;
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
  deleteIn(path) {
    if (isEmptyPath(path)) {
      if (this.contents == null)
        return false;
      this.contents = null;
      return true;
    }
    return assertCollection(this.contents) ? this.contents.deleteIn(path) : false;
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
  getIn(path, keepScalar) {
    if (isEmptyPath(path))
      return !keepScalar && isScalar(this.contents) ? this.contents.value : this.contents;
    return isCollection(this.contents) ? this.contents.getIn(path, keepScalar) : void 0;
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
  hasIn(path) {
    if (isEmptyPath(path))
      return this.contents !== void 0;
    return isCollection(this.contents) ? this.contents.hasIn(path) : false;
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
  setIn(path, value) {
    if (isEmptyPath(path)) {
      this.contents = value;
    } else if (this.contents == null) {
      this.contents = collectionFromPath(this.schema, Array.from(path), value);
    } else if (assertCollection(this.contents)) {
      this.contents.setIn(path, value);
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
  constructor(name, pos, code, message) {
    super();
    this.name = name;
    this.code = code;
    this.message = message;
    this.pos = pos;
  }
};
var YAMLParseError = class extends YAMLError {
  constructor(pos, code, message) {
    super("YAMLParseError", pos, code, message);
  }
};
var YAMLWarning = class extends YAMLError {
  constructor(pos, code, message) {
    super("YAMLWarning", pos, code, message);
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
function resolveProps(tokens, { flow, indicator, next, offset, onError, parentIndent, startOnNewline }) {
  let spaceBefore = false;
  let atNewline = startOnNewline;
  let hasSpace = startOnNewline;
  let comment = "";
  let commentSep = "";
  let hasNewline = false;
  let reqSpace = false;
  let tab = null;
  let anchor = null;
  let tag = null;
  let newlineAfterProp = null;
  let comma = null;
  let found = null;
  let start = null;
  for (const token of tokens) {
    if (reqSpace) {
      if (token.type !== "space" && token.type !== "newline" && token.type !== "comma")
        onError(token.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space");
      reqSpace = false;
    }
    if (tab) {
      if (atNewline && token.type !== "comment" && token.type !== "newline") {
        onError(tab, "TAB_AS_INDENT", "Tabs are not allowed as indentation");
      }
      tab = null;
    }
    switch (token.type) {
      case "space":
        if (!flow && (indicator !== "doc-start" || next?.type !== "flow-collection") && token.source.includes("	")) {
          tab = token;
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
        start ?? (start = token.offset);
        atNewline = false;
        hasSpace = false;
        reqSpace = true;
        break;
      case "tag": {
        if (tag)
          onError(token, "MULTIPLE_TAGS", "A node can have at most one tag");
        tag = token;
        start ?? (start = token.offset);
        atNewline = false;
        hasSpace = false;
        reqSpace = true;
        break;
      }
      case indicator:
        if (anchor || tag)
          onError(token, "BAD_PROP_ORDER", `Anchors and tags must be after the ${token.source} indicator`);
        if (found)
          onError(token, "UNEXPECTED_TOKEN", `Unexpected ${token.source} in ${flow ?? "collection"}`);
        found = token;
        atNewline = indicator === "seq-item-ind" || indicator === "explicit-key-ind";
        hasSpace = false;
        break;
      case "comma":
        if (flow) {
          if (comma)
            onError(token, "UNEXPECTED_TOKEN", `Unexpected , in ${flow}`);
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
  if (tab && (atNewline && tab.indent <= parentIndent || next?.type === "block-map" || next?.type === "block-seq"))
    onError(tab, "TAB_AS_INDENT", "Tabs are not allowed as indentation");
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
    start: start ?? end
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
function flowIndentCheck(indent, fc, onError) {
  if (fc?.type === "flow-collection") {
    const end = fc.end[0];
    if (end.indent === indent && (end.source === "]" || end.source === "}") && containsNewline(fc)) {
      const msg = "Flow end indicator should be more indented than parent";
      onError(end, "BAD_INDENT", msg, true);
    }
  }
}

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/compose/util-map-includes.js
function mapIncludes(ctx, items, search) {
  const { uniqueKeys } = ctx.options;
  if (uniqueKeys === false)
    return false;
  const isEqual = typeof uniqueKeys === "function" ? uniqueKeys : (a, b) => a === b || isScalar(a) && isScalar(b) && a.value === b.value;
  return items.some((pair) => isEqual(pair.key, search));
}

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/compose/resolve-block-map.js
var startColMsg = "All mapping items must start at the same column";
function resolveBlockMap({ composeNode: composeNode2, composeEmptyNode: composeEmptyNode2 }, ctx, bm, onError, tag) {
  const NodeClass = tag?.nodeClass ?? YAMLMap;
  const map2 = new NodeClass(ctx.schema);
  if (ctx.atRoot)
    ctx.atRoot = false;
  let offset = bm.offset;
  let commentEnd = null;
  for (const collItem of bm.items) {
    const { start, key, sep, value } = collItem;
    const keyProps = resolveProps(start, {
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
          if (map2.comment)
            map2.comment += "\n" + keyProps.comment;
          else
            map2.comment = keyProps.comment;
        }
        continue;
      }
      if (keyProps.newlineAfterProp || containsNewline(key)) {
        onError(key ?? start[start.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
      }
    } else if (keyProps.found?.indent !== bm.indent) {
      onError(offset, "BAD_INDENT", startColMsg);
    }
    ctx.atKey = true;
    const keyStart = keyProps.end;
    const keyNode = key ? composeNode2(ctx, key, keyProps, onError) : composeEmptyNode2(ctx, keyStart, start, null, keyProps, onError);
    if (ctx.schema.compat)
      flowIndentCheck(bm.indent, key, onError);
    ctx.atKey = false;
    if (mapIncludes(ctx, map2.items, keyNode))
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
      const pair = new Pair(keyNode, valueNode);
      if (ctx.options.keepSourceTokens)
        pair.srcToken = collItem;
      map2.items.push(pair);
    } else {
      if (implicitKey)
        onError(keyNode.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values");
      if (valueProps.comment) {
        if (keyNode.comment)
          keyNode.comment += "\n" + valueProps.comment;
        else
          keyNode.comment = valueProps.comment;
      }
      const pair = new Pair(keyNode);
      if (ctx.options.keepSourceTokens)
        pair.srcToken = collItem;
      map2.items.push(pair);
    }
  }
  if (commentEnd && commentEnd < offset)
    onError(commentEnd, "IMPOSSIBLE", "Map comment with trailing content");
  map2.range = [bm.offset, offset, commentEnd ?? offset];
  return map2;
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
  for (const { start, value } of bs.items) {
    const props = resolveProps(start, {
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
    const node = value ? composeNode2(ctx, value, props, onError) : composeEmptyNode2(ctx, props.end, start, null, props, onError);
    if (ctx.schema.compat)
      flowIndentCheck(bs.indent, value, onError);
    offset = node.range[2];
    seq2.items.push(node);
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
    const { start, key, sep, value } = collItem;
    const props = resolveProps(start, {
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
        loop: for (const st of start) {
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
      const keyNode = key ? composeNode2(ctx, key, props, onError) : composeEmptyNode2(ctx, keyStart, start, null, props, onError);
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
      const pair = new Pair(keyNode, valueNode);
      if (ctx.options.keepSourceTokens)
        pair.srcToken = collItem;
      if (isMap2) {
        const map2 = coll;
        if (mapIncludes(ctx, map2.items, keyNode))
          onError(keyStart, "DUPLICATE_KEY", "Map keys must be unique");
        map2.items.push(pair);
      } else {
        const map2 = new YAMLMap(ctx.schema);
        map2.flow = true;
        map2.items.push(pair);
        const endRange = (valueNode ?? keyNode).range;
        map2.range = [keyNode.range[0], endRange[1], endRange[2]];
        coll.items.push(map2);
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
    const name = fcName[0].toUpperCase() + fcName.substring(1);
    const msg = atRoot ? `${name} must end with a ${expectedEnd}` : `${name} in block collection must be sufficiently indented and end with a ${expectedEnd}`;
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
  const node = isNode(res) ? res : new Scalar(res);
  node.range = coll.range;
  node.tag = tagName;
  if (tag?.format)
    node.format = tag.format;
  return node;
}

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/compose/resolve-block-scalar.js
function resolveBlockScalar(ctx, scalar, onError) {
  const start = scalar.offset;
  const header = parseBlockScalarHeader(scalar, ctx.options.strict, onError);
  if (!header)
    return { value: "", type: null, comment: "", range: [start, start, start] };
  const type = header.mode === ">" ? Scalar.BLOCK_FOLDED : Scalar.BLOCK_LITERAL;
  const lines = scalar.source ? splitLines(scalar.source) : [];
  let chompStart = lines.length;
  for (let i = lines.length - 1; i >= 0; --i) {
    const content = lines[i][1];
    if (content === "" || content === "\r")
      chompStart = i;
    else
      break;
  }
  if (chompStart === 0) {
    const value2 = header.chomp === "+" && lines.length > 0 ? "\n".repeat(Math.max(1, lines.length - 1)) : "";
    let end2 = start + header.length;
    if (scalar.source)
      end2 += scalar.source.length;
    return { value: value2, type, comment: header.comment, range: [start, end2, end2] };
  }
  let trimIndent = scalar.indent + header.indent;
  let offset = scalar.offset + header.length;
  let contentStart = 0;
  for (let i = 0; i < chompStart; ++i) {
    const [indent, content] = lines[i];
    if (content === "" || content === "\r") {
      if (header.indent === 0 && indent.length > trimIndent)
        trimIndent = indent.length;
    } else {
      if (indent.length < trimIndent) {
        const message = "Block scalars with more-indented leading empty lines must use an explicit indentation indicator";
        onError(offset + indent.length, "MISSING_CHAR", message);
      }
      if (header.indent === 0)
        trimIndent = indent.length;
      contentStart = i;
      if (trimIndent === 0 && !ctx.atRoot) {
        const message = "Block scalar values in collections must be indented";
        onError(offset, "BAD_INDENT", message);
      }
      break;
    }
    offset += indent.length + content.length + 1;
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
    let [indent, content] = lines[i];
    offset += indent.length + content.length + 1;
    const crlf = content[content.length - 1] === "\r";
    if (crlf)
      content = content.slice(0, -1);
    if (content && indent.length < trimIndent) {
      const src = header.indent ? "explicit indentation indicator" : "first line";
      const message = `Block scalar lines must not be less indented than their ${src}`;
      onError(offset - content.length - (crlf ? 2 : 1), "BAD_INDENT", message);
      indent = "";
    }
    if (type === Scalar.BLOCK_LITERAL) {
      value += sep + indent.slice(trimIndent) + content;
      sep = "\n";
    } else if (indent.length > trimIndent || content[0] === "	") {
      if (sep === " ")
        sep = "\n";
      else if (!prevMoreIndented && sep === "\n")
        sep = "\n\n";
      value += sep + indent.slice(trimIndent) + content;
      sep = "\n";
      prevMoreIndented = true;
    } else if (content === "") {
      if (sep === "\n")
        value += "\n";
      else
        sep = "\n";
    } else {
      value += sep + content;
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
  const end = start + header.length + scalar.source.length;
  return { value, type, comment: header.comment, range: [start, end, end] };
}
function parseBlockScalarHeader({ offset, props }, strict, onError) {
  if (props[0].type !== "block-scalar-header") {
    onError(props[0], "IMPOSSIBLE", "Block scalar header not found");
    return null;
  }
  const { source } = props[0];
  const mode = source[0];
  let indent = 0;
  let chomp = "";
  let error = -1;
  for (let i = 1; i < source.length; ++i) {
    const ch = source[i];
    if (!chomp && (ch === "-" || ch === "+"))
      chomp = ch;
    else {
      const n = Number(ch);
      if (!indent && n)
        indent = n;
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
  return { mode, indent, chomp, comment, length };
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
  const _onError = (rel, code, msg) => onError(offset + rel, code, msg);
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
  const re = resolveEnd(end, valueEnd, strict, onError);
  return {
    value,
    type: _type,
    comment: re.comment,
    range: [offset, valueEnd, re.offset]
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
  const ok = cc.length === length && /^[0-9a-fA-F]+$/.test(cc);
  const code = ok ? parseInt(cc, 16) : NaN;
  try {
    return String.fromCodePoint(code);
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
  let node;
  let isSrcToken = true;
  switch (token.type) {
    case "alias":
      node = composeAlias(ctx, token, onError);
      if (anchor || tag)
        onError(token, "ALIAS_PROPS", "An alias node must not specify any properties");
      break;
    case "scalar":
    case "single-quoted-scalar":
    case "double-quoted-scalar":
    case "block-scalar":
      node = composeScalar(ctx, token, tag, onError);
      if (anchor)
        node.anchor = anchor.source.substring(1);
      break;
    case "block-map":
    case "block-seq":
    case "flow-collection":
      try {
        node = composeCollection(CN, ctx, token, props, onError);
        if (anchor)
          node.anchor = anchor.source.substring(1);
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
  node ?? (node = composeEmptyNode(ctx, token.offset, void 0, null, props, onError));
  if (anchor && node.anchor === "")
    onError(anchor, "BAD_ALIAS", "Anchor cannot be an empty string");
  if (atKey && ctx.options.stringKeys && (!isScalar(node) || typeof node.value !== "string" || node.tag && node.tag !== "tag:yaml.org,2002:str")) {
    const msg = "With stringKeys, all keys must be strings";
    onError(tag ?? token, "NON_STRING_KEY", msg);
  }
  if (spaceBefore)
    node.spaceBefore = true;
  if (comment) {
    if (token.type === "scalar" && token.source === "")
      node.comment = comment;
    else
      node.commentBefore = comment;
  }
  if (ctx.options.keepSourceTokens && isSrcToken)
    node.srcToken = token;
  return node;
}
function composeEmptyNode(ctx, offset, before, pos, { spaceBefore, comment, anchor, tag, end }, onError) {
  const token = {
    type: "scalar",
    offset: emptyScalarPosition(offset, before, pos),
    indent: -1,
    source: ""
  };
  const node = composeScalar(ctx, token, tag, onError);
  if (anchor) {
    node.anchor = anchor.source.substring(1);
    if (node.anchor === "")
      onError(anchor, "BAD_ALIAS", "Anchor cannot be an empty string");
  }
  if (spaceBefore)
    node.spaceBefore = true;
  if (comment) {
    node.comment = comment;
    node.range[2] = end;
  }
  return node;
}
function composeAlias({ options }, { offset, source, end }, onError) {
  const alias = new Alias(source.substring(1));
  if (alias.source === "")
    onError(offset, "BAD_ALIAS", "Alias cannot be an empty string");
  if (alias.source.endsWith(":"))
    onError(offset + source.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", true);
  const valueEnd = offset + source.length;
  const re = resolveEnd(end, valueEnd, options.strict, onError);
  alias.range = [offset, valueEnd, re.offset];
  if (re.comment)
    alias.comment = re.comment;
  return alias;
}

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/compose/compose-doc.js
function composeDoc(options, directives, { offset, start, value, end }, onError) {
  const opts = Object.assign({ _directives: directives }, options);
  const doc = new Document(void 0, opts);
  const ctx = {
    atKey: false,
    atRoot: true,
    directives: doc.directives,
    options: doc.options,
    schema: doc.schema
  };
  const props = resolveProps(start, {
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
  doc.contents = value ? composeNode(ctx, value, props, onError) : composeEmptyNode(ctx, props.end, start, null, props, onError);
  const contentEnd = doc.contents.range[2];
  const re = resolveEnd(end, contentEnd, false, onError);
  if (re.comment)
    doc.comment = re.comment;
  doc.range = [offset, contentEnd, re.offset];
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
    this.onError = (source, code, message, warning) => {
      const pos = getErrorPos(source);
      if (warning)
        this.warnings.push(new YAMLWarning(pos, code, message));
      else
        this.errors.push(new YAMLParseError(pos, code, message));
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
visit2.itemAtPath = (cst, path) => {
  let item = cst;
  for (const [field, index] of path) {
    const tok = item?.[field];
    if (tok && "items" in tok) {
      item = tok.items[index];
    } else
      return void 0;
  }
  return item;
};
visit2.parentCollection = (cst, path) => {
  const parent = visit2.itemAtPath(cst, path.slice(0, -1));
  const field = path[path.length - 1][0];
  const coll = parent?.[field];
  if (coll && "items" in coll)
    return coll;
  throw new Error("Parent collection not found");
};
function _visit(path, item, visitor) {
  let ctrl = visitor(item, path);
  if (typeof ctrl === "symbol")
    return ctrl;
  for (const field of ["key", "value"]) {
    const token = item[field];
    if (token && "items" in token) {
      for (let i = 0; i < token.items.length; ++i) {
        const ci = _visit(Object.freeze(path.concat([[field, i]])), token.items[i], visitor);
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
        ctrl = ctrl(item, path);
    }
  }
  return typeof ctrl === "function" ? ctrl(item, path) : ctrl;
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
      let indent = 0;
      while (ch === " ")
        ch = this.buffer[++indent + offset];
      if (ch === "\r") {
        const next = this.buffer[indent + offset + 1];
        if (next === "\n" || !next && !this.atEnd)
          return offset + indent + 1;
      }
      return ch === "\n" || indent >= this.indentNext || !ch && !this.atEnd ? offset + indent : -1;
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
    let indent = -1;
    do {
      nl = yield* this.pushNewline();
      if (nl > 0) {
        sp = yield* this.pushSpaces(false);
        this.indentValue = indent = sp;
      } else {
        sp = 0;
      }
      sp += yield* this.pushSpaces(true);
    } while (nl + sp > 0);
    const line = this.getLine();
    if (line === null)
      return this.setNext("flow");
    if (indent !== -1 && indent < this.indentNext && line[0] !== "#" || indent === 0 && (line.startsWith("---") || line.startsWith("...")) && isEmpty(line[3])) {
      const atFlowEndMarker = indent === this.indentNext - 1 && this.flowLevel === 1 && (line[0] === "]" || line[0] === "}");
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
    let indent = 0;
    let ch;
    loop: for (let i2 = this.pos; ch = this.buffer[i2]; ++i2) {
      switch (ch) {
        case " ":
          indent += 1;
          break;
        case "\n":
          nl = i2;
          indent = 0;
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
    if (indent >= this.indentNext) {
      if (this.blockScalarIndent === -1)
        this.indentNext = indent;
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
        if (ch2 === "\n" && i2 >= this.pos && i2 + 1 + indent > lastChar)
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
      const start = this.lineStarts[low - 1];
      return { line: low, col: offset - start + 1 };
    };
  }
};

// node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/parse/parser.js
function includesToken(list, type) {
  for (let i = 0; i < list.length; ++i)
    if (list[i].type === type)
      return true;
  return false;
}
function findNonEmptyIndex(list) {
  for (let i = 0; i < list.length; ++i) {
    switch (list[i].type) {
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
      const start = getFirstKeyStartProps(prev);
      let sep;
      if (scalar.end) {
        sep = scalar.end;
        sep.push(this.sourceToken);
        delete scalar.end;
      } else
        sep = [this.sourceToken];
      const map2 = {
        type: "block-map",
        offset: scalar.offset,
        indent: scalar.indent,
        items: [{ start, key: scalar, sep }]
      };
      this.onKeyLine = true;
      this.stack[this.stack.length - 1] = map2;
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
  *blockMap(map2) {
    const it = map2.items[map2.items.length - 1];
    switch (this.type) {
      case "newline":
        this.onKeyLine = false;
        if (it.value) {
          const end = "end" in it.value ? it.value.end : void 0;
          const last = Array.isArray(end) ? end[end.length - 1] : void 0;
          if (last?.type === "comment")
            end?.push(this.sourceToken);
          else
            map2.items.push({ start: [this.sourceToken] });
        } else if (it.sep) {
          it.sep.push(this.sourceToken);
        } else {
          it.start.push(this.sourceToken);
        }
        return;
      case "space":
      case "comment":
        if (it.value) {
          map2.items.push({ start: [this.sourceToken] });
        } else if (it.sep) {
          it.sep.push(this.sourceToken);
        } else {
          if (this.atIndentedComment(it.start, map2.indent)) {
            const prev = map2.items[map2.items.length - 2];
            const end = prev?.value?.end;
            if (Array.isArray(end)) {
              arrayPushArray(end, it.start);
              end.push(this.sourceToken);
              map2.items.pop();
              return;
            }
          }
          it.start.push(this.sourceToken);
        }
        return;
    }
    if (this.indent >= map2.indent) {
      const atMapIndent = !this.onKeyLine && this.indent === map2.indent;
      const atNextItem = atMapIndent && (it.sep || it.explicitKey) && this.type !== "seq-item-ind";
      let start = [];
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
              if (st.indent > map2.indent)
                nl.length = 0;
              break;
            default:
              nl.length = 0;
          }
        }
        if (nl.length >= 2)
          start = it.sep.splice(nl[1]);
      }
      switch (this.type) {
        case "anchor":
        case "tag":
          if (atNextItem || it.value) {
            start.push(this.sourceToken);
            map2.items.push({ start });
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
            start.push(this.sourceToken);
            map2.items.push({ start, explicitKey: true });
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
                const start2 = getFirstKeyStartProps(it.start);
                this.stack.push({
                  type: "block-map",
                  offset: this.offset,
                  indent: this.indent,
                  items: [{ start: start2, key: null, sep: [this.sourceToken] }]
                });
              }
            } else if (it.value) {
              map2.items.push({ start: [], key: null, sep: [this.sourceToken] });
            } else if (includesToken(it.sep, "map-value-ind")) {
              this.stack.push({
                type: "block-map",
                offset: this.offset,
                indent: this.indent,
                items: [{ start, key: null, sep: [this.sourceToken] }]
              });
            } else if (isFlowToken(it.key) && !includesToken(it.sep, "newline")) {
              const start2 = getFirstKeyStartProps(it.start);
              const key = it.key;
              const sep = it.sep;
              sep.push(this.sourceToken);
              delete it.key;
              delete it.sep;
              this.stack.push({
                type: "block-map",
                offset: this.offset,
                indent: this.indent,
                items: [{ start: start2, key, sep }]
              });
            } else if (start.length > 0) {
              it.sep = it.sep.concat(start, this.sourceToken);
            } else {
              it.sep.push(this.sourceToken);
            }
          } else {
            if (!it.sep) {
              Object.assign(it, { key: null, sep: [this.sourceToken] });
            } else if (it.value || atNextItem) {
              map2.items.push({ start, key: null, sep: [this.sourceToken] });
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
            map2.items.push({ start, key: fs, sep: [] });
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
          const bv = this.startBlockValue(map2);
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
              map2.items.push({ start });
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
        const start = getFirstKeyStartProps(prev);
        fixFlowSeqItems(fc);
        const sep = fc.end.splice(1, fc.end.length);
        sep.push(this.sourceToken);
        const map2 = {
          type: "block-map",
          offset: fc.offset,
          indent: fc.indent,
          items: [{ start, key: fc, sep }]
        };
        this.onKeyLine = true;
        this.stack[this.stack.length - 1] = map2;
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
        const start = getFirstKeyStartProps(prev);
        start.push(this.sourceToken);
        return {
          type: "block-map",
          offset: this.offset,
          indent: this.indent,
          items: [{ start, explicitKey: true }]
        };
      }
      case "map-value-ind": {
        this.onKeyLine = true;
        const prev = getPrevProps(parent);
        const start = getFirstKeyStartProps(prev);
        return {
          type: "block-map",
          offset: this.offset,
          indent: this.indent,
          items: [{ start, key: null, sep: [this.sourceToken] }]
        };
      }
    }
    return null;
  }
  atIndentedComment(start, indent) {
    if (this.type !== "comment")
      return false;
    if (this.indent <= indent)
      return false;
    return start.every((st) => st.type === "newline" || st.type === "space");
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
    doc.basics.summary.forEach((text, bi) => {
      if (typeof text === "string" && text.length > 0) {
        entries.push({
          pointer: makeBasicsSummaryPointer(bi),
          text,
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
      summary.forEach((text, bi) => {
        if (typeof text === "string" && text.length > 0) {
          entries.push({
            pointer: makeBulletPointer(si, ii, bi),
            text,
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
  return summary.map((text, rawBulletIndex) => ({
    text,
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
  const summaryItems = Array.isArray(doc.basics.summary) ? doc.basics.summary.map((text, idx) => ({
    text,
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
  return blocks.map((el, index) => ({
    index,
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
  color,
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
    color,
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
function formatDateRange(start, end, lang) {
  const s = formatDate(start, lang);
  if (!s) return "";
  if (!end) {
    return `${s} \u2013 ${isChineseLang(lang) ? "\u81F3\u4ECA" : "Present"}`;
  }
  const e = formatDate(end, lang);
  if (!e || e === s) return s;
  return `${s} \u2013 ${e}`;
}

// src/resume/inline-md.ts
function escapeHtml(text) {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}
function isSafeHref(rawUrl) {
  const trimmed = rawUrl.trim();
  return /^(?:https?:\/\/|mailto:)/i.test(trimmed);
}
function renderInlineMd(text) {
  let out = escapeHtml(text);
  const codeTokens = [];
  out = out.replace(/`([^`\n]+)`/g, (_, code) => {
    const idx = codeTokens.length;
    codeTokens.push(`<code>${code}</code>`);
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
function inlineMdProps(text) {
  return { dangerouslySetInnerHTML: { __html: renderInlineMd(text) } };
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
    for (const link of header.contactLinks) {
      pushUnique(link.label, link.url);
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
  return `<!doctype html>
<html lang="${escapeHtml(model.lang)}">
<head>
  <meta charset="utf-8" />
  <title>${title}</title>
  <style>
    @page { size: A4 portrait; margin: ${pageMarginMm}mm; }
    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      padding: 0;
      background: #ffffff;
      color: ${template.colors.body};
      font-family: ${model.fontFamily};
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
  <main class="paper">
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
  </main>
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
  return /\/applications\/[^/]+\/resume\.ya?ml$/i.test(pathOrAddress.replaceAll("\\", "/"));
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
function extractExperienceTitle(markdown, fallbackId) {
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
  return `${fallbackId}.md`;
}
function normalizeWhitespace(text) {
  return text.replace(/\s+/g, " ").trim();
}
function triggerIsolatedPrint(html) {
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
    win.document.write(html);
    win.document.close();
    win.focus();
    win.print();
    setTimeout(() => iframe.remove(), 1500);
    return true;
  } catch {
    return false;
  }
}
function downloadHtmlFile(html, filename) {
  if (typeof document === "undefined") return;
  const blob = new Blob([html], { type: "text/html;charset=utf-8" });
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
  adapter
}) {
  const isArchived = (0, import_react3.useMemo)(() => isArchivedResumePath(resumeRelPath), [resumeRelPath]);
  const evidenceRelPath = (0, import_react3.useMemo)(() => deriveEvidenceRelPath(resumeRelPath), [resumeRelPath]);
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
      setCopyNotice("\u5DF2\u590D\u5236\u5F15\u7528\uFF0C\u7C98\u8D34\u56DE AI \u5BF9\u8BDD\u5373\u53EF");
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
      const path = `career/experiences/${id}.md`;
      let version = 0;
      const refresh = async () => {
        const request = ++version;
        const text = await adapter.readText(path).catch(() => null);
        if (!cancelled && request === version) {
          setExpCache((prev) => ({ ...prev, [id]: text }));
        }
      };
      void refresh();
      return isArchived ? void 0 : adapter.watchPath(path, refresh);
    });
    return () => {
      cancelled = true;
      for (const dispose of disposers) dispose?.();
    };
  }, [adapter, evidenceState, isArchived]);
  const { pointerStatus, driftedPointers } = (0, import_react3.useMemo)(() => {
    const map2 = /* @__PURE__ */ new Map();
    const drifted = /* @__PURE__ */ new Map();
    if (evidenceState.status !== "valid" || !evidenceState.file) {
      return { pointerStatus: map2, driftedPointers: drifted };
    }
    for (const bullet of bullets) map2.set(bullet.pointer, "needs_review");
    for (const claim of evidenceState.file.claims) {
      if (!claim.pointer || !map2.has(claim.pointer)) continue;
      const sources = Array.isArray(claim.sources) ? claim.sources : [];
      if (!claim.verified || sources.length === 0 || sources.some((s) => !(s.quote ?? "").trim())) {
        map2.set(claim.pointer, "needs_review");
        continue;
      }
      if (!isArchived) {
        let driftReason = null;
        for (const src of sources) {
          if (!(src.id in expCache)) {
            driftReason = "\u6B63\u5728\u8BFB\u53D6\u7ECF\u5386\u539F\u6587\u2026";
            break;
          }
          const expText = expCache[src.id];
          const expLabel = extractExperienceTitle(expText, src.id);
          if (expText === null) {
            driftReason = `\u7ECF\u5386\u6E90\u6587\u4EF6\u300C${expLabel}\u300D\u5DF2\u7F3A\u5931\uFF0C\u8BF7\u91CD\u65B0\u6838\u9A8C\u3002`;
            break;
          }
          if (!normalizeWhitespace(expText).includes(normalizeWhitespace(src.quote))) {
            driftReason = `\u539F\u7ECF\u5386\u6458\u5F55\u5DF2\u53D8\u5316\uFF08${expLabel}\uFF09\uFF0C\u8BF7\u91CD\u65B0\u6838\u9A8C\u3002`;
            break;
          }
        }
        if (driftReason) {
          map2.set(claim.pointer, "needs_review");
          drifted.set(claim.pointer, driftReason);
          continue;
        }
      }
      map2.set(claim.pointer, "verified");
    }
    return { pointerStatus: map2, driftedPointers: drifted };
  }, [bullets, evidenceState, expCache, isArchived]);
  const selectedClaim = (0, import_react3.useMemo)(() => {
    if (!activePointer || evidenceState.status !== "valid" || !evidenceState.file) return null;
    return evidenceState.file.claims.find((c) => c.pointer === activePointer) ?? null;
  }, [activePointer, evidenceState]);
  if (!rawBytes) {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "dsh-career-root dsh-career-muted", children: "\u7B49\u5F85\u8BFB\u53D6\u7B80\u5386 YAML \u5B57\u8282\u2026" });
  }
  if (!parsed || !parsed.ok || !model) {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-career-root dsh-career-error-panel", "data-testid": "resume-parse-error", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "dsh-career-error-title", children: "\u7B80\u5386 YAML \u89E3\u6790\u6216\u6821\u9A8C\u5931\u8D25\uFF08\u5DF2\u9690\u85CF\u65E7\u9884\u89C8\uFF09" }),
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
  const handlePrint = () => {
    const html = buildStandalonePrintHtml(model, layoutOptions);
    const ok = triggerIsolatedPrint(html);
    setPrintNotice(ok ? "\u5DF2\u8C03\u8D77\u9694\u79BB\u6253\u5370\u89C6\u56FE\uFF08\u4E0D\u542B\u5BBF\u4E3B\u754C\u9762\u4E0E\u8BC1\u636E\u6807\u8BB0\uFF09\u3002" : "\u65E0\u6CD5\u8C03\u8D77\u6253\u5370\uFF0C\u8BF7\u4F7F\u7528\u201C\u5BFC\u51FA HTML\u201D\u3002");
  };
  const handleExportHtml = () => {
    const html = buildStandalonePrintHtml(model, layoutOptions);
    const safeName = (model.documentTitle || model.header.name || "resume").replace(/[^\p{L}\p{N}_-]+/gu, "-");
    downloadHtmlFile(html, `${safeName}.print.html`);
    setPrintNotice("\u5DF2\u5BFC\u51FA\u81EA\u5305\u542B\u6253\u5370 HTML\uFF0C\u53EF\u5728\u7CFB\u7EDF\u6D4F\u89C8\u5668\u6253\u5F00\u540E\u6253\u5370\u4E3A PDF\u3002");
  };
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-career-root", "data-testid": "resume-preview", children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-career-toolbar", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-career-toolbar-left", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "dsh-career-title", children: model.documentTitle || model.header.name }),
        isArchived && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "dsh-career-badge-archived", children: "\u5F52\u6863\u5FEB\u7167\uFF08\u51BB\u7ED3\u8BC1\u636E\uFF09" }),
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
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "dsh-career-meta", role: "status", children: copyNotice || "\u60AC\u505C\u8981\u70B9\u53EF\u590D\u5236\u5F15\u7528\u6216\u67E5\u770B\u51FA\u5904" }),
        evidenceState.status === "stale" && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "dsh-career-reminder", "data-testid": "evidence-stale-banner", children: "\u8BC1\u636E\u6458\u8981\u5DF2\u8FC7\u671F\uFF0C\u5DF2\u9690\u85CF\u65E7\u6620\u5C04" })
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
      "\u526A\u8D34\u677F\u4E0D\u53EF\u7528\uFF0C\u8BF7\u624B\u52A8\u590D\u5236\u4E0B\u65B9\u5F15\u7528\uFF0C\u7C98\u8D34\u56DE AI \u5BF9\u8BDD\u3002",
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
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("blockquote", { children: src.quote ? `\u201C${src.quote}\u201D` : "\uFF08\u6458\u5F55\u4E3A\u7A7A\uFF09" })
        ] }, i)),
        driftMessage && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-career-reminder", "data-testid": "evidence-drift-warning", children: [
          "\u5F85\u590D\u6838\uFF1A",
          driftMessage
        ] }),
        !selectedClaim.verified && selectedClaim.issue && !driftMessage && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-career-reminder", children: [
          "\u5F85\u6838\u5BF9\uFF1A",
          selectedClaim.issue
        ] })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "dsh-career-meta", children: evidenceState.status === "stale" ? "\u8BC1\u636E\u6458\u8981\u4E0E\u5F53\u524D\u6B63\u6587\u4E0D\u7B26\uFF0C\u8BF7\u91CD\u65B0\u8FD0\u884C\u6821\u9A8C\u66F4\u65B0\u3002" : "\u8BE5\u8981\u70B9\u5C1A\u672A\u5173\u8054\u552F\u4E00\u6765\u6E90\u3002" })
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

// src/core/application-types.ts
function parseOutcomeSummary(appId, outcomeText, flags) {
  const field = (name) => {
    const m = outcomeText.match(new RegExp(`^- ${name}:\\s*(.+)$`, "m"));
    return m ? m[1].trim() : "";
  };
  const logLines = outcomeText.split(/\r?\n/).filter((line) => /^- \[[^\]]+\]\s+/.test(line.trim()));
  const latestNote = logLines.length > 0 ? logLines[logLines.length - 1].replace(/^- /, "").trim() : "";
  return {
    application_id: appId,
    applied_at: field("applied_at"),
    recorded_at: field("recorded_at"),
    material_source: field("material_source") || "\u65E0\u7B80\u5386\u5FEB\u7167",
    has_resume: flags.has_resume,
    has_evidence: flags.has_evidence,
    has_pdf: flags.has_pdf,
    resume_rel_path: `career/applications/${appId}/resume.yml`,
    outcome_rel_path: `career/applications/${appId}/outcome.md`,
    latest_note: latestNote
  };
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
    async listApplications(jobKey) {
      if (!ctx.remote.workspaceFiles.list) return [];
      const listing = await ctx.remote.workspaceFiles.list(sessionId, "career/applications");
      if (!listing.ok) return [];
      const dirs = listing.value.entries.filter(
        (e) => e.type === "directory" && !e.name.startsWith(".tmp-")
      );
      const items = [];
      for (const dir of dirs) {
        const outcomeText = await readText(`career/applications/${dir.name}/outcome.md`);
        if (!outcomeText || !outcomeText.includes(`- job_key: ${jobKey}`)) continue;
        const childList = await ctx.remote.workspaceFiles.list(
          sessionId,
          `career/applications/${dir.name}`
        );
        const names = new Set(childList.ok ? childList.value.entries.map((e) => e.name) : []);
        items.push(
          parseOutcomeSummary(dir.name, outcomeText, {
            has_resume: names.has("resume.yml"),
            has_evidence: names.has("evidence.json"),
            has_pdf: names.has("resume.pdf")
          })
        );
      }
      items.sort((a, b) => b.application_id.localeCompare(a.application_id));
      return items;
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
          message: "\u5F53\u524D\u5BBF\u4E3B\u672A\u63D0\u4F9B\u4F1A\u8BDD\u53D1\u9001\u63A5\u53E3\uFF0C\u8BF7\u5C06\u6307\u4EE4\u7C98\u8D34\u5230\u5BF9\u8BDD\u4E2D\u3002",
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
        message: "\u5DF2\u4EA4\u7ED9\u5F53\u524D\u5BF9\u8BDD\u5904\u7406\u3002",
        prompt
      };
    }
  };
}

// src/dsh/client/CareerMainPage.tsx
var import_react4 = require("react");

// src/ui/MarkdownReader.tsx
var import_jsx_runtime5 = require("react/jsx-runtime");
function stripFrontmatter(markdown) {
  const match = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!match) return { frontmatter: null, body: markdown };
  return { frontmatter: match[1], body: markdown.slice(match[0].length) };
}
function extractMarkdownTitle(markdown, fallback) {
  const { frontmatter, body } = stripFrontmatter(markdown);
  if (frontmatter) {
    const titleMatch = frontmatter.match(/^\s*title\s*:\s*(.+?)\s*$/m);
    if (titleMatch) {
      let title = titleMatch[1].trim();
      if (title.startsWith('"') && title.endsWith('"') || title.startsWith("'") && title.endsWith("'")) {
        title = title.slice(1, -1).trim();
      }
      if (title) return title;
    }
  }
  const headingMatch = body.match(/^\s*#\s+(.+?)\s*$/m);
  if (headingMatch?.[1]) {
    return headingMatch[1].trim();
  }
  return fallback;
}
function autoLinkBareUrls(line) {
  const protectedTokens = [];
  let out = line.replace(/`[^`\n]+`|\[[^\]]+\]\([^)\s]+\)/g, (token) => {
    const idx = protectedTokens.length;
    protectedTokens.push(token);
    return `\0PROT${idx}\0`;
  });
  out = out.replace(/https?:\/\/[^\s<>)\]]+/g, (rawUrl) => {
    const trimmed = rawUrl.replace(/[.,;:!?，。；：！？]+$/, "");
    const trailing = rawUrl.slice(trimmed.length);
    return `[${trimmed}](${trimmed})${trailing}`;
  });
  return out.replace(/\u0000PROT(\d+)\u0000/g, (_, idx) => protectedTokens[Number(idx)] ?? "");
}
function parseBlocks(markdown) {
  const { body } = stripFrontmatter(markdown);
  const lines = body.replace(/\r\n/g, "\n").split("\n");
  const blocks = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();
    if (!trimmed) {
      i += 1;
      continue;
    }
    const fence = trimmed.match(/^```([\w-]*)\s*$/);
    if (fence) {
      const lang = fence[1] ?? "";
      const codeLines = [];
      i += 1;
      while (i < lines.length && !/^```\s*$/.test(lines[i].trim())) {
        codeLines.push(lines[i]);
        i += 1;
      }
      if (i < lines.length) i += 1;
      blocks.push({ kind: "code", lang, code: codeLines.join("\n") });
      continue;
    }
    const heading = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (heading) {
      blocks.push({
        kind: "heading",
        level: heading[1].length,
        text: heading[2].trim()
      });
      i += 1;
      continue;
    }
    if (/^(?:-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      blocks.push({ kind: "hr" });
      i += 1;
      continue;
    }
    if (trimmed.startsWith(">")) {
      const quoteLines = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ""));
        i += 1;
      }
      blocks.push({ kind: "blockquote", lines: quoteLines });
      continue;
    }
    if (/^[-*+]\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^[-*+]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*+]\s+/, ""));
        i += 1;
      }
      blocks.push({ kind: "ul", items });
      continue;
    }
    if (/^\d+\.\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i += 1;
      }
      blocks.push({ kind: "ol", items });
      continue;
    }
    const paraLines = [];
    while (i < lines.length) {
      const cur = lines[i].trim();
      if (!cur || /^```/.test(cur) || /^#{1,4}\s+/.test(cur) || /^(?:-{3,}|\*{3,}|_{3,})$/.test(cur) || cur.startsWith(">") || /^[-*+]\s+/.test(cur) || /^\d+\.\s+/.test(cur)) {
        break;
      }
      paraLines.push(cur);
      i += 1;
    }
    blocks.push({ kind: "paragraph", text: paraLines.join(" ") });
  }
  return blocks;
}
function MarkdownReader({ content }) {
  const blocks = parseBlocks(content);
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("article", { className: "cc-md-reader", children: blocks.map((block, idx) => {
    switch (block.kind) {
      case "heading": {
        const props = inlineMdProps(autoLinkBareUrls(block.text));
        if (block.level === 1) return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h1", { ...props }, idx);
        if (block.level === 2) return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h2", { ...props }, idx);
        if (block.level === 3) return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h3", { ...props }, idx);
        return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h4", { ...props }, idx);
      }
      case "ul":
        return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("ul", { children: block.items.map((item, j) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("li", { ...inlineMdProps(autoLinkBareUrls(item)) }, j)) }, idx);
      case "ol":
        return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("ol", { children: block.items.map((item, j) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("li", { ...inlineMdProps(autoLinkBareUrls(item)) }, j)) }, idx);
      case "blockquote":
        return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("blockquote", { children: block.lines.map((line, j) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { ...inlineMdProps(autoLinkBareUrls(line)) }, j)) }, idx);
      case "code":
        return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("pre", { children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("code", { children: block.code }) }, idx);
      case "hr":
        return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("hr", {}, idx);
      case "paragraph":
        return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { ...inlineMdProps(autoLinkBareUrls(block.text)) }, idx);
    }
  }) });
}

// src/dsh/client/CareerMainPage.tsx
var import_jsx_runtime6 = require("react/jsx-runtime");
var CAREER_PANEL_ID = "career-compass";
function CareerNavIcon({ size = 16 }) {
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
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
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("circle", { cx: "12", cy: "12", r: "9" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("polygon", { points: "16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" })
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
function extractYamlDocumentTitle(rawYaml) {
  try {
    const parsed = parse(rawYaml);
    const title = parsed?.document?.title;
    return typeof title === "string" ? title.trim() : "";
  } catch {
    return "";
  }
}
function matchArchivedJob(appDirName, jobsByKey) {
  const withoutDate = appDirName.replace(/^\d{8}-/, "");
  const direct = jobsByKey.get(withoutDate) ?? jobsByKey.get(appDirName);
  if (direct) return direct;
  const withoutSuffix = withoutDate.replace(/-\d+$/, "");
  const suffixMatch = jobsByKey.get(withoutSuffix);
  if (suffixMatch) return suffixMatch;
  for (const [jobKey, job] of jobsByKey) {
    if (withoutDate === jobKey || withoutDate.startsWith(`${jobKey}-`) || appDirName.endsWith(`-${jobKey}`)) {
      return job;
    }
  }
  return null;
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
  const workspacesService = (0, import_react4.useMemo)(() => getWorkspacesService(ctx), [ctx]);
  const uiWorkspace = (0, import_react4.useMemo)(() => getUiWorkspaceService(ctx), [ctx]);
  const [snapshot, setSnapshot] = (0, import_react4.useState)(
    () => workspacesService ? workspacesService.list.getSnapshot() : EMPTY_SNAPSHOT
  );
  (0, import_react4.useEffect)(() => {
    if (!workspacesService) return;
    setSnapshot(workspacesService.list.getSnapshot());
    return workspacesService.list.subscribe(() => {
      setSnapshot(workspacesService.list.getSnapshot());
    });
  }, [workspacesService]);
  const sortedWorkspaces = (0, import_react4.useMemo)(
    () => sortWorkspacesByRecent(snapshot.items),
    [snapshot.items]
  );
  const archivedSet = (0, import_react4.useMemo)(
    () => new Set(snapshot.archivedSessionIds),
    [snapshot.archivedSessionIds]
  );
  const [selectedWorkspaceId, setSelectedWorkspaceId] = (0, import_react4.useState)("");
  const userPickedWorkspaceRef = (0, import_react4.useRef)(false);
  const probedCareerRef = (0, import_react4.useRef)(false);
  const workspaceIdsKey = (0, import_react4.useMemo)(
    () => sortedWorkspaces.map((ws) => `${ws.workspaceId}:${ws.sessionIds.join(",")}`).join("|"),
    [sortedWorkspaces]
  );
  const archivedIdsKey = (0, import_react4.useMemo)(
    () => snapshot.archivedSessionIds.join(","),
    [snapshot.archivedSessionIds]
  );
  (0, import_react4.useEffect)(() => {
    if (sortedWorkspaces.length === 0) {
      if (selectedWorkspaceId) setSelectedWorkspaceId("");
      return;
    }
    const stillExists = sortedWorkspaces.some((ws) => ws.workspaceId === selectedWorkspaceId);
    if (!selectedWorkspaceId || !stillExists) {
      setSelectedWorkspaceId(sortedWorkspaces[0].workspaceId);
    }
  }, [selectedWorkspaceId, sortedWorkspaces]);
  (0, import_react4.useEffect)(() => {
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
  const activeWorkspace = (0, import_react4.useMemo)(
    () => sortedWorkspaces.find((ws) => ws.workspaceId === selectedWorkspaceId) ?? sortedWorkspaces[0] ?? null,
    [selectedWorkspaceId, sortedWorkspaces]
  );
  const [connectedSessionId, setConnectedSessionId] = (0, import_react4.useState)(null);
  const [connecting, setConnecting] = (0, import_react4.useState)(false);
  const [connectError, setConnectError] = (0, import_react4.useState)(null);
  const directSessionId = activeWorkspace ? pickSessionId(activeWorkspace, archivedSet) : void 0;
  const activeSessionId = directSessionId ?? connectedSessionId;
  (0, import_react4.useEffect)(() => {
    setConnectedSessionId(null);
    setConnectError(null);
    if (!activeWorkspace || directSessionId) {
      setConnecting(false);
      return;
    }
    if (!uiWorkspace?.connectWorkspace) {
      setConnecting(false);
      setConnectError("\u5F53\u524D\u5DE5\u4F5C\u533A\u6682\u65E0\u4F1A\u8BDD\uFF0C\u4E14\u5BBF\u4E3B\u672A\u63D0\u4F9B\u81EA\u52A8\u8FDE\u63A5\u63A5\u53E3\u3002\u8BF7\u5148\u5728\u8BE5\u5DE5\u4F5C\u533A\u6253\u5F00\u4EFB\u610F\u4F1A\u8BDD\u3002");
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
  const [tab, setTab] = (0, import_react4.useState)("jobs");
  const [resumeItems, setResumeItems] = (0, import_react4.useState)([]);
  const [selectedResume, setSelectedResume] = (0, import_react4.useState)("");
  const [resumeBytes, setResumeBytes] = (0, import_react4.useState)(null);
  const [modalDoc, setModalDoc] = (0, import_react4.useState)(null);
  const baseAdapter = (0, import_react4.useMemo)(
    () => activeSessionId ? createDshCareerAdapter(ctx, activeSessionId) : null,
    [activeSessionId, ctx]
  );
  const openDocument = (0, import_react4.useCallback)(
    async (relPath) => {
      if (/\.ya?ml$/i.test(relPath)) {
        setSelectedResume(relPath);
        setTab("resume");
        return;
      }
      if (!baseAdapter) return;
      const fallbackName = relPath.split(/[\\/]/).pop() ?? relPath;
      const content = await baseAdapter.readText(relPath) ?? `\u672A\u80FD\u6253\u5F00\u6587\u4EF6\uFF1A${fallbackName}`;
      const title = extractMarkdownTitle(content, fallbackName);
      setModalDoc({ relPath, title, content });
    },
    [baseAdapter]
  );
  const adapter = (0, import_react4.useMemo)(() => {
    if (!baseAdapter) return null;
    return {
      ...baseAdapter,
      openDocument: (relPath) => {
        void openDocument(relPath);
      }
    };
  }, [baseAdapter, openDocument]);
  (0, import_react4.useEffect)(() => {
    if (!modalDoc) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setModalDoc(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalDoc]);
  const loadResumeList = (0, import_react4.useCallback)(async () => {
    if (!adapter || !activeSessionId || !ctx.remote.workspaceFiles.list) {
      setResumeItems([]);
      return;
    }
    const listFn = ctx.remote.workspaceFiles.list;
    const jobsByKey = /* @__PURE__ */ new Map();
    try {
      const jobsCsv = await adapter.readText("career/jobs/jobs.csv");
      if (jobsCsv) {
        for (const row of parseCsvObjects(jobsCsv)) {
          const job = jobFromCsvRow(row);
          if (job.job_key) jobsByKey.set(job.job_key, job);
        }
      }
    } catch {
    }
    const found = [];
    try {
      const resListing = await listFn(activeSessionId, "career/resumes");
      if (resListing.ok) {
        for (const entry of resListing.value.entries) {
          if (entry.type !== "file" || !/\.resume\.ya?ml$/i.test(entry.name)) continue;
          const relPath = `career/resumes/${entry.name}`;
          const stem = entry.name.replace(/\.resume\.ya?ml$/i, "");
          const matchedJob = jobsByKey.get(stem) ?? null;
          let label = matchedJob ? [matchedJob.company, matchedJob.role].filter(Boolean).join(" \xB7 ") : "";
          let usedDocTitle = false;
          if (!label) {
            const raw = await adapter.readText(relPath);
            if (raw) {
              const title = extractYamlDocumentTitle(raw);
              if (title) {
                label = title;
                usedDocTitle = true;
              }
            }
          }
          if (!label) label = stem;
          const sublabel = matchedJob ? [matchedJob.batch, matchedJob.location].filter(Boolean).join(" \xB7 ") || "\u7B80\u5386\u8349\u7A3F" : usedDocTitle ? stem : "\u7B80\u5386\u8349\u7A3F";
          found.push({ path: relPath, kind: "draft", label, sublabel });
        }
      }
    } catch {
    }
    try {
      const appsListing = await listFn(activeSessionId, "career/applications");
      if (appsListing.ok) {
        for (const dir of appsListing.value.entries) {
          if (dir.type !== "directory" || dir.name.startsWith(".tmp-")) continue;
          const childListing = await listFn(activeSessionId, `career/applications/${dir.name}`);
          if (!childListing.ok) continue;
          for (const name of ["resume.yml", "resume.yaml"]) {
            if (!childListing.value.entries.some((e) => e.type === "file" && e.name === name)) continue;
            const relPath = `career/applications/${dir.name}/${name}`;
            const matchedJob = matchArchivedJob(dir.name, jobsByKey);
            let label = matchedJob ? [matchedJob.company, matchedJob.role].filter(Boolean).join(" \xB7 ") : "";
            if (!label) {
              const raw = await adapter.readText(relPath);
              if (raw) {
                const title = extractYamlDocumentTitle(raw);
                if (title) label = title;
              }
            }
            if (!label) label = dir.name;
            found.push({ path: relPath, kind: "archived", label, sublabel: dir.name });
          }
        }
      }
    } catch {
    }
    found.sort((a, b) => {
      if (a.kind !== b.kind) return a.kind === "draft" ? -1 : 1;
      return a.path.localeCompare(b.path);
    });
    setResumeItems(found);
    setSelectedResume((prev) => prev && found.some((i) => i.path === prev) ? prev : found[0]?.path ?? "");
  }, [activeSessionId, adapter, ctx]);
  (0, import_react4.useEffect)(() => {
    void loadResumeList();
    if (!adapter) return;
    return adapter.watchPath("career/jobs/jobs.csv", () => {
      void loadResumeList();
    });
  }, [adapter, loadResumeList]);
  (0, import_react4.useEffect)(() => {
    if (!adapter || !selectedResume) {
      setResumeBytes(null);
      return;
    }
    let cancelled = false;
    const loadBytes = async () => {
      const bytes = await adapter.readBytes(selectedResume);
      if (!cancelled) setResumeBytes(bytes);
    };
    void loadBytes();
    const dispose = adapter.watchPath(selectedResume, () => {
      void loadBytes();
    });
    return () => {
      cancelled = true;
      dispose();
    };
  }, [adapter, selectedResume]);
  const draftItems = (0, import_react4.useMemo)(() => resumeItems.filter((i) => i.kind === "draft"), [resumeItems]);
  const archivedItems = (0, import_react4.useMemo)(() => resumeItems.filter((i) => i.kind === "archived"), [resumeItems]);
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "cc-dsh-main-shell", "data-testid": "career-main-page", children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("header", { className: "cc-web-header", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "cc-web-brand", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { children: "Career Compass" }),
        sortedWorkspaces.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          "select",
          {
            "aria-label": "\u9009\u62E9\u5DE5\u4F5C\u533A",
            "data-testid": "career-workspace-select",
            className: "dsh-career-select",
            value: activeWorkspace?.workspaceId ?? "",
            onChange: (e) => {
              userPickedWorkspaceRef.current = true;
              setSelectedWorkspaceId(e.target.value);
              setSelectedResume("");
            },
            children: sortedWorkspaces.map((ws) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: ws.workspaceId, children: workspaceDisplayName(ws) }, ws.workspaceId))
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "cc-web-tabs", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          "button",
          {
            type: "button",
            className: `dsh-career-btn ${tab === "jobs" ? "dsh-career-btn-primary" : ""}`,
            onClick: () => setTab("jobs"),
            children: "\u5C97\u4F4D\u770B\u677F"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          "button",
          {
            type: "button",
            className: `dsh-career-btn ${tab === "resume" ? "dsh-career-btn-primary" : ""}`,
            onClick: () => setTab("resume"),
            children: "\u7B80\u5386\u9884\u89C8"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("main", { className: "cc-web-main", children: !activeWorkspace ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "dsh-career-root dsh-career-empty", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "dsh-career-empty-title", children: "\u6682\u65E0\u5DF2\u8FDE\u63A5\u5DE5\u4F5C\u533A" }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "dsh-career-empty-sub", children: "\u5728\u5DE6\u4FA7\u5148\u6253\u5F00\u6216\u521B\u5EFA\u4E00\u4E2A\u5305\u542B\u6C42\u804C\u8BB0\u5F55\u7684\u5DE5\u4F5C\u533A\uFF0C\u5373\u53EF\u76F4\u63A5\u5728\u8FD9\u91CC\u7BA1\u7406\u5C97\u4F4D\u4E0E\u9884\u89C8\u7B80\u5386\u3002" })
    ] }) : connecting ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "dsh-career-root dsh-career-muted", children: "\u6B63\u5728\u8FDE\u63A5\u5DE5\u4F5C\u533A\u2026" }) : !adapter ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "dsh-career-root dsh-career-empty", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "dsh-career-empty-title", children: "\u65E0\u6CD5\u8BFB\u53D6\u5F53\u524D\u5DE5\u4F5C\u533A" }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "dsh-career-empty-sub", children: connectError ?? "\u8BF7\u5148\u5728\u8BE5\u5DE5\u4F5C\u533A\u6253\u5F00\u4EFB\u610F\u4F1A\u8BDD\u3002" })
    ] }) : tab === "jobs" ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(JobsBoard, { adapter }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "cc-web-resume-layout", children: [
      resumeItems.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "cc-resume-mobile-bar", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
          "select",
          {
            "aria-label": "\u9009\u62E9\u7B80\u5386\u6587\u4EF6",
            className: "dsh-career-select",
            value: selectedResume,
            onChange: (e) => setSelectedResume(e.target.value),
            children: [
              draftItems.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("optgroup", { label: "\u7B80\u5386\u8349\u7A3F", children: draftItems.map((item) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: item.path, children: item.label }, item.path)) }),
              archivedItems.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("optgroup", { label: "\u5DF2\u6295\u5F52\u6863", children: archivedItems.map((item) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: item.path, children: item.label }, item.path)) })
            ]
          }
        ) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("aside", { className: "cc-resume-sidebar", "data-testid": "resume-sidebar", "aria-label": "\u7B80\u5386\u5217\u8868", children: [
          draftItems.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "cc-resume-group", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "cc-resume-group-title", children: "\u7B80\u5386\u8349\u7A3F" }),
            draftItems.map((item) => {
              const active = item.path === selectedResume;
              return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
                "button",
                {
                  type: "button",
                  className: `cc-resume-item${active ? " is-active" : ""}`,
                  "aria-current": active ? "true" : void 0,
                  title: item.path,
                  onClick: () => setSelectedResume(item.path),
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "cc-resume-item-label", children: item.label }),
                    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "cc-resume-item-sub", children: item.sublabel })
                  ]
                },
                item.path
              );
            })
          ] }),
          archivedItems.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "cc-resume-group", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "cc-resume-group-title", children: "\u5DF2\u6295\u5F52\u6863" }),
            archivedItems.map((item) => {
              const active = item.path === selectedResume;
              return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
                "button",
                {
                  type: "button",
                  className: `cc-resume-item${active ? " is-active" : ""}`,
                  "aria-current": active ? "true" : void 0,
                  title: item.path,
                  onClick: () => setSelectedResume(item.path),
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "cc-resume-item-label", children: item.label }),
                    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "cc-resume-item-sub", children: item.sublabel })
                  ]
                },
                item.path
              );
            })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "cc-resume-stage", children: selectedResume ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        ResumePreviewView,
        {
          resumeRelPath: selectedResume,
          rawBytes: resumeBytes,
          adapter
        }
      ) : /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "dsh-career-root dsh-career-empty", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "dsh-career-empty-title", children: "\u6682\u65E0\u7B80\u5386\u6587\u4EF6" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "dsh-career-empty-sub", children: [
          "\u5728 ",
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("code", { children: "career/resumes/" }),
          " \u4E2D\u751F\u6210 ",
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("code", { children: ".resume.yml" }),
          " \u540E\u5C06\u81EA\u52A8\u51FA\u73B0\u5728\u8FD9\u91CC\u3002"
        ] })
      ] }) })
    ] }) }),
    modalDoc && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "cc-web-modal-backdrop", onClick: () => setModalDoc(null), children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
      "div",
      {
        className: "cc-web-modal",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": modalDoc.title,
        "data-testid": "dossier-reader-modal",
        onClick: (e) => e.stopPropagation(),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "dsh-career-toolbar", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("strong", { className: "dsh-career-title", children: modalDoc.title }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "dsh-career-btn", onClick: () => setModalDoc(null), children: "\u5173\u95ED" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "cc-web-modal-body", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(MarkdownReader, { content: modalDoc.content }) })
        ]
      }
    ) })
  ] });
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
  const adapter = (0, import_react5.useMemo)(() => createDshCareerAdapter(ctx, sessionId), [ctx, sessionId]);
  return (0, import_react5.createElement)(JobsBoard, { adapter });
}
function ResumePreview({
  sessionId,
  resourceAddress,
  content,
  addResource,
  ctx
}) {
  const parsedAddr = (0, import_react5.useMemo)(() => parseSessionFileAddress(resourceAddress), [resourceAddress]);
  const activeSessionId = sessionId ?? parsedAddr?.sessionId ?? "";
  const relPath = parsedAddr?.relPath ?? resourceAddress;
  const adapter = (0, import_react5.useMemo)(
    () => createDshCareerAdapter(ctx, activeSessionId),
    [ctx, activeSessionId]
  );
  const evidenceRelPath = (0, import_react5.useMemo)(() => deriveEvidenceRelPath(relPath), [relPath]);
  (0, import_react5.useEffect)(() => {
    if (evidenceRelPath && activeSessionId) {
      addResource(`dsh-resource://file/session/${activeSessionId}/${evidenceRelPath}`);
    }
  }, [activeSessionId, addResource, evidenceRelPath]);
  const [fallbackBytes, setFallbackBytes] = (0, import_react5.useState)(null);
  (0, import_react5.useEffect)(() => {
    if (content.kind === "bytes") return;
    if (content.kind === "text") {
      let cancelled = false;
      void adapter.readBytes(relPath).then((bytes) => {
        if (!cancelled) {
          setFallbackBytes(bytes ?? new TextEncoder().encode(content.text));
        }
      });
      return () => {
        cancelled = true;
      };
    }
    setFallbackBytes(null);
  }, [adapter, content, relPath]);
  const rawBytes = content.kind === "bytes" ? content.data : fallbackBytes;
  return (0, import_react5.createElement)(ResumePreviewView, {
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
  const parsedAddr = (0, import_react5.useMemo)(() => parseSessionFileAddress(resourceAddress), [resourceAddress]);
  const relPath = parsedAddr?.relPath ?? resourceAddress;
  const adapter = (0, import_react5.useMemo)(() => createDshCareerAdapter(ctx, sessionId), [ctx, sessionId]);
  const [rawBytes, setRawBytes] = (0, import_react5.useState)(null);
  (0, import_react5.useEffect)(() => {
    let cancelled = false;
    void adapter.readBytes(relPath).then((bytes) => {
      if (!cancelled) setRawBytes(bytes);
    });
    return () => {
      cancelled = true;
    };
  }, [adapter, relPath]);
  return (0, import_react5.createElement)(ResumePreviewView, {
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
          title: () => "\u5C97\u4F4D\u770B\u677F",
          description: () => "\u67E5\u770B\u6821\u62DB\u5C97\u4F4D\u6E05\u5355\u3001\u8DDF\u8FDB\u72B6\u6001\u4E0E\u7B80\u5386\u5165\u53E3"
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
        (props) => (0, import_react5.createElement)(JobsTab, props)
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
          (props) => (0, import_react5.createElement)(ResumePreview, props)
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
        (props) => (0, import_react5.createElement)(ArchivedResumeTabBody, {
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
        (props) => (0, import_react5.createElement)(CareerNavIcon, props)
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
        (props) => (0, import_react5.createElement)(CareerMainPage, props)
      )
    ),
    "career-compass: main workbench page"
  );
}
return module.exports; }, meta: () => ({ stylesheets: { "src/ui/styles.css": { text: () => "/* Scoped styles for career-compass — shared by DSH Desktop plugin and local browser workbench */\n.dsh-career-root {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  min-height: 0;\n  font-size: 13px;\n  line-height: 1.5;\n  color: inherit;\n  overflow: hidden;\n}\n\n.dsh-career-toolbar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  padding: 8px 12px;\n  border-bottom: 1px solid rgba(148, 163, 184, 0.25);\n  flex-wrap: wrap;\n}\n\n.dsh-career-toolbar-left,\n.dsh-career-toolbar-right {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  flex-wrap: wrap;\n}\n\n.dsh-career-title {\n  font-weight: 600;\n  font-size: 13px;\n}\n\n.dsh-career-badge-count {\n  font-size: 11px;\n  opacity: 0.7;\n  padding: 0 5px;\n  border-radius: 999px;\n  border: 1px solid rgba(148, 163, 184, 0.35);\n}\n\n.dsh-career-badge-ok {\n  font-size: 11px;\n  color: #166534;\n  background: #dcfce7;\n  padding: 1px 6px;\n  border-radius: 4px;\n}\n\n.dsh-career-badge-archived {\n  font-size: 11px;\n  color: #1e40af;\n  background: #dbeafe;\n  padding: 1px 6px;\n  border-radius: 4px;\n}\n\n.dsh-career-badge-closed {\n  font-size: 11px;\n  color: #475569;\n  background: rgba(148, 163, 184, 0.22);\n  padding: 1px 6px;\n  border-radius: 4px;\n}\n\n.dsh-career-reminder {\n  font-size: 11px;\n  color: #92400e;\n  background: #fef3c7;\n  padding: 1px 6px;\n  border-radius: 4px;\n}\n\n.dsh-career-btn {\n  font-size: 12px;\n  padding: 4px 9px;\n  border-radius: 5px;\n  border: 1px solid rgba(148, 163, 184, 0.4);\n  background: transparent;\n  color: inherit;\n  cursor: pointer;\n}\n\n.dsh-career-btn:disabled {\n  opacity: 0.55;\n  cursor: default;\n}\n\n.dsh-career-btn-primary {\n  background: #2563eb;\n  border-color: #2563eb;\n  color: #ffffff;\n}\n\n.dsh-career-chip {\n  font-size: 12px;\n  padding: 2px 8px;\n  border-radius: 999px;\n  border: 1px solid rgba(148, 163, 184, 0.4);\n  background: transparent;\n  color: inherit;\n  cursor: pointer;\n}\n\n.dsh-career-chip.is-active {\n  border-color: #2563eb;\n  color: #2563eb;\n}\n\n.dsh-career-preset-group {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  margin-right: 4px;\n}\n\n.dsh-career-select {\n  font-size: 12px;\n  padding: 3px 6px;\n  border-radius: 5px;\n  border: 1px solid rgba(148, 163, 184, 0.4);\n  background: transparent;\n  color: inherit;\n}\n\n.dsh-career-notice {\n  font-size: 12px;\n  padding: 5px 12px;\n  background: rgba(37, 99, 235, 0.08);\n  border-bottom: 1px solid rgba(37, 99, 235, 0.18);\n}\n\n.dsh-career-copied-box {\n  margin-top: 6px;\n  padding: 6px 8px;\n  border-radius: 4px;\n  background: rgba(15, 23, 42, 0.06);\n  font-size: 11px;\n  word-break: break-word;\n}\n\n.dsh-career-error {\n  font-size: 12px;\n  padding: 6px 12px;\n  color: #991b1b;\n  background: #fee2e2;\n}\n\n.dsh-career-error-panel {\n  padding: 16px;\n  overflow: auto;\n}\n\n.dsh-career-error-title {\n  font-weight: 600;\n  color: #991b1b;\n  margin-bottom: 8px;\n}\n\n.dsh-career-issue-list {\n  margin: 0;\n  padding-left: 18px;\n  font-size: 12px;\n}\n\n.dsh-career-muted {\n  padding: 16px;\n  opacity: 0.7;\n}\n\n.dsh-career-empty {\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n  padding: 32px 20px;\n  gap: 8px;\n}\n\n.dsh-career-empty-title {\n  font-size: 15px;\n  font-weight: 600;\n}\n\n.dsh-career-empty-sub {\n  font-size: 12px;\n  opacity: 0.7;\n  max-width: 280px;\n}\n\n.dsh-career-empty-actions {\n  display: flex;\n  gap: 8px;\n  margin-top: 10px;\n}\n\n.dsh-career-list {\n  flex: 1;\n  min-height: 0;\n  overflow: auto;\n}\n\n.dsh-career-row {\n  border-bottom: 1px solid rgba(148, 163, 184, 0.2);\n}\n\n.dsh-career-row-main {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 8px 12px;\n}\n\n.dsh-career-star {\n  border: none;\n  background: transparent;\n  cursor: pointer;\n  font-size: 16px;\n  line-height: 1;\n  color: rgba(148, 163, 184, 0.9);\n  padding: 2px;\n}\n\n.dsh-career-star.is-followed {\n  color: #d97706;\n}\n\n.dsh-career-row-summary {\n  flex: 1;\n  min-width: 0;\n  border: none;\n  background: transparent;\n  color: inherit;\n  text-align: left;\n  padding: 0;\n  cursor: pointer;\n}\n\n.dsh-career-row-title {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  flex-wrap: wrap;\n}\n\n.dsh-career-sep {\n  opacity: 0.45;\n}\n\n.dsh-career-row-sub {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-top: 2px;\n  font-size: 12px;\n  flex-wrap: wrap;\n}\n\n.dsh-career-stage {\n  font-size: 11px;\n  padding: 0 6px;\n  border-radius: 4px;\n  background: rgba(148, 163, 184, 0.16);\n}\n\n.dsh-career-meta {\n  font-size: 11px;\n  opacity: 0.72;\n}\n\n.dsh-career-assessment {\n  font-size: 11px;\n  opacity: 0.85;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  max-width: 280px;\n}\n\n.dsh-career-row-action {\n  flex-shrink: 0;\n}\n\n.dsh-career-row-detail {\n  padding: 8px 12px 12px 36px;\n  background: rgba(148, 163, 184, 0.06);\n  border-top: 1px dashed rgba(148, 163, 184, 0.25);\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n\n.dsh-career-detail-controls {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-wrap: wrap;\n  font-size: 12px;\n}\n\n.dsh-career-detail-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));\n  gap: 8px;\n}\n\n.dsh-career-detail-card {\n  padding: 8px 10px;\n  border-radius: 6px;\n  border: 1px solid rgba(148, 163, 184, 0.25);\n  background: rgba(255, 255, 255, 0.4);\n  font-size: 12px;\n}\n\n.dsh-career-detail-label {\n  font-size: 11px;\n  font-weight: 600;\n  opacity: 0.65;\n  margin-bottom: 3px;\n}\n\n.dsh-career-app-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n\n.dsh-career-link {\n  color: #2563eb;\n  text-decoration: none;\n  background: transparent;\n  border: none;\n  padding: 0;\n  font-size: 12px;\n  cursor: pointer;\n}\n\n.dsh-career-bullet {\n  transition: background-color 120ms ease, outline-color 120ms ease;\n}\n\n.dsh-career-bullet.is-interactive {\n  position: relative;\n}\n\n.dsh-career-bullet.is-interactive:focus-within,\n.dsh-career-bullet.is-interactive:hover {\n  background-color: rgba(15, 23, 42, 0.04);\n}\n\n.dsh-career-bullet.is-needs-review {\n  background-color: rgba(217, 119, 6, 0.06);\n}\n\n.dsh-career-bullet.is-active {\n  background-color: rgba(37, 99, 235, 0.07);\n  outline: 1px solid rgba(37, 99, 235, 0.28);\n}\n\n.dsh-career-ev-dot {\n  width: 5px;\n  height: 5px;\n  border-radius: 999px;\n  margin-top: 7px;\n  margin-left: 2px;\n  flex-shrink: 0;\n  opacity: 0.45;\n  transition: opacity 120ms ease;\n}\n\n.dsh-career-bullet:hover .dsh-career-ev-dot,\n.dsh-career-bullet.is-active .dsh-career-ev-dot {\n  opacity: 1;\n}\n\n.dsh-career-ev-dot.is-verified {\n  background: rgba(22, 163, 74, 0.55);\n}\n\n.dsh-career-ev-dot.is-review {\n  background: rgba(217, 119, 6, 0.85);\n}\n\n/* Use the gutter beside the A4 page, never the text area. */\n.dsh-career-canvas {\n  container-type: inline-size;\n}\n\n.dsh-career-canvas .cc-paginated-stack {\n  --tool-space: 170px;\n  padding-right: clamp(0px, 794px + 2 * var(--tool-space) - 100%, var(--tool-space));\n}\n\n.dsh-career-bullet-tools {\n  position: absolute;\n  top: 50%;\n  left: calc(100% + 12px);\n  transform: translateY(-50%);\n  display: flex;\n  align-items: stretch;\n  gap: 3px;\n  padding: 4px;\n  background: #fff;\n  border: 1px solid #d5dce6;\n  border-radius: 10px;\n  box-shadow: 0 3px 10px rgb(15 23 42 / 10%), 0 1px 2px rgb(15 23 42 / 6%);\n  cursor: default;\n  user-select: none;\n  opacity: 0;\n  pointer-events: none;\n}\n\n/* Bridge the gap so moving from the line to its tools keeps it open. */\n.dsh-career-bullet-tools::before {\n  content: '';\n  position: absolute;\n  inset: 0 100% 0 -14px;\n}\n\n.dsh-career-bullet:hover > .dsh-career-bullet-tools,\n.dsh-career-bullet-tools:has(:focus-visible) {\n  opacity: 1;\n  pointer-events: auto;\n  z-index: 2;\n}\n\n.dsh-career-bullet-action {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 7px 9px;\n  white-space: nowrap;\n  border: 0;\n  border-radius: 6px;\n  font: 500 12px/16px system-ui, sans-serif;\n  background: transparent;\n  color: #334155;\n  cursor: pointer;\n}\n\n.dsh-career-bullet-action.is-copy {\n  color: #1d4ed8;\n  background: #eff6ff;\n}\n\n.dsh-career-bullet-action:hover,\n.dsh-career-bullet-action:focus-visible {\n  background: #dbeafe;\n  color: #1e40af;\n}\n\n.dsh-career-bullet-action:active { background: #bfdbfe; }\n\n@container (max-width: 970px) {\n  .dsh-career-canvas .cc-paginated-stack { --tool-space: 78px; }\n  .dsh-career-bullet-tools { flex-direction: column; }\n}\n\n@media (hover: none) {\n  .dsh-career-bullet.is-active > .dsh-career-bullet-tools {\n    opacity: 1;\n    pointer-events: auto;\n    z-index: 2;\n  }\n}\n\n.dsh-career-evidence-drawer {\n  max-height: 42%;\n  overflow: auto;\n  border-bottom: 1px solid rgba(37, 99, 235, 0.2);\n  background: rgba(37, 99, 235, 0.04);\n  padding: 10px 14px;\n  font-size: 12px;\n}\n\n.dsh-career-evidence-head {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 6px;\n}\n\n.dsh-career-evidence-title {\n  font-weight: 600;\n  font-size: 12.5px;\n}\n\n.dsh-career-quote blockquote {\n  margin: 2px 0 6px;\n  padding-left: 10px;\n  border-left: 2px solid rgba(37, 99, 235, 0.55);\n  opacity: 0.9;\n}\n\n.dsh-career-canvas {\n  flex: 1;\n  min-height: 0;\n  overflow: auto;\n  padding: 16px;\n  background: rgba(148, 163, 184, 0.14);\n}\n\n.cc-paginated-stack {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n}\n\n.cc-page-slot {\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n}\n\n.cc-page-divider {\n  width: 100%;\n  padding: 10px 0;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n\n.cc-page-divider-line {\n  flex: 1;\n  height: 0;\n  border-top: 1px dashed rgba(15, 23, 42, 0.25);\n}\n\n.cc-page-divider-label {\n  font-size: 11px;\n  color: rgba(15, 23, 42, 0.5);\n  white-space: nowrap;\n}\n\n.paginate-subsection {\n  break-inside: avoid;\n  page-break-inside: avoid;\n}\n\n/* Local browser workbench shell */\n.cc-web-shell {\n  display: flex;\n  flex-direction: column;\n  height: 100vh;\n  background: #f8fafc;\n  color: #0f172a;\n  font-family: -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', 'Segoe UI', sans-serif;\n}\n\n.cc-dsh-main-shell {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  min-height: 0;\n  color: inherit;\n}\n\n.cc-web-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 8px 16px;\n  background: #ffffff;\n  border-bottom: 1px solid rgba(148, 163, 184, 0.3);\n  flex-wrap: wrap;\n}\n\n.cc-web-brand {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-weight: 600;\n  font-size: 14px;\n}\n\n.cc-web-tabs {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n\n.cc-web-main {\n  flex: 1;\n  min-height: 0;\n  overflow: hidden;\n  display: flex;\n  flex-direction: column;\n}\n\n.cc-web-resume-layout {\n  flex: 1;\n  min-height: 0;\n  display: flex;\n  flex-direction: row;\n  overflow: hidden;\n}\n\n.cc-resume-sidebar {\n  width: 240px;\n  flex-shrink: 0;\n  border-right: 1px solid rgba(148, 163, 184, 0.28);\n  background: #ffffff;\n  overflow-y: auto;\n  padding: 10px 8px;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n\n.cc-resume-group {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n\n.cc-resume-group-title {\n  font-size: 11px;\n  font-weight: 600;\n  color: #64748b;\n  padding: 2px 8px;\n  letter-spacing: 0.02em;\n}\n\n.cc-resume-item {\n  width: 100%;\n  text-align: left;\n  border: 1px solid transparent;\n  background: transparent;\n  color: inherit;\n  border-radius: 6px;\n  padding: 7px 8px;\n  cursor: pointer;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n\n.cc-resume-item:hover {\n  background: rgba(148, 163, 184, 0.12);\n}\n\n.cc-resume-item.is-active {\n  background: rgba(37, 99, 235, 0.08);\n  border-color: rgba(37, 99, 235, 0.3);\n  color: #1d4ed8;\n}\n\n.cc-resume-item-label {\n  font-size: 12.5px;\n  font-weight: 600;\n  line-height: 1.35;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.cc-resume-item-sub {\n  font-size: 11px;\n  color: #64748b;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.cc-resume-item.is-active .cc-resume-item-sub {\n  color: #3b82f6;\n}\n\n.cc-resume-mobile-bar {\n  display: none;\n  padding: 8px 12px;\n  background: #ffffff;\n  border-bottom: 1px solid rgba(148, 163, 184, 0.25);\n}\n\n.cc-resume-mobile-bar .dsh-career-select {\n  width: 100%;\n}\n\n.cc-resume-stage {\n  flex: 1;\n  min-width: 0;\n  min-height: 0;\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n}\n\n@media (max-width: 899px) {\n  .cc-web-resume-layout {\n    flex-direction: column;\n  }\n  .cc-resume-sidebar {\n    display: none;\n  }\n  .cc-resume-mobile-bar {\n    display: block;\n  }\n}\n\n.cc-web-modal-backdrop {\n  position: fixed;\n  inset: 0;\n  background: rgba(15, 23, 42, 0.45);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 20px;\n  z-index: 1000;\n}\n\n.cc-web-modal {\n  background: #ffffff;\n  border-radius: 8px;\n  width: min(820px, 100%);\n  max-height: 85vh;\n  display: flex;\n  flex-direction: column;\n  box-shadow: 0 20px 50px rgba(15, 23, 42, 0.25);\n  overflow: hidden;\n}\n\n.cc-web-modal-body {\n  padding: 18px 22px;\n  overflow: auto;\n  font-size: 13.5px;\n  line-height: 1.7;\n  color: #1e293b;\n}\n\n.cc-md-reader h1,\n.cc-md-reader h2,\n.cc-md-reader h3,\n.cc-md-reader h4 {\n  color: #0f172a;\n  line-height: 1.35;\n  margin: 16px 0 8px;\n}\n\n.cc-md-reader > :first-child {\n  margin-top: 0;\n}\n\n.cc-md-reader h1 {\n  font-size: 18px;\n  font-weight: 700;\n  padding-bottom: 6px;\n  border-bottom: 1px solid rgba(148, 163, 184, 0.28);\n}\n\n.cc-md-reader h2 {\n  font-size: 14.5px;\n  font-weight: 600;\n}\n\n.cc-md-reader h3 {\n  font-size: 13.5px;\n  font-weight: 600;\n}\n\n.cc-md-reader p {\n  margin: 6px 0;\n}\n\n.cc-md-reader ul,\n.cc-md-reader ol {\n  margin: 6px 0;\n  padding-left: 20px;\n}\n\n.cc-md-reader li {\n  margin: 3px 0;\n}\n\n.cc-md-reader blockquote {\n  margin: 8px 0;\n  padding: 4px 12px;\n  border-left: 3px solid rgba(148, 163, 184, 0.55);\n  background: rgba(148, 163, 184, 0.08);\n  color: #475569;\n  border-radius: 0 4px 4px 0;\n}\n\n.cc-md-reader blockquote p {\n  margin: 2px 0;\n}\n\n.cc-md-reader code {\n  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;\n  font-size: 12px;\n  background: rgba(148, 163, 184, 0.16);\n  padding: 1px 4px;\n  border-radius: 3px;\n}\n\n.cc-md-reader pre {\n  background: #f1f5f9;\n  padding: 10px 12px;\n  border-radius: 6px;\n  overflow: auto;\n  margin: 8px 0;\n}\n\n.cc-md-reader pre code {\n  background: transparent;\n  padding: 0;\n}\n\n.cc-md-reader a {\n  color: #2563eb;\n  text-decoration: none;\n}\n\n.cc-md-reader a:hover {\n  text-decoration: underline;\n}\n\n.cc-md-reader hr {\n  border: none;\n  border-top: 1px solid rgba(148, 163, 184, 0.3);\n  margin: 14px 0;\n}\n" } } }) });
//# sourceMappingURL=client.js.map
