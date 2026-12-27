# 中国 2027 假日快照展示

状态为 CONFIRMED。用户确认每个节日单独存为数据库行；本次按这一结构完成数据落库和首页展示。

## 用户需求

将用户提供的中国 2027 年假日 JSON 保存到 Supabase PostgreSQL，并在现有 `app/pages/index.vue` 展示，验证 Prisma 到 Nuxt 页面的数据链路。

## 已核对的事实

- 项目使用 Nuxt 4、Tailwind CSS 4、shadcn-vue 和 Yarn。
- Prisma CLI、Client、PostgreSQL 适配器均为 7.10.1，尚无 Prisma schema。
- 目标数据库中尚不存在 `holiday_snapshots` 或 `_prisma_migrations` 表。
- 用户提供 35 条记录，其中法定假日 18 条、纪念日 13 条、节气 4 条。
- 原始输入保存在 `tests/fixtures/holiday-snapshot/cn-2027.json`，来源日期为 `2026-09-06`，覆盖状态为 `PARTIAL`。此数据由用户提供，本次未重新验证来源网站。

## 建议范围

- `holiday_snapshots` 表保存国家、年份和来源覆盖信息；`holidays` 表每个节日一行，并通过 snapshotId 关联快照。
- 使用 Prisma 迁移建表，以可重复执行的导入命令保存该快照。
- Nuxt 服务端从数据库读取快照，首页渲染 35 行，按日期排序。
- 明确显示来源、抓取日期和部分覆盖状态，保持 `OBSERVANCE`、`SEASON` 与 `NATIONAL_HOLIDAY` 的区别。
- 保留现有 Hello World 样式工具栏，在其下方增加假日表格。
- 加载、空结果和读取失败有可辨识的展示，刷新从数据库重新获取。
- 沿用 DESIGN.md 的单色视觉基线和 shadcn-vue 表格组件，验证桌面和手机布局。

## 验收标准

- 数据库记录可以完整还原用户输入，重新导入不会产生重复快照。
- API 响应和首页内容来自 Supabase，通过原始数据逐条核对，记录数为 35。
- UI 将 18 条法定假日、13 条纪念日、4 条节气正确分类。
- 浏览器刷新后仍显示相同快照，错误状态不会用本地夹具伪装成功。
- 密钥和数据库密码不进入版本控制或客户端响应。

## 不在本次范围内

不抓取或修正假日日期，不将快照标记为官方完整日历，不加入登录、编辑、删除、批量国家导入或营销内容生成。

## 确认与追溯

用户确认“每个节日一行”。沿用首页工具栏，增加表格，不再请求重复确认。
