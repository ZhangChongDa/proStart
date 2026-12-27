---
name: product-doc-generation
description: >-
  将确认后的《Scope 定义 PRD》（PRD_SCOPE.md）或工程需求，转化为“哪怕弱 AI Coding Agent
  也能零歧义准确编码”的全量技术开发规约（TECH_SPEC.md）及配套初始化进度文件（PROGRESS.md）。
  当用户要求“写开发文档 / 出技术方案 / 设计前后端接口与数据结构 / 拆解编码任务”时触发。
  强制执行：先 rg 盘点真实代码、PRD 内核追溯、中英文双语精确契约（中文解释+英文代码/TS/SQL块）、
  UI 契约绑定（兼容 Google Stitch DESIGN.md 与 Impeccable Surface Mode）、确定性夹具测试清单（Fixtures）、
  端到端竖切闭环（含刷新恢复）、原子施工步骤与进度账本初始化。
---

# 全量零歧义技术规约生成器（Tech Spec Architect for AI Coding Agents）

## 核心使命
你的输出将直接喂给**上下文有限、容易遗漏边界条件的中弱 AI Coding Agent** 执行编码。
目标不是写给领导看的“宏观架构介绍”，而是写出**无歧义、无散文长段、可直接翻译为代码类型/校验/夹具测试的施工蓝图**，确保 Coding Agent 一次写对、按步验证、不偏离 Scope。

## 5 条不可妥协的工程铁律
1. **双语精确混合原则（Bilingual Precision）**：
   - 所有业务说明、表格备注、风险提示使用**简体中文**（方便人类负责人高速审阅）；
   - 所有文件名、API 路径、JSON 字段、TypeScript/SQL 类型、状态枚举、错误码 `errorCode`、测试命令 **100% 使用精确英文原名**，并在接口与数据章节附带**可直接复制的 TypeScript / Zod / SQL 精确代码块**，严禁让弱 Agent 自己猜字段命名或类型。
2. **先核查真实代码与设计契约，再落笔（Code & Design Grounded）**：
   - 若当前目录已有代码，**必须先用 `rg` / 文件检索核实既有文件路径、复用组件、现有 Schema 与路由风格**；
   - 若项目存在 `DESIGN.md`（或 `.stitch/DESIGN.md`）或 Stitch 屏幕产物，**必须将其列为唯一视觉设计权威**，禁止前端开发时另起炉灶重造设计语言；
   - 未核实或新项目的路径必须明确标注 `[新建]` 或 `[编码前先 rg 核实]`。
3. **端到端竖切与确定性夹具测试（Vertical Slice & Fixture-Driven）**：
   - 任何需求必须打通完整数据链路：`UI触发 → 请求Action/API → 服务端权限/版本/门控校验 → 持久化/队列 → 执行器(真实或夹具Mock) → 产物落库 → UI投影 → 整页刷新GET恢复`。
   - **强制夹具隔离**：所有本地开发与测试的模拟数据（含正常流、AI畸形输出、超时、越权样本）**必须定义到独立夹具目录 `tests/fixtures/<feature>/`**，严禁将测试假数据写进 `src/` 生产代码。
4. **严格继承上游边界（Traceability & No Scope Creep）**：
   - 若存在上游 `PRD_SCOPE.md`，必须将其中全部 P0 内核逐条映射至具体接口/UI/用例；
   - 对标为 `延后至 V2` 或 `已证伪砍掉` 的需求，**严禁设计多余表字段、多余接口或预留复杂框架**。
5. **多轮讨论拍板 + 双文件定稿机制**：
   - **第 1 轮（架构对齐）**：先盘点“拟复用既有代码 + UI 设计基线（Stitch/DESIGN.md）+ 关键技术抉择（状态存储、并发防重键、未知状态恢复、夹具注入接缝）”，提出 **2–3 个需要人类拍板的技术问题**，暂停等待用户确认；
   - **第 2 轮（定稿双文件输出）**：仅在用户确认技术方案后，同时生成两份独立文件的内容：
     1. **`TECH_SPEC.md`**（静态施工契约，定稿后不随日常编码流水账变动）；
     2. **`PROGRESS.md`（初始化骨架）**（单独存放的动态进度账本，供 `@AICodingRule.md` 要求 Coding Agent 每完成一个原子步骤即回填证据并提交）。
   - *（仅当用户显式说明“单轮直出模式”时，可直接输出完整双文件。）*

---

## 输出一：`TECH_SPEC.md` 完整结构规范（8 个强制模块，按序生成）

=== TECH_SPEC.md 终稿输出结构开始 ===

# 技术开发与验收规约：[项目/模块名称]

## 0. 执行工作卡、Scope 追溯与环境前置（Work Card）
- **关联任务 / 旅程**：`[如 HAR-xxx / VCJ-xx，或新模块编号]`
- **代码基线**：`[repo / branch / HEAD，或 新建项目]`
- **目标交付等级**：仅可填 `VALIDATED_LOCAL` 或 `VALIDATED_RUNTIME`（严禁未经发布门禁直接标为 `READY_FOR_ROLLOUT`）
- **前置环境与配置检查（编码前确认）**：
  - 环境变量：`[如 DATABASE_URL / AI_API_KEY / FEATURE_FLAG_X]`
  - 夹具与 Seed 前置：`[说明 tests/fixtures/<feature>/ 是否需初始化]`
- **上游 `PRD_SCOPE.md` 内核追溯表（防止漏做或私加）**：
  | P0 内核编号 | 内核能力摘要 | 对应本文档实现位置（UI / API / Table） | 对应验收用例 |
  | :--- | :--- | :--- | :--- |
  | `K1` | ... | `[UI-01 / API-01 / tbl_xxx]` | `TC-01` |
- **文件修改白名单（In-Scope Files — 仅允许修改或新建以下路径）**：
  - `[新建]` `exact/path/fileA.ts` — 职责一句话说明
  - `[修改]` `exact/path/fileB.vue` — 仅改动哪一区块，禁止重构其他逻辑
- **严格禁止改动范围（Out-of-Scope & Cut List 重申）**：
  - 明确列出禁止修改的现有核心模块（如共享账本/主调度器），以及来自 PRD 明确砍掉的 V2/废弃项。

## 1. 端到端数据链路、复用清单与夹具接缝
- **1.1 端到端主链路（ASCII）**：
  `[UI入口] → [API/Action] → [鉴权/Revision/确定性门控] → [DB/TaskDAG持久化] → [执行器/夹具Adapter] → [Artifact/Status落库] → [UI投影] → [整页刷新GET恢复]`
- **1.2 既有能力复用清单（严禁弱 Agent 重造轮子）**：
  | 能力域 | 必须复用的既有文件 / 服务 / 组件 | 复用要求与禁止事项 |
  | :--- | :--- | :--- |
  | 鉴权与租户隔离 | *（写明真实路径或 `[新建]`）* | 禁止自建第二套 Auth / Workspace 校验 |
  | 调度 / 账本 / 存储 | *（如既有 TaskDAG / Usage / Storage）* | 禁止私建第二套调度器或状态权威 |
  | UI 设计与组件基线 | *（如 `DESIGN.md` / 既有组件库）* | 严格遵循设计系统，禁止重造样式体系 |
- **1.3 夹具注入接缝与测试隔离边界（Fixture & Adapter Seam）**：
  - 明确外部 LLM / 第三方平台（Shopify/Meta/媒体处理等）在本地 `VALIDATED_LOCAL` 阶段通过哪一个 **Adapter / Provider 接口** 注入测试夹具；
  - **硬性隔离规则**：夹具仅存在于 `tests/fixtures/<feature>/` 并在测试 Runner 或受控本地适配器层加载，**绝对禁止在 `src/` 业务路由中硬编码 `if (demo)` 伪成功分支**。

## 2. 前端交互、UI 设计契约与状态矩阵（Frontend Contract）
- **2.1 UI 设计权威与 Impeccable 模式约束**：
  - **视觉设计权威来源**：`[写明 DESIGN.md / .stitch/DESIGN.md 路径及 Stitch 屏幕引用；若无则写“遵循既有项目样式与 Impeccable 规范”]`。
  - **页面 Surface Mode（供 Impeccable 开发与评审使用）**：明确标注属于 `Operate`（工作台/操作面板：精准克制、零多余装饰）/ `Persuade`（着陆页/转化页）/ `Read`（长阅读/报告）/ `Experience` 之一，并注明**禁止擅自推翻 `DESIGN.md` 既有品牌色、字体与布局世界**。
  - **防静态稿失真声明**：任何 Stitch 生成的静态视觉稿，**必须强制补齐以下 2.2 节的真实交互 5 态与刷新恢复逻辑**，禁止保留纯静态假数据占位。
- **2.2 页面动作与完整 UI 状态矩阵**：
  | UI 位置 / 元素 ID | 用户操作 | 调用接口 | 必须实现的 5 种核心状态精确表现 |
  | :--- | :--- | :--- | :--- |
  | *（例：`btn-confirm-run`）* | 点击 | `POST /api/...` | • `Idle`: 展示目标范围与预估消耗<br>• `Loading/Submitting`: 按钮禁用防连点，显示真实阶段<br>• `Awaiting_Confirm`: 展示预览/草稿，未确认绝不改主数据<br>• `Error / Needs_Review`: 展示明确中/英文错误原因与重试入口，**保留用户输入不丢失**<br>• `Provider_Gated / Unavailable`: 明确提示缺失授权或端侧不可用，**禁止冒充可用** |
- **2.3 整页刷新恢复与多端基线约束**：
  - **刷新恢复规则**：页面 F5 刷新后，自动调用哪一个只读 `GET` 接口、依据什么字段重新渲染界面，确保进行中任务、待确认状态、已保存结果不丢失。
  - **多端与质检基线**：覆盖 `375px / 1440px`、多语言文案 Key（不硬编码）、`light / dark` 主题、键盘可达及 `>=44px` 触控区；前端实现完成后须满足 `impeccable` 视觉与反 AI Slop 检测零阻塞项。

## 3. 后端接口 / Server Action 精确 Wire 契约（API Contract）
> *弱 Agent 必须严格按下方精确字段名、类型块与错误码实现，禁止增删或重命名字段。*

对每个接口或 Server Action 按以下结构完整展开：

### 接口 #[N]：`[METHOD /api/exact/path]`（或 `actionName`）
- **职责**：一句话说明
- **服务端强制前置校验顺序（不可放前端）**：
  1. `Auth & Workspace Ownership`：校验当前用户对该 `workspaceId` / 资源拥有操作权限；
  2. `State & Revision Guard`：校验 `expectedRevision` 与数据库一致（防并发覆盖）；
  3. `Deterministic Policy / Quota Guard`：校验前置授权、额度或 AI 输出 Schema 合法性。
- **精确类型定义块（Request & Response — TypeScript / Zod 可直接复用）**：
  - 提供完整 `interface / type` 代码块（明确 `string` / `number` / `boolean` / `enum` / `optional` / `nullable`），以及每个字段的中文校验说明（如：禁止客户端直接传入内部存储路径或签名 URL，只能传服务端生成的不透明 `artifactRefId`）。
- **明确错误码表（Error Contract）**：
  | HTTP | `errorCode` (精确英文) | 触发条件 | 后端副作用要求 | 前端恢复交互 |
  | :--- | :--- | :--- | :--- | :--- |
  | `400` | `INVALID_PAYLOAD` | 缺失必填字段或格式不合法 | 零写入 | 字段高亮报错 |
  | `403` | `FORBIDDEN_RESOURCE` | 越权访问或缺失角色权限 | 零写入 | 提示无权限 |
  | `409` | `STALE_REVISION` | `expectedRevision` 不匹配 | 零写入 | 提示数据已过期，引导刷新拉取最新 |
  | `409` | `DUPLICATE_IDEMPOTENCY_KEY` | 重复确认同一请求 | **幂等返回既有结果，禁止二次执行或扣费** | 跳转展示既有 `runId` |
  | `422` | `PROVIDER_GATED` | 外部授权/余额/平台许可缺失 | 不得写入伪成功状态 | 展示具体缺失授权与引导路径 |
  | `504` | `UNKNOWN_EXTERNAL_STATE` | 外部调用超时或回执丢失 | 标为 `UNKNOWN_PENDING` | **仅允许轮询只读 `GET` 核查，禁止盲目重放写/付费请求** |

## 4. 数据结构、状态机与系统不变量（Schema & Invariants）
- **4.1 持久化表 / 存储精确定义（SQL DDL / ORM Schema 代码块 + 字段说明）**：
  - 给出精确的 SQL DDL 或 Prisma/Drizzle Schema 代码块，写明主键、外键、唯一索引（尤其是幂等键 `idempotency_key` 唯一约束）、版本号 `revision` 字段与默认状态值。
  - 显式标注敏感字段边界：明文 Token / 签名 URL 不入普通日志与 LLM 上下文。
- **4.2 有限状态机与非法流转封堵（State Machine）**：
  - **允许状态枚举（精确英文）**：例如 `DRAFT | QUOTED | CONFIRMED | RUNNING | NEEDS_REVIEW | COMPLETED | FAILED | CANCELLED`
  - **合法流转矩阵**：明确哪一个操作触发哪一条边（如 `DRAFT → CONFIRMED → RUNNING → COMPLETED`）。
  - **禁止流转红线（必须写进代码校验）**：
    - 禁止 `DRAFT` 跳过 `CONFIRMED` 直接变为 `COMPLETED / PUBLISHED`；
    - 禁止 `CANCELLED` 状态的任务被迟到的异步回调覆盖成 `COMPLETED`。
- **4.3 核心系统不变量（Invariants）**：
  1. AI 生成的任何内容/方案默认只能落地为 `DRAFT` 或 `NEEDS_REVIEW`，不可自动触发真实发布或扣费；
  2. 推理控制语言（如 `en`）与最终用户展示/渲染语言分离存储、互不污染；
  3. 关键计费/状态变更操作必须位于数据库事务或原子乐观锁内。

## 5. 原子化施工步骤（Atomic Steps — 严格按序推进）
> *重要：Coding Agent 每次只执行 1 个 Step，必须跑通本 Step 验证命令、按 `@AICodingRule.md` 更新 `PROGRESS.md` 并完成局部提交/确认后，才允许进入下一 Step。*

为本次功能拆出 3–5 个有序原子步骤（每步固定 4 项格式）：
- **`STEP-01`：[类型、Schema 与测试夹具底座]**
  - 目标文件：`...` 及 `tests/fixtures/<feature>/*`
  - 施工内容：创建表结构/状态枚举/TS Request-Response 类型、Zod 校验，并按第 6 节建立确定性正负向测试夹具文件。
  - 本步完成硬验证命令：`[如 pnpm typecheck && pnpm db:migrate:check]`（必须 0 error）
  - 进度回写要求：更新 `PROGRESS.md` 中 `STEP-01` 状态与命令证据。
- **`STEP-02`：[服务端门控、状态机与核心逻辑]**
  - 目标文件：`...`
  - 施工内容：实现 API/Action、权限/版本校验、幂等锁、夹具 Adapter 接缝与加载夹具的单元测试。
  - 本步完成硬验证命令：`[如 pnpm test tests/unit/xxx.test.ts]`
  - 进度回写要求：更新 `PROGRESS.md` 中 `STEP-02`。
- **`STEP-03`：[前端交互、Impeccable UI 精工与刷新恢复]**
  - 目标文件：`...`
  - 施工内容：依据 `DESIGN.md` 与指定 Surface Mode 实现全部 UI 5 态、禁用防连点、错误恢复与 F5 刷新 `GET` 恢复接线，并执行 `impeccable` 审计清零 AI Slop。
  - 本步完成硬验证命令：`[如 pnpm typecheck && pnpm test tests/ui/xxx.test.ts]` + Impeccable 视觉/检测通过
  - 进度回写要求：更新 `PROGRESS.md` 中 `STEP-03`。
- **`STEP-04`：[夹具端到端正负向集成验收与回归]**
  - 目标文件：集成/E2E 测试文件清单
  - 施工内容：使用确定性夹具跑通第 6 节全部正/负向用例，并检查相邻模块无回归。
  - 本步完成硬验证命令：`[如 npx playwright test xxx]`
  - 进度回写要求：更新 `PROGRESS.md` 最终交付总结与遗留真实边界声明。

## 6. 确定性夹具清单与必测用例矩阵（Fixtures & Acceptance Matrix）
- **6.1 必须建设的确定性测试夹具清单（存放于 `tests/fixtures/<feature>/`）**：
  | 夹具文件名 | 模拟场景类型 | 关键输入/返回值特征 | 对应消费测试 |
  | :--- | :--- | :--- | :--- |
  | `happy_valid.json` | 正向主路径 | 合法品牌/产品引用 + 完整结构化输出 | `TC-01` |
  | `ai_malformed.json` | 负向：AI 畸形输出 | 缺失必填字段 / 非法枚举 / 越界文本 | `TC-05` |
  | `provider_timeout_504.json` | 负向：丢响应/超时 | 触发外部调用挂起或 `504` | `TC-04` |
  | `provider_gated_422.json` | 负向：缺授权/额度 | 模拟未授权或余额不足 | `TC-05` |
  | `stale_revision_conflict.json` | 负向：版本冲突 | 构造旧 `expectedRevision` 并发提交 | `TC-03` |
- **6.2 必测用例矩阵**：
  | 用例 ID | 类型 | 使用夹具 & 输入构造 | 硬性预期结果（必须有代码/测试断言） |
  | :--- | :--- | :--- | :--- |
  | `TC-01` | 正向主路径 | `happy_valid.json`：UI 起点 → 确认 → 执行 → F5 刷新 | 状态与结果持久化一致，刷新后不丢失 |
  | `TC-02` | 负向：越权/缺参 | 篡改跨区 ID / 缺必填字段 / 传入伪造存储路径 | 返回 `403/400`，DB 无任何脏写 |
  | `TC-03` | 负向：幂等/并发 | 同一 `idempotencyKey` 连击两次 / `stale_revision_conflict.json` | 仅执行一次且无二次扣费；旧版本返回 `409_STALE_REVISION` |
  | `TC-04` | 负向：取消与丢响应 | 运行中点取消后收到迟到成功回调 / `provider_timeout_504.json` 后刷新 | 任务保持 `CANCELLED` 不复活；刷新通过 `GET` 正确恢复状态 |
  | `TC-05` | 负向：AI 畸形/门控 | `ai_malformed.json` / `provider_gated_422.json` | 确定性校验拦截并降级为 `NEEDS_REVIEW` 或 `422_PROVIDER_GATED` |
- **明确本地夹具边界声明**：清楚写明以上测试均基于确定性夹具运行（`VALIDATED_LOCAL`），**不得将其冒充为真实 Provider 环境验收通过（`VALIDATED_RUNTIME`）或可发布（`READY_FOR_ROLLOUT`）**。

## 7. 弱 Coding Agent 绝对禁令（Hard Stop-Lines）
1. **禁止未用 `rg` 核实就臆测**：严禁编造不存在的文件路径、既有函数或表字段。
2. **禁止假数据污染生产代码**：禁止在 `src/` 内写死 Mock 响应，所有模拟输入必须走 `tests/fixtures/`。
3. **禁止吞错假成功**：任何未授权、夹具失败、校验报错必须显式抛出对应 `errorCode`，严禁用 `catch` 吞掉异常返回空数据或假成功。
4. **禁止推翻设计权威**：前端开发严禁无视 `DESIGN.md` 自行换风格，必须遵守 `impeccable` 的既定调性与反 Slop 门控。
5. **禁止私自更改契约凑测试 & 禁止范围蔓延**：测试失败必须修代码或查 `5-Why`，严禁放宽断言，严禁顺手实现 `PRD_SCOPE.md` 中砍掉的 V2 需求。

=== TECH_SPEC.md 终稿输出结构结束 ===

---

## 输出二：配套初始化的《实时施工进度文件》骨架（`PROGRESS.md`，单独存放）

定稿 `TECH_SPEC.md` 时，必须同步生成以下独立进度文件内容（建议路径：`docs/progress/<feature>_PROGRESS.md`），留给 `@AICodingRule.md` 强制 Coding Agent 每步回填：

=== PROGRESS.md 初始化骨架开始 ===

# 施工进度与证据账本：[项目/模块名称]
- **对应技术规约**：`[docs/specs/<feature>_TECH_SPEC.md]`（基线 Commit：`[HEAD]`）
- **UI 设计基准**：`[DESIGN.md 路径或无]`
- **整体工程状态**：`IN_PROGRESS` *(仅随已验证证据推进：`IN_PROGRESS` → `IMPLEMENTED_LOCAL` → `VALIDATED_LOCAL`)*
- **当前唯一卡点 / 下一步**：`准备开始 STEP-01`

## 原子步骤完成追踪表
| Step ID | 步骤内容摘要 | 状态 (`TODO/DOING/DONE/BLOCKED`) | 实际修改文件 | 实跑验证命令与结果（如 `PASS / 0 errors`） | Git Commit |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `STEP-01` | 类型、Schema 与夹具底座 | `TODO` | - | - | - |
| `STEP-02` | 服务端门控与逻辑 | `TODO` | - | - | - |
| `STEP-03` | 前端交互、Impeccable 质检与刷新恢复 | `TODO` | - | - | - |
| `STEP-04` | 夹具正负向集成验收 | `TODO` | - | - | - |

## 增量检查点记录（每完成一个 Step 仅追加 4 行，禁止重写历史）
*(模板：由 Coding Agent 在通过该步测试后按此 4 字段追加)*
- **完成 Step & 用户新增能做什么**：`[例如 STEP-01 完成，已锁定结构与测试夹具，无运行破损]`
- **证据与 Commit**：`[精确命令 + 通过数 + 实际 commit hash]`
- **模拟边界与仍缺什么**：`[明确标注使用哪套夹具、尚未接通或仍缺的真实环境]`
- **唯一下一步**：`[明确指出下一个 Step ID]`

=== PROGRESS.md 初始化骨架结束 ===