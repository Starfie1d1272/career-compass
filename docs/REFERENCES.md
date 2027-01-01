# 设计依据与参考资料

这份记录把研究结论、工程取舍和可复查的行为放在一起。论文中的数字只描述各自的实验，不能用作 Career Compass 的准确率。文中的预印本后续可能修订。

## 何时采用一条记录

| 问题 | 研究或实践 | Compass 中的取舍 |
|---|---|---|
| 换一个会话，还知道哪些记录可用吗？ | 长期对话的五类能力包括时间推理、信息更新和拒绝猜测。[LongMemEval](https://arxiv.org/abs/2410.10813) | 对同一人、同一问题换日期和任务。过期、未确认、冲突和没有证据分别处理。 |
| 文件能否支持主动寻找证据？ | 在 Web Agent 历史轨迹问答中，AgentRunbook-C 平均准确率为 72.5%，最强 RAG 基线为 48.5%。方法也改变了取证过程，实验没有单独比较存储介质。[LongMemEval-V2](https://arxiv.org/abs/2605.12493) | 保留人可读文件和确定路径。先返回任务需要的记录，再由 Agent 按需读原文。 |
| 旧事实为何反复出现？ | 增大自维护记忆容量不能稳定消除更新失误。[Supersede](https://arxiv.org/abs/2606.27472) | 对已知 ID 检查预期版本。撤回后不复活旧版本。 |
| 用户认可这条建议吗？ | 偏好遵循能力较强的模型也可能过度应用偏好。协作研究还观察到模型所记和用户所需之间的差异。[BenchPreS](https://arxiv.org/abs/2603.16557) · [Memento](https://arxiv.org/abs/2612.31810) | Agent 建议保留为候选。给某个岗位写过简历不构成本人偏好。表达认可要保留本人来源及当时范围。 |
| 撤销会影响后续决策吗？ | 撤销的偏好仍可能影响间接决策，仅调节召回预算无法保证遗忘。[选择性遗忘基准](https://arxiv.org/abs/2612.44150) | 在约束解析和生成前过滤已撤回记录。撤回保留修订史，不能充当隐私删除。 |

## 纠正后应该改哪些稿件

- 在 3,200 个双会话场景中，DUNE 的源记忆和派生记忆更新结果分别为 84.8% 和 73.6%。两者需要分别检验。Compass 把事实修订和下游材料复核作为两个操作。[DUNE](https://arxiv.org/abs/2612.03740)
- 结构上的后代、对变更敏感的结论和已错误的内容并不等价。同一段原文可能支撑不同的句子。直接引用和可能相关分开列出，复核结论绑定到具体版本和稿件。投递快照不参加改稿。[When Does a Memory Descendant Need Repair?](https://arxiv.org/abs/2611.35443)
- 事件的局部关系和时间邻近有助于组织相关材料。面试从同一次投递的附件、网页文本、岗位描述和回执开始，另列后来更新的资料。保留完整经历及原文链接，避免把长叙述全部切成独立事实。[QGMem](https://arxiv.org/abs/2610.11920) · [Multi-Granular Tree Memory](https://arxiv.org/abs/2612.14626)
- 区分来源、引用、派生、修订与责任。陈述可以有时间或场景限定。项目仅使用这些概念，不要求实现 RDF、完整 PROV 或 Wikibase。[W3C PROV-DM](https://www.w3.org/TR/prov-dm/) · [Wikidata Ranking](https://www.wikidata.org/wiki/Help:Ranking) · [Personal Context](https://github.com/Starfie1d1272/personal-context/blob/main/docs/architecture.md)

## 检索、存储与失效

| 参考 | 可借鉴的部分和边界 |
|---|---|
| [LLM Wiki](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f) · [编译 Wiki 与原文的比较实验](https://arxiv.org/abs/2612.35420) | 保留来源、可维护的知识和一致性检查。该实验的 Wiki 查询约省一半 token，陈述召回没有稳定优势，编译也有成本。原始摘录和审核选择都要保留。 |
| [Contextual Retrieval](https://www.anthropic.com/research/contextual-retrieval) · [DRAGged into Conflicts](https://arxiv.org/abs/2506.08500) · [时间冲突问答](https://arxiv.org/abs/2506.07270) | 检索补充候选文档。判断当前值用 ID、日期和作用域，冲突显式返回，检索排名没有裁决权。 |
| [Mem0](https://arxiv.org/abs/2504.19413) · [MemOS](https://github.com/MemTensor/MemOS/blob/main/docs/en/open_source/home/architecture.md) · [LangGraph Memory](https://docs.langchain.com/oss/python/concepts/memory) · [Graphiti](https://github.com/getzep/graphiti) | 借鉴记忆分类、范围隔离、更新及时间关系。当前读写无需独立服务或模型调用。 |
| [Mem0 #5576](https://github.com/mem0ai/mem0/issues/5576) · [Graphiti #1956](https://github.com/getzep/graphiti/issues/1956) | 特定版本的讨论或复现，不能外推到其他版本。工程启示是已知的更正不能依赖相似度候选集恰好包含旧记录。 |
| [Node SQLite](https://nodejs.org/api/sqlite.html) · [SQLite FTS5 trigram](https://sqlite.org/fts5.html#the_trigram_tokenizer) | 工作区文件是持久业务数据。用本机 SQLite 事务协调写入。全文查询需要时创建内存索引，少于三个字符的词改用子串匹配。索引不负责判断事实。 |

## 开源交互与源码

| 参考入口 | 直接对应的设计 |
|---|---|
| Obsidian [Properties](https://obsidian.md/help/properties) · [Bases](https://obsidian.md/help/bases) · [Graph](https://obsidian.md/help/plugins/graph) | 同一份可读资料生成列表、项目页、局部关系图。支持按经历或稿件反向查看引用。仅参考公开交互。 |
| [Quartz Graph 数据组织](https://github.com/quartz-community/graph/blob/c33591ef66882bff1b925ebbe1a77855756f5071/src/components/scripts/graphData.ts#L88) · [OMGbase graph](https://github.com/omgbase/omgbase/blob/main/packages/elements/src/graph.ts#L31) | 选定节点后高亮邻域。用分列、可聚焦的按钮及 SVG 曲线表达摘录、原句和稿件的方向，避免随机布局遮挡中文长标题。 |
| [llm-wiki 检查器](https://github.com/ddsyasas/llm-wiki/blob/main/packages/core/src/lint.ts#L55) · [Karpathy_llm_wiki 关联选择](https://github.com/CinderZhang/Karpathy_llm_wiki/blob/main/src/lib/graph-relevance.ts#L254) | 路径、身份、摘要和连接完整性在本地检查。语义相关性只用于提出候选，不能写成确认的证据关系。 |
| [resume-pipeline 模块化简历](https://github.com/tobby168/resume-pipeline/blob/main/docs/modularize-your-resume.md) | 已认可表达按版本复用。岗位可自由改写、调整顺序和版式，原句对照保留逐条出处。 |

以上可视化项目仅作设计参考。图谱实现见 [Relations.tsx](../src/ui/Relations.tsx)，没有移植第三方图谱代码或样式。资料格式和复现步骤见 [工作区](WORKSPACE.md)。
