# AI Coding 通用核心铁律（Universal Core Rules）

## 0. 任务分流与工作流衔接（严禁跳步）
- **新功能 / 跨前后端改造 / 竖切旅程**：先确认存在 `docs/prd/<feature>_PRD_SCOPE.md`（由 `$product-scope-define` 定稿）与 `docs/specs/<feature>_TECH_SPEC.md` + `docs/progress/<feature>_PROGRESS.md`（由 `$product-doc-generation` 定稿）。
- **单点 Bug / 故障修复**：不跑重型 PRD/Tech Spec，直接执行 **`5-Why` 根因排查 → 先写复现失败测试（RED） → 最小 Diff 修复 → 测试变绿（GREEN）并沉淀负向夹具**。
- **环境与分支纪律（防改错代码树）**：开工与提交前确认 `pwd`、`git branch --show-current`、`git status --short`；未经用户明确授权，**严禁新建/切换分支或 worktree**。

## 1. 核实先行与证据优先（禁止猜测）
1. **先 `rg` 查证再写码**：引用任何表名、字段名、API 路径、环境变量、组件名或既有函数前，必须先用 `rg` / 读文件核实其存在性、类型与默认值；**绝不凭记忆编造字段**。
2. **证据高于假设**：用户提供的日志、截图、报错与数据库记录为一等证据；搜一次没找到必须换 3 种关键词再查，严禁轻易声称“不存在”。
3. **需求权威顺序**：`用户最新明确决定 > 原始需求 > 已定稿 PRD_SCOPE/TECH_SPEC > 当前代码与测试`；禁止用“代码现在就这样”反过来推翻业务契约。
4. **运行变量溯源**：遇到报错时的变量值只是“现象/近因”，**禁止直接当根因去反转合法 flag**；先查定义、全部赋值点与消费者逻辑。

## 2. 按步施工与 `PROGRESS.md` 强制回写（P0 门禁）
1. **一次只做 1 个 Atomic Step（`STEP-01`..`STEP-0N`）**：严禁一次性大改前后端多个模块再一起测。
2. **每个 Step 完成的硬标准（缺一不可）**：
   - 跑通 `TECH_SPEC.md` 中该 Step 指定的定向验证命令与类型检查（`exit 0`）；
   - **立即回填独立的 `docs/progress/<feature>_PROGRESS.md`**（更新步骤状态表，并按 4 字段追加检查点：**① 完成 Step 与用户新增能力 ② 实跑命令结果与 Commit ③ 使用的夹具边界与仍缺项 ④ 唯一下一步**）；
   - 执行分阶段 Git Commit（禁止混入无关文件），再进入下一 Step。
3. **禁止为了快速通过改契约**：测试失败时必须修代码或走 `5-Why`，**严禁删除断言、放宽校验或吞掉异常返回假成功**。
4. **交付构建克制**：日常开发只跑定向测试、相关类型检查与相邻回归，**禁止每改一行就跑耗时全量构建**；最终发布阶段才做完整目标平台构建与冒烟检查。

## 3. 核心编码与数据安全底线（源自实战血泪）
1. **读写一致与生产可达（No Disconnected Code）**：
   - 新增任何“写入 → 读取”逻辑，必须核对写入方与读取方使用同一张表、同一套字段与类型（遵守仓库命名规范，新项目默认 `DB snake_case ↔ API/TS camelCase`）；
   - 创建新工具、组件或服务后，必须**双向追踪** import、真实调用点、返回值消费与 UI 展示，严禁留“声明了但未接入（`DECLARED_BUT_DISCONNECTED`）”的半成品。
2. **状态粒度严格匹配**：判断某实体（如单资产/单任务）的状态时，缓存 Key 或查询范围必须绑定该实体 ID，**严禁拿 Workspace 级缓存误判个体状态**。
3. **枚举与 Switch-Case 精确溯源**：新增 `case` 字符串或状态值时，必须与写入点/Schema 枚举逐字核对，严禁留空字符串或占位符。
4. **幂等、版本与确定性门控**：
   - 并发/确认接口必须验证 `expectedRevision` 与 `idempotencyKey`（同 Key 同参返 `200 replayed: true`；同 Key 改参返 `409 IDEMPOTENCY_PAYLOAD_MISMATCH`）；
   - 外部超时/回执丢失必须切入只读 `GET` 核查，**严禁盲目重放写操作或付费调用**；
   - AI 模型产出默认只能落地为 `DRAFT / NEEDS_REVIEW`，不可跳过人工确认与权限校验直接执行不可逆动作。
5. **异步确认弹窗防自关**：所有涉及后端请求的删除/发布/取消确认弹窗，**严禁使用点击即自动关闭的组件（如 `AlertDialogAction` / `DialogClose`）**直接发起请求；必须用普通按钮 + `loading` 禁连点 + **请求成功后再关闭弹窗与清理上下文**。
6. **工程卫生**：保持单一 Lockfile（严禁混留 `package-lock.json` / `pnpm-lock.yaml` / `yarn.lock`）；正则中禁止放不可见 Unicode 行分隔符（`\u2028/\u2029`）；JSON 文件值内严禁未转义中文双引号，i18n 追加前先确认无重复顶级 Key 且仅在对象/文件末尾追加。

## 4. UI 开发协作（Google Stitch + Impeccable + 响应式基线）
1. **唯一设计权威 `./DESIGN.md`**：
   - 若项目需新视觉原型/设计系统，优先由 UI 流程调用 Google Stitch MCP（`stitch-skills`）定调并将规范同步定稿至项目根目录 **`./DESIGN.md`**；
   - 前端编码必须严格遵循 `./DESIGN.md`（若无视觉稿则沿用仓库既有组件库与设计系统），**禁止推翻既定品牌色/字体/布局调性**。
2. **使用 `impeccable` 精工与反 AI Slop 质检**：
   - 按 `TECH_SPEC.md` 指定的 Surface Mode（`Operate` / `Persuade` / `Read` / `Experience`）实现界面，避免廉价模板味；
   - 前端改动完成后，若环境已安装 `impeccable` CLI/Hook 则执行 `audit` 清零高危阻塞；未安装时执行下方人工检查并如实记录 `[impeccable CLI 未安装 - 已人工/代码核验]`。
3. **跨端与状态完整基线**：
   - 覆盖 `375px / 1440px`、`zh / en`（无硬编码文案）、`light / dark`、键盘可达性、`>=44px` 触控热区；
   - 检查容器内容是否撑破 padding（测量**子元素相对容器左右偏移**，而非只测外框）；
   - 完整实现 `Idle / Loading / Awaiting_Confirm / Error-Needs_Review / Provider_Gated` 五态与 F5 整页刷新恢复；复用既有 UI 组件库（优先 Tailwind + shadcn 组件，不重复造轮子）。

## 5. 确定性夹具测试与真相分层（P0 质量门禁）
1. **强制夹具隔离（Fixtures Only in `tests/fixtures/`）**：
   - 所有本地单测、集成测与负向异常模拟（畸形 AI 输出、超时 `504`、无授权 `422`、版本冲突）必须读取 `tests/fixtures/<feature>/` 下的静态夹具；
   - **绝对禁止在 `src/` 业务代码里硬编码 `if (demo)` 伪成功分支**；若本地浏览器联调启用 `ADAPTER_MODE=fixture`，仅限 `development / test` 生效，**`production` 环境必须启动报错（Fail-Closed）**。
2. **修 Bug 必留负向夹具**：每次修复 Bug，必须先把复现样本固化进测试与夹具，验证“旧代码 RED → 新代码 GREEN”。
3. **严格分层汇报状态（严禁虚标上线）**：
   - `VALIDATED_LOCAL`（夹具/本地单测与集成通过）**≠** `VALIDATED_RUNTIME`（真实账号/媒体/Provider 端到端通过）**≠** `READY_FOR_ROLLOUT`（目标平台完整构建与发布冒烟通过）；
   - **重复失败门禁**：同一步修复两次仍未通过或无实质进展时，**立刻停止盲改补丁**，触发 `5-Why` 整链审计并检查“恢复后是否真的产生可持久化进展”。
4. **交付报告固定 4 项（拒绝空话）**：`① 用户新增能做什么 / 修复了什么` · `② 证据命令输出与 Commit` · `③ 模拟边界与仍缺项` · `④ 唯一下一步`。

## 6. 5-Why 沟通规则
向用户解释任何 Bug 根因时，默认先用**简体中文 Mermaid 流程图**（或纯文本箭头图）画清“现象 → 逐层原因 → 可控缺陷 → 最小修复流程”，明确区分已证实（`PROVEN`）与待验证（`HYPOTHESIS`）。