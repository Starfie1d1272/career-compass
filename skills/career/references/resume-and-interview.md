# 简历定制流程与面试准备（Resume & Interview）

## 适用场景

用户提供目标 JD 要求定制/修改简历、核验陈述证据，或说「帮我准备面试 / 模拟面试」时加载。撰写或润色简历正文前，同时读取 `references/resume-writing-guide.md`。

---

## 一、简历定制生成工作流

定制整份简历时参考以下流程。讨论单句时直接回答用户关心的取舍。

### 1. 岗位与公司分析
先按 `references/campus-recruitment.md` 完成公司业务语境与 JD 三层拆解，确定**目标语言**与 **3–5 个核心能力靶心**。

### 2. 选定 1–2 个旗舰项目
- 从 `career/experiences/*.md` 筛选与目标 JD 最匹配的经历。
- **聚焦原则**：精选最强的 **1–2 个旗舰项目**作为核心展开（多于 2 个候选时可请用户确认优先级；用户未指定则按 JD 相关度、个人角色深度、可验证产出与互补性自动选定）。
- **其余项目提炼支撑信号**：未入选旗舰位的项目若含 JD 相关的技能、工具或交付证据，可压缩为次要条目或提炼支撑信号融入工作/技能模块，并保留原始项目归属与确认过的角色边界。

### 3. 组织简历内容
先挑项目与实习中最有说服力的内容，再从中提炼技能和简介。标题已说清的信息可以省略。使用 v1.0 YAML（`career/resumes/<job_key>.resume.yml`），通过 `order` 按岗位需要安排展示顺序。

### 4. 去 AI 味审校与证据核对
1. 按写作指南的「逐句推敲」审稿。保留能打动招聘方或值得展开的内容。
2. 摘录用于查出处。若措辞容易让面试官误解本人贡献或成果，换成同样有力、更准确的说法。
3. **调用 `career_validate_resume`**：
   - 入参边界见 `SKILL.md`「事实与证据边界」（仅传 `job_key` 与 `claims`，不自算哈希或指针）。
   - 覆盖可见的简介和经历要点。检查 `evidence.needs_review`，对 `missing_claim` 补交遗漏的原句与摘录，同文歧义补充 `itemName` 或 `sectionId`。重新校验时传完整 claims，避免覆盖已有映射。
4. **排版自检与交付提示**：
   - **始终以默认档（`balanced`）作为唯一交付标准**：UI 中的「紧凑 / 默认 / 舒展」预设仅留给用户自己临时微调手感，Agent 不得靠切换 `compact` / `airy` 掩盖排版问题；
   - **闭环自检直到达标**（修改文案 → 重跑 `career_validate_resume` → 重跑 `inspect-layout`）：
     ```bash
     career-compass inspect-layout career/resumes/<job_key>.resume.yml --workspace . --preset balanced
     ```
     目标为默认档单页、无溢出和孤行，留白仅供参考。
     - `overflowPx > 0` 或 `pageCount > 1` → 精简 1–2 句冗余措辞后重测；
     - 有留白时仅补对岗位判断有帮助的事实，避免为填满页面添加弱细节。
     - `orphanBullets` 非空 → 微调措辞收齐末行；
     - 未检测到本机浏览器时会自动降级返回 `browserAvailable: false`，不阻塞交付。
   - **交付回复带上直达深链接**：提供 `http://127.0.0.1:4317/?resume=career/resumes/<job_key>.resume.yml`（本地工作台自动切到「简历预览」并选中该简历，支持真实 A4 分页预览与证据点击溯源）；
   - **导出命名**：推荐保存为 `姓名-目标岗位-毕业届别-学校.pdf`。

### 最小合法 `resume.yml` v1.0 骨架

首次生成 `career/resumes/<job_key>.resume.yml` 时直接按以下字段编写（`document.language` 支持 `zh-hans` / `zh-hant-hk` / `zh-hant-tw` / `en` / `es` / `fr` / `no`；`sections[].type` 支持 `education` / `projects` / `work` / `skills` / `certificates` / `awards` / `langAndInterests`）：

```yaml
schema:
  version: "1.0"
document:
  title: "目标岗位｜公司名称"
  language: "zh-hans"
basics:
  name: "姓名"
  headline: "目标岗位 | 2027届 | 院校背景"
  email: "name@example.com"
  phone: "(+86) 138-0000-0000"
  summary:
    - "具备 [3-5 个核心能力靶心]，曾 [一句话最强佐证]。"
order: ["education", "projects", "work", "skills"]
sections:
  - id: education
    type: education
    title: "教育背景"
    items:
      - id: edu-1
        institution: "示例大学"
        degree: "本科"
        area: "计算机科学"
        startDate: "2023-09"
        endDate: "2027-06"
  - id: projects
    type: projects
    title: "核心项目经历"
    items:
      - id: proj-1
        name: "项目名称"
        description: "项目负责人 / 独立开发者"
        startDate: "2026-01"
        summary:
          - "针对 [场景]，通过 [Z：具体动作]，达成 [X：结果]（[Y：诚实度量]）。"
  - id: work
    type: work
    title: "实习经历"
    items:
      - id: work-1
        name: "公司名称"
        position: "岗位名称"
        startDate: "2025-07"
        endDate: "2025-09"
        summary:
          - "围绕 [问题]，执行 [动作]，实现 [结果]。"
  - id: skills
    type: skills
    title: "能力与工具"
    items:
      - id: skill-1
        name: "产品与数据分析"
        keywords: ["SQL", "Excel", "指标拆解（独立完成漏斗分析与周报自动化）"]
```

---

## 二、面试准备体系

### 1. 定位冻结版本与依据来源
- 用户未指定岗位时，优先定位最近一次申请记录（`career/applications/<application_id>/`）。
- 优先使用用户确认的**实际提交件**；若暂无确认提交件，则使用冻结的**当时草稿**并在开场明确说明；若无简历快照，则按 `jd.md` 展开练习。
- 若用户后续修改了简历草稿，模拟面试仍以**冻结的那一版**为准，保持与面试官手中材料一致。

### 2. 选择值得深挖的问题

从面试官最可能追问、最能体现岗位优势的一两句话开始。先练简洁回答，再顺着回答深入。可问用户当时观察到了什么、为什么这样做、具体负责哪一步、如何判断结果。实际比较过方案时再追问取舍，事后想法放在复盘里。

- **常见项目追问切入点**：
  - *数据/分析类*：口径定义、基线与对照组、样本偏差处理、结论是否驱动了实际决策；
  - *产品/AI 应用类*：目标用户与痛点来源、为什么用 RAG/Agent/LLM 而非确定性规则、幻觉/成本/延迟怎么评估和兜底；
  - *AI 辅助开发类*：哪些是自己做的需求拆解/架构与验收决策、如何验证产出可靠而非「看起来能跑」。

### 3. 逐轮模拟与复盘

一次只问一个问题，根据回答继续追问。复盘时挑最影响录用判断的点，给出具体改法。可参考下表。

| 评估维度 | 核心观察点 | 改进建议示例 |
| --- | --- | --- |
| **结构与控时** | 能否 30–60 秒讲清要点、先结论后细节、避免超 2 分钟流水账 | 把背景压到 1 句，先抛出结果与个人决策 |
| **个人贡献边界** | 是否清晰区分「我做了什么」与「团队/AI 做了什么」 | 把「我们做了」改成具体分工与拍板节点 |
| **证据与口径** | 数字、因果与结论是否经得起「怎么算的 / 基线是什么」追问 | 交代统计范围，记不清数字时描述实际变化 |
| **取舍与深度** | 能否讲出备选方案、约束条件与复盘重做思路 | 结合当时的现实限制讲清选择依据 |
| **诚实与表达状态** | 面对未知是否坦然说明边界、不卑不亢、交流成本低 | 去掉道歉式开场，遇到盲区改用「验证路径」收尾 |

### 4. 高分反问清单（Reverse Interview）
收尾阶段参考 MIT CAPD 与 Harvard FAS MCS 建议，结合 JD 拆解中的业务假设与疑点，提前准备 **2–3 个**针对该团队的问题（避开「我刚才表现怎么样」等低价值提问）：
- **角色与评估**：入职前 3–6 个月最看重哪项具体任务？产出如何评估？
- **团队与挑战**：团队当前最大的瓶颈或未来半年重点推进的新项目是什么？这个岗位在其中扮演什么角色？
- **闭环与推进**：您对我的背景或经历还有哪些想进一步确认的地方？后续流程大约是什么时间线？
