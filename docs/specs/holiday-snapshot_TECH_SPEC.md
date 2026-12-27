# 假日数据表与首页展示技术规约

## 0. 工作卡

关联 `docs/prd/holiday-snapshot_PRD_SCOPE.md`。目标为 VALIDATED_RUNTIME，验证真实 Supabase 数据库及本地 Nuxt 页面。使用当前 main 分支，保留现有未提交环境配置。文件范围限 Prisma、server 数据库与假日 API、shared 合约、导入脚本、夹具与验证、首页新增表格、相关依赖和文档。

## 1. 数据链路

用户快照 JSON → 导入脚本校验 → Prisma 事务写入两张表 → GET /api/holidays → useFetch → 首页 shadcn-vue 表格。运行时不读取测试夹具。静态源数据放 `server/data/holiday-snapshots/2027/CN.json`，只被导入脚本读取。

## 2. 数据契约

- `HolidaySnapshot` 对应 `holiday_snapshots`，包含 id、schemaVersion、countryCode、countryName、year、source JSON、coverage JSON。countryCode/year 唯一。
- `Holiday` 对应 `holidays`，包含 id、snapshotId、name、date（PostgreSQL DATE）、calendarType。snapshotId/date/name 唯一。
- calendarType 仅为 NATIONAL_HOLIDAY、OBSERVANCE、SEASON。
- API 的成功响应精确保留原始快照的字段和类型，日期为 YYYY-MM-DD，无数据库内部凭证或连接信息。
- 日期必须真实存在且属于快照年份。同一快照内不得出现重复名称和日期组合。
- 初次导入使用一个事务。重复导入完全相同的快照为 no-op。已有国家/年份数据与输入不同则报告冲突，禁止静默覆盖。

## 3. 接口

`GET /api/holidays?country=CN&year=2027`，默认 CN/2027。country 必须是两位大写字母，year 为四位正整数年份。错误采用 HTTP 400 INVALID_QUERY、404 SNAPSHOT_NOT_FOUND、503 DATABASE_UNAVAILABLE，不返回数据库异常或密钥。读取接口不写数据库。

## 4. 页面契约

Surface Mode 为 Read，遵循 DESIGN.md 和已有单色主题。保留 Hello World 工具栏并缩减首屏空白，在下方新增表格。显示国家/年份、记录总数、部分覆盖提示、数据提供者和抓取日期。按日期升序展示日期、节日原名、中文或英文分类标签。原始名称不做未经核验的翻译。提供全部/三种类型筛选和刷新按钮。包含 loading、empty、error/retry，刷新重新从数据库读取。无写入界面，因此确认和额度状态不适用。375px 与 1440px、zh/en、light/dark、键盘焦点与 44px 操作控件均纳入验收。

## 5. 原子步骤

- STEP-01 Prisma 数据底座与合约。新增 schema、证书、连接工厂、验证合约和夹具测试。验证 Prisma validate/generate、合约正负向测试、相关类型检查。
- STEP-02 云端导入与读取。新增迁移、导入脚本、API；运行 migrate deploy，导入两次，验证一次创建和一次 no-op、真实数据库 35 行及 API 输出。
- STEP-03 首页展示。按需安装 shadcn 表格组件，接入 useFetch、分类筛选与错误恢复。运行类型检查、构建、桌面与移动端浏览器验证。每步完成回写独立进度账本并进行局部提交。

## 6. 测试边界

原始夹具为 `tests/fixtures/holiday-snapshot/cn-2027.json`。负向夹具覆盖跨年份、非法日期、重复记录和非法类型。真实验收逐条比较数据库/API 与原始夹具。负向模拟仅在测试代码或浏览器拦截中进行，不加入生产返回逻辑。

## 7. 运行与迁移

Prisma 7.10.1，运行时使用 DATABASE_URL 和 PostgreSQL adapter，迁移使用 DIRECT_DATABASE_URL。两者均加载官方 Supabase CA 且保持证书验证。开发环境通过现有 .env.development 加载。生产使用宿主环境变量，生成的 Prisma Client 不提交，由安装/构建生成。只操作新表，禁止 reset 数据库、修改已有表、抓取来源网站或推送远端。
