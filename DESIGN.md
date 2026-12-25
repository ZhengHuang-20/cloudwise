# 云端智荐 · 设计规范

> 版本 1.2 · 2026-12（第二期：服务页与案例页改为专题页模板，见 4.1.1）；1.1 · 2026-12（官网改版：导航、页脚、首页模板、引用角标与行动条，见 `docs/site-redesign-plan-2026-12.md`）；1.0 · 2026-09
> 基准：Apple Human Interface Guidelines 的排版与交互规则 + WorkBuddy 式的浅色薄荷绿配色（2026-11 改版），针对简体中文排版与 B2B 出海售前场景做了取舍。
> 实现：token 与组件类在 `src/index.css`，React 基础组件在 `src/components/ui/`。**本文档与这两处代码必须保持一致；改其一，同步改其余。**
> 适用范围：第 0～9 节约束官网（营销页）。登录页与客户后台（`/login`、`/console/*`）改用 antd，规则见第 10 节。

---

## 0. 十条铁律（速查）

1. **一屏一事。** 每个章节只讲一件事：一个标题、一段导语、最多两个行动按钮。
2. **绿色只属于交互。** `link` 与 `accent` 只用于按钮、链接、焦点、选中态；品牌薄荷绿 `brand` 只做装饰。强调靠深色文字和字重，不靠绿色（首页标题也一样，2026-12 起不再有例外）。
3. **层级靠字号和灰度，不靠框。** 卡片内部用留白和分隔线组织信息，最多嵌套一层（`tile` → `well`）。
4. **平面优先。** 卡片是白色 `surface` 加 1px `hairline` 细描边，不加阴影和渐变。毛玻璃材质只给悬浮层用。
5. **只用 token。** 颜色、字号、圆角、缓动一律取自 `@theme`。不在组件里写 hex，也不写 `text-[13px]`。
6. **最小字号 14px**（`text-caption`）。层级靠颜色对比拉开，不靠把字缩小。
7. **数字用 `tabular-nums`，不用等宽字体。** 等宽字体只用于代码、SQL、URL 和密钥输入。
8. **按钮不带图标**（加载、下载、复制、发送除外）。文案以动词开头，不超过 8 个字。
9. **可点击的一定是 `<button>` 或 `<a>`**，并且有可见的焦点环。弹窗一律用 `Dialog`。
10. **文案中英文同时提供。** 中文为默认界面，英文界面通过 `t(zh, en)` 取值（见第 5 节）。不写英文大写眉标，不加装饰性的英文括注，不用 emoji 和感叹号。

---

## 1. 设计原则

| 原则 | 含义 | 在本站的落地 |
| --- | --- | --- |
| **内容为先** Deference | 界面退后，让内容和数据说话 | 浅灰绿画布、白色细描边卡片，背景不加光晕和渐变；大数字和结论优先展示 |
| **清晰** Clarity | 每个元素只有一种解读 | 统一的 8 级字号阶梯；状态色只表达状态；按钮文案说清结果 |
| **层次** Depth | 用层级和动效表达空间关系 | 画布 → 卡片 → 内嵌块三级表面；弹窗从底部/中心浮起 |
| **克制** Restraint | 能删就删 | 每屏最多一个主按钮；全站不用渐变文字和彩色光晕 |
| **一致** Consistency | 同样的事永远用同样的方式做 | 同一组件、同一 token、同一文案语气；服务识别色全站一致 |
| **人人可用** Accessibility | 无障碍是底线，不是加分项 | AA 对比度、键盘可达、`aria` 语义、尊重减少动效设置 |

**适用对象**：出海企业的老板、外贸总监、IT 负责人。他们时间少、决策重，所以界面要让人第一眼抓到结论，第二眼看到依据，第三眼知道下一步点哪里。

---

## 2. 设计 Token

### 2.1 颜色（浅色 · 薄荷绿主色）

> 2026-11 改版：从 Apple 式纯黑深色界面改为浅色界面，主色取 WorkBuddy 式的薄荷绿，辅色都从这个绿色推出来。整体是浅灰绿画布、白色卡片、绿色交互。

**主色体系**：品牌绿和交互绿分开用。薄荷绿 `#01C886` 放在白底上对比度只有 2.2 : 1，所以只做装饰；按钮、链接这类要读的元素改用同一色相、压暗后的交互绿。

```
brand         #01C886   品牌薄荷绿：色点、引用竖线、选中光环（装饰，不承载文字）
accent        #00845A   交互绿：主按钮、用户消息气泡、选中描边、导航指示条
 ├─ hover/link #00774F  悬停、文字链接、选中态文字
 ├─ active     #006A46  按下
 └─ soft       #E6F7EF  浅绿底：选中 chip、选中 choice、头像、后台菜单选中项
```

**表面层级**：同一时间最多出现三层。

```
canvas  #F5F7F6   页面画布（带一点绿的浅灰）
 └─ surface  #FFFFFF   tile / card（1px hairline 描边；悬停底色 #FAFCFB，描边转为主色 40%）
     └─ surface-raised  #F0F4F2   well：卡片内的分组、指标块、聊天气泡（悬停 #E7EEEA）
```

| Token | 值 | Tailwind 类 | 用途 |
| --- | --- | --- | --- |
| `canvas` | `#f5f7f6` | `bg-canvas` | 页面背景、移动端菜单、页脚 |
| `surface` | `#ffffff` | `bg-surface` | tile、card、弹窗面板、输入框 |
| `surface-hover` | `#fafcfb` | `hover:bg-surface-hover` | 可点击卡片、列表行的悬停态 |
| `surface-raised` | `#f0f4f2` | `bg-surface-raised` | well、AI 回复气泡、表头 |
| `surface-raised-hover` | `#e7eeea` | — | 可点击 well 的悬停态 |
| `separator` | `#e4e9e7` | `border-separator` / `divide-separator` | 分隔线、进度条轨道 |
| `separator-strong` | `#cbd3cf` | `border-separator-strong` | 输入框描边、滑块轨道 |
| `hairline` | `rgb(18 38 30 / .08)` | `border-hairline` | tile / card 与悬浮材质（导航、浮动按钮、Toast）的细描边 |
| `scrim` | `rgb(10 24 18 / .45)` | `bg-scrim` | 弹窗遮罩 |
| `label` | `#15201b` | `text-label` | 主文字、标题 |
| `label-secondary` | `#55615c` | `text-label-secondary` | 正文辅助、说明、元信息 |
| `label-tertiary` | `#8a9590` | `text-label-tertiary` | **仅限**占位符、禁用态、装饰性箭头 |
| `brand` | `#01c886` | `bg-brand` | 品牌薄荷绿，只做装饰（在线点、引用竖线） |
| `link` | `#00774f` | `text-link` | 文字链接、描边按钮、焦点环、选中态文字 |
| `accent` | `#00845a` | `bg-accent` | 主按钮、用户消息气泡、选中描边、导航指示条 |
| `accent-hover` / `accent-active` | `#00774f` / `#006a46` | — | 主按钮的悬停与按下 |
| `accent-soft` | `#e6f7ef` | `bg-accent-soft` | 选中 chip / choice、头像、浅绿提示底 |
| `on-accent` | `#ffffff` | `text-on-accent` | 绿色底上的文字 |
| `fill` / `fill-hover` | `rgb(18 38 30 / .06 / .1)` | `bg-fill` | chip、分段控件轨道、中性按钮、图标按钮 |
| `thumb` | `#ffffff` | — | 分段控件的选中滑块（白色浮起 + 绿字） |

**对比度**（WCAG 2.1，已核算）：

| 前景 / 背景 | canvas | surface | surface-raised |
| --- | --- | --- | --- |
| `label` #15201b | 15.6 : 1 | 16.7 : 1 | 15.1 : 1 |
| `label-secondary` #55615c | 6.0 : 1 | 6.5 : 1 | 5.8 : 1 |
| `link` #00774f | 5.2 : 1 | 5.6 : 1 | 5.1 : 1 |
| `label-tertiary` #8a9590 | 2.9 : 1 ✗ | 3.1 : 1 ✗ | ✗ |
| `brand` #01c886 | 2.0 : 1 ✗ | 2.2 : 1 ✗ | ✗ |
| 白字 / `accent` #00845a | 4.7 : 1（主按钮文字加粗到 600） | | |

`label-tertiary` 与 `brand` 达不到 AA，所以不能承载任何必读信息。

**状态色**：只表达状态，不做装饰。都压暗到白底与画布上 ≥ 4.5 : 1，可以直接作文字色。

| Token | 值 | 语义 |
| --- | --- | --- |
| `success` | `#136b2e` | 健康、已完成、正向增长、已提及（比主色偏黄，避免和交互绿混淆） |
| `warning` | `#a35300` | 需关注、中等风险、误区提示 |
| `danger` | `#c42a24` | 断点严重、流失金额、错误、未提及 |

**分数 → 颜色**：唯一的映射写在 `ui/tone.ts`，不要在组件里另写一套。

| 分数 | 颜色 | 含义 |
| --- | --- | --- |
| ≥ 75 | `success` | 健康 |
| 50 – 74 | `warning` | 需关注 |
| < 50 | `danger` | 断点严重 |

状态徽标写法：`badge bg-success/15 text-success`（背景用同色 15% 透明度）。

**服务识别色**：`ui/serviceIdentity.ts` 集中定义。以主色为锚点取一组颜色（青蓝、靛蓝、紫、绿），在白底上都 ≥ 3 : 1。**只用在图标和小色点上**，不用于文字、按钮或大面积背景。

| 服务 | 代号 | 图标 | Token | 值 |
| --- | --- | --- | --- | --- |
| 外贸独立站 | A | Globe | `svc-site` | `#0b8fc9` |
| 谷歌 SEO | B | Search | `svc-seo` | `#4f6bed` |
| GEO 优化（含社媒运营） | C | Sparkles | `svc-geo` | `#8b5cf6` |
| AI 客服 | D | Bot | `svc-chat` | `#00a06a` |

**首页标题不用绿字**（2026-12 改版取消了原来第二行的 `text-accent`）：标题统一用正文色，首屏的重点交给右侧的 AI 回答示意图；单个词组变色强调是模板痕迹。分享图（`src/site/og.tsx` 的首页图）同样只用正文色，眉标用 `link`。

**不用渐变文字，也不用背景光晕。** 渐变文字、内容背后的径向彩色光晕、模糊色块都是典型的 AI 生成痕迹（2026-11 按 unslop 审查移除，见第 11 节）。页面背景一律是纯色 `canvas`，绿色只出现在按钮、链接、选中态和数据里。

### 2.2 字体

**字体栈**（`--font-sans`）：`-apple-system` → SF Pro SC / SF Pro → **PingFang SC** → Hiragino Sans GB → Helvetica Neue → **Microsoft YaHei** → Arial。

- 不加载任何 Web 字体。Google Fonts 在中国大陆无法稳定访问，而系统字体在 Apple 设备上就是 SF Pro 与苹方，在 Windows 上是微软雅黑，这正是我们要的效果。
- `<html lang="zh-CN">` 必须保留，浏览器靠它选中文字形，读屏软件靠它选中文发音。

**字号阶梯**：通过 `@theme` 的 `--text-*` 生成，每个类自带行高、字重、字距。标题字号用 `clamp()` 随视口连续缩放，不用写断点。

| 类 | 移动 → 桌面 | 行高 | 字重 | 用途 |
| --- | --- | --- | --- | --- |
| `text-display` | 40 → 80px | 1.06 | 600 | **仅首页 Hero** |
| `text-headline` | 32 → 56px | 1.1 | 600 | 页面 H1、首页章节标题、关键大数字 |
| `text-title-1` | 28 → 40px | 1.12 | 600 | 大卡片标题、指标大数字 |
| `text-title-2` | 24 → 28px | 1.2 | 600 | 卡片标题、区块标题 |
| `text-title-3` | 21px | 1.3 | 600 | 小卡片标题、面板标题、弹窗标题 |
| `text-intro` | 19 → 21px | 1.52 | 400 | 标题下的导语、重点结论 |
| `text-body` | 17px | 1.6 | 400 | 正文、按钮、表单输入、列表 |
| `text-caption` | 14px | 1.45 | 400 | 元信息、标签、脚注、徽标（**全站最小字号**） |

`.eyebrow`（17 → 21px，600，`label-secondary`）用于标题上方的小标题。

**字重只用两档**：400（正文）与 600（`font-semibold`，标题和强调）。不用 500、700 及以上。

**中文排版规则**

- 字距为 0，仅 `text-display` / `text-headline` 自带 -0.015em / -0.005em 的轻微收紧。不再用 `tracking-*`。
- 中文与英文、数字之间加一个半角空格（`AI 客服`、`60 组`），数字与单位之间也加（`8 ~ 12 周`、`30 分钟`）。
- 使用全角标点。区间用 `~`，并列用 `·` 或 `、`。
- 标题默认启用 `text-wrap: balance`。如果长标题在词组中间断行，就把词组包进 `<span className="inline-block">`，让它只在词组之间换行：

  ```tsx
  <h2 className="text-headline">
    <span className="inline-block">见销售之前，</span>
    <span className="inline-block">先看清问题与方案。</span>
  </h2>
  ```

- 导语段落宽度不超过 `max-w-2xl`（约 32 个汉字每行）。
- 不用斜体（中文没有真斜体，会被机械倾斜），不用全大写。

### 2.3 间距与布局

**4pt 基准**：常用值为 4 / 8 / 12 / 16 / 20 / 24 / 32 / 40 / 48 / 64 / 80，即 Tailwind 的 1 / 2 / 3 / 4 / 5 / 6 / 8 / 10 / 12 / 16 / 20。

**容器**

| 类 | 最大宽度 | 用途 |
| --- | --- | --- |
| `layout-wide` | 1216px | 首页各区块、卡片网格、工具页、页脚 |
| `layout-text` | 1008px | 页头与评估工具 |
| `layout-reading` | 752px | 长文阅读 |

左右边距：移动端 24px，≥ 768px 时 32px（已内置在容器类里）。

**垂直节奏**

- `.section`：章节上下内边距 72 → 140px。相邻章节的第二个用 `pt-0`，避免间距叠加。
- `.page-header`：页头上 56 → 96px，下 40 → 64px。
- 页面末尾统一留白：`pb-[clamp(4.5rem,2.5rem+6vw,8.75rem)]`。

**栅格**

- 卡片间距：移动端 `gap-4`（16px），桌面 `gap-5`（20px）。
- tile 内边距：24 → 40px，已内置在类里；card 为 24px；well 为 20px。
- 首页服务区用 6 列 bento：三张服务卡各占 2 列；平板两列时第三张占满一行。
- 工具页左右分栏为 7 : 5，结果栏在 `lg` 以上 `sticky top-20`。

**断点**：`sm` 640 · `md` 768 · `lg` 1024（桌面导航出现）· `xl` 1280。

### 2.4 圆角

| Token | 值 | 用于 |
| --- | --- | --- |
| `rounded-tile` | 28px | 页面级大面板（tile）、弹窗 |
| `rounded-card` | 18px | 卡片、well、列表分组 |
| `rounded-control` | 12px | 输入框、选项卡片、内嵌小块 |
| `rounded-full` | — | 按钮、chip、分段控件、徽标、头像 |

**同心规则**：内层圆角不大于外层圆角减去内边距。所以 tile 里嵌 well 用 18px，well 里再有元素只能用 12px 或更小。

### 2.5 材质与层级

毛玻璃 `.material`（`rgb(255 255 255 / .78)` + `saturate(180%) blur(20px)`）**只用于悬浮层**：全局导航、浮动 AI 按钮、Toast。卡片和面板一律不用。

> 注意：`backdrop-filter` 会让元素成为 `position: fixed` 子元素的定位容器。所以悬浮层内部不要再放 fixed 元素（移动端菜单因此渲染在 `<header>` 之外）。

| z-index | 层 |
| --- | --- |
| 0 | 内容 |
| 40 | 全局导航（sticky）、浮动 AI 按钮 |
| 45 | 移动端菜单 |
| 50 | 弹窗与遮罩 |
| 60 | Toast |
| 70 | “跳到主要内容”链接 |

阴影只用于弹窗、导航下拉菜单、浮动按钮和 Toast 这类悬浮层，统一用带绿调的浅阴影（`rgb(18 38 30 / .14～.22)`），不用纯黑阴影。卡片不用阴影，靠白底与 hairline 描边和画布区分。

### 2.6 动效

- **缓动**：`ease-apple` = `cubic-bezier(0.28, 0.11, 0.32, 1)`，与 apple.com 一致。
- **时长**：悬停与按下 200ms；组件状态切换 240–300ms；弹窗与首屏进场 360ms。

| 可用动画 | 类 / 组件 | 场景 |
| --- | --- | --- |
| 淡入 | `animate-fade-in` | 切换 tab 后的内容、结果面板 |
| 弹窗浮起 | `animate-sheet-in` | Dialog（已内置） |
| Toast 下落 | `animate-toast-in` | Toast（已内置） |
| 侧栏滑入 | `animate-slide-in` | AI 顾问的 CRM 透视栏 |
| 首屏进场 | `motion-safe:animate-sheet-in` | **仅**首页首屏的示意图，一次 |
| 旋转 | `animate-spin` | 仅用于加载图标 |

**禁止**：`animate-pulse` 呼吸点、弹跳、悬停上浮（`translateY`）、悬停缩放大卡片、发光阴影、按下缩放。

`prefers-reduced-motion: reduce` 时，所有动画和过渡已在全局降为瞬时。滚动出现（原 `<Reveal>`）已在 2026-12 改版时删除：每个区块都淡入上移显得廉价，营销页只保留首屏一次进场。

### 2.7 图标

- 统一使用 `lucide-react`，笔画在全局压到 1.75，接近 SF Symbols 的粗细。
- 尺寸：行内 16px（`h-4 w-4`）；列表前导 20px（`h-5 w-5`）；列表状态 24px（`h-6 w-6`）；卡片识别 32px（`h-8 w-8`）。
- 颜色：默认继承文字色。服务图标用服务识别色；状态图标用状态色（`Check` → success，`AlertTriangle` → warning）。
- 图标直接放置，**不要装进带描边或底色的小方块**。
- 纯图标按钮必须有 `aria-label`。

---

## 3. 组件规范

### 3.1 按钮

| 变体 | 类 | 外观 | 何时用 |
| --- | --- | --- | --- |
| 主按钮 | `btn btn-primary` | 实心绿、白字 600 | 本视图最重要的一个动作，**每个视图（或每个结果面板）最多一个** |
| 次按钮 | `btn btn-secondary` | 绿色描边，悬停变实心 | 与主按钮并列的第二个动作 |
| 中性按钮 | `btn btn-neutral` | 灰色填充 | 工具性动作：复制、下载、邀请、标记完成 |
| 文字链接 | `link` + `<ChevronRight />` | 绿字加 › | 第三个动作、“了解更多”、“查看全部” |
| 图标按钮 | `btn-icon` | 36px 灰色圆形 | 关闭、账户、重播 |
| 行动条按钮 | `btn btn-inverse` / `btn btn-outline-inverse` | 白底绿字 / 白色描边白字 | **只**放在实色绿底的行动条 `band-accent` 上（首页结尾），分别对应主按钮与次按钮 |

| 尺寸 | 类 | 高度 | 字号 |
| --- | --- | --- | --- |
| 小 | `btn-sm` | 36px | 14px：只用于导航栏和密集的工具栏 |
| 默认 | — | 44px | 17px |
| 大 | `btn-lg` | 52px | 17px：首页 Hero、表单提交、页面收尾的行动区 |

- 全宽按钮加 `btn-block`。
- 按钮组：主按钮在前（左或上），次按钮在后。移动端纵向排列（`flex-col sm:flex-row`）。
- 禁用态由 `disabled` 属性触发，自动变为 42% 不透明度。**不要用改颜色的方式表示禁用。**
- 加载态：替换文案为 `<Loader2 className="animate-spin" />正在…`，同时禁用按钮。
- 按钮文案以动词开头，不超过 8 个字：“开始评估”、“预约专家诊断”、“保存并进入方案空间”。不要写成“立即智能评估出海 GEO & SEO →”。

### 3.2 链接

`<button className="link">查看全部案例<ChevronRight /></button>`。在可点击卡片内，链接只作视觉提示，放在 `<span className="link">` 里，由整张卡片承担点击。卡片悬停时，› 右移 2px（`group-hover:translate-x-0.5`）。

### 3.3 表面：tile、card、well

| 类 | 圆角 | 内边距 | 用于 |
| --- | --- | --- | --- |
| `tile` | 28px | 24 → 40px | 页面级区块：工具面板、服务详情、案例详情 |
| `card` | 18px | 24px | 网格中的小卡片：文章、角色路径、套餐 |
| `well` | 18px | 20px | tile 内的分组：指标块、建议框、实测问答 |

- 可点击的 tile 或 card：用 `<button className="tile interactive group …">`，悬停只改变背景色。
- tile 内部**优先用分隔线组织**：`border-t border-separator pt-8`，列表用 `divide-y divide-separator`。只有需要成组对比的内容（并排的指标、前后对比）才用 well。
- 不允许 well 套 well，也不允许 tile 套 tile。

### 3.4 表单

```tsx
<label htmlFor="booking-name" className="field-label">您的称呼</label>
<input id="booking-name" className="field" placeholder="如 张总 / 李总监" autoComplete="name" required />
```

- 标签放在输入框**上方**（`field-label`：14px，600），并通过 `htmlFor` / `id` 关联。**不能只用 placeholder 代替标签。**
- placeholder 只写示例，以“如”开头。
- 输入框（`field`）高 48px，Hero 的主输入框用 `field field-lg`（56px）。聚焦时：主色描边加 3px 薄荷绿光环。
- `select.field` 自带 chevron；`textarea.field` 最小高度 128px，可纵向拉伸。
- 补充说明放在输入框下方：`mt-2 text-caption text-label-secondary`。
- 必填项加 `required`，联系方式加 `autoComplete`。
- 滑块一律用 `<Slider label value min max step onChange format />`，自带标签、读数和已填充轨道。只有数值本身带语义时（例如流失率），才改读数颜色和 `trackColor`。
- 开关（switch）：`<input type="checkbox" role="switch" className="peer sr-only">` 加视觉轨道，写法参考方案规划页的“私有化部署”。

### 3.5 选择控件：三种，别混用

| 组件 | 外观 | 语义 | 用于 |
| --- | --- | --- | --- |
| `SegmentedControl` | 浅灰轨道，选中项为浮起的白色滑块 + 绿字 | `role="tablist"`，←/→ 键切换 | **切换视图**。页面级用 `size="lg"`（学院课程、案例/方案），面板内用默认尺寸 |
| `chip` + `aria-pressed` | 灰色胶囊，选中后为浅绿底、绿字、绿色细描边 | 切换按钮 | **筛选和多选**：术语分类、接入渠道、示例快捷试测、页内索引 |
| `choice` + `role="radio"` + `aria-checked` | 描边卡片，选中后为 2px 绿色描边 + 浅绿底 | 单选组 | **有说明文字的单选项**：诊断会形式、课后自测、套餐 |

选中态由 aria 属性驱动样式，不要另写 `isActive ? … : …` 的类名分支。

### 3.6 徽标

`badge`：14px，600，胶囊形。默认是灰底灰字，用于中性标签（“最受欢迎”“旗舰工具”、分类名）。表示状态时叠加状态色：`badge bg-success/15 text-success`。**徽标不能点击。**

### 3.7 数据展示

- **大数字**：`text-headline` 或 `text-title-1`，加 `tabular-nums`，单位放在后面：`<span className="ml-1 text-title-3 text-label-secondary">分</span>`。
- **得分**：`<ScoreRing value={42} caption="/ 100" />`，颜色按分数自动取值。
- **进度或占比**：`<div className="meter"><span className={TONE_BG[tone]} style={{ width }} /></div>`，6px 高。
- **键值对**：`<dl>` 配 `divide-y divide-separator`，键为 `text-label-secondary`，值右对齐。
- **前后对比**：`47 → 95`，旧值用 `label-secondary`，新值用 `success`。
- **带出处的客户数据**：用 `src/components/CaseData.tsx` 的三件套。`CiteStats`：标签在上（`text-caption` + 角标），数字贴底对齐（`text-title-1`，`sm` 起 `text-headline`），窄屏 4 列改 2 列；`Milestones`：带日期的里程碑（品牌绿圆点 + 细线，日期用 `shortDate`，不用 `Intl`）；`SourceNotes`：同一块底部的编号来源。数字只取 `docs/fact-check.md` 里已核实的数据。

### 3.8 弹窗 Dialog

```tsx
<Dialog open={isOpen} onClose={onClose} size="lg" title="预约 1 对 1 出海诊断会" description="带着测评报告进会议，直奔实质方案。">
  <DialogBody>…</DialogBody>
</Dialog>
```

- 尺寸：`md` 576px（设置类）· `lg` 768px（表单、课时、个人空间）· `xl` 1024px（带侧栏的 AI 顾问、销售情报）。
- 结构：标题栏（可选的 `leading` 头像、标题、描述、`actions`、关闭按钮）→ 可选的分段控件栏 → `DialogBody` 滚动区。
- 已内置的行为：Esc 关闭、点击遮罩关闭、Tab 焦点圈定、打开时聚焦面板、关闭时把焦点还给触发按钮、锁定背景滚动、多层弹窗只响应最上层。
- 移动端从底部弹出（上圆角、全宽），`sm` 以上居中显示。
- 成功态：居中的 `CheckCircle2`（56px，success），加一个 `text-title-2` 标题、一句说明和一个次按钮“完成”。重新打开弹窗时要回到初始状态。

### 3.9 导航

- **全局导航**（2026-12 改版）：52px 高，毛玻璃。左侧品牌（点击回首页）；中间依次为「服务 ▾」「案例」「行业方案」「资源 ▾」「关于」，一级共 5 项，短标签 2–5 个字；右侧依次为语言切换、登录（安静的文字链接 `.nav-text-link`，不做成按钮）、「免费测评」小号主按钮、账户图标按钮。导航里只有这一个按钮，固定在最右。导航项、品牌与语言切换都是真实链接（`<a href>`），搜索引擎能顺着链接发现页面。当前所在栏目为绿字（`link`），底部有 2px 绿色指示条（`accent`），当前页的链接标注 `aria-current="page"`。
- **下拉菜单**：「服务 ▾」是 2 × 2 的四项服务（识别图标 + 名称 + 一句话），底部一行是「全部服务 · GEO 费用与合作方式 · 方案规划」；「资源 ▾」是单列（GEO 洞察、出海学院、术语百科、AI 平台优化、GEO 服务商怎么选）。鼠标悬停或点击打开；键盘用 Enter / 空格 / ↓ 打开，Esc 关闭并把焦点还给按钮，焦点移出或点击别处时关闭；按钮带 `aria-expanded` 与 `aria-controls`。面板是白色 `rounded-card` 加 hairline 描边和悬浮层阴影，关闭时 `visibility: hidden` 但仍在 HTML 里，爬虫能读到链接。
- **移动端（< 1024px）**：汉堡按钮打开全屏菜单，顺序与桌面一致：下拉菜单展开成分组（条目为 21px 标题加一行说明，服务带识别图标），直达链接单独一行；底部是全宽的「申请免费测评」主按钮和若干中性按钮（预约诊断会、我的空间、客户登录、语言切换）。Esc 可关闭，打开时锁定背景滚动。
- **页脚**：左侧品牌与一句话定位（`TAGLINE`），右侧 4 列：服务 | 资源 | 公司（关于、案例、行业方案、隐私）| 联系我们（联系人与邮箱）。每个地址在页脚只出现一次。底部先放另一个官网的域名链接（chingeo.com 显示 yunduanzhijian.com，反之亦然，来源是 `SISTER_SITE`），再放版权与地址；ICP 备案号（粤ICP备2026209160号，2026-12-17 通过审核）只在仅中文站 yunduanzhijian.com 显示，链接到工信部备案系统，来源是 `src/lib/site.ts` 的 `ICP_RECORD`（`NEXT_PUBLIC_ICP_RECORD` 可覆盖）；chingeo.com 不显示，不要编造或改写号码。
- **品牌标识**：导航与页脚左上角都用公司 logo 的图形部分 `public/brand/logo-mark.png`（透明底，logo 绿 `#00A06A`，高 28px，`alt=""`）加深色（`label`）“云端智荐”文字（英文界面为 ChinGEO）。logo 绿介于品牌薄荷绿与交互绿之间，在白底上 3.4 : 1，作为图形够清楚；它是品牌资产，不受“绿色只属于交互”的限制。2026-11 由原来的品牌蓝 `#1479BE` 改为绿色，图形本身没变。favicon（`public/favicon.png`）、`apple-touch-icon.png` 与分享图 `public/og.png` 用同一图形同一颜色，改 logo 时三处一起换。
- **地址**：每个页面有自己的路径（`/services/geo`，英文加 `/en`），在服务端渲染并输出独立的标题、描述与结构化数据；旧的 `#/tab` 链接会自动跳到对应路径。详情页在页头上方显示面包屑。
- 导航数据只维护在 `src/components/navigation.ts` 一处。

### 3.10 Toast

顶部居中的毛玻璃胶囊，`role="status"`，3.5 秒后消失，新消息会替换旧消息并重新计时。文案是不超过 20 字的陈述句，不加感叹号和 emoji，例如“方案已保存，方案空间已开启”。

### 3.11 浮动 AI 顾问按钮

全站唯一的浮动元素：右下角的毛玻璃胶囊，内含一个绿色在线点和“AI 售前顾问”。弹窗打开时隐藏。**不要再增加其他浮动按钮**（CRM 透视入口已并入 AI 顾问弹窗的标题栏）。

### 3.12 头像

`avatar`：浅绿底（`accent-soft`）圆形加绿色姓名首字母。**不使用图库人像**：一是不真实，二是外链图片在大陆加载不稳定。

### 3.13 空状态与加载

- 空状态：一句说明现状并告诉用户下一步做什么的话，居中，`label-secondary`。需要时加一个次按钮。
- 分步加载：用列表逐项展示，已完成的打 `Check`（success），进行中的用旋转的 `Loader2`，未开始的用灰点。
- 不做骨架屏，不做假进度条。

### 3.14 引用角标

`cite`：像 AI 回答里 [1][2] 的来源标记，品牌薄荷绿 18% 的浅底 + 正文色数字，14px，600。这是全站的标志性元素，对应我们卖的东西（让 AI 引用你），**只在三处使用**：首页首屏的 AI 回答示意图、案例数据的出处（首页、服务页、案例页，都用 `CaseData` 组件）、来源列表。每个角标都要在同一块内容底部有对应编号的来源说明；它是装饰，不可点击，不要拿来做编号列表或徽标。

---

## 4. 页面模板

### 4.1 二级页面

```
PageHeader（eyebrow → h1 text-headline → intro → 分段控件 / 页内索引）
  └─ layout-wide 内容区（tile / card 网格）
       └─ 收尾行动区（可选：headline + intro + 主按钮 + 次按钮）
```

- 每个页面只有一个 H1，由 `PageHeader` 输出。
- 眉标就是页面的中文名（“方案规划”“出海学院”），不写英文。
- 默认居中，用于列表与资源类页面；服务页与案例页用下面的专题页模板。

### 4.1.1 专题页（服务、案例）

2026-12 第二期改版，适用于 `/services`、`/services/<slug>`、`/cases`、`/cases/<slug>`。

```
PageHeader（传 aside：左 7 列 面包屑 → 眉标 → H1 → 导语 → 按钮；右 5 列 一块事实）
  └─ layout-wide
       ├─ SectionRow × N（上方细线；左 4 列 h2 + 一句说明，桌面端吸顶；右 8 列内容）
       └─ 收尾行动条（tile：左侧 title-1 标题与一句话，右侧主按钮 + 次按钮）
```

- **首屏右侧只放一块事实，而且只用已核实的客户数据**：服务详情页按顺序取第一种——Search Console 数字、PageSpeed 单次测试分数、付费方式、标明「示例」的流程（`ServiceHeroFact`）；案例详情页用 `ProofFact`，还没有可公开数据的案例写目标市场与「效果数据待公开」，不拿交付内容充当成果；服务总览放「卡点 → 服务」索引；案例列表放服务过的企业。
- **首屏字数不超过 120**：统计 `header.page-header` 里的可见文字，按 `<title>` 长度的口径加权（汉字与全角符号记 1，其他字符记 0.5），同时报告原始字数。英文页面按词数计，首屏不超过 60 个词（120 个汉字约合 70～80 个英文词，取更严的 60）。超出时先删导语、换短出处，不缩小字号。
- 服务详情页的眉标只放服务的识别图标（`aria-hidden`，面包屑里已有服务名）；H1 在中文冒号后断行（`breakAfterColon`）。案例详情页的眉标是行业。
- 节的顺序。服务详情：为什么要做 → 交付什么 → 案例数据 → 合作方式 → 详细说明 → 常见问题 → 继续了解。案例详情：起点 → 我们做了什么 → 结果（含数据口径与可以自己核对的链接）→ AI 回答记录 → 可以复用的经验 → 继续了解。没有内容的节整节不显示。
- **长内容折叠，但不删**：服务的详细说明按 `##` 拆成 `<details>`（`splitSections`，第一节展开），常见问题用 `FaqList collapsible`。全文仍在首屏 HTML 里，`.md` 与 llms-full.txt 不受影响。
- 案例页不放 Search Console 截图：客户还没有同意公开展示（`docs/fact-check.md`），`ServiceProof` 在案例页关掉截图、导语与「完整案例」链接。
- 列表优先于卡片墙：服务、行业方案、课程、术语用带分隔线的行；卡片只留给首屏那块事实与收尾行动条。
- 中文里拼接含拉丁字母的片段（服务名、“与谷歌 SEO 一起交付”）用 `zhJoin`（`src/lib/i18n.ts`），汉字与字母之间自动补空格。

### 4.2 首页

2026-12 改版（`docs/site-redesign-plan-2026-12.md` 第 4 节），8 个区块，可见文字 1,200 字以内，每块只做一件事，正文左对齐：

1. **首屏**：`text-display` 标题横跨（品牌名与定位两行，无眉标，用 `inline-block` 控制断行，不给某一行上绿色）→ 下方左 5 右 7：左侧一句导语与两个按钮（申请免费测评 / 预约诊断会），右侧是 AI 回答示意图（带「示例」徽标、引用角标与来源列表）。全页唯一的进场动效在这里。
2. **服务过的企业**：白底横条，上面一行是小标题（左）与「腾讯 WorkBuddy 生态共建企业」徽标（右），下面一行只写企业名称（没有授权，不放 logo；`lg` 两端对齐排成一行）。
3. **四项服务**：左侧标题与一句话，右侧 4 行列表（识别图标 + 名称 + 一句话 + ›），不用卡片墙。
4. **为什么选我们**：3 列，顶部 2px 深色线，每列一个可核验的理由加一个链接。
5. **怎么做**：4 步，全页只有这里用编号（圆圈数字，桌面端用细线连接）。
6. **案例**：一个 `tile`，左侧案例说明与链接，右侧 3 个大数字、里程碑与带引用角标的出处。
7. **最新文章**：3 篇，顶部分隔线，日期 + 标题。
8. **常见问题**：左侧标题与链接，右侧 5 条折叠问答（`FaqList collapsible`）；最后是实色绿底的行动条 `band-accent`（居中，白字，按钮用 `btn-inverse` 与 `btn-outline-inverse`），全站只有首页结尾用这一次。

测评表单只在 `/audit`，首页只放去那里的按钮。

### 4.3 工具页（方案规划）

- 左 7 右 5：左侧是输入，右侧是结果，结果栏在 `lg` 以上吸顶。
- 结果面板加 `aria-live="polite"`。窄屏下生成结果后，主动把结果滚动到可见区域。
- 预填的默认值要告诉用户（例如“已预填 8 题的典型现状”）。

### 4.4 工作区页（方案空间）

页头左对齐，H1 用 `text-title-1`，右侧放操作按钮，下方是分段控件。适用于登录后的协作空间一类页面。

### 4.5 信息架构

| 位置 | 页面 |
| --- | --- |
| 服务 ▾ | GEO 优化 · 外贸独立站 · 谷歌 SEO · AI 客服；全部服务 · GEO 费用与合作方式 · 方案规划 |
| 直达 | 案例（标杆案例）· 行业方案 · 关于 |
| 资源 ▾ | GEO 洞察 · 出海学院 · 术语百科 · AI 平台优化 · GEO 服务商怎么选 |
| 按钮 | 免费测评（`/audit`） |
| 只在页脚 | 深圳 GEO 优化 · 隐私政策；方案空间从账户图标进入 |

新增页面需要同时改动：`src/site/routes.ts`（路由）、`src/site/meta.ts`（标题与描述）、`src/site/RouteView.tsx`（渲染分支）、新的 view 文件（以 `PageHeader` 开头）；需要进导航时再改 `navigation.ts`。

长文页（GEO 洞察文章、术语、课时）用 `layout-reading`：页头（面包屑 → 眉标 → H1）之后先放一个 `well well-accent`（浅绿底 + 品牌绿竖线）写“简短回答”，再放正文。文章正文由 `src/components/Markdown.tsx` 渲染（样式类 `prose-article`、表格 `prose-table`），常见问题用 `FaqList`（问答直接展示，不折叠；首页与服务详情页用 `collapsible` 折叠）。回答里的站内链接写 Markdown，页面按链接渲染，FAQPage 结构化数据里输出纯文本（`stripInline`）。

---

## 5. 文案规范

**语气**：像一位靠谱的资深顾问，说话笃定、具体、克制。用数字代替形容词，用动词代替口号。

| 场景 | 规则 | ✗ 之前 | ✓ 之后 |
| --- | --- | --- | --- |
| 眉标 | 中文页面名或章节名 | `OUR CORE SERVICES` | 核心服务 |
| 标题 | 一句话讲一件事，末尾不加句号 | 云端智荐提供的四大出海核心服务。 | 四项服务 |
| 句号 | 标题、单句导语、弹窗说明、按钮、标签、提示与 Toast 末尾都不加句号；只有两句以上的段落保留句号 | 带着测评报告进会议，直奔实质方案。 | 带着测评报告进会议，直奔实质方案 |
| 感叹号 | 界面文案（含 AI 顾问的开场白与兜底回复）不用感叹号 | 您好！我是… | 您好，我是… |
| 按钮 | 动词开头，不超过 8 字 | 立即智能评估出海 GEO & SEO → | 开始评估 |
| 英文 | 行业术语保留（GEO、SEO、CRM、AI），去掉装饰性括注 | 实时透视面板 (Live Inspector) | 实时透视 |
| Toast | 不超过 20 字的陈述句 | 🎉 本课时已学完！学习进度已实时更新到您的出海档案。 | 本课时已学完，进度已更新 |
| 数字 | 阿拉伯数字，与单位之间加空格 | 8~12周 | 8 ~ 12 周 |
| 称呼 | 营销叙述（标语、标题、导语、服务介绍）用“你”，与首页标题“让海外买家在 Google 和 AI 里找到你”一致；交互与服务场景（表单、题目、AI 对话、预约、方案与合同）用“您” | 说说你的品类… | 说说您的品类… |
| 诚实 | 示例数据要标明是示例；题目数量等计数从数据计算 | 12 题（实际 8 题） | 共 {n} 题 |
| 英文界面 | 与中文同一意思，句子短、动词在前；术语保留（GEO、SEO、CRM、AI）；眉标用句首大写而非全大写；按钮动词开头 | Please be informed that the audit has been completed | Your audit is ready |

英文是中文的并列版本，不是替代品：每个新增文案都要有英文（`t(zh, en)` 或 `{ zh, en }`），英文不得用中文直译的句式。英文界面与中文一样，不写金额与价格。

---

## 6. 无障碍清单

- [ ] 所有可交互元素都是 `<button type="button">`、`<a>` 或表单控件，没有 `div onClick`
- [ ] 全局有 `:focus-visible` 焦点环（2px `link`，偏移 2px），不能用 `outline-none` 去掉它（输入框改用光环）
- [ ] 纯图标按钮有 `aria-label`；装饰性元素加 `aria-hidden="true"`
- [ ] 切换视图用 `role="tablist"` 加 `aria-selected`；开关与筛选用 `aria-pressed`；单选用 `role="radio"` 加 `aria-checked`；折叠用 `aria-expanded` 加 `aria-controls`
- [ ] 弹窗有 `role="dialog"`、`aria-modal`、`aria-labelledby`，Esc 可关闭，焦点被圈定在弹窗内（用 `Dialog` 就自动满足）
- [ ] 表单控件都有关联的 `<label>`；动态结果区域有 `aria-live`
- [ ] 文字对比度达到 AA（见 2.1）；不单靠颜色传达状态，同时配图标或文字
- [ ] 主要触控目标不小于 44px；密集工具栏不小于 36px
- [ ] 尊重 `prefers-reduced-motion`
- [ ] 页面顶部有“跳到主要内容”；每页只有一个 `<h1>`，标题层级不跳级

---

## 7. 禁用清单

| ✗ 不要 | ✓ 改为 |
| --- | --- |
| `apple-glass`、`backdrop-blur-*` 做卡片 | `tile` / `card`（纯色） |
| `bg-white/[0.04] border border-white/10` 手写卡片 | `well` 或分隔线 |
| 卡片 `hover:-translate-y`、发光阴影 `shadow-[0_0_24px_…]` | `interactive`（只改背景色与描边色） |
| 渐变文字、径向光晕背景、模糊色块 | 纯色文字、纯色背景 |
| `text-[#01c886]`、`text-link` 装饰标签和数字 | `text-label-secondary` 或 `text-label` 加 `font-semibold` |
| `font-mono` 显示数字 | `tabular-nums` |
| `text-xs`、`text-[11px]` | `text-caption` |
| `font-bold`、`font-extrabold`、`font-medium` | `font-semibold` 或默认 400 |
| `uppercase tracking-wider` 英文眉标 | `eyebrow` 中文 |
| `animate-pulse` 状态点、`animate-in` | 静态色点；`animate-fade-in` |
| 按钮里放 `ArrowRight`、`Sparkles` | 纯文字按钮；需要引导就用 `link` 加 › |
| 图标装在带描边的彩色小方块里 | 图标直接放，配识别色 |
| 自写弹窗遮罩和面板 | `Dialog` 加 `DialogBody` |
| 自写分段控件 | `SegmentedControl` |
| Unsplash 人像头像 | `avatar` 首字母 |
| `slate-*`、`blue-600` 等 Tailwind 默认色板 | 语义 token |
| emoji、感叹号、英文括注 | 见第 5 节 |

---

## 8. 评审清单（提交前自查）

1. 这一屏只讲一件事吗？主按钮只有一个吗？
2. 有没有新写 hex、默认色板、`text-[Npx]`、`font-mono` 数字？
3. 绿色（`link` / `accent`）是不是只出现在可交互元素上？品牌薄荷绿有没有被拿来写字？
4. 有没有盒中盒？能不能用分隔线代替边框？
5. 标题在 390px 宽的手机上会不会在词组中间断行？
6. 键盘能不能走完整个流程？焦点是否可见？
7. 文案是否中英文都写了、动词开头、没有 emoji 和感叹号？
8. 在 390px 与 1440px 两个宽度下截图检查过吗？
9. `bun run lint` 与 `bun run build` 是否通过？
10. 专题页首屏的可见文字是否在 120 字（英文 60 词）以内（口径见 4.1.1）？每个客户数字是否带角标，并在同一块底部写明来源系统与期间？

---

## 9. 实现索引

| 文件 | 内容 |
| --- | --- |
| `src/index.css` | `@theme` token（颜色、字号、圆角、缓动、动画）；base 层（字体、焦点、14px 兜底、减少动效）；组件类（layout、section、tile/card/well、btn（含行动条上的 btn-inverse / btn-outline-inverse）、field、range、chip、choice、segmented、badge、cite、band-accent、avatar、meter、material） |
| `src/components/ui/Dialog.tsx` | 弹窗外壳与 `DialogBody` |
| `src/components/ui/SegmentedControl.tsx` | 分段控件 |
| `src/components/ui/PageHeader.tsx` | 二级页页头（传 `aside` 为专题页页头）与 `breakAfterColon` |
| `src/components/ui/SectionRow.tsx` | 专题页的一节：左侧标题、右侧内容 |
| `src/components/ui/Breadcrumbs.tsx` | 面包屑（`align` 居中或左对齐） |
| `src/components/CaseData.tsx` | 带出处的客户数据：`CiteStats`、`Milestones`、`SourceNotes`、`shortDate` |
| `src/components/ServiceHeroFact.tsx` | 专题页首屏右侧的一块事实：`ServiceHeroFact`、`ProofFact` |
| `src/components/ServiceProof.tsx` | 服务页与案例页的「案例数据」一节 |
| `src/components/ui/Slider.tsx` | 带读数的滑块 |
| `src/components/ui/ScoreRing.tsx` | 圆环得分 |
| `src/components/ui/tone.ts` | 分数 → 状态色 |
| `src/components/ui/serviceIdentity.ts` | 服务的图标与识别色 |
| `src/components/navigation.ts` | 顶部导航（`NAV_BAR`、`NAV_CTA`）、页脚 4 列（`FOOTER_COLUMNS`）与 `TabId` |
| `src/components/Header.tsx` / `Footer.tsx` | 全局导航与页脚 |
| `src/views/console/` | 后台（antd）：`ConsoleApp` 入口、`theme.ts` 主题、`ConsoleLayout` 外壳、`parts.tsx` 公共件，见第 10 节 |

---

## 10. 后台（antd）

登录页与客户后台是给客户和运营天天用的工具，讲的是信息密度和操作效率，所以单独用 antd 6，不套用官网的组件类。官网页面一律**不得**引入 antd。

### 10.1 加载与主题

- 入口 `src/views/console/ConsoleApp.tsx`，由 `src/site/RouteView.tsx` 用 `next/dynamic`（`ssr: false`）按需加载：antd 只打进后台分块，官网首屏不下载。后台是独立的全屏布局，不渲染官网的 Header、Footer 和 AI 顾问入口。
- 主题在 `src/views/console/theme.ts`：`defaultAlgorithm`（浅色），色值与第 2.1 节 token 一一对应（canvas / surface / raised / separator / label / accent / accentSoft / link / brand / success / warning / danger）；侧栏为白色，菜单选中项为浅绿底绿字。要改颜色先改 `@theme`，再同步这里；组件里不要直接写 antd 预设色或 hex，需要时从 `CONSOLE_COLORS` 取。
- 字号 14px 起（`fontSize` 与 `fontSizeSM` 都是 14）；字重只用 400 / 600；图标仍用 `lucide-react`，16px。
- `ConfigProvider` 关闭了按钮两字之间自动加空格（`autoInsertSpace: false`）；`message` / `modal` 一律用 `App.useApp()` 取，不用静态方法。

### 10.2 与 Tailwind 混用

antd 的 CSS-in-JS 样式不在 CSS layer 里，优先级高于 Tailwind 工具类。所以：

- **不要在 antd 组件上用 Tailwind 控制宽度、显示、外边距**（`w-*`、`hidden` / `lg:hidden`、`mt-*`、`space-y-*` 的子项等会被覆盖）。在外面包一层 `div` 控制布局，或用组件的 `style` / `styles`。
- 普通元素（`div`、`p`、`span`）上的 Tailwind 类和语义 token（`text-label-secondary`、`bg-surface` 等）照常使用。

### 10.3 页面结构

- 外壳 `ConsoleLayout`：左侧 240px 导航（「站点数据」「系统管理」两组，后者仅管理员可见；小于 1024px 时收进抽屉），顶栏左侧是站点切换（站点类页面）或面包屑（管理页），右侧是账号菜单（修改密码、退出登录）。
- 子页面地址为 `/console/<section>`，`section` 定义在 `ConsoleContext.ts`；新增后台页面：在 `Section` / `SECTION_TITLE` 加一项、在 `ConsoleLayout` 的菜单加一项、在 `ConsoleApp` 的分支里渲染。
- 每页以 `PageTitle`（标题 + 一句说明 + 右侧主操作）开头，内容放在 `Card variant="borderless"` 里；列表用 `Table`，筛选与搜索放在卡片顶部一行。
- 新建、编辑用 `Modal` + `Form`；详情用右侧 `Drawer`；停用、重置密码、撤销授权等不可撤回的操作必须先确认（`Popconfirm` 或 `modal.confirm`）。初始密码用 `showPassword` 弹窗展示，并提示只显示一次。
- 表格的固定列需要不透明底色（主题里 `headerBg`、`rowHoverBg` 已设为不透明），不要改成半透明色。
- 390px 宽度下：线索列表换成卡片列表；管理表格横向滚动，操作列固定在右侧。
- 图表沿用 `TrendChart`：单一序列、2px 折线 + 10% 面积、悬停十字线与提示，并提供表格视图；与上一周期对比时叠加一条灰色虚线（`tertiary`）作参照并显示图例。
- 数据概览的指标卡：标题旁 ⓘ 用 Tooltip 写清口径；环比用箭头 + 文字（涨跌颜色只作辅助，跳出率这类越低越好的指标反过来配色），上期数据不完整时写「暂无可比数据」，不显示 0%。指标卡只放标题、数字和环比，不加迷你趋势线或小图标，走势看下方的趋势图。
- 维度排行（来源、地区、设备等）用 `Breakdown.tsx` 的 `BreakdownCard`：名称、访客数与占比、单色比例条（`bg-link`），不使用多色分类配色。

---

## 11. AI 痕迹审查（unslop）

2026-11 用 [unslop](https://github.com/heydamir/unslop)（Damir Sokolovsky，[@heydamir](https://x.com/heydamir)，CC BY 4.0）审查了全站，结论是轻度痕迹，按打磨模式修正。以后改 UI 前后对照下面几条自查，它们和第 7 节禁用清单一起生效：

- 不用渐变文字、内容背后的彩色光晕和模糊色块、彩色发光阴影。
- 导航保持安静：品牌、链接、一个主按钮；语言切换与登录是文字链接。
- 数据卡片只放标题、数字和带比较对象的变化（“较上期”），不加迷你图表做装饰。
- 标题、按钮、标签、单句导语不加句号；界面文案不用感叹号，不写“欢迎回来，某某！”式的问候标题。
- 间距、尺寸落在 4px 网格上；小字号不用负字距，只有 40px 以上的展示标题可以收紧。
- 套模板检查：把品牌名换成别家，页面还说得通吗？说得通就说明文案和亮点还不够具体。

2026-12-17 复查：去掉首页示意图与 AI 顾问头像里的 Sparkles 星光图标（AI 生成界面的典型符号，顾问头像改为“AI”字样）、弹窗遮罩与后台顶栏的毛玻璃模糊（顶栏改纯色），清掉几处单句导语与注释末尾的句号，并把 AI 顾问副标题里的“样板间”改成对服务内容的描述。

**方向**（审查时确定，改版时沿用）：产品是帮中国中型制造企业被海外买家和 AI 搜索找到、读懂、信任并接住询盘；气质是笃定、具体，像一份工程师写的诊断报告；世界是外贸工程资料（规格书、认证编号、询价单、AI 回答里的引用脚注）；亮点时刻是测评与案例里的分数前后对比和“AI 推荐了谁”排行；签名细节是引用脚注式的“信源”标注。

