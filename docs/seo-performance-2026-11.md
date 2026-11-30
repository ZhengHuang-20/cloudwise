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
