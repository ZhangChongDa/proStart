# Project Agent Instructions

## Mandatory Startup & On-Demand Rule Loading
1. **Engineering & Testing Baseline**: Before writing or editing any code, ALWAYS read `./AICodingRule.md`.
2. **New Feature / Vertical Slice**:
   - First align scope and product kernel using `$product-scope-define` (saves to `docs/prd/` or `docs/prd/changes/`).
   - Then generate strict bilingual contracts & progress ledger using `$product-doc-generation` (saves to `docs/specs/` and `docs/progress/`).
   - Execute strictly 1 Atomic Step at a time; update `docs/progress/*_PROGRESS.md` after every verified step.
3. **UI / Frontend Work**: Before building or reviewing any UI, ALWAYS read `./DESIGN.md` (single visual authority) and use `$impeccable` if installed (respecting the assigned Surface Mode and `375px / 1440px`, `zh / en`, `light / dark` baseline).
4. **Bugs & Regressions**: Before patching any bug, ALWAYS read `./Five_Why_Root_Cause_Analysis_Standard.md` (follow Fast Bug Mode for isolated bugs: `RED repro → causal flowchart → minimal diff → GREEN + negative fixture`).
5. **Multi-Session / Critic Review**: For multi-session coordination or final blind review, ALWAYS read `./MultiAgentCodingRule.md` (single-writer ownership, bounded critic loop `maxIterations = 3`, strict `src/` vs `tests/fixtures/` isolation).

## 项目 Skill 使用限制

- 本项目禁用 `web-design-guidelines` 和 `frontend-design`。不得自动触发、读取或执行这两个 Skill，也不得通过其他 Skill 间接调用。只有用户明确解除禁用时才可恢复使用。
- UI / 前端工作继续遵循 `DESIGN.md`，使用 `impeccable`，涉及 shadcn-vue 组件时使用 `shadcn-vue` Skill。
- 此限制仅针对当前项目，不删除用户级 Skill，也不改变其他项目的配置。

## Nuxt 4 项目目录约定

编写技术方案或修改代码前，先检查 `nuxt.config.ts` 和现有目录。沿用 Nuxt 4 默认结构，按需创建目录。通用规范中的 `src/` 在本项目指 `app/`、`server/` 和 `shared/` 下的业务源码，勿另建 `src/` 或在根目录重复创建 `pages/`、`components/`。

### 页面与组件

- `app/app.vue` 是应用入口。首次引入页面路由时，将现有首页内容和首页专属标题移至 `app/pages/index.vue`，保留 `<NuxtRouteAnnouncer />`，在入口使用 `<NuxtPage />` 渲染当前页面。
- `app/pages/` 只放路由页面。使用文件路由，例如 `index.vue` 对应 `/`，`users/[id].vue` 对应 `/users/:id`。站内导航使用 `<NuxtLink>`。
- `app/layouts/` 放跨页面共享的布局。使用布局时，在入口用 `<NuxtLayout>` 包裹 `<NuxtPage />`，在布局中用 `<slot />` 输出页面内容。
- `app/components/` 放可复用 Vue 组件，文件名使用 PascalCase，业务组件按功能分组。

### shadcn-vue 组件

- 开发 UI 前先查 `components.json` 和 `app/components/ui/`，优先复用已有组件及其变体。缺少组件时，用 shadcn MCP 或 `yarn shadcn-vue search @shadcn -q <name>` 查询，再用 `yarn shadcn-vue add <name>` 按需添加。保留已有定制，未经确认不要覆盖。
- 基础组件由 CLI 生成到 `app/components/ui/<name>/`。页面与业务组件使用 `shadcn-nuxt` 的 `Ui` 前缀自动导入，例如 `button/index.ts` 导出的 `Button` 在模板中写作 `<UiButton />`。
- 主题变量统一维护在 `app/assets/css/main.css`，优先使用 `bg-background`、`text-foreground` 等语义类。业务逻辑放在基础组件目录之外。

### 逻辑、资源与服务端

- `app/composables/` 放 `useXxx` 组合式函数，`app/utils/` 放前端工具函数，`app/middleware/` 放路由中间件，`app/plugins/` 放 Nuxt 应用插件。
- `app/assets/` 放参与构建的资源，Tailwind CSS 4 全局入口为 `app/assets/css/main.css`。需按原路径公开的静态文件放根目录 `public/`。
- `server/api/` 放 Nitro API，`server/middleware/` 放服务端请求中间件，`server/utils/` 放服务端工具。密钥和私有逻辑仅限服务端使用。
- `shared/types/` 和 `shared/utils/` 放前后端共用的类型和纯函数。测试夹具仅放 `tests/fixtures/<feature>/`。

交付前核对新增文件路径、路由与组件名称。涉及路由变更时，验证首页和新增页面均可直接访问、站内跳转及刷新。
