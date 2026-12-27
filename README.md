# proStart

基于 Nuxt 4、Vue 3、TypeScript、Tailwind CSS 4 和 shadcn-vue 的开源项目起点。

当前首页提供可交互的 Hello World 样式工具栏，可调整字号、加粗、斜体、下划线和文字颜色。

## 本地开发

使用 Node.js 22.22.0 或兼容版本。项目通过 `packageManager` 固定 Yarn 4.19.0，使用前请确保 Corepack 可用。

```bash
corepack enable
yarn install --immutable
yarn dev
```

打开 <http://localhost:3000>。

## 构建与预览

```bash
yarn build
yarn preview
```

## 目录结构

```text
app/
  app.vue                 应用入口
  pages/                  文件路由页面
  components/ui/          shadcn-vue 组件
  assets/css/main.css     Tailwind 和主题样式
  lib/                    组件辅助函数
.agents/skills/           项目级 Codex Skills
AGENTS.md                 项目开发约定
DESIGN.md                 视觉设计规范
```

新增 UI 组件可以使用 `yarn shadcn-vue add <组件名>`。开发流程和测试要求见 [AGENTS.md](./AGENTS.md)。

## Supabase

已安装项目级 Supabase CLI，可用 `yarn supabase --help` 查看命令。仓库尚未关联云端 Supabase 项目。

Codex 的用户级 MCP、插件、登录凭证需要每位开发者自行配置，不随仓库分发。请勿提交 `.env` 文件或密钥。

## 许可证

本项目采用 [MIT License](./LICENSE)。第三方依赖和组件遵循各自的许可证。
