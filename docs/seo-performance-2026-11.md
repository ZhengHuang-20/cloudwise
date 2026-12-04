# 性能基线（Core Web Vitals / Lighthouse，2026-11-29）

> 方法：全局 Lighthouse 13.6（Chromium headless，移动端默认节流）对生产站与本地构建各跑一次；PageSpeed Insights API 当日配额用尽（429），未用 API。
> 注意：Lighthouse 是实验室数据，不等于真实用户 CWV；生产数据看 Vercel Speed Insights / GSC 的 Core Web Vitals 报告。

## 结果

| 页面 | 环境 | Performance | Accessibility | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| 首页 `/` | 生产 https://chingeo.com | **98** | 97 | **100** | 1.8 s | 0 | 60 ms |
| `/services/geo` | 生产 | **98** | **100** | **100** | 1.5 s | 0 | — |
| `/solutions/manufacturing` | 本地构建 | **100** | **100** | **100** | 0.8 s | 0 | — |

首页其余指标：FCP 1.8 s，Speed Index 2.6 s，TTFB 200 ms，页面总大小 389 KiB。

## 2026-11-29 复测（可访问性修复后）

| 页面 | 环境 | Performance | Accessibility | Best Practices | SEO | 备注 |
|---|---|---|---|---|---|---|
| 首页 `/` | 本地构建 | **100** | **100** | 96 | **100** | 修复 `success` 文字对比度后，a11y 从 97 → 100；best-practices 仅剩匿名访问 `/api/auth/me` 的 401 控制台报错（预期行为） |

## 2026-11-29 追加验证（内容页与索引页）

| 页面 | Performance | Accessibility | Best Practices | SEO | LCP |
|---|---|---|---|---|---|
| `/insights/ai-crawler-logs`（长文 + 表格） | **100** | **100** | 96 | **100** | 0.9 s |
| `/solutions`（行业方案索引） | **100** | **100** | 96 | **100** | 0.8 s |

## 2026-12-04 PageSpeed 问题处理

起因：PageSpeed Insights 移动端（生产站，2026-12-04）性能 97 / 无障碍 97 / 最佳做法 96 / SEO 100，列出的问题与处理如下。本地复测用 Lighthouse 12（Chromium headless、移动端默认节流），本地 CPU 慢，模拟 LCP 偏高，只用来做前后对比。

| 问题 | 原因 | 处理 |
|---|---|---|
| 无障碍：对比度不足 | 测评申请表单「只给顾问参考…」用了 `text-label-tertiary`（3.09:1） | 改为 `text-label-secondary`；测评报告里探测失败的详情同样处理。本地无障碍 96–97 → **100** |
| 最佳做法：控制台报错 | 匿名访客请求 `/api/auth/me` 得到 401 | 匿名时返回 200 `{ user: null }` |
| 减少未使用的 JavaScript（64 KiB） | `RouteView` 静态引入全部 24 个页面 view，所有页面的代码都进了首屏脚本；三个全局弹窗也在首屏脚本里 | view 改为 `next/dynamic`（保留 SSR）；弹窗第一次打开时才加载。首页第一方 JS 传输量 343 KiB → **228 KiB**，未使用 JS 64 → 23 KiB（剩下的是 react-dom，框架本身） |
| 强制自动重排（`/cw.js`，约 100 ms） | 脚本一加载就读 `scrollHeight` 计算滚动深度，当时 React 正在水合 | 加载时不再读；滚动时每帧最多读一次，离开页面上报前补读一次 |
| 改进图片传送（13 KiB） | 页眉页脚 logo 用 235×204 的 PNG（13.4 KiB），显示 32×28 | 新增 `logo-mark-64.webp`（3.1 KiB）与 `-96.webp`（5.0 KiB）配 `srcSet`；原 PNG 保留给结构化数据与分享图 |
| 缓存生命周期（cw.js 1 小时） | 嵌入外部网站的脚本要能 1 小时内更新 | 本站改用 `/cw.js?v=<内容指纹>`，长期缓存（`immutable`）；外部网站的 `/cw.js` 不变。Clarity 的 1 天缓存由微软设定，改不了 |
| 渲染阻塞请求（CSS 12.5 KiB，约 180 ms） | 全站一个 Tailwind CSS 文件 | 试过 `experimental.inlineCss`：渲染阻塞提示消失，但 Next 会在 RSC 数据里再放一份 CSS，HTML 变大，本地 TBT 从约 150 ms 涨到约 300 ms，性能分下降，**不采用** |
| 旧版 JavaScript（约 15 KiB） | Next 内置的 polyfill 模块（`Array.prototype.at`、`flat`、`Object.hasOwn` 等），实际约 1.4 KiB，Lighthouse 的估算偏大 | 框架内部固定引入，没有官方开关，不做处理 |
| 网络依赖关系树 / 预连接 | 关键路径只有 HTML → CSS，没有需要预连接的第三方源 | 无需处理 |

## 结论

- 技术底座已达「好」区间（LCP < 2.5 s、CLS = 0、TBT < 200 ms），不需要为 CWV 单独做优化；
- 生产与本地差异主要来自网络与 CDN，本地数字不作对外承诺；
- 新增页面（行业方案、选型、费用、区域）没有引入性能回归，构建产物仍是纯静态预渲染。

## 复测方法

```bash
# 需要本机装有 Chrome / Chromium
export CHROME_PATH="/path/to/Chrome"
lighthouse https://chingeo.com/ --output=json --output-path=lh.json \
  --only-categories=performance,seo,accessibility,best-practices \
  --chrome-flags="--headless=new --no-sandbox --disable-gpu"
```

建议每季度复测一次，或在换框架版本 / 加大量脚本后复测；日常以 Vercel Speed Insights 与 GSC 的 CWV 报告为准。
