# 假日数据表执行进度

| 步骤 | 状态 |
| --- | --- |
| STEP-01 数据底座与合约 | VERIFIED |
| STEP-02 云端导入与 API | VERIFIED |
| STEP-03 首页展示与验收 | PENDING |

## 初始检查点

1. 用户确认每个节日单独存一行，计划采用两张关联表，并显示于当前首页。
2. 现有连接已验证，尚无目标表。当前 main，尚未新增本任务提交。
3. 原始夹具已保存，35 条，来源与日期未重新核实。负向测试和真实导入待完成。
4. 下一步完成 STEP-01。

## STEP-01 检查点

1. 完成每节日一行的数据模型、独立快照元数据、Prisma Client 生成和数据合约。
2. `yarn prisma validate`、`yarn prisma generate`、`yarn typecheck` 均 exit 0；`yarn test:holidays` 6/6 通过。提交随本检查点落盘。
3. 基于用户提供的 35 条记录，覆盖跨年份、非法日期、重复和非法类型。此步未写云端数据库。
4. 下一步执行 STEP-02，生成迁移、导入并连接读取 API。

## STEP-02 检查点

1. 新增两张云端表及 GET /api/holidays；35 条记录逐条保留日期、名称、类型和快照元数据。重复导入返回 unchanged。
2. 迁移 SQL 通过 Node pg 的已验证 TLS 连接在单事务中执行，校验新表不存在，并记录标准 _prisma_migrations 历史。`yarn db:import-holidays` 两次分别 created / unchanged；真实 API 测试 2/2、合约测试 6/6、`yarn typecheck` exit 0。提交随本检查点落盘。
3. Prisma 本机原生迁移引擎 `yarn db:migrate` 仍报 P1011（证书信任），具体平台原因未确认；Node pg 加载同一官方 CA 且 rejectUnauthorized=true 能连接。未关闭证书验证，未修改系统证书配置。当前迁移已真实完成，但不能声称 Prisma CLI 问题已修复。3000 端口同时被其他项目使用，本项目改用 127.0.0.1:3001 并加载 .env.development。
4. 唯一下一步执行 STEP-03，添加首页表格、筛选与状态并验收。
