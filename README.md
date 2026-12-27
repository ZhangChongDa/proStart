# proStart

基于 Nuxt 4、Vue 3、TypeScript、Tailwind CSS 4 和 shadcn-vue 的开源项目起点。

当前首页提供可交互的 Hello World 样式工具栏，以及从 Supabase 读取的中国 2027 年节日表格。每个节日一行，支持类型筛选和刷新。

## 本地开发

使用 Node.js 22.22.0 或兼容版本。项目通过 `packageManager` 固定 Yarn 4.19.0，使用前请确保 Corepack 可用。

```bash
corepack enable
yarn install --immutable
cp .env.example .env.development
yarn dev
```

打开 <http://localhost:3000>。

## 环境变量

`yarn dev` 加载项目根目录的 `.env.development`。该文件已被 Git 忽略，实际密钥仅填写在本地文件中。可提交的 `.env.example` 只记录变量名称和安全默认值。

- `NUXT_SERVICE_API_KEY` 映射到 `useRuntimeConfig(event).serviceApiKey`，仅供服务端读取。
- `NUXT_PUBLIC_API_BASE` 映射到 `useRuntimeConfig().public.apiBase`，浏览器也可以读取。
- `NUXT_PUBLIC_SUPABASE_URL` 和 `NUXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` 分别映射到 `public.supabaseUrl` 和 `public.supabasePublishableKey`。
- `NUXT_SUPABASE_SECRET_KEY` 映射到服务端的 `supabaseSecretKey`，不得传给浏览器。

`nuxt.config.ts` 中的私密配置保持为空，通过环境变量提供实际值。API 私钥和数据库密码不得放入 `runtimeConfig.public`。

Nuxt 构建阶段默认不加载 `.env.development`。线上运行时通过部署平台（例如 Vercel）提供环境变量，不依赖本地环境文件。当前节日接口通过 Prisma 使用 `DATABASE_URL`，Supabase API Key 不能替代数据库连接串。

## 构建与预览

```bash
yarn build
node --env-file=.env.development .output/server/index.mjs
```

## 目录结构

```text
app/
  app.vue                 应用入口
  pages/                  文件路由页面
  components/ui/          shadcn-vue 组件
  assets/css/main.css     Tailwind 和主题样式
  lib/                    组件辅助函数
server/api/               Nitro API
server/database/          Prisma 连接和数据序列化
shared/                   前后端数据合约
prisma/                   数据模型、迁移和数据库证书
tests/                    测试和独立夹具
.agents/skills/           项目级 Codex Skills
AGENTS.md                 项目开发约定
DESIGN.md                 视觉设计规范
```

新增 UI 组件可以使用 `yarn shadcn-vue add <组件名>`。开发流程和测试要求见 [AGENTS.md](./AGENTS.md)。

## Supabase

已安装项目级 Supabase CLI，可用 `yarn supabase --help` 查看命令。本地开发环境可在 `.env.development` 配置项目 URL、Publishable Key 和 Secret Key。每个项目必须使用自己的密钥。

已安装 Prisma 7.10.1、Prisma Client 和 PostgreSQL adapter。`DATABASE_URL` 使用 Transaction pooler 的 6543 端口，`DIRECT_DATABASE_URL` 使用 Session pooler 的 5432 端口，供迁移和导入使用。请从目标项目的 Connect 面板获取主机名，将数据库密码进行 URL 编码后填入连接串。

`prisma/schema.prisma` 定义两张业务表：`holiday_snapshots` 保存国家、年份、来源和覆盖范围；`holidays` 为每个节日保存一行记录。`_prisma_migrations` 保存迁移历史。首页通过 `GET /api/holidays` 读取数据。

`prisma.config.ts` 和导入脚本会加载 `.env.development`。常用命令：

```bash
yarn db:validate
yarn db:generate
yarn test:holidays
yarn db:import-holidays
```

导入脚本对完全相同的快照不重复写入，已有快照内容不同时报告冲突。目标数据库已完成建表和 35 条记录的导入。本机 Prisma 原生迁移 CLI 的证书信任问题仍待解决；当前运行时读取正常，迁移记录及验证详情见 [执行进度](./docs/progress/holiday-snapshot_PROGRESS.md)。

Codex 的用户级 MCP、插件、登录凭证需要每位开发者自行配置，不随仓库分发。请勿提交 `.env` 文件或密钥。

## 许可证

本项目采用 [MIT License](./LICENSE)。第三方依赖和组件遵循各自的许可证。
