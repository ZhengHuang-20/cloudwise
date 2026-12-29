import type { Insight } from './types';

export const geoServiceContract: Insight = {
  slug: 'geo-service-contract',
  topic: 'geo',
  author: 'founder',
  publishedAt: '2026-11-29',
  updatedAt: '2026-12-29',
  keywords: {
    zh: ['GEO 服务合同', 'GEO 服务协议 要点', 'GEO 外包 合同', 'GEO 服务商 合同 注意', 'AI 搜索优化 合同'],
    en: ['GEO agency contract', 'GEO service agreement checklist', 'what to include in a GEO contract', 'AI search optimization contract'],
  },
  relatedServices: ['geo'],
  relatedTerms: ['term-ai-visibility', 'term-geo', 'term-citation'],
  relatedLessons: ['lesson-c-3-1', 'lesson-c-10-2'],
  relatedSolutions: ['manufacturing'],
  zh: {
    title: 'GEO 服务合同要写清什么：交付、验收、资产与退出',
    description:
      'GEO 合同最容易在「效果」和「归属」上扯皮。本文列出合同必须写清的 6 项、不该签的条款、验收怎么写，以及按线索付费时的注意事项。',
    answer:
      '一份合格的 GEO 服务合同至少写清四件事：交付物与周期、验收口径（基线 + 固定问题集）、内容与账号等资产归属、合作结束的交接与退出。没写清这四项，后面容易扯皮；也不要签「保证 AI 推荐」这类无法履行的条款。',
    body: `## 为什么 GEO 合同容易扯皮

GEO 的结果不是确定性的：AI 回答会变、检索结果会变、平台会更新。合同如果只写「提升 AI 可见性」而不写怎么衡量，双方很容易各说各话——客户觉得没效果，服务商说「已经做了很多动作」。

所以合同的重点不是把结果写死，而是把**动作、口径、归属和退出**写清楚。

## 合同必须写清的 6 项

### 1. 服务范围与交付物

列清楚具体交付什么，例如：

- 基线诊断报告（AI 可见性 + 官网可读性检查）；
- 买家问题簇清单（经客户确认后固定）；
- 内容与页面改动清单（写清由谁出稿、谁审核）；
- 第三方来源登记表（网址、日期、对应问题）；
- 复测报告（频率写进合同，口径见下文）。

### 2. 验收口径

- 以双方确认的**基线**为起点；
- 固定问题集、固定平台、固定采样方式与报告格式；
- 写明「不承诺排名与 AI 推荐」，验收看动作完成度与复测数据的变化；
- 如果约定按线索付费，写清有效线索定义、统计范围、去重规则与结算周期。

### 3. 费用与付款节点

费用金额由双方约定；合同里要写清的是付款节点与对应交付物（例如按阶段付款，每阶段完成后验收再付）。避免只有总价、没有阶段与退出机制。

### 4. 资产归属

- 内容、数据、网站与各平台账号归客户所有；
- 服务商使用客户案例对外宣传，需事先取得书面授权，并约定是否脱敏；
- 合作结束后，客户有权导出全部数据与内容。

### 5. 数据与保密

- 客户提供的资料（参数、认证、客户信息）仅用于项目；
- 登录权限、后台账号如何管理；
- 数据保留期限与删除方式。

### 6. 退出与交接

- 提前终止的条件与通知期；
- 内容、数据、账号的移交清单与时间点；
- 过渡期支持（例如 15–30 天的交接协助）。

## 不该签的条款

- **保证 AI 推荐、保证排名第一**：没人能保证，签了也难以执行；
- **以「AI 提及率提升 X%」作为唯一验收**：没有基线、样本与口径的百分比无法核对；
- **服务商保留账号或域名所有权**：账号与域名应在客户名下；
- **不允许客户导出数据**：退出时客户会失去全部积累；
- **模糊的「资源费」「渠道费」**：无法核对对应交付什么；
- **排他期内不允许客户做竞品对比测评**：客户有权自行验证。

## 验收示例（写进合同附件）

| 阶段 | 交付物 | 验收方式 |
|---|---|---|
| 第 1 周 | 基线报告 | 双方确认问题集与报告格式 |
| 第 2 周 | 问题簇清单 | 客户书面确认 |
| 按约定频率（如每季度） | 复测报告 | 固定问题集 + 平台 + 采样，附原始回答与引用 URL |
| 每季度 | 阶段复盘 | 与基线对比，说明未达标项 |

## 和选型标准的关系

[GEO 服务商怎么选](/geo-providers)里的 6 条标准中，有 3 条直接对应合同：验收口径、资产归属、是否承诺结果。签约前把这三条落到纸面，比口头承诺有用。

费用构成与两种合作方式见[GEO 优化多少钱](/geo-pricing)；周期与交付节奏见[90 天 GEO 试点交付什么](/insights/geo-90-day-pilot)。

## 参考资料

- [Google：你需要 SEO 吗](https://developers.google.com/search/docs/fundamentals/do-i-need-seo)：写明没有人能保证在 Google 排名第一`,
    faqs: [
      {
        q: '合同里要不要写「保证排名」？',
        a: '不要签这类条款。AI 回答与搜索结果都不是任何服务商能保证的；可信的做法是约定动作、验收口径与复测方式。愿意写「不承诺结果」的服务商通常更靠谱。',
      },
      {
        q: '按线索付费的合同怎么验收？',
        a: '写清有效线索定义（例如留下手机或邮箱并符合目标行业）、统计范围（全站还是指定页面）、去重规则、结算周期与争议处理；同时约定按线索付费不保证线索数量。',
      },
      {
        q: '内容版权归谁？',
        a: '建议归客户所有：服务商交付的文案、页面与数据归客户，服务商如需用于案例宣传，应取得书面授权并约定是否脱敏。已在合同里写清，退出时就不会争。',
      },
      {
        q: '合作中途终止，交接要注意什么？',
        a: '写明账号（官网后台、站长平台、分析工具）、内容与数据的移交清单和时间点，并约定过渡期支持。服务商不配合交接时，客户应能凭合同要求移交。',
      },
    ],
  },
  en: {
    title: 'What a GEO services contract should state: scope, acceptance, ownership and exit',
    seoTitle: 'What a GEO services contract should state',
    description:
      'GEO contracts break down over results and ownership. This guide lists six items to state in the contract, clauses to avoid, how to write acceptance criteria and what to check in pay-per-lead arrangements.',
    answer:
      'A sound GEO contract states at least four things: deliverables and timeline, acceptance criteria (baseline plus a fixed question set), ownership of content and accounts, and how hand-over and exit work. Without these, disputes are likely; avoid clauses such as guaranteed AI recommendations, which no one can deliver.',
    body: `## Why GEO contracts go wrong

GEO results are not deterministic: AI answers change, retrieval changes and platforms update. If the contract says only "improve AI visibility" without defining how it is measured, both sides can argue forever — the client sees no results, the agency says many actions were taken.

The point of the contract is not to fix the outcome, but to make **actions, measurement, ownership and exit** explicit.

## Six items the contract must state

### 1. Scope and deliverables

List what is delivered, for example:

- Baseline diagnostic report (AI visibility plus website readability);
- Buyer question cluster list (fixed once the client confirms);
- Content and page change list (who drafts, who reviews);
- Third-party source register (URL, date, question served);
- Re-test reports (state the frequency in the contract; see acceptance below).

### 2. Acceptance criteria

- Start from a baseline agreed by both parties;
- Fixed question set, fixed platforms, fixed sampling and report format;
- State clearly that rankings and AI recommendations are not guaranteed; acceptance looks at completed actions and changes in re-test data;
- If paying per lead, define a valid lead, counting scope, de-duplication and settlement cycle.

### 3. Fees and payment milestones

Amounts are agreed between the parties; the contract should state payment milestones tied to deliverables (for example staged payments after each acceptance). Avoid a total price with no stages and no exit mechanism.

### 4. Ownership

- Content, data, website and platform accounts belong to the client;
- The agency needs written permission, and an agreement on anonymisation, before using cases publicly;
- After the engagement ends, the client may export all data and content.

### 5. Data and confidentiality

- Material provided by the client (parameters, certifications, customer information) is used only for the project;
- How login and back-office access is managed;
- Data retention period and deletion method.

### 6. Exit and hand-over

- Conditions and notice period for early termination;
- A hand-over list and dates for content, data and accounts;
- Transition support (for example 15–30 days of hand-over assistance).

## Clauses to avoid

- **Guaranteed AI recommendations or guaranteed number-one ranking**: nobody can guarantee this, and the clause is unenforceable;
- **Using "AI mention rate up X%" as the only acceptance metric**: a percentage without baseline, sample and definition cannot be checked;
- **The agency retaining ownership of accounts or domains**: accounts and domains should be in the client's name;
- **No data export for the client**: the client would lose all accumulated assets at exit;
- **Vague "resource fees" or "channel fees"**: nothing checkable is delivered against them;
- **A non-compete that forbids the client from testing other providers**: clients may verify independently.

## An acceptance appendix

| Stage | Deliverable | Acceptance |
|---|---|---|
| Week 1 | Baseline report | Both parties confirm question set and report format |
| Week 2 | Question cluster list | Client confirms in writing |
| At the agreed frequency (e.g. quarterly) | Re-test report | Fixed questions + platforms + sampling, with raw answers and cited URLs |
| Quarterly | Phase review | Compared with the baseline, including items that missed target |

## Relation to provider selection

Three of the six criteria in [how to choose a GEO agency](/geo-providers) map directly to the contract: acceptance criteria, ownership and whether results are guaranteed. Put these three in writing before signing; verbal promises are worth less.

Cost drivers and the two payment models are in [how much GEO costs](/geo-pricing); the delivery rhythm is in [what a 90-day GEO pilot delivers](/insights/geo-90-day-pilot).

## Sources

- [Google: Do you need an SEO?](https://developers.google.com/search/docs/fundamentals/do-i-need-seo): states that no one can guarantee a #1 ranking on Google`,
    faqs: [
      {
        q: 'Should the contract guarantee rankings?',
        a: 'Do not sign such a clause. Neither AI answers nor search results can be guaranteed by any agency; credible contracts define actions, acceptance criteria and re-testing. Agencies willing to write "no guaranteed results" are usually more reliable.',
      },
      {
        q: 'How should a pay-per-lead contract handle acceptance?',
        a: 'Define a valid lead (for example leaving a phone or email and matching the target industry), counting scope (whole site or specific pages), de-duplication rules, settlement cycle and dispute handling; also state that pay per lead does not guarantee lead volume.',
      },
      {
        q: 'Who owns the content?',
        a: 'Preferably the client: copy, pages and data delivered by the agency belong to the client. If the agency wants to use cases publicly, written permission and anonymisation terms should be agreed. Stating this in the contract avoids disputes at exit.',
      },
      {
        q: 'What should hand-over cover if the engagement ends early?',
        a: 'List accounts (website back office, webmaster platforms, analytics tools), content and data to transfer, with dates and transition support. If the agency does not cooperate, the contract should give the client the right to demand the transfer.',
      },
    ],
  },
};
