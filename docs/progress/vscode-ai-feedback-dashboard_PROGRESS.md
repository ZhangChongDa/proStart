# 施工进度与证据账本：VS Code AI 社群反馈 Dashboard

- **对应技术规约**：`docs/specs/vscode-ai-feedback-dashboard_TECH_SPEC.md`
- **UI 设计基准**：`DESIGN.md`；Surface Mode `Operate`
- **整体工程状态**：IN_PROGRESS
- **当前唯一卡点 / 下一步**：无，Vercel 文件布局兼容修复已验证，等待推送

| Step ID | 步骤内容摘要 | 状态 | 实际修改文件 | 实跑验证命令与结果 | Git Commit |
| --- | --- | --- | --- | --- | --- |
| STEP-01 | 产品与数据契约、批次 schema、测试夹具 | DONE | `PRODUCT.md`, `docs/specs/*`, `shared/vscode-ai-feedback.ts`, `tests/fixtures/vscode-ai-feedback/*`, user batch | contract 5/5; typecheck 0; diff check 0 | 5701b5f |
| STEP-02 | OpenRouter 分析服务和本地 JSON 持久化 | DONE | `server/utils/vscode-ai-feedback.ts`, `server/api/feedback*`, service tests, batch JSON | contract + service 10/10; real model 15/15; typecheck 0 | ea278cc + cache fix |
| STEP-03 | Dashboard 页面与交互 | DONE | app/pages/index.vue, app/app.vue, technical spec | typecheck 0; browser filters/detail/F5 verified | staged UI commit |
| STEP-04 | 响应式、模型 smoke、构建与盲审 | DONE | app/pages/index.vue, docs/progress only | build 0; production smoke reused=true; bundle secret scan 0; 375/1440 overflow 0 | final UI commit |

## 需求与数据边界

- 终端用户 Survey 不在范围内。社区结果由搜索 Agent 用 CLI 产生；Dashboard 不直接调用 GitHub/Stack Overflow API。
- 数据源为用户提供的 `vscode-ai-feedback-batch.json`：GitHub 15 条，Stack Overflow 本次未采集。
- 用户授权首屏自动调用 OpenRouter `openai/gpt-6.1-sol` 分类缺失结果，并写回批次本地 JSON；私钥只留在服务端环境变量 `OPENROUTER_API_KEY`。
- 社群样本不能推断全体用户使用率、任务成功率或满意度。

## 检查点记录

- **完成 Step & 用户新增能做什么**：完成产品事实 `PRODUCT.md` 和新 OpenRouter / 本地批次技术契约；用户提供了 15 条真实 GitHub CLI 反馈。当前尚未接入 API 或 UI。
- **证据与 Commit**：OpenRouter guide 已读取；`OPENROUTER_API_KEY` 配置存在（未读取/输出值）；12 条早期 CLI candidates 已被用户提供的 15 条批次替代；待执行 STEP-01 验证。
- **模拟边界与仍缺什么**：来源事实为用户提供的 GitHub CLI 结果；Stack Overflow 未采集；无真实模型分类结果前不得声称完成 AI 分析。
- **唯一下一步**：实现 OpenRouter 分析服务与本地 JSON 原子持久化。

### STEP-01 证据

- **完成 Step & 用户新增能做什么**：批次数据与 GPT 分类响应均有明确 schema，15 条用户批次通过校验；畸形标签、重复/缺失 ID 和无效输入都有拦截测试。
- **证据与 Commit**：`node --import tsx --test tests/vscode-ai-feedback-contract.test.ts` 5/5；`yarn typecheck` exit 0；`git diff --check` exit 0。Step commit 待提交。
- **模拟边界与仍缺什么**：夹具只含合成分类响应；用户真实批次保留在根目录，尚未写入模型结果。Stack Overflow 状态保持 `not_run`。
- **唯一下一步**：实现 Dashboard UI 与真实数据交互。

### STEP-02 证据

- **完成 Step & 用户新增能做什么**：读取/校验批次、OpenRouter 分析、逐条 ID 校验、只更新分类字段并用同目录 temp+rename 原子写盘；缓存完整分析避免刷新重复付费。
- **证据与 Commit**：`node --import tsx --test tests/vscode-ai-feedback-contract.test.ts tests/vscode-ai-feedback-service.test.ts` 9/9；`yarn typecheck` exit 0；实际 OpenRouter `openai/gpt-6.1-sol` 对 15 条记录成功，分析已写回 JSON；`git diff --check` exit 0。Step commit 待提交。
- **模拟边界与仍缺什么**：负向 provider/parser 路径用静态测试夹具；真实模型成功链路已运行。数据仅 GitHub，Stack Overflow 未采集；当前 sample 不能用于推断全体用户。
- **唯一下一步**：STEP-03 页面接线、筛选/详情和响应状态。

### STEP-02 缓存负向回归

- **完成 Step & 用户新增能做什么**：相同记录 ID 的原文修改后不会错误复用旧分类。已证实因果：只检查 ID → 同 ID 新内容命中缓存 → 旧情绪被复用；最小修复为计算排序后模型输入的 SHA-256 摘要，缓存匹配摘要。
- **证据与 Commit**：回归测试 `changed evidence for the same record id invalidates the model cache` 在旧逻辑 RED（reused true），修复后 contract + service 10/10 GREEN；`yarn typecheck` exit 0；`git diff --check` exit 0。真实批次仅迁移摘要，未重新付费调用模型。
- **模拟边界与仍缺什么**：修改原文的负向样本由 `tests/fixtures/vscode-ai-feedback/valid-batch.json` 派生在临时目录执行；锁仅支持单进程本地演示。模型内部推理未观测，不将其作为已证实根因。
- **唯一下一步**：STEP-03 Dashboard 完成筛选、详情和响应式验证。

### STEP-03 证据

- **完成 Step & 用户新增能做什么**：首页现为真实批次 Dashboard，显示数据覆盖、负向占比、功能建议、待复核、主题/情绪图和真实发布日期的每周分布；支持中英文、系统深浅色、搜索/主题/情绪筛选、URL 刷新恢复和原文详情。统计与列表随相同筛选更新，空分母显示破折号。
- **证据与 Commit**：`yarn typecheck` exit 0；反馈测试 10/10；Playwright 实测 neutral 4 条、Agent 3 条、无匹配 0 条、清除后 15 条；F5 保持 neutral 筛选；详情具名、原文链接可读、Escape 关闭并恢复触发按钮焦点；`git diff --check` exit 0。
- **模拟边界与仍缺什么**：页面只用根目录真实批次，不注入模拟记录。当前批次 11 负向、4 中性。低置信度待复核属于模型标注提示，没有实现人工修改分类的后台。
- **唯一下一步**：STEP-04 完成生产构建、375/1440 深浅色截图和密钥泄漏检查后交付本地地址。

### STEP-04 证据

- **完成 Step & 用户新增能做什么**：完成生产构建与本地 Node 预览；首屏已有完整分析结果时跳过 POST，避免刷新产生多余请求；详情弹窗有明确 accessible name，Escape 关闭并恢复触发焦点。
- **证据与 Commit**：`yarn build` exit 0；生产预览 `GET /` 200，`POST /api/feedback/analyze` 返回 `reused=true`、15 records；客户端 18 个文件密钥扫描 `secretMatches=0`；Playwright 验证 375px `scrollWidth=375` 且溢出 0，1440px 通过，英文 `html[lang]=en`；Impeccable detector 仅报告 Geist 字体 warning（P3 风格提示，符合仓库已有字体基线）。
- **模拟边界与仍缺什么**：生产预览仍依赖本地根目录 JSON 和本机环境变量，不是部署验证；社区样本仍为 GitHub 15 条，Stack Overflow 明确未采集。
- **唯一下一步**：交付本地运行地址 `http://127.0.0.1:3001/`。

### Vercel 资源读取修复

- **完成 Step & 用户新增能做什么**：修复部署后“反馈数据不可用”。根因（PROVEN）：服务端只通过 `process.cwd()/vscode-ai-feedback-batch.json` 动态读取文件，Vercel 函数运行目录不保证包含该文件。现在保留本地文件优先，并将已校验批次静态 import 进服务端作为构建资源 fallback。
- **证据与 Commit**：`yarn typecheck` exit 0；反馈服务测试 10/10；`yarn build` exit 0；在 `/tmp`（无项目根 JSON）启动生产构建后，`GET /api/feedback` 返回 15 records、analysis complete、model `openai/gpt-6.1-sol`；首页返回 200。
- **模拟边界与仍缺什么**：Vercel fallback 读取验证完成，但未直接操作用户的 Vercel 项目；Vercel 仍需配置 `OPENROUTER_API_KEY`，当前已分析批次可无密钥读取。服务端文件写入在 Vercel 为非持久化能力，完整已分析批次因此以构建资源为展示来源。
- **唯一下一步**：提交并推送 Vercel 兼容修复。
