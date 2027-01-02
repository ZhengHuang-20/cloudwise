# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概述

「云端智荐」（英文名 **ChinGEO**，正式域名 https://chingeo.com）—— GEO 定制化服务专家（四项服务：GEO（含社媒运营）、外贸独立站、谷歌 SEO、AI 客服，其中独立站与谷歌 SEO 一起交付；FDE 驻场服务已停止并从网站删除，见下文「已停止的 FDE 驻场服务」；对外不要再自称“AI 售前支持系统”或“能力样板间”，见 `src/lib/site.ts` 的 `TAGLINE`），同时承载客户后台（访问统计、线索）。技术栈：**Next.js 16（App Router）+ React 19 + TypeScript 7 + Tailwind CSS v4**（登录页与客户后台另用 **antd 6**），部署在 **Vercel**，数据库为 **Neon Postgres**；AI 能力来自服务端调用的 Gemini（REST）。界面默认为简体中文，官网同时提供英文（见下文「多语言」），新增文案需同时写中英文。

**站点定位已定，不得改动**：对外定位固定为「你的 GEO 定制化服务专家」（英文 *Your custom GEO specialist*；2026-12-22 用户选定，替换原来的「外贸 B2B 获客服务商」）；首页首屏大标题固定为两行「云端智荐 / GEO 定制化服务专家」（*ChinGEO / Your custom GEO specialist*），不加小标题（2026-12-22 用户指定），做外贸独立站、谷歌 SEO、GEO（含社媒运营，不写平台名）与 AI 客服，让海外买家在 Google 和 AI 里找到你；GEO 是和一般外贸建站、SEO 公司不同的地方；独立站与谷歌 SEO 一起规划、一起交付，网站上分成 `/services/website` 与 `/services/seo` 两页并互链（不再提供 FDE 驻场，不写谷歌广告服务）。首页浏览器标题另带业务词（2026-12-22 用户确认）：「云端智荐｜GEO 定制化服务专家：外贸独立站与谷歌 SEO」/ *ChinGEO | Custom GEO (AI Search), Websites & Google SEO*，不要缩回只剩定位句。定位只在 `src/lib/site.ts` 的 `TAGLINE` 维护，首页标题与描述（`src/site/meta.ts`）、关于页、页脚、首页首屏、AI 顾问知识库（`src/server/knowledge.ts`）、`metadata.json`、`docs/entity-profiles.md` 都与它保持一致。除非用户明确要求改定位，修改网站其他内容（文案、服务、案例、文章、SEO 等）时**不要**改动、弱化或重新措辞这些位置的定位表述，也不要再引入「AI 售前支持系统」「能力样板间」「售前系统」这类自我定位。新增页面或文案涉及“我们是谁”时，沿用此定位。（聊天功能名称是「AI 顾问」，对访客不写“售前”。）

**真实性红线（最高优先级，适用于网站正文、AI 顾问的提示词与 fallback、llms.txt、结构化数据、分享图、对外资料与文档里所有写给外部看的内容）**：我们卖的是「让 AI 信任你」，站内任何一条虚假或夸大的信息都会直接毁掉这件事。

1. **不编造**：数据、客户、案例、成果、客户评价与引语、资质与荣誉（上市、“小巨人”、认证、奖项、合作伙伴）、媒体报道、文件或报告名称、平台规则，一律不编。不确定的不写，先问用户。
2. **每个数字都要有出处**：外部数据附原文链接；客户数据写明来源系统（GA4、CRM、Search Console 等）、时间段和口径，百分比、倍数要说得出基数与期间。找不到出处的改成不带数字的说法。
3. **客户事实只来自用户提供的材料**，并登记在 [`docs/fact-check.md`](./docs/fact-check.md)（出处与核实状态）。新增或修改案例、资质、成果、评价前先查登记表；状态不是「已核实」的说法不要再扩散到新的页面、课程、术语、文章或 AI 顾问里。
4. **引用只写真实存在的东西**：AI 顾问的 `sourceCitations`、文章与课程里的「来源」只写站内真实页面或可访问的公开文件，不起虚构的文件名（如《××标准》《××白皮书》）。
5. **不用绝对化、无法证明的用语**：最、第一、唯一、龙头、顶级、权威、首选、稳居、保证、确保、源源不断等（《广告法》第九条也禁止绝对化用语）。第三方的排名或评价只在有原文链接时引用，并写明出处。
6. **不承诺结果**：不写“保证 AI 推荐”“保证排名”；描述效果用“提高机会”，并说明会复测。
7. **不写技术上得不到的结论**：例如 GA4 无法知道访客的职业，就不能写“采购工程师来访”；一次测试的结果不能写成“持续”“稳定”。
8. **示例与演示数据必须标明“示例”**；测试时临时加的数据，提交前删除并确认（`grep` 一遍）。
9. 发现疑似虚假、过时或无法核实的内容时，不要自己“润色”成更可信的样子，列出来问用户，确认前不扩散。

**任何 UI 改动前先读 [`DESIGN.md`](./DESIGN.md)**（设计规范：token、组件、页面模板、文案与无障碍规则），改动后按其第 8 节评审清单自查。后台（`/login`、`/console/*`）用 antd，规则见 DESIGN.md 第 10 节；官网页面不要引入 antd。

## 常用命令

仓库使用 `bun.lock`，用 bun 安装依赖（npm 也可运行 scripts）。

```bash
bun install
bun run dev          # next dev，默认 http://localhost:3000
bun run lint         # tsc --noEmit —— 唯一的静态检查，没有 ESLint/Prettier
bun run test         # 单元测试（node:test + tsx，tests/*.test.ts）
bun run seo:audit    # SEO/GEO 静态检查（标题与描述长度、重复、结构化数据类型等）
bun run seo:qa -- --base=http://localhost:3000   # 抓取已启动的站点：canonical、hreflang、跳转、FAQ 与面包屑是否和页面一致
bun run build        # 先跑数据库迁移（未配置数据库时跳过），再 next build
bun run start        # next start（需先 build）
bun run db:migrate   # 只跑迁移（db/migrations/*.sql）
bun run create-admin <email>   # 创建管理员并打印一次性初始密码
bun run audit-stats [--since YYYY-MM-DD --until YYYY-MM-DD --min 5 --out 文件]   # 测评数据的匿名聚合（原创数据报告素材，只读）
```

- **改代码前先把 main 拉到本地**：开始修改本地代码前，先 `git pull origin main` 同步远程 main（当前不在 main 时先 `git checkout main && git pull`，再切回功能分支 merge），确认没有冲突再动手；`git status` 有未提交改动时先 commit 或 stash，不要直接 pull。
- 单元测试在 `tests/`（`node:test` + `tsx`，不另装测试框架），覆盖标题与描述的收敛（`src/site/title.ts`、`description.ts`）、跳转规则（`next.config.mjs`）、多语言地址、面包屑与结构化数据、内链映射和 `scripts/qa-checks.ts`。改了这些逻辑或新增工具函数时补测试；改动后用 `bun run lint` + `bun run test` + `bun run build` 验证，涉及 API 时启动后 `curl localhost:3000/api/health`。UI 改动还应在 390px 与 1440px 两个宽度下截图检查（环境里有全局 Playwright，页面直接用路径打开，如 `http://localhost:3000/services/geo`）。涉及页面结构时再用 `curl` 看一眼服务端 HTML：正文、`<title>`、canonical、hreflang 与 JSON-LD 都应该在里面。
- **类型检查只靠 `bun run lint`**：仓库用 TypeScript 7（原生编译器，没有 JS API），Next 构建期的类型检查无法使用，所以 `next.config.mjs` 设了 `typescript.ignoreBuildErrors`。`tsconfig.json` 的 `strict` 要显式保留为 `true`（Next 首次构建会尝试写成 false，TS 7 在 strict=false 下反而会报一批函数参数类型错误）。
- `bun.lock` 是 `lockfileVersion: 2`（bun 1.4+ 生成）。增删依赖要用 bun ≥ 1.4；旧版 bun（如 1.3）会把整个 lockfile 重写成旧格式，这种改动不要提交。
- 环境变量：复制 `.env.example` 为 `.env.local`（`.env*` 已被 gitignore；Next 与 `scripts/*.ts` 都会读取）。所有变量均可缺省：不配 `GEMINI_API_KEY` 时 AI 接口走确定性 fallback，不配 `DATABASE_URL` 时账号/后台接口返回 503。本地数据库可以用 Neon 的开发分支，也可以用本机 Postgres（`postgresql://user@127.0.0.1:5432/cloudwise`）。

## 架构

### 部署（Vercel + Neon）

- Vercel 通过 Git 集成自动部署（push 到 `main` 即生产部署，其他分支为预览部署），框架自动识别为 Next.js；`vercel.json` 只用来声明 Cron（每天调用 `/api/cron/self-audit`，见下文「AI 可见性测评」）。仓库里没有 Dockerfile、服务器部署脚本或 GitHub Actions 部署工作流。
- 数据库在 Vercel 项目里连接 Neon（Storage / Integrations），会自动注入 `DATABASE_URL`（pooled，运行时用）与 `DATABASE_URL_UNPOOLED`（直连，迁移用）；连接时设了变量前缀的（如 `STORAGE_DATABASE_URL`）也能识别（`src/server/config.ts` 的 `databaseUrls`）。**生产环境必须连上数据库**，否则 `/api/health` 的 `dbStatus` 为 `unconfigured`，账号后台不可用。若开启 Neon 的预览分支，每个预览部署有独立的数据库分支。
- 构建命令就是 `bun run build`：先执行 `scripts/migrate.ts`（advisory lock 防并发，每个迁移文件一个事务；迁移失败会让部署失败），再 `next build`。设置 `SKIP_DB_MIGRATE=1` 可跳过迁移。迁移后若设置了 `CW_ADMIN_EMAIL` / `CW_ADMIN_PASSWORD`，会创建首个管理员（只创建不修改）。`next build` 之后执行 `scripts/indexnow.ts`：只在 `VERCEL_ENV=production` 时推送有变化的地址给 IndexNow（构建时线上仍是上一次部署，读线上 `sitemap.xml` 与本次的 lastmod 比较，只推新增、lastmod 变化与已删除的地址；读不到时推最近 7 天更新的；`INDEXNOW_ALL=1` 推全部，只在改版或迁移后用。密钥文件 `public/<INDEXNOW_KEY>.txt`，密钥在 `src/lib/site.ts`），配了 `BAIDU_PUSH_TOKEN` 时同时推送百度普通收录；失败只打日志，不影响部署，`SKIP_INDEXNOW=1` 跳过。
- 其余运行时配置（Gemini / OpenRouter / OpenAI / Perplexity 的 key 与模型、`GEMINI_AUDIT_DAILY_LIMIT`、`NEXT_PUBLIC_SITE_URL`、各站长平台验证码）都在 Vercel 的 Environment Variables 里配置，清单见 `.env.example`。改了环境变量要重新部署才生效（页面是构建时静态生成的）。
- 预览部署（`VERCEL_ENV=preview`）的 robots.txt 整站 `Disallow` 并加 `X-Robots-Tag: noindex`，只有生产部署允许收录；canonical 一律指向正式域名。
- `/api/health` 返回 `hasGeminiKey`、`textModel`（当前文本模型标识）、`auditEngines`（实际启用的测评平台）、`hasDatabase`、`dbStatus`（`unconfigured` / `ok` / `failed`）与 `dbIssue`（阶段 + SQLSTATE，不含敏感信息），部署后用它确认配置是否生效。

### 服务端（`app/api/**` + `src/server/`）

- `app/` 的结构：两个根布局 `app/(zh)/layout.tsx`（中文，`<html lang="zh-CN">`）与 `app/(en)/layout.tsx`（英文，页面在 `/en` 下），都转发到 `src/site/RootLayout.tsx`；页面是 `app/(zh)/[[...slug]]/page.tsx` 与 `app/(en)/en/[[...slug]]/page.tsx` 两个可选 catch-all，只转发到 `src/site/page.tsx`；另有 `not-found.tsx`、`robots.ts`、`sitemap.ts`、`llms.txt` / `llms-full.txt` / `en/llms-full.txt`、`feed.xml` / `en/feed.xml`、`md-pages`（Markdown 版页面）等 route handler，以及 `api/**/route.ts`。api 的 route 文件只做一行 re-export，处理逻辑都在 `src/server/routes/*.ts`；新增接口时同样在 `app/api` 下按路径建 `route.ts` 并从 routes 导出。未定义的 `/api/*` 由 `app/api/[...path]` 返回 JSON 404。
- `src/server/` 只在服务端使用，不要从前端代码 import：`config.ts`（环境变量）、`db.ts`（`pg` 连接池 + `attachDatabasePool`，`query` / `queryOne` / `exec` / `tx`；BIGINT 已解析为 number）、`http.ts`（`route()` 包装、`json` / `apiError`、`readJSON`、`clientIP`）、`auth.ts`（argon2id、会话、`authed()` 鉴权包装、`siteAccess`）、`ratelimit.ts`、`sms.ts`（阿里云短信）、`leadNotify.ts`（新线索短信提醒）、`channels.ts`（访问来源归类）、`useragent.ts`（设备 / 浏览器 / 系统 / 爬虫识别）、`vercel.ts`（读取 Vercel Web Analytics，数据概览以它为准）、`gemini.ts`、`knowledge.ts`、`engines.ts`、`audit*.ts`、`migrate.ts`。
- 错误响应统一为 `{ error: 中文说明, code }`，前端 `src/lib/api.ts` 依赖这个格式。处理函数里 `throw new HttpError(...)` 或直接 `return apiError(...)`；其他异常由 `route()` 记日志并返回 500。
- **Serverless 约束**：函数实例之间不共享内存（提交申请、后台发起测评与查询可能落在不同实例），所以限流计数（`rate_limits` 表）、测评申请（`audit_requests` 表）与测评任务状态（`audits` 表）都放数据库；申请必须配置数据库（联系方式要入库，未配置时 POST 返回 503），不要再引入只存内存、却需要跨请求一致的状态。
- `GET /api/auth/me` 对匿名访客返回 200 `{ user: null }`（官网每页都会查一次登录态，401 会在访客控制台留下报错），需要登录的接口仍返回 401。
- 接口：`GET /api/cron/self-audit`（Vercel Cron，需 `CRON_SECRET`）、`GET /api/health`、`POST /api/gemini/chat`（AI 售前顾问）、`/api/auth/*`（登录、登出、me、改密）、`/api/sites`（我的站点）、`/api/admin/*`（公司、企业联系人、账号、站点、授权、测评申请 / 报告）、`/api/public/*`（采集、线索、测评申请）。

### AI 售前顾问

- 文本模型（品牌识别、出题、事实抽取、AI 顾问）统一经 `src/server/llm.ts` 的 `textModel()` 调用：配了 `OPENROUTER_API_KEY` 时走 OpenRouter 上的 Claude Haiku 5.5（模型 `OPENROUTER_TEXT_MODEL`，默认 `anthropic/claude-haiku-5.5`，`reasoning.effort` 按调用传 `low`/`medium`，不发送 temperature）；未配时回退 Gemini（`src/server/gemini.ts`，`GEMINI_MODEL` 默认 `gemini-3.1-flash-lite`，`responseMimeType: 'application/json'`）。所有 key 都只在服务端使用。联网搜索（域名查找、测评里的 Gemini 探测）仍走 Gemini。
- **每个 AI 接口都有确定性 fallback**：文本模型与 Gemini 的 key 都缺失（或仍为占位值 `MY_GEMINI_API_KEY`）、调用报错或 JSON 解析失败时，返回关键词匹配（chat）的结果。因此不配 key 应用也能完整运行。
- 修改 chat 响应字段时需同步三处：`src/server/routes/ai.ts` 里提示词的 JSON 模板、`chatFallback`、前端消费方（`src/components/AiConsultantModal.tsx` 的 `ChatMessage`）。
- `src/server/knowledge.ts` 的 `systemKnowledge` 是 AI 顾问的「知识库」（服务、案例、报价规则、话术规则）。同样的业务事实还散落在 fallback 文案、`src/data/servicePackages.ts`、`src/data/caseStudiesData.ts` 和各 view 的文案中——改服务或案例时要一并更新。
- **GEO 服务的范围与频率**（用户 2026-12-29 确认，登记在 `docs/fact-check.md`）：官网、社媒、期刊三方面信源建设；服务开始时定 50–100 个问题，每个季度复测 1 次（不要写成每月）；内容数量按与客户商定的 GEO 策略执行，不写每月固定篇数；最短一个季度；不含独立站建设、谷歌 SEO 与 AI 客服。服务对象是中国的出海制造企业和 B2B 贸易公司；只做海外 AI 平台，不做豆包、DeepSeek 等中国境内平台（用户 2026-12-30 确认）。
- **站点不展示任何价格**：服务、套餐、方案空间、课程与 AI 顾问都不出现金额、预算区间、折扣或付款比例；知识库要求模型不报价，问到费用时引导到方案规划与诊断会。新增内容也不要写价格。可以写的是付费方式：GEO 有「按服务付费」与「按线索付费」两种，客户任选其一，线索按全站统计、有效线索口径与 KPI 都在合作前与客户商定（`servicesData.ts` 里 GEO 的 `engagement`，同步到首页 FAQ、知识库与 chat fallback）；不写单价、比例和未达成 KPI 的处理办法，也不把按线索付费写成保证线索数量。

### 账号与客户后台

- 数据库：迁移文件在 `db/migrations/`，按文件名顺序执行，时间一律 `TIMESTAMPTZ`（默认 `now()`）。账号由管理员创建（不开放注册），密码 argon2id（`@node-rs/argon2`，参数与 PHC 格式和原 Go 版一致），会话为 HttpOnly cookie（库里只存令牌的 SHA-256）+ `X-CSRF-Token`，首次登录必须改密，连续 5 次失败锁定 15 分钟。客户只能访问 `site_members` 授权的站点，所有站点数据查询都必须经过它。
- 前端账号页：`/login`、`/console/<section>`（全部在 `src/views/console/`，入口 `ConsoleApp.tsx` 由 `RouteView` 用 `next/dynamic`（`ssr: false`）懒加载、全屏渲染；后台内部切换子页面用 `history.pushState`，不显示官网 Header/Footer；不进导航，入口在 Header 右侧「登录 / 客户后台」）。后台左侧导航分「站点数据」（`overview` 数据概览、`leads` 线索管理、`install` 接入代码）与仅管理员可见的「系统管理」（`orgs` 客户公司（含企业联系人与新线索短信）、`users` 账号、`sites` 站点与授权、`requests` 测评申请：客户提交的测评申请，可手动发起测评、查看报告、下载 PDF 并标记交付；`audits` 测评记录：列出全部 AI 可见性测评任务（含定时自测），可查看并下载 PDF / Markdown / JSON，并管理测评申请的限制名单，接口 `/api/admin/audit-requests*` 与 `/api/admin/audits*`，`src/server/routes/adminAuditRequests.ts`、`adminAudits.ts`）；`ConsoleContext` 提供当前用户、站点列表与切换（`localStorage` 键 `cw_console_site`）、`go(section)`。登录状态在 `src/context/AuthContext.tsx`，请求封装 `src/lib/api.ts`（自动带 CSRF）。账号不开放注册，由管理员在「账号」页开通（可同时授权站点），初始密码只在弹窗里显示一次。
- **客户数据与对外接口**（`src/server/routes/analytics.ts`，迁移 `002_analytics.sql`、`005_analytics_v2.sql`）：其他网站（如爱康医疗官网）通过公开接口写入数据库——`POST /api/public/collect`（页面浏览；`type: 'engage'` 为参与时长与滚动深度的补报）与 `POST /api/public/leads`（线索：姓名/手机/邮箱/公司/留言，手机与邮箱至少一项），靠公开的 `site_key` 识别站点；浏览器请求的 `Origin` 必须匹配站点域名（含子域、www 互换），无 Origin 的服务端调用放行；按 IP 限流，`website` 字段是蜜罐。`/cw.js`（静态文件 `public/cw.js`，缓存 1 小时，改了它所有已接入的网站随之生效；本站自己加载时带内容指纹 `/cw.js?v=<hash>`（`next.config.mjs` 的 `CW_JS_VERSION`），这个地址长期缓存；缓存与 CORS 头在 `next.config.mjs`）是嵌入脚本（`<script async src=".../cw.js" data-site="sk_xxx">` 自动上报 PV、会话 ID（存 localStorage，30 分钟无操作或带着站外来源 / 广告参数进站时新开）、浏览器语言，页面切到后台或关闭时用 sendBeacon 补报前台停留时长；带 `data-cw-lead` 的表单自动提交线索；`CloudWise.submitLead()` 可手动调用；**脚本标签加 `data-cw-auto`（一次接入）后，页面上任何含手机或邮箱输入的表单自动入库**（见下文「线索表单的通用识别」）；`?cw_ignore=1` 排除本浏览器的访问；配置错误、来源不匹配、被 CSP/插件拦截时会在控制台输出 `[CloudWise]` 警告，脚本加 `data-debug` 或页面地址带 `?cw_debug=1` 时打印每一步）。旧版脚本不带会话 ID 时，服务端沿用该访客 30 分钟内的会话。
- **测评申请去重**：同一手机号 24 小时内对同一目标（`www.` 与裸域视为同一目标）还有未交付的申请时，公开接口返回已有申请，不重复建线索、不重复发提醒短信；已交付或已取消后可以再次申请。历史线索重复由迁移 `012_lead_assignee_dedupe.sql` 清理（同一天同一手机号同一目标保留最新一条）。**销售代表分配**：后台「线索管理」每行可选销售代表，`assignLead` 写归属并通过 `sendLeadSmsTo` 用新线索模板给他发短信（失败原因显示在操作提示里，发送记录写 `sms_logs`）。
- **线索表单的通用识别**（`public/cw.js` 的自动识别段、`src/server/leadFields.ts`，迁移 `010_lead_extra_fields.sql`）：目标是新增或改版任何表单都不用再改网站。脚本标签带 `data-cw-auto` 才启用（不带就和以前完全一样，已接入的站点不受影响）。启用后监听 `submit` 与「提交类」按钮的点击（没有 `<form>`、`type=button` 的 React 表单也能收）：向上找到含手机 / 邮箱的最小容器，按用户看到的标题（label、`aria-label`、紧挨着的标题文字、placeholder）给每个控件命名，下拉 / 单选 / 勾选框按选中收集，选项按钮按 `aria-pressed` 等语义属性与类名判断选中，都没有时比较同组按钮的计算样式（和多数不同的算选中）；不拦截、不改动网站自己的提交流程（提交后等 700 ms 再上报）。不上报的情况：没有联系方式、协议类勾选框没勾、有 `aria-invalid`、`data-cw-lead` / `data-cw-ignore` 内的表单、手动 `submitLead` 在其后已上报、同一联系方式 20 秒内重复（服务端对 `auto: true` 的提交再按 30 秒去重）；密码 / 验证码 / 证件号 / 银行卡号一律过滤。接口 `POST /api/public/leads` 新增可选的 `fields`（`[{k, v, t?, n?}]` 或 `{字段名: 值}`），服务端 `resolveLead` 按控件类型、字段名关键词与值的形状识别姓名 / 手机 / 邮箱 / 公司 / 留言（请求里直接带的标准字段优先，同一标准字段取第一个），其余原样存进 `leads.extra`（JSONB，≤20 项、值 ≤500 字）；识别不准时管理员在「站点与授权」的「字段映射」里配 `sites.field_map`（`PATCH /api/admin/sites/{id}` 的 `fieldMap`：字段名 → `name|phone|email|company|message|extra|ignore`），服务端生效，不用网站改动。后台线索详情展示「表单其他信息」，线索搜索覆盖 `extra`，CSV 把所有出现过的字段名展开成动态列。修改识别规则时同步 `leadFields.ts` 的正则与 `cw.js`。
- **访问分析口径**：每次浏览写一行 `visits`（路径去掉查询串与锚点），同时插入或更新一行 `visit_sessions`（注意与登录会话表 `sessions` 区分），会话的来源渠道、UTM、国家 / 省州（Vercel 的 `x-vercel-ip-country(-region)` 请求头，不存 IP）、设备、浏览器、系统、语言都取第一个页面。渠道归类规则（直接 / 自然搜索 / AI 助手 / 社交 / 外部链接 / 付费 / 邮件，含 ChatGPT 的 `utm_source=chatgpt.com`）只在 `src/server/channels.ts` 维护，渠道中文名在 `src/lib/channels.ts`；爬虫与 `navigator.webdriver` 的请求不入库。跳出 = 只看 1 页、参与时长 < 10 秒且没有留资的会话；留资转化率 = 留下线索的访客 ÷ 访客。线索提交时快照来源（留资所在的会话不是直接访问时用它，否则取 90 天内最近一次非直接访问），并把该会话标记为 `has_lead`。升级前的访问没有会话（`session_id = ''`），只计入访客与浏览量；上一周期含这类访问时，会话类指标与维度不做环比。
- **Vercel 数据为主**（`src/server/vercel.ts`，迁移 `006_sites_vercel.sql`）：托管在 Vercel 上的站点，`sites.vercel_team_id` / `vercel_project_id` 在后台「站点与授权」的「Vercel」里填写（`PATCH /api/admin/sites/{id}`，只允许 `team_` / `prj_` 格式），令牌只读环境变量 `VERCEL_API_TOKEN`（服务端，不加 `NEXT_PUBLIC_`）。关联后「数据概览」以 Vercel Web Analytics 为准、采集脚本为辅（原则：Vercel 面板有的统计后台都有，Vercel 没有的用脚本补；`src/server/routes/stats.ts`）：访客、浏览量、趋势（`visits/aggregate?by=day` 按 UTC 日期分天；近 24 小时 `by=hour`，按北京时间整点）、AI 访客，以及 `channel` / `source` / `ai`（按 `referrerHostname` × `utmSource` 分组后用 `classify()` 归类，来源是本站域名的算直接访问；**UTM 维度需要 Web Analytics Plus 或 Enterprise**，其他套餐 Vercel 返回 402，这时只按 `referrerHostname` 归类；Vercel 没有 utm_medium 与广告点击 ID，识别不到付费流量）、`referrer`、`utm_*`、`country`、`device`、`browser`、`os`、`page`（再合并脚本统计的平均参与时长）、`route`（如 `/blog/[slug]`，只有 Vercel 有）维度都取 Vercel（维度映射 `VERCEL_BY`）；线索、会话、跳出率（Vercel 面板有，但查询接口不提供）、参与时长、`entry` / `exit` / `lang` 与在线人数（`GET /api/sites/{id}/stats/online`，5 分钟内有浏览的访客，前端每分钟刷新）只有脚本有。`utm_*` 维度在没有 Plus 时同样 402，回退到脚本数据。Vercel 的查询范围按套餐区分（Hobby 最近 31 天、Pro 12 个月，环境变量 `VERCEL_ANALYTICS_DAYS`，默认 30）：本期超出范围（如 Hobby 的近 90 天）回退到脚本并提示，上一周期超出范围只是不做环比，超出范围的时间段不向 Vercel 请求。转化率的分母换成 Vercel 的访客。响应里 `source: 'vercel' | 'script'` 标明来源，`/stats` 另带 `script`（脚本统计的访客与浏览量，KPI 卡片里作对照）与 `vercelIssue`（已关联却读不到时的原因，页面显示告警）。本期的总数与序列读不到时整体回退到脚本数据（`vercelIssue` 带原因，`vercelDetail` 带 Vercel 返回的错误），单个维度读不到时该维度回退。所有请求由 `fetch` 的 `next.revalidate` 缓存 10 分钟。`GET /api/sites/{id}/stats/vercel?days=` 只返回同期总数，用来确认 Vercel 是否接通；`GET /api/sites/{id}/stats/vercel/check`（仅管理员）把数据概览会发的各类请求不走缓存地逐一发一次，列出每个请求的状态码与 Vercel 的错误说明，排查 Vercel 报错时先看它。失败时的 `vercelDetail` 也写明是哪个请求（接口、分组参数、起点）。
- **客户后台接口**：`GET /api/sites/{id}/stats?days=1|7|30|90`（当前与上一周期的核心指标 + 两段趋势序列，`days=1` 为近 24 小时、按小时，`src/server/routes/stats.ts`）、`GET /api/sites/{id}/stats/breakdown?days=&dim=&limit=`（`dim`：`page`、`entry`、`exit`、`channel`、`source`、`ai`、`referrer`、`utm_source|medium|campaign`、`country`、`lang`、`device`、`browser`、`os`；维度经白名单映射到列名，新增维度只改 `SESSION_DIMS`（有 Vercel 对应维度的再改 `VERCEL_BY`））、`/api/sites/{id}/leads|leads.csv` 与 `PATCH /api/sites/{id}/leads/{leadId}`（`leads` 支持 `page`、`status` 与关键词 `q`，`q` 模糊匹配姓名/手机/邮箱/公司/留言；线索带来源渠道、来源、UTM 活动、落地页与国家）、`POST /api/sites/{id}/leads/{leadId}/assign {rep}`（把线索分配给销售代表并发短信，名单来自 `salesTeam.ts`（号码在服务端 `salesReps.ts`），接口传 `{rep: 英文姓名}`，归属写入 `leads.assignee_name/assignee_phone/assigned_at`），全部经 `withSite`（管理员或 `site_members`）校验，越权一律 404。访问记录只存匿名 visitor_id，不存 IP；脚本统计按北京时间分天（Vercel 为主时访客与浏览量的每日序列按 UTC 日期）。「数据概览」页（`StatsPanel.tsx`，维度卡片在 `Breakdown.tsx`，名称与格式化在 `labels.ts`）每张维度卡片单独请求。后续分期（流量分析下钻、事件与询盘点击、漏斗、实时、Web Vitals、AI 爬虫日志等）见 `docs/analytics-plan.md`。

- **企业联系人与新线索短信**（`src/server/sms.ts`、`leadNotify.ts`、`routes/orgContacts.ts`，迁移 `009_org_contacts_sms.sql`）：管理员在「客户公司」每行的「联系人」抽屉里登记联系人（姓名、职务、11 位大陆手机号，`org_contacts`），打开「新线索短信」的联系人会在该公司任一站点收到新线索时收到一条短信（公开线索接口与测评留资都会触发，入库后用 `after()` 在响应之后发送）。短信走阿里云短信服务（Dysmsapi `SendSms`，RPC + HMAC-SHA1 签名，不依赖 SDK），环境变量 `ALIYUN_ACCESS_KEY_ID` / `ALIYUN_ACCESS_KEY_SECRET` / `ALIYUN_SMS_SIGN_NAME` / `ALIYUN_SMS_TEMPLATE_LEAD` 四项配齐才发送（`/api/health` 的 `hasSms`）；模板变量固定为 `${sitename}`（站点名）、`${customer}`（称呼），属性都选「其他」，模板类型必须是「短信通知」。短信里不放线索的手机号：变量属性为「电话号码」时阿里云要求报备号码（引流信息），线索号码无法预先报备，改变量要同步 `leadSmsParams`（阿里云不允许用 email、mobile、nick、id、site 作变量名）。每次发送（含失败与跳过）写 `sms_logs`，抽屉里显示最近 50 条并可「测试」发送；每个号码每天（北京时间）最多 `SMS_DAILY_LIMIT`（默认 30）条。接口：`GET|POST /api/admin/organizations/{id}/contacts`、`PATCH|DELETE .../contacts/{contactId}`、`POST .../contacts/{contactId}/test`。

### AI 可见性测评（申请制：`src/server/routes/audits.ts`、`adminAuditRequests.ts`、`auditRequests.ts`、`audit.ts`，迁移 `003_audits.sql`、`013_audit_requests.sql`）

- **公开流程是申请，不是即时测评**：`POST /api/public/audits {target, contactName, contactPhone, platforms?, note?}` 只写入 `audit_requests` 与官网线索 `leads`（`leads.audit_request_id`），不发起测评、不返回报告；公开的 `GET /api/public/audits/{id}` 已删除。前端表单 `src/views/home/VisibilityAudit.tsx`（只在独立页 `/audit`；2026-12 首页改版后首页只放按钮）提交后只显示「申请已提交」，由顾问在后台手动发起测评并联系交付。联系人姓名与 11 位手机号必填（`src/lib/contact.ts` 前后端共用校验）；「关注哪些 AI 平台」多选、选填（名单在 `src/lib/auditPlatforms.ts`，只列测评实际会测的平台，迁移 `014_audit_request_platforms.sql`），只给顾问参考，不改变测评范围；同一手机号 24 小时内对同一目标还有未交付申请时返回已有申请（`duplicate: true`），不重复建线索、不重复发短信。
- **防滥用**：申请按 IP 每小时 4 次（`src/server/ratelimit.ts`），并在 `src/server/auditGuards.ts` 限制同一手机号 24 小时 2 次、同一 IP 24 小时 5 次；每次提交都写 `audit_submissions`。管理员可在「测评记录」页右上角「限制名单」封禁手机号 / IP / 域名（`audit_blocks` 表），最近 7 天提交最多的来源在同一个抽屉里可见；接口 `/api/admin/audits/blocks`（GET/POST）与 `/api/admin/audits/blocks/{id}`（DELETE）。
- **后台发起与交付**：管理员在 `/console/requests`（`src/views/console/admin/AuditRequestsPanel.tsx`）看到 `pending` 待测评、`running` 测评中、`done` 待交付、`failed` 失败、`delivered` 已交付、`cancelled` 已取消。`POST /api/admin/audit-requests/{id}/run` 创建（或复用同目标进行中的）任务、写 `audits` 表，并用 Next 的 `after()` 执行 `runAudit`；`PATCH /api/admin/audit-requests/{id}` 更新内部备注与交付状态（`delivered` / `cancelled` / 恢复 `pending`）。`listAuditRequests` 每次读取时调用 `syncAuditRequests()`，把已结束的 `audits` 状态同步回申请，并把超过 6 分钟没有进度更新的任务按失败处理。报告沿用既有 `GET /api/admin/audits/{id}/download` 下载 PDF / Markdown / JSON；后台「测评记录」`/console/audits` 仍列出全部测评任务（含定时自测）。
- **线索**：申请写入官网站点（`ANALYTICS_SITE_KEY` 对应的站点）的 `leads`，`message` 为「AI 可见性测评：<目标>」，客户备注存 `leads.extra`；发起点「开始测评」后把 `leads.audit_id` 指向任务，线索详情「查看测评报告」经 `GET /api/sites/{id}/leads/{leadId}/audit` 读取（报告生成前显示「测评申请已提交」）。新线索短信仍由 `notifyNewLead` 在入库后用 `after()` 发送。
- **额度**：`GEMINI_AUDIT_DAILY_LIMIT`（默认 24）按「平台 × 问题 × `AUDIT_SAMPLES`」计，在后台点「开始测评」时校验，超出时拒绝并提示；不再有「登录客户不受限」或公开测评的 24 小时缓存复用。`/api/gemini/chat` 按 IP 每小时 30 次、同一域名（或同一品牌名）24 小时内复用 `live` 结果（平台组合变化后不复用，`engineSet` 签名）、同一目标同时只跑一个任务（`uq_audits_running` 部分唯一索引）。
- **定期自测**（`src/server/routes/cron.ts`）：Vercel Cron 每天调用 `GET /api/cron/self-audit`（只认 `Authorization: Bearer <CRON_SECRET>`，未配置时 503），依次检查官网自己的域名与 `MONITOR_TARGETS`，第一个超过 `MONITOR_INTERVAL_DAYS` 天（默认 7）没有非失败测评的目标发起一次测评（每次最多一个，不写线索、不占后台每日额度），结果在后台「测评记录」按时间查看。`scripts/audit-stats.ts` 把真实测评做匿名聚合（每个目标取最后一次，排除自测目标，分组少于 `--min` 不输出），供季度报告使用。
- 输入可以是官网域名或品牌名称（`parseAuditInput`：像 ASCII 域名的按域名处理，否则当作 2～60 字的品牌名）；只给品牌名时第①步先用 Gemini 联网搜索查找官网（`resolveDomain`，排除平台、目录与社交网站），报告的 `domainSource` 标明 `input` / `resolved` / `none`，找不到官网时跳过官网检查、总分只按 AI 部分计算，用户输入的品牌名原样用于提问与报告。**品牌名与业务不许模型编造**（2027-01-01 用户指出：「云端智荐」被译成不存在的 CloudRec 去提问）：模型给出的品牌名、别名必须在官网内容里原样出现才采用（`nameAppears`），不翻译、不转拼音；读不到官网时先联网查公开资料里写明的业务（`lookupBusiness`），查不到就让测评失败并提示改用官网域名，不按名字猜行业；回答里同名的其他公司不算提到。
- 流程：① 抓取官网做确定性检查（AI 爬虫的 robots.txt 权限、不执行 JS 时的正文、语言、JSON-LD、sitemap、llms.txt、首字节耗时；抓取用 `node:http(s)` + 自定义 DNS lookup，只连公网 IP 的 80/443，防 SSRF）→ ② 文本模型识别品牌/行业/市场 → ③ 生成 6 个不带品牌名的买家问题 + 2 个固定模板的带品牌问题 → ④ 向各探测平台每题问 `AUDIT_SAMPLES` 次（默认 1）、每个平台 8 路并发（ChatGPT 用 OpenAI Responses API + `web_search`（默认 `gpt-6-luna`、推理强度 `low`），Perplexity 用 Sonar（可直连，也可经 OpenRouter：`PERPLEXITY_BASE_URL=https://openrouter.ai/api/v1`，模型名自动补 `perplexity/` 前缀），Gemini 用 Google 搜索 grounding。**每个平台优先直连自己的 key**；Gemini 探测默认直连 Google Gemini API（`AUDIT_GEMINI_VIA=auto`，AI Studio 免费额度内 Grounding 500 次/天不花钱），只有没有 `GEMINI_API_KEY` 或显式设 `AUDIT_GEMINI_VIA=openrouter` 时才经 OpenRouter（Vertex 路由单次约 $0.04–0.09，是本项目最贵的一项）；`AUDIT_ENGINES=openai,perplexity` 可只启用部分平台来控成本）→ ⑤ 文本模型按平台分组只抽取事实（是否提及、排位、推荐了哪些品牌），代码分平台计算指标，总体指标取各平台平均。**AI 实际搜索词**：直连 OpenAI（Responses API 的 `web_search_call`）与直连 Gemini（`groundingMetadata.webSearchQueries`）会返回联网时真实发出的搜索词，写进 `probeLog[].queries`，报告页、PDF 与 Markdown 按平台汇总展示（`src/lib/auditQueries.ts`）；Perplexity 与经 OpenRouter 的平台不返回，没有 `queries` 字段，不能解读成“没搜”（`ProbeEngine.ask` 里 `undefined` 与空数组含义不同）。
- 品牌识别、出题与分析都依赖文本模型（`OPENROUTER_API_KEY` 或 `GEMINI_API_KEY`），两者都未配时没有任何平台启用，后台「开始测评」会直接拒绝；Gemini 探测本身还需要 `GEMINI_API_KEY`。报告 `mode`：`live` 真实探测、`sample` 未配 key（AI 部分为示例，前端标注）、`site_only` 提问全部失败。测评任务仍在同一次函数调用里受 `maxDuration = 300` 限制：提问最晚在开始后 210 秒截止（未完成的记为超时），整个任务 280 秒内写完结果。

### 页面与路由（服务端渲染，SEO / GEO 的底座）

- 每个页面有独立路径，构建时静态生成完整 HTML（正文、标题、描述、canonical、hreflang、JSON-LD 都在首屏 HTML 里，不执行 JS 的 AI 爬虫也能读到）。两个域名各管一种语言（见下文「多语言」），路径结构一致；后台（`/login`、`/console/*`）只有中文且 noindex。
- **路由表**分两个文件：`src/site/links.ts`（前端可用：`Route` 类型、`routePath`、`isIndexable` / `hasEnglish`、`lessonPath`，以及数据 id ↔ slug 的换算）与 `src/site/routes.ts`（只在服务端用：`resolveRoute`（URL → 路由，找不到为 404）、`allRoutes`（静态生成与 sitemap）、`routeModified`、`findInsight`，并 re-export `links.ts`）。**客户端组件（views、components）只能从 `links.ts` 引入**，`routes.ts` 引入了全部文章数据，从客户端引入会把所有文章正文打进全站脚本。数据 id ↔ slug 的换算（`/services/geo`、`/cases/ak-medical`、`/solutions/medical`、`/academy/geo`、`/academy/geo/c-1-1`、`/insights/<slug>`、`/glossary/geo`、`/audit`、`/about`、`/configurator`、`/deal-room`）。
- **服务端入口** `src/site/page.tsx`：解析路由 → `siteMetadata`（标题模板、canonical、hreflang、Open Graph、noindex）→ 输出 JSON-LD（`src/site/schema.ts`：Organization、WebSite、WebPage、BreadcrumbList，以及 Service、Article、Course、LearningResource、VideoObject、DefinedTerm、FAQPage 等）→ 渲染 `src/site/RouteView.tsx`。每个页面的标题与描述只在 `src/site/meta.ts` 定义；`<title>` 超长（中文约 30 个汉字、英文 60 字符）时，`page.tsx` 的 `fitTitle` 去掉「 - 品牌」后缀或换用 `shortTitles`，JSON-LD 与 llms.txt 仍用完整标题。描述分两份：`description` 是页面摘要（JSON-LD 与 llms.txt 用），`metaDescription` 由 `fitDescription` 收敛到 `DESCRIPTION_LIMIT`（中文 110～140 字、英文 165～190 字符；2026-12-22 Bing 扫描把 65～85 字 / 140～160 字符也判为过短，下限因此抬高；`meta.ts` 的 `fillToMin` 从答案与课时要点里按整句补，仍不够的在 `DESCRIPTION_SUFFIX` 登记补足句，只写页面里真实存在的内容），`meta[name=description]`、og 与 twitter 只用后者；`scripts/seo-audit.ts` 对长度和重复做了硬性检查。
- **客户端外壳** `src/site/SiteShell.tsx`（`'use client'`，放在根布局里，站内跳转不重置状态）：Provider、Header / Footer、AI 顾问入口、全局弹窗与 Toast；登录与后台是全屏布局，不显示页眉页脚。旧的 hash 地址（`#/services`、`#/resources`、`#/console/leads`）在这里跳到新路径。
- **文章数据只走 props**：客户端代码不 import `src/data/insights`（主题名用 `src/data/insights/topics.ts`）。服务端的 `src/site/pageData.ts` 按路由算出当前页面需要的文章数据（列表页的摘要、文章页的正文与「更多文章」、服务页与术语页的相关文章、/audit 的测评方法问答），由 `page.tsx` 传给 `RouteView` 的 `data`，再作为 props 交给对应 view。新增需要文章数据的页面时在 `pageData` 补一个分支，不要在 view 里直接引入文章数据。
- `RouteView`（`'use client'`）按路由渲染 `src/views/*`，每个 view 都用 `next/dynamic` 引入（不关 SSR、不传 `loading`，服务端照常输出完整 HTML，浏览器只下载当前页面的分块；新增 view 也这样引入，不要改回静态 import，否则首页要下载所有页面的代码）。views 本身不写 `'use client'`，因为只从 RouteView 引入；它们会在服务端预渲染，所以**渲染阶段不能读 `window` / `localStorage`**（放到 effect 或事件里），日期等也不能用依赖区域设置的格式化，否则水合不一致。服务端代码（`src/site/meta.ts`、`schema.ts`、`llms.ts`、`app/*.ts`）不能 import 调用 `createContext` 的模块，双语类型与 `pick` 从 `src/lib/i18n.ts` 引入。
- 页面间跳转：链接一律用 `next/link` 的 `<Link href={path('/services')}>`（真实 `<a href>`，爬虫能顺着走）；需要逻辑的跳转用 `useSite()`（`src/site/SiteContext.ts`）的 `navigate(path)`、`openBooking`、`goToAudit`（去 `/audit`）、`goToConfigurator(prefill)`、`goToCourseTarget`。学院里的课时链接普通点击打开课程弹窗，新标签页或爬虫进入课时页。
- 导航分组（了解 / 决策）与短标签、全称、`href` 只定义在 `src/components/navigation.ts`，`Header`、`Footer` 共用。
- **站内唯一的测评入口是 AI 可见性测评申请**（组件 `src/views/home/VisibilityAudit.tsx`，只在独立页 `/audit`，首页与导航的「免费测评」按钮都链到这里；提交申请后不在页面出报告，由顾问在后台手动发起测评并联系交付）。其他页面与课程要引导申请时用 `useSite().goToAudit`（进入 `/audit`）；课程「下一步」的目标由 `goToCourseTarget` 分流（方案规划 / 预约 / 测评）。
- 新增页面：在 `src/site/links.ts` 的 `Route` 与 `routePath`、`src/site/routes.ts` 的 `resolveRoute` / `allRoutes` 加路由、在 `src/site/meta.ts` 写标题与描述、在 `RouteView` 加渲染分支、新建 view（以 `PageHeader` 开头，详情页传 `breadcrumbs`）；需要结构化数据时在 `schema.ts` 补一类；要进导航再改 `navigation.ts`。sitemap 与 llms.txt 从路由表和数据自动生成。
- 全局弹窗都在 `SiteShell` 渲染（AI 顾问、预约、我的空间都是第一次打开时才加载脚本并挂载，之后保持挂载），外壳统一用 `src/components/ui/Dialog.tsx`（Esc、焦点圈定、滚动锁定已内置）。`AiConsultantModal` 由 context 控制（`setAiAdvisorOpen` / `triggerAiAdvisorWithQuery(query)` 可带预设问题打开），预约与「我的空间」弹窗由 `useSite()` 打开。
- `Header` 的移动端菜单渲染在 `<header>` 之外：`backdrop-filter` 会让 header 成为 fixed 子元素的定位容器。

### 多语言（中英文）

- **两个域名，两种模式**（同一份代码部署两处，模式由 `src/lib/site.ts` 的 `SITE_MODE` 决定）：**chingeo.com**（Vercel，`SITE_MODE='bilingual'`）英文在根路径、中文在 `/zh/` 前缀下，切换语言不换域名；**yunduanzhijian.com**（阿里云，ICP 备案，`'zh-only'`）只有中文、在根路径，不显示语言切换，`/en/*` 301 到 chingeo.com 同一路径、`/zh/*` 301 到根路径。当前部署的语言是 `SITE_LANG`：`NEXT_PUBLIC_SITE_LANG` 优先，否则看 `NEXT_PUBLIC_SITE_URL` 是不是中文站域名（`next.config.mjs` 同口径）；本地开发默认是 chingeo.com 模式，想看中文站设 `NEXT_PUBLIC_SITE_LANG=zh`。hreflang 互指（`x-default` 指英文页）。**中文规范地址的切换**：中文站上线前 `ZH_CANONICAL='self'`（默认），`chingeo.com/zh/*` 自己是中文规范地址并进 sitemap / llms.txt；yunduanzhijian.com 开通后在 chingeo.com 的 Vercel 环境变量设 `NEXT_PUBLIC_ZH_CANONICAL=cn` 并重新部署，`/zh/*` 的 canonical 改指 yunduanzhijian.com（`/zh/*` 仍可访问，但不再进 chingeo.com 的 sitemap、llms.txt、IndexNow），在 Search Console 里为 yunduanzhijian.com 另建属性并提交它的 sitemap。**中国区只用 yunduanzhijian.com**（只有它能做 ICP 备案），中文站的 canonical、hreflang、sitemap 与结构化数据都写它自己的域名；两个站的 Organization 各用本站域名作 `@id` 与 `url`，在 `sameAs` 里写上对方，页脚底部与关于页也互相显示对方的域名并链接，表明是同一家公司（`site.ts` 的 `SISTER_SITE`，2026-12-26 起不再等 `ZH_CANONICAL=cn`）。验证仅中文站：`NEXT_PUBLIC_SITE_URL=https://yunduanzhijian.com bun run build` 后启动，`bun run seo:qa` 会按首页的 `<html lang>` 自动按仅中文站检查（含 `/zh/*` 跳回根路径、`/en/*` 跳到 chingeo.com）；`tests/zh-only.test.ts` 与 `zh-canonical.test.ts` 分别覆盖仅中文站与 `ZH_CANONICAL=cn`。**ICP 备案**：yunduanzhijian.com 已于 2026-12-17 通过审核（粤ICP备2026209160号，用户提供的工信部通知），页脚底部一行在仅中文站显示并链接 https://beian.miit.gov.cn/（`site.ts` 的 `ICP_RECORD`，`NEXT_PUBLIC_ICP_RECORD` 可覆盖），chingeo.com 不显示。每个站只生成自己该有的页面、sitemap、`.md`、`llms-full.txt` 与 feed（后台 `/login`、`/console` 两站都在根路径、没有 `/zh` 版本）。
- 实现：英文页面物理上在 `app/(en)/en/[[...slug]]`，chingeo.com 用 `next.config.mjs` 的 rewrites 把根路径改写到 `/en`（后台、接口、分享图与静态文件除外）并把 `/en/*` 301 到根路径；中文页面在 `app/(zh)/[[...slug]]`（仅中文站的根路径与后台）与 `app/(zh)/zh/[[...slug]]`（chingeo.com 的 `/zh/` 前缀，另有 `zh/feed.xml`、`zh/llms-full.txt`，`/zh/*.md` 由 rewrites 指向 `md-pages/zh`），两者共用 `src/site/page.tsx` 的 `SitePage`（参数 `place`）。**跨站地址一律用 `pageUrl(path, lang)`**（规范绝对地址：hreflang、canonical、llms.txt、RSS、JSON-LD 用它），站内链接用 `path()` / `localizePath`（chingeo.com 上给中文加 `/zh`，后台路径除外），`splitLocale` 从路径里拆出语言，`listsLang(lang)` 判断某语言的页面规范地址是否在本站（sitemap / llms.txt / IndexNow 用）。`useLang()` → `{ lang, setLang, t(zh, en), tb({ zh, en }), path(p) }`；Header 的 `LanguageSwitch` 是指向同一页面另一种语言的链接（chingeo.com 内是 `/` ↔ `/zh/`，仅中文站不渲染），偏好记在 `localStorage`（`cw_lang`），不做自动跳转。英文品牌名一律写 **ChinGEO**（`src/lib/site.ts` 的 `BRAND`）。
- 组件内文案写成 `t('中文', 'English')`；数据里的标题与描述用 `Bi`（`{ zh, en }`）对象，用 `tb()` 取值。新增页面或文案时两种语言要同时写。
- 数据的英文是覆盖层，按 id 合并到中文数据上，结构保持一致：课程 `src/data/en/courseA–D.ts` 与 `paths.ts`（`courseList(lang)` / `pathList(lang)`）；案例与行业方案 `src/data/en/cases.ts`（`caseList` / `solutionList`）；术语与模板 `src/data/en/resources.ts`（`glossaryList` / `resourceList`）；`serviceIdentity.ts`、`founder.ts`、`servicePackages.ts` 直接带英文字段。改中文数据时要同步英文覆盖层，缺失的 id 会回退到中文。
- 后台（`/login`、`/console/*`）只有中文。AI 顾问的 `/api/gemini/chat` 接收 `lang`，英文时回答全部用英文（提示词指令与 `chatFallbackEn`）。测评报告的分析文本（`audit.ts` 生成的核心发现、建议与探测失败原因）目前仍是中文。
- 英文界面同样不写金额（与中文相同的价格规则）。

### 全局状态与持久化（`src/context/AppContext.tsx`）

- 单一 `AppProvider` / `useApp()` 管理用户、课程进度、诊断记录、方案草案、线索行为、toast 等全部共享状态。
- **本地优先**：所有状态持久化到 `localStorage`（键前缀 `cw_`），首次访问时注入演示数据（访客用户与示例方案）。页面在服务端渲染，所以首屏与水合时状态为空，挂载后才从 `localStorage` 读取（读取完成前不回写，避免覆盖存档）。
- 这里的访客「登录」是本地模拟的（`login()` 生成 `usr-<timestamp>` 形式的 id），与客户后台的真实账号（`AuthContext`）无关，也不写数据库。
- 共享领域类型（`UserProfile`、`DiagnosisRecord`、`SavedProposal`、`LessonProgress`）定义在 `src/lib/types.ts`。

### 线索评分漏斗

`logLeadActivity(action, scoreDelta, meta?)` 是售前漏斗的埋点入口：各 view 在关键交互时调用（诊断、保存方案、预约、高意向对话等）。`leadScore = 25 + Σ scoreDelta`，`currentStage` 据此和诊断/方案数量推导（≥30 为 MQL，≥45 为 SQL，≥60 且有诊断和方案为「商机」），只保存在本地状态里，页面上不展示。`saveDiagnosis`、`saveProposalDraft`、`markLessonComplete` 内部已自动记录行为，不要在调用方重复记录。

### 静态内容

案例可以登记带日期的 AI 回答记录 `aiChecks`（日期、平台、原样提问、结果、截图放 `public/cases/<slug>/`），案例页、`.md` 与 llms-full.txt 自动展示，只登记真实发生、有截图的记录。课程、案例、术语、服务说明（`servicesData.ts`：四项服务的文案、详情页 SEO 标题与常见问题）、服务组合、GEO 洞察文章（`src/data/insights/`）都是 `src/data/*.ts` 中的类型化常量。原来的「模板与白皮书」因为没有可下载的文件已经删除，不要再加没有真实文件的下载项。**网站不公开任何联系电话**（2026-12 起）：页脚、关于页、方案空间、JSON-LD、llms.txt、Markdown 版页面、AI 顾问知识库与 fallback 都只给企业邮箱（`COMPANY.email`）和测评 / 预约入口，新增内容不要写电话号码；销售名单拆成 `src/data/salesTeam.ts`（姓名职务，前端可用）与 `src/server/salesReps.ts`（手机号，只在服务端，用于后台线索分配短信与测评 PDF），号码不要进任何会打进浏览器脚本的文件。创始人资料（关于页与文章署名的 Person）在 `founder.ts`。方案规划页（`/configurator`）的周期、交付物与阶段排期由 `servicePackages.ts` 的 `buildProposalPlan` 生成。内容类改动优先改这些数据文件，不要改组件。

课程视频放在 `public/videos/<课程字母>/<课程编号>.mp4`，由 `coursesData.ts` 的 `Lesson.videoUrl` 引用，课程弹窗与课时页直接播放；同名 `.jpg` 是封面（`ffmpeg -ss 2 -i x.mp4 -frames:v 1 -vf scale=1280:-2 -q:v 5 x.jpg`），时长与上线日期登记在 `src/data/videoMeta.ts`（VideoObject 与 video sitemap 用），对应的 B 站 BV 号登记在 `src/lib/site.ts` 的 `BILIBILI_VIDEOS`。VideoObject 只在中文课时页输出（片源是中文的，英文页不声明），且不带 `embedUrl`：本站 mp4 用 `contentUrl`，B 站地址只放 `sameAs`，别把第三方播放页声明成视频所在页。新增视频建议先压缩（画面流直接复制，音频转 96 kbps AAC，并加 `-movflags +faststart`），B 站投稿清单在 `docs/course-videos.md`（不要放进 `public/`，会被公开访问）。

### SEO / GEO

- 方案与进度见 `docs/seo-geo-plan.md`（技术底座与历史决策）与 **`docs/seo-geo-master-plan-2026-11.md`（2026-11-29 起的下一阶段主方案：中文主战场、行业垂直词、站外权威）**；调研数据在 `docs/research-2026-11/`；文章与术语的写作规范见 `docs/geo-content-guide.md`（先给答案、写清出处、中英文同时写、不写价格、不编造）。规范里还有选词与发布节奏（先看 SERP、一页一词、不设每日篇数上限但不发同质化内容、发布后观察 90 天）；被更正后把规则记入 `docs/seo-lessons.md`，写内容前先读它。
- 「GEO 洞察」文章每篇一个文件 `src/data/insights/<slug>.ts`（类型 `types.ts`，在 `index.ts` 登记），正文是 `src/lib/markdown.ts` 支持的 Markdown 子集，站内链接写相对路径。页面、sitemap、llms.txt 与 Article / FAQPage 结构化数据自动生成。
- 站点身份（正式域名、中英文品牌名、一句话定位、实体消歧说明 `DISAMBIGUATION` 与其他写法 `ALTERNATE_NAMES`（进入 Organization 的 `disambiguatingDescription` / `alternateName`、关于页与 llms.txt）、公司主体 `COMPANY`（营业执照上的全称、信用代码、成立日期、地址、邮箱）、官方账号 `OFFICIAL_ACCOUNTS` / `SAME_AS`）只在 `src/lib/site.ts` 维护；文章署名作者在 `src/data/authors.ts`（Insight 的 `author` 字段），文章页输出作者的 `Person` 并由 Article.author 引用其 @id；新开官方账号（知乎、公众号、头条号、LinkedIn 等）后加进 `SAME_AS`；各平台资料的统一写法见 `docs/entity-profiles.md`。
- `app/robots.ts` 明确放行搜索引擎与 AI 爬虫（含 Bytespider、Doubaobot 等字节系爬虫），只挡 `/api/`。不要屏蔽 AI 爬虫。
- 站长平台验证码走环境变量（`GOOGLE_SITE_VERIFICATION`、`BING_SITE_VERIFICATION`、`BAIDU_SITE_VERIFICATION`、`TOUTIAO_SITE_VERIFICATION`、`SO360_SITE_VERIFICATION`、`SOGOU_SITE_VERIFICATION`），在 `src/site/RootLayout.tsx` 输出为 meta 标签。
- 分享图按页面生成（`src/site/og.tsx`，地址 `/og/<lang>/<路径>`，由 `src/site/ogPath.ts` 的 `ogImagePath` 给出，构建时静态输出；字体是 `assets/og/` 里按 GB2312 裁剪的 Noto Sans SC，标题出现生僻字时按 `assets/og/README.md` 重新裁剪）。首页图的两行标题与 `HomeView` 的 H1 同步。不收录的页面用静态的 `public/og.png`（与首页分享图相同）。页面的更新日期（sitemap 的 `lastmod`、JSON-LD 的 `dateModified`、Markdown 版）由 `routeModified` 给出：文章取 `updatedAt`，「GEO 洞察」列表页取最新文章的日期，其他页面按类别取 `src/lib/site.ts` 的 `PAGE_UPDATED`（首页、服务、案例、学院、术语、测评、关于、方案规划各一项）。**只改实际改了正文的那一类**，样式、页脚、脚本这类改动不改日期：Google 与 Bing 只在 lastmod 持续准确时才采信，全站日期一起变会让它们不再信任。sitemap 不输出 `changefreq` / `priority`（两家都忽略）。
- **Markdown 版页面**（`src/site/markdown.ts`）：每个可索引的内容页在地址后加 `.md` 就是干净的 Markdown 全文（`/services/geo.md`、`/en/glossary/geo.md`，首页 `/index.md`、`/en/index.md`），写给 AI 助手与智能体。构建时由 `app/md-pages/[lang]/[[...slug]]/route.ts` 生成，`next.config.mjs` 的 `rewrites` 把 `*.md` 改写过去；响应带 `X-Robots-Tag: noindex` 与指回 HTML 页的 `Link: rel="canonical"`，页面 `<head>` 用 `<link rel="alternate" type="text/markdown">` 声明。新增一种页面时在 `markdown.ts` 的 `body()` 补对应分支（不补则只有标题与描述）。
- **RSS**（`src/site/feed.ts`）：`/feed.xml`（中文）与 `/en/feed.xml`（英文）列出全部洞察文章，`<head>` 里有 `application/rss+xml` 声明。
- 首页的常见问题在 `src/data/homeFaqs.ts`（页面与 FAQPage 结构化数据共用），回答「是谁、做什么、适合谁、怎么收费」；改服务或案例时一并核对。

## 样式约定（完整规范见 `DESIGN.md`）

以下约定针对官网页面。后台用 antd，主题在 `src/views/console/theme.ts`（色值与 `@theme` 对应）；antd 样式优先级高于 Tailwind 工具类，不要在 antd 组件上用 Tailwind 控制宽度、显示或外边距，详见 DESIGN.md 第 10 节。

- Tailwind v4 通过 `@tailwindcss/postcss`（`postcss.config.mjs`）引入，没有 `tailwind.config`；全局样式 `src/index.css` 在 `app/layout.tsx` 中引入。设计 token 写在 `src/index.css` 的 `@theme` 中，会自动生成对应的工具类；组件类写在 `@layer components` 中。
- **配色是浅色 + 薄荷绿主色**（2026-11 改版，取 WorkBuddy 式的品牌绿）：浅灰绿画布 `canvas`、白色卡片 `surface`、交互绿 `accent` / `link`；品牌薄荷绿 `brand`（`#01c886`）白底对比度不够，只做装饰。
- **只用语义 token，不写 hex、不用 Tailwind 默认色板**：颜色用 `bg-canvas` / `bg-surface` / `bg-surface-raised`、`text-label` / `text-label-secondary`、`border-separator`、`text-link`、`bg-accent` / `bg-accent-soft` / `text-on-accent`、`bg-brand`、`bg-scrim`、`text-success|warning|danger`；字号用 `text-display|headline|title-1|title-2|title-3|intro|body|caption`（自带行高与字重）；圆角用 `rounded-tile|card|control`；缓动用 `ease-apple`。
- 组件类：`layout-wide|text|reading`、`section`、`page-header`、`eyebrow`、`tile` / `card` / `well`（加 `interactive` 可点击）、`btn` + `btn-primary|secondary|neutral` + `btn-sm|lg|block`、`btn-icon`、`link`、`field` / `field-label`、`chip`（`aria-pressed`）、`choice`（`aria-checked`）、`badge`、`meter`、`avatar`、`material`（仅悬浮层）。
- React 基础组件在 `src/components/ui/`：`Dialog` / `DialogBody`、`SegmentedControl`、`PageHeader`、`Slider`、`ScoreRing`（滚动出现的 `Reveal` 已随 2026-12 首页改版删除，营销页只在首页首屏保留一次进场动效）；分数配色用 `tone.ts` 的 `scoreTone`，四项服务的图标与识别色用 `serviceIdentity.ts`。
- 绿色（`link` / `accent`）只用于可交互元素；卡片是白底加 1px `hairline` 细描边，不加阴影、渐变和玻璃效果；不用渐变文字、背景光晕和模糊色块（DESIGN.md 第 11 节的 unslop 审查规则）；标题、按钮、标签不加句号，界面文案不用感叹号；数字用 `tabular-nums`，不用 `font-mono`；字重只用 400 / 600。
- 最小字号 14px（`text-caption`）。`index.css` 仍保留把 `.text-xs`、`.text-[10px]`～`.text-[13px]` 强制为 14px 的兜底规则，但新代码不要使用这些类。
- 不加载 Web 字体（Google Fonts 在国内不可用），字体栈为 SF Pro / 苹方 / 微软雅黑；`<html lang="zh-CN">`。
- 图标统一用 `lucide-react`（全局笔画 1.75），不要把图标装进带底色的小方块。

## 其他注意事项

- **已停止的 FDE 驻场服务**：2026-12 起不再提供，服务页、课程 E（含 3 个视频）、术语、方案规划与 AI 顾问里的相关内容和 `SHOW_FDE` 开关都已删除；“卡点”只剩看不见、读不懂、不被信、接不住四个。旧地址 `/services/fde`、`/academy/fde`（含课时页）、`/glossary/fde` 及其 `.md` 由 `next.config.mjs` 永久跳转到对应列表页，不要删。新增内容不要再写 FDE、驻场工程师或“连不上”；AI 顾问知识库写明不提供驻场服务。服务数与课程数只在 `src/lib/features.ts`（`SERVICE_COUNT_*` 三项、`COURSE_COUNT_*` 四门）维护，涉及数量的文案引用它们。
- **Vercel Web Analytics**：`app/layout.tsx` 渲染 `@vercel/analytics/next` 的 `<Analytics />`。项目在 Vercel 开启 Web Analytics 后才会上报；本地 `/_vercel/insights/script.js` 加载失败属正常现象。
- **Microsoft Clarity**（热力图与会话回放，项目在 Bing Webmaster Tools 里创建）：`src/site/Clarity.tsx` 在挂载后插入脚本，项目 ID 是 `src/lib/site.ts` 的 `CLARITY_PROJECT_ID`。和 `cw.js` 一样只在 `VERCEL_ENV=production` 加载，遵守 `?cw_ignore=1`；`/login`、`/console/*` 不加载，站内跳进后台时由 `SiteShell` 的 `data-clarity-mask` 遮罩整个后台，AI 顾问的对话区同样遮罩。新增展示访客联系方式或客户数据的界面时也要加 `data-clarity-mask="True"`。
- 路径别名 `@/` 指向**仓库根目录**而不是 `src/`（`tsconfig.json`）；现有代码均使用相对路径导入。
- `metadata.json` 是 Google AI Studio 导出时留下的元数据，与部署无关。

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
