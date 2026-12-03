# 百度 / 360 站长平台开通与大陆访问速度实测

2026-12-03 整理。Bing Webmaster Tools 已开通（`public/BingSiteAuth.xml`）。下面的步骤要用你本人的账号登录平台，我这边没法代登录；需要改代码的地方都已经做好，你只要把平台给的验证码填进 Vercel。

平台菜单名称会改版，以页面实际显示为准。

## 1. 代码里已经准备好的

| 平台 | 验证方式 | Vercel 环境变量 | 输出位置 |
|---|---|---|---|
| 百度搜索资源平台 | HTML 标签验证 | `BAIDU_SITE_VERIFICATION` | `<meta name="baidu-site-verification">` |
| 360 站长平台 | 代码（meta）验证 | `SO360_SITE_VERIFICATION` | `<meta name="360-site-verification">` |
| 搜狗站长平台（可选） | meta 验证 | `SOGOU_SITE_VERIFICATION` | `<meta name="sogou_site_verification">` |
| 头条搜索站长平台（可选） | meta 验证 | `TOUTIAO_SITE_VERIFICATION` | `<meta name="bytedance-verification-code">` |
| 百度普通收录 API | 推送接口 | `BAIDU_PUSH_TOKEN` | `scripts/indexnow.ts`，只在生产构建时推送 |

meta 标签由 `src/site/RootLayout.tsx` 读取环境变量输出。页面是构建时静态生成的，所以**改了环境变量必须重新部署**（Vercel → Deployments → 最新的生产部署 → Redeploy），否则线上 HTML 里没有这个标签，验证会失败。

如果平台只给“文件验证”，把下载的文件发给我，我放进 `public/` 提交即可，效果相同。

## 2. 百度搜索资源平台（ziyuan.baidu.com）

1. 用百度账号登录 → 用户中心 → 站点管理 → 添加网站。
2. 网址填 `https://chingeo.com`（协议选 https）。站点属性选与业务最接近的行业。
3. 验证方式选「HTML 标签验证」，平台会给一段 `<meta name="baidu-site-verification" content="codeva-xxxx" />`，**只复制 `content` 里的值**。
4. Vercel → Project → Settings → Environment Variables，新增 `BAIDU_SITE_VERIFICATION` = 刚才的值，环境选 Production → 保存 → Redeploy。
5. 部署完成后，在浏览器里打开 `https://chingeo.com`，查看源代码能搜到 `baidu-site-verification`，再回平台点「完成验证」。
6. 验证通过后：
   - 普通收录 → sitemap：提交 `https://chingeo.com/sitemap.xml`。新站如果暂时没有 sitemap 入口，先用下面的 API 推送。
   - 普通收录 → API 提交：页面上的接口地址形如 `http://data.zz.baidu.com/urls?site=https://chingeo.com&token=XXXX`，把 `token=` 后面的值填进 Vercel 的 `BAIDU_PUSH_TOKEN`（Production）。之后每次生产部署，`scripts/indexnow.ts` 会把新增和更新过的页面推给百度，失败只打日志、不影响部署。每天的推送额度以平台显示为准。
7. 如果 `www.chingeo.com` 也能打开，也按同样步骤添加并验证一次（带不带 www 是两个主机名，平台通常分开管理）。

## 3. 360 站长平台（zhanzhang.so.com）

1. 用 360 账号登录 → 添加网站 → 填 `https://chingeo.com`。
2. 验证方式选「代码验证」，复制 `<meta name="360-site-verification" content="xxxx" />` 里 `content` 的值。
3. Vercel 新增 `SO360_SITE_VERIFICATION`（Production）→ Redeploy → 回平台点验证。
4. 验证后在「数据提交 → sitemap」提交 `https://chingeo.com/sitemap.xml`。

搜狗、头条搜索的流程相同，变量名见第 1 节的表。四个平台的验证码可以一次填完，只部署一次。

## 4. 开通后告诉我

- 各平台是否验证成功；
- 百度「抓取诊断」用首页、一个服务页和一篇文章各测一次，把结果截图发我（看百度蜘蛛能否正常抓到正文）。

## 5. 大陆访问速度实测

### 为什么现在没有实测数据

这次会话的云端环境不允许访问外部测速服务（Globalping 接口被网络规则拦截，开放网络的申请没有通过），所以**这里没有填任何测速结果**，下面是请你执行的步骤。如果之后愿意放行 `api.globalping.io` 一个域名，我可以直接从国内与香港的探测节点跑一遍并填表。

### 用国内测速网站自测（约 10 分钟）

任选一个即可，建议用两个交叉看：

- ITDOG（itdog.cn）：「网站测速」与「HTTP 测速」，覆盖各省电信 / 联通 / 移动节点
- 拨测（boce.com）
- 17CE（17ce.com）
- 站长之家 ping 检测（ping.chinaz.com）

**测哪些地址**

| 地址 | 为什么测 |
|---|---|
| `https://chingeo.com/` | 首页 |
| `https://chingeo.com/services/geo` | 核心服务页 |
| `https://chingeo.com/insights` | 文章列表（页面较大） |
| `https://chingeo.com/audit` | 测评页（获客入口） |

**每个地址记录**（截图或导出表格都可以）：

| 指标 | 说明 |
|---|---|
| 解析到的 IP | 看是否解析到 Vercel 的地址，有没有被解析异常 |
| 失败 / 超时节点数 | 有省份完全打不开，比慢更严重 |
| 首字节时间（TTFB） | 我们的测评把 800 毫秒以内算满分，可以用同一个标准 |
| 总下载时间 | 页面完整加载 |

把截图发给我，我整理进这份文件的「结果」一节，并给出处理建议。

### 结果出来后的处理思路（先测再定，不预设结论）

- **各地都能打开、首字节大多在 800 毫秒以内**：不用动。
- **能打开但普遍偏慢**：可以考虑在香港节点放一层 CDN 或反向代理（不需要 ICP 备案），对外域名不变。
- **部分省份打不开或经常超时**：需要考虑大陆节点。大陆的 CDN 或服务器要求域名完成 ICP 备案，备案需要公司主体材料，周期以管局审核为准。
- 海外买家是主要受众，所以无论选哪种方案，都要同时保证海外访问速度不下降（可以用 PageSpeed Insights 复测）。

### 结果

（待填：测试日期、工具、节点数、各地址的 TTFB 中位数与失败节点。）
