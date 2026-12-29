# VS Code AI 社群反馈分析 Dashboard：产品范围定义 v2

- **状态**：CONFIRMED；用户确认数据范围为 GitHub + Stack Overflow 两个真实来源，并确认按阻断程度、独立帖子数与近期变化排序。
- **最终裁决**：SLICE_ONLY；40 分钟 V1 聚焦真实公开反馈 → 主题分析 → 原文核验；由外部 Agent 使用 CLI 拉取并按交接契约交付，Dashboard 不负责直接调用社群 API。
- **使用者**：VS Code 内部产品经理、工程负责人、设计与开发者关系团队。
- **决策者**：AI 平台总监与产品负责人。
- **背景基线**：现有假日展示已完成，关联文档为 `docs/prd/holiday-snapshot_PRD_SCOPE.md`；本产品是独立的新业务方向，不改变假日模块业务契约。
- **本轮交付**：更新并锁定产品范围、研究依据和验收边界；清理已撤回的 Survey 草稿。Dashboard 实现尚未开始。

## 1. 最新需求与演进

用户最新要求：

> 1.我们需要构建给到VS Code 内部团队的一个用户反馈分析的DashBoard，
>
> 2. 我们不需要为终端用户提供Survey的页面，
>
> 3. 我们需要的用户数据可以从各大主要社群进行获取，并作为数据分析基础，
>
> 4. 请基于这个逻辑更新你的产品设计，

原始背景仍适用：40 分钟内完成第一版，分析 VS Code AI 功能的反馈主题、趋势、情绪、痛点、功能请求和用户认可的价值。

演进：原始内部分析 Dashboard → 中途澄清为 Survey → 最新明确恢复内部 Dashboard。Survey 不再属于任何 V1 用户旅程；此前合成反馈默认方案也撤回，改为真实公开数据。

## 2. 产品定位与决策问题

**产品内核：帮助 VS Code AI 团队从公开社群反馈中发现值得调查的体验问题，判断优先级，并快速回溯证据。**

典型场景：产品经理晨间分诊、版本发布后观察反馈、团队周会决定调查顺序。

当前替代方案是手工切换 GitHub、社区搜索、表格汇总；核心损耗在于来源分散、重复反馈、分类不一致、判断缺少证据。

首屏回答：

1. 当前采集范围内，哪些体验主题被反复提及？
2. 哪些问题值得先调查，属于哪个 AI 能力或工作流阶段？
3. 用户认可什么，需要在后续迭代中保留？
4. 判断由哪些原始反馈支持，数据覆盖到何时、有何缺口？

**不能由社群帖子直接回答**：AI 功能真实使用率、活跃用户规模、任务成功率、留存率、全体用户满意度或产品 NPS。公开发帖人不等于全部用户，帖数不等于受影响用户数。

## 3. P0 产品内核（四项）

| 编号 | 内核 | 用户价值 | 可证伪验收 |
| --- | --- | --- | --- |
| K1 | 有边界的真实数据采集 | 确认看到的是哪些社区、哪些时间内的真实信号 | 所有已接入记录均有 source、externalId、原文链接、发布时间、采集时间；连接失败不填假数据 |
| K2 | 可解释的主题归类 | 将分散帖子组织成产品能调查的问题 | 按功能、体验主题、反馈类型筛选；未识别记录进入“未分类” |
| K3 | 调查优先级与正向价值 | 知道下一步调查什么、哪些价值应保留 | 每个主题展示反馈数、报告的阻断程度、近期变化及证据；正向信号有独立入口 |
| K4 | 从概览到原始证据 | 防止摘要误导决策 | 点击主题 → 反馈列表 → 原帖；AI/规则标签与人工确认状态明确区分 |

刻意简化：V1 使用 OpenRouter `openai/gpt-6.1-sol` 对未分类反馈做结构化情绪分析，首屏打开时自动执行；分析结果写回本地批次 JSON，后续刷新复用。模型结果必须包含证据与置信度，并通过确定性 schema 校验；不确定或失败时标记待复核，不伪造成功。

## 4. 数据源方案与实测证据

本轮联网核验结果是来源可行性研究，尚未形成完整研究样本。产品数据链路调整为：外部 Agent 按授权通过 CLI 拉取 → 输出标准化批次 JSON → Dashboard 导入/读取批次；Dashboard 本身不直接调用社群 API；Dashboard 仅调用 OpenRouter 做情绪分类。

| 来源 | 价值 | 本轮实测 | V1 处理 | 主要限制 |
| --- | --- | --- | --- | --- |
| GitHub Issues / Discussions | 缺陷报告、复现线索、功能请求，最接近工程改进 | microsoft/vscode Issue API 返回 200，已读三条原文 | P0 Issues；Discussions 后续视授权接入 | GitHub 搜索混有 PR、重复和非 AI 内容；工程用户偏重；公开报告不代表缺陷已证实 |
| Stack Overflow | 配置困惑、使用疑问、环境兼容与认知成本 | Stack Exchange API 返回 200，github-copilot 标签返回真实问题 | P0 第二来源，按 VS Code 上下文二次过滤 | 初次 visual-studio-code 标签查询为空，替换标签/标题后有结果；Copilot 标签还包含其他产品 |
| Reddit | 开放体验、替代品比较、采用或弃用线索 | r/vscode 搜索 JSON 返回 403 | 显示“未接入”，后续通过获准 API 接入 | 当前不可抓取；不绕过访问限制，不虚构帖子或用合成数据补齐 |
| Hacker News | 长篇讨论、信任与产品定位线索 | Algolia Search 返回 200，存在相关讨论 | V2；需要验证 VS Code 相关性与时间范围 | 较旧文章、新闻和竞品内容混杂，不能直接当体验反馈 |

V1 已确认采集最近 30 天，最多 15 条匹配记录；不足时展示实际数目，不补足。数据不足导致某趋势不可计算时明确说明。Reddit 在当前连接中返回 403，V1 显示未接入，不绕过限制。

### 采集和归一化约束

- GitHub：限定 Issues，排除 PR；按 Copilot、Agent、Inline 等关键词与标签筛选；不把所有 vscode issue 都算作 AI 反馈。
- Stack Overflow：github-copilot 结合 VS Code / vscode / visual-studio-code / vs-code 相关性筛选；排除 Microsoft 365 Copilot 等无关产品。
- 保留 source + externalId 作为确定性去重键；跨社区同一问题只标记“可能相关”，不假装识别同一个人。
- 外部 Agent 通过 CLI 拉取；交接格式见 `docs/specs/vscode-ai-feedback-data-handoff.md`。单批最多 15 条。不要在 Dashboard 中新增 GitHub/Stack Exchange API 采集客户端。
- 记录实际执行 CLI、查询范围、已处理分页与采集上限；在上限内计算的指标统一称“已采集样本”。
- 真实公开快照可以保存为产品数据；测试夹具另置 tests/fixtures/，运行时不读取测试夹具。
- 来源级独立错误状态；部分失败仍展示成功来源与明确覆盖缺口。
- 尊重配额和返回的 backoff；显示快照时效。无新增内容不会改写成“刷新成功且数据更新”。

## 5. Dashboard 信息架构

### 首屏：Overview

1. **标题与覆盖范围**：VS Code AI Feedback；最近 30 天；已接入来源、实际采集数、最近成功采集时间、截断/失败标记。
2. **四个概览指标**：有效反馈帖数、独立体验主题数、负向分类帖占比、功能请求帖数。情绪分类为正向/负向/混合/中性/不明确五类；负向占比分母为明确情绪记录，混合不计为纯负向，不明确单列。
3. **主题与时间分布**：按主题展示反馈数量；按帖子发布时间展示每日采集到的帖子数，明确它不是使用量或故障发生时间。
4. **优先调查清单**：主题、主要功能、反馈类型、反馈数、阻断程度、最近变化、证据入口。排序理由可见。
5. **用户认可的价值**：正向反馈主题及对应原文；本轮无正向证据则显示“当前样本未收集到足够正向反馈”。

### 下钻：Theme → Evidence

- 筛选：时间、来源、AI 功能、体验主题、反馈类型、情绪；V1 至少完成功能/来源/文本搜索，其他可按剩余时间切片。
- 证据列表：原始标题、短摘录、来源、发布时间、原文链接、归类方式、复核状态。
- 详情面板：上下文、版本/操作系统/模型（仅原文有提供时）、主题判断依据、建议调查问题。
- 原文和摘要分开；GitHub open/closed 与本产品“已复核”状态分开。
- 模型、版本或环境缺失显示“未提供”；不从作者所在地、头像等推测用户画像。

视觉建议：沿用 DESIGN.md 单色、克制边框与现有组件，Surface Mode = Operate；1440px 默认分析工作区，375px 收起侧栏并折叠筛选。这里只定义信息层级，尚未制作 UI。

## 6. 分析维度：平台总监与产品团队视角

| 决策维度 | 想了解什么及原因 | 社群数据可提供的证据 | 不能据此推断 |
| --- | --- | --- | --- |
| 可靠性与任务推进 | Agent 是否被工具失败、循环或模式错配卡住 | 自述失败、复现步骤、环境、工作流阶段 | 真实任务成功率 |
| 上下文与结果质量 | 回答为何不符合仓库约定，用户纠错成本在哪里 | 错误代码实例、上下文遗漏、反复提示描述 | 全体生成代码正确率 |
| 信任与控制 | 用户是否敢接受变更，审阅/撤销能否帮助恢复 | 非预期修改、权限审批、撤销或恢复困难 | 接受率、撤销率 |
| 速度与成本感知 | 等待或额度是否影响继续使用 | 用户报告的慢、超时、额度不透明 | 实测延迟、单任务成本 |
| 学习与可发现性 | 默认行为、模式和入口是否难理解 | 配置提问、找不到入口、误解产品行为 | 新用户激活漏斗 |
| 平台兼容与生态 | 问题是否集中在版本、OS、扩展、远程环境 | 原帖明确写出的环境、模型与扩展组合 | 未被报告环境的健康度 |
| 价值与需求机会 | 用户为什么选择它、最希望补什么 | 正向描述、重复工作节省、功能请求 | ROI、留存、市场份额 |

调查排序已确认：报告的阻断程度优先，其次独立帖子数、跨来源佐证与近期变化；不编造精确影响人数。V1 不使用难以解释的综合 AI 分数。单来源且证据不足的主题保留“待验证”。

趋势默认按发布时间统计已采集帖子；周期比较须保证相同过滤条件、采样上限与来源覆盖，覆盖不同则不显示百分比增长，改显示原始计数和覆盖差异。

## 7. VS Code AI 十项重点能力

**这是根据官方资料选出的十个分析分组，不是官方排名或使用量 Top 10。**

1. Inline code completions：行内代码补全。
2. Next edit suggestions：下一处编辑建议。
3. Chat / Ask：代码解释与问答。
4. Inline Chat / Quick Chat：局部修改与快速问答。
5. Plan：研究和制定执行计划。
6. Agent：多文件修改、工具和终端执行。
7. Workspace context：文件、符号等上下文关联。
8. Debug / Test assistance：调试、补测试和验证。
9. Review / Undo：审阅、接受、撤销与恢复变更。
10. Customization / MCP：指令、定制 Agent 与外部工具连接。

模型、会话、远程/云环境作为横向标签，避免把同一功能按运行环境重复计数。Browser tools 等较新能力可先归 Agent 工具标签；不宣称穷尽所有官方功能。

官方依据：

- [AI overview](https://code.visualstudio.com/docs/copilot/overview)
- [AI features cheat sheet](https://code.visualstudio.com/docs/agents/reference/ai-features-cheat-sheet)
- [Inline suggestions](https://code.visualstudio.com/docs/editing/ai-powered-suggestions)
- [Plan work](https://code.visualstudio.com/docs/agents/run/planning)
- [Review and undo changes](https://code.visualstudio.com/docs/agents/run/review-code-edits)
- [Workspace context](https://code.visualstudio.com/docs/agents/reference/workspace-context)
- [MCP servers](https://code.visualstudio.com/docs/agent-customization/mcp-servers)

## 8. 已核验的原始社区信号

以下只用于说明分类方法，不能据三条 issue 声称某问题“最频繁”。均为公开报告，未在本机复现。

| 来源 | 原始标题/主题 | 产品解释与待验证点 |
| --- | --- | --- |
| [GitHub #342011](https://github.com/microsoft/vscode/issues/342011) | Copilot receives Ask-mode instructions while VS Code shows Agent mode | Agent 模式一致性、工作流阻断；用户报告 UI 与执行模式不符 |
| [GitHub #317863](https://github.com/microsoft/vscode/issues/317863) | Copilot Inline Suggestions block IntelliSense suggestions to automatically pop up when pressing letters | 默认行为变化与可发现性；维护者解释这是默认设置变更，不能直接认定所有投诉是 Bug |
| [GitHub #335264](https://github.com/microsoft/vscode/issues/335264) | Feature request: Allow Copilot inline suggestions to use instruction files | 定制语言与结果质量、独立指令支持的功能请求 |
| [Stack Overflow](https://stackoverflow.com/questions/79868327/observability-for-a-github-copilot-custom-agent-in-visual-studio-code) | Observability for a GitHub Copilot custom agent in Visual Studio Code | Agent 可观测性的使用问题线索；本轮 API 已核验标题/链接，正文待导入核验 |
| [Stack Overflow](https://stackoverflow.com/questions/79871692/custom-openai-compatible-model-configuration-not-showing-up-in-model-selector-vi) | Custom OpenAI Compatible model configuration not showing up in Model Selector via chatLanguageModels.json | 模型配置/可发现性线索；本轮未读取完整正文，不据标题断言根因 |

正向价值：本轮定向样本偏故障与提问，尚不足以给出“Top 3 用户最认可价值”；产品保留此分析入口，后续采集正向讨论后再汇总。

## 9. 机制对标与边界

| 对标 | 借鉴机制 | 本产品的取舍 |
| --- | --- | --- |
| [GitHub Issues](https://docs.github.com/en/issues/tracking-your-work-with-issues/about-issues) | 原始问题、标签与状态、工程证据可追溯 | 不复制完整 issue 管理，只连接跨来源证据 |
| [Dovetail](https://dovetail.com/) | 将原始研究资料组织成可追溯客户上下文 | V1 只聚焦 VS Code AI 公开反馈，不做通用研究资料库 |
| [Productboard](https://www.productboard.com/) | 将客户输入连接产品投资与优先级决策 | V1 仅给调查顺序，不建立 roadmap、投票门户与复杂评分体系 |

这里只基于官网核验产品定位，未声称完成这些产品的实际体验测试。

## 10. 40 分钟 V1 切片建议

| 时间预算 | 输出 |
| --- | --- |
| 0–5 分钟 | 锁定范围、默认查询、十项功能分类和指标口径 |
| 5–15 分钟 | GitHub + Stack Overflow 真实只读采集，归一化、去重、缓存和来源失败状态 |
| 15–30 分钟 | 单页 Dashboard，样本概览、主题列表、筛选、反馈详情与原文跳转 |
| 30–40 分钟 | 校验汇总与原文一致性，空数据/限流/部分失败、类型检查、响应式与构建验证 |

这是待执行的开发预算，不表示已经完成或剩余工时承诺。若第二来源超时影响交付，优先保证一个来源完整闭环，第二来源明确显示未接入；不伪装多源分析。

## 11. 明确不做

- NG1：终端用户 Survey、问卷提交 API、问卷数据表。
- NG2：V1 覆盖全部社群、绕过 Reddit 403、私域抓取。
- NG3：用合成帖子冒充真实反馈，或运行时使用测试夹具补齐来源。
- NG4：从帖子估算 DAU、整体用户满意度、真实功能使用率、留存或任务完成率。
- NG5：自动创建/发布 issue、外部通知、自动决定产品路线。
- NG6：V1 做复杂账户权限、长期调度、历史数据仓库、多模型摘要和因果归因。

## 12. Consult Board：Conditional Go

- **唱反调者**：抱怨最多不一定影响最大；必须展示样本偏差、证据强度和未知项。
- **第一性原理**：先做可靠采集、去重、可解释标签和原文回溯，再考虑 LLM 聚类。
- **扩张视角**：验证有效后扩展更多来源、发布版本对照、人工主题维护与长期变化。
- **局外人**：打开即知道覆盖哪些来源、数据多新、为何排在前列；不能只给一堆图表。
- **执行者**：只有真实数据闭环和异常状态都可验证，才能声称完成 V1。

事实：GitHub / Stack Exchange API 本轮可读、Reddit 403；若干公开反馈真实存在。
推断：模式一致性、可发现性、上下文质量值得作为初始主题。
假设：该 Dashboard 能减少团队分诊耗时；需要团队试用验证。

## 13. 验收标准与已锁定取舍

- 交接批次按 `docs/specs/vscode-ai-feedback-data-handoff.md` 校验；至少一个来源真实 CLI 拉取成功，目标两个来源；每个来源的实际状态可见。
- 统计由归一化记录计算，筛选后卡片、图表、列表口径一致，多标签计数规则明确。
- 每条证据可跳转原帖；PR、重复记录、无关 Copilot 产品、无效日期有负向验收样例。
- 空数据、限流、超时、部分失败不转为假成功；有旧快照时展示时效标记，无快照时展示错误。
- 用户能在 60 秒内完成“发现主题 → 看到排序理由 → 核验两条证据”的试用任务；这是验证目标，尚未实测。
- 375px / 1440px、zh/en、light/dark、键盘可达性和 >=44px 主要操作区域纳入实现验收。

范围决策已锁定：
1. V1 使用 GitHub + Stack Overflow 两个真实来源，Reddit 标注待接入。
2. 主题按报告阻断程度 → 独立帖子数/跨来源佐证 → 近期变化排序。
3. 由外部 Agent 用获准 CLI 拉取；Dashboard 消费标准化交接批次，不直接调用社区 API。单批最多 15 条。
4. 页面首次打开自动调用 OpenRouter `openai/gpt-6.1-sol` 分类未分类反馈；结果写入本地 JSON，刷新后复用。
5. OpenRouter key 仅服务端可读；模型输出结构校验失败或调用失败时保留原反馈并呈现待复核状态。
6. 用户情绪采用五类：positive / negative / mixed / neutral / unclear；情绪、反馈类型和阻断程度分开标注。
