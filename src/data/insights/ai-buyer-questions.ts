import type { Insight } from './types';

export const aiBuyerQuestions: Insight = {
  slug: 'ai-buyer-questions',
  topic: 'geo',
  author: 'founder',
  publishedAt: '2026-11-29',
  updatedAt: '2026-12-03',
  keywords: {
    zh: ['海外买家会问 AI 什么', 'AI 采购问题', '海外买家 AI 提问', 'B2B 买家 AI 问题清单', 'AI 找供应商 问题'],
    en: ['questions buyers ask AI', 'B2B buyer AI prompts', 'AI procurement questions', 'how do buyers ask AI for suppliers'],
  },
  relatedServices: ['geo', 'seo'],
  relatedTerms: ['term-ai-visibility', 'term-citation', 'term-geo'],
  relatedLessons: ['lesson-c-1-1', 'lesson-c-3-1'],
  relatedSolutions: ['manufacturing', 'solar-pv', 'energy-storage', 'medical'],
  zh: {
    title: '海外买家会问 AI 的 30 个问题：制造业出海企业的自查清单',
    description:
      '把海外买家真正会问 AI 的问题整理成 30 条清单，按通用、制造、光伏、储能、机械、汽配、PCB、医疗与环保分组，并说明每个问题对应官网该准备什么证据。',
    answer:
      '海外买家问 AI 的问题大多很具体：某类中国供应商有哪些、认证是否有效、交期与 MOQ、能不能定制、售后怎么保障。这份清单把常见问法分成 30 条，企业可以逐条问自己：官网有没有能直接回答这些问题的内容，AI 检索到我们了吗？',
    body: `## 为什么用这份清单

GEO 不是猜「AI 喜欢什么词」，而是回答买家真正会问的问题。把这些问题列出来，逐条对照官网，你会很清楚缺什么内容、缺什么证据。

下面 30 个问题按行业分组，英文是海外买家常见的问法；你可以直接拿去问 ChatGPT、Perplexity、Gemini，记录它们推荐了谁、引用了什么页面。

## 通用问题（8 条）

1. **Which Chinese suppliers manufacture [product]?** — 你的产品页有没有明确的品类、规格与工厂信息。
2. **How do I verify a Chinese supplier before ordering?** — 有没有营业执照、认证、验厂与检测报告等可核对信息。
3. **What are the typical MOQ and lead times for [product]?** — 官网有没有写 MOQ、交期范围与影响因素。
4. **Does this company have ISO 9001 / IATF 16949 certification?** — 证书编号、发证机构、范围与有效期是否公开。
5. **What is the difference between [product A] and [product B]?** — 有没有对比表与选型说明。
6. **Can this factory do OEM / ODM and custom specifications?** — 定制能力、打样流程与限制是否写清。
7. **What is the warranty and after-sales process?** — 质保条款、备件、服务方式是否可查。
8. **Is this supplier reliable? What do reviews or certifications say?** — 第三方来源（目录、协会、媒体、客户）有没有你。

## 制造业 / 工厂（3 条）

9. **How large is the factory and what equipment does it have?** — 厂区、设备清单、关键工序。
10. **What is the production capacity and delivery record?** — 产能、交期与项目记录。
11. **Can you share test reports or inspection standards?** — 检测报告与检验口径。

## 光伏（3 条）

12. **Which grid certifications are required for solar modules in [country]?** — 按国家列认证矩阵（如 IEC、UL、并网标准）。
13. **What are the module efficiency, degradation and warranty terms?** — 数据表、衰减与质保的计算口径。
14. **Are PAN / OND files and supply-chain traceability available?** — 并网文件的获取方式与追溯说明。

## 储能与电池（3 条）

15. **Which safety tests has this energy storage system passed?** — UN 38.3、IEC 62619、UL 9540A 等报告编号与覆盖型号。
16. **What are the cycle life, degradation and warranty conditions?** — 测试条件与计算口径。
17. **What does the EU Battery Regulation require for imported batteries?** — 电池护照字段与获取方式。

## 机械设备（3 条）

18. **How is the machine's accuracy verified?** — 按 ISO 230-2 等标准写测试条件与结果。
19. **Does it comply with the EU Machinery Regulation?** — CE、法规版本与文件获取方式。
20. **What spare parts and local service are available?** — 服务网点、备件清单与响应方式。

## 汽车零部件（3 条）

21. **Which vehicles does this OE number fit?** — OE 对照与适配车型表。
22. **Is this supplier IATF 16949 certified and does it support PPAP?** — 认证范围与质量流程。
23. **Does this part meet ECE R90 or other market standards?** — 认证编号、测试标准与覆盖型号。

## PCB 与电子制造（3 条）

24. **What is the PCB capability for layer count, trace width and surface finish?** — HTML 工艺能力表，而不是 PDF。
25. **Is the factory UL recognised and what IPC class does it meet?** — 认证类型、编号与覆盖范围。
26. **How is RoHS / REACH compliance tested?** — 符合声明与检测依据。

## 医疗器械（2 条）

27. **Is this device FDA 510(k) cleared or CE MDR certified?** — 注册证号、认证范围与有效期。
28. **What clinical evidence and biocompatibility data are available?** — 可公开的研究摘要与检测报告。

## 环保与市政工程（2 条）

29. **Does this system comply with local standards such as BS EN or ASTM?** — 标准符合性声明与检测报告。
30. **Can you provide design calculations and project references?** — 选型计算、节点图与可公开的项目记录。

## 怎么用这份清单

1. **自测**：把清单里的问题按你的产品改写，在 ChatGPT、Perplexity、Gemini 各问 2–3 次，记录品牌有没有被提到、引用了谁；
2. **对照官网**：每个问题对应一个页面或一段内容，缺的先补「可核对的证据」，再补文案；
3. **按月复测**：同一组问题，每月一次，记录提及、引用与排名的变化。

这份清单可以直接保存下来用：[下载 Markdown 版 30 问清单](/resources/ai-buyer-questions-30.md)。

问题清单不是一次性任务，而是持续的内容地图：买家怎么问，官网就怎么答，AI 才更容易引用你。具体怎么改官网，见[AI 搜索优化怎么做](/insights/ai-search-optimization-guide)；AI 把品牌信息说错时怎么修正，见[AI 品牌信息纠错流程](/insights/ai-answer-accuracy)。

需要更细的行业做法，可以看[制造业](/solutions/manufacturing)、[光伏](/solutions/solar-pv)、[储能](/solutions/energy-storage)、[机械设备](/solutions/machinery)、[汽车零部件](/solutions/auto-parts)、[PCB 与电子制造](/solutions/pcb-electronics)的行业方案；先看现状可以直接申请[免费的 AI 可见性测评](/audit)。

## 参考资料

- [Gartner（2026-05-20）](https://www.gartner.com/en/newsroom/press-releases/2026-05-20-gartner-survey-finds-sixty-nine-percent-of-b-two-b-buyers-turn-to-sales-reps-to-validate-ai-generated-insights)：69% 的 B2B 买家会找销售代表核实 AI 给出的信息
- [EUR-Lex：机械法规 (EU) 2023/1230](https://eur-lex.europa.eu/eli/reg/2023/1230/oj)：法规原文
- [EUR-Lex：RoHS 指令 2011/65/EU](https://eur-lex.europa.eu/eli/dir/2011/65/oj)：指令原文`,
    faqs: [
      {
        q: '这些问题应该用中文问还是英文问？',
        a: '看目标市场。欧美买家通常用英文问；中文买家或国内采购用中文。同一组问题建议中英文各测一遍，因为 AI 检索到的来源和语言不同。',
      },
      {
        q: '30 个问题都要做吗？',
        a: '不用。先按你的主营产品与目标市场挑出 8–12 个最可能影响询盘的问题，做完基线与官网对照后，再逐步扩展。',
      },
      {
        q: '为什么同一个问题每次问 AI，回答都不一样？',
        a: 'AI 回答本身有随机性，也会受检索结果与模型版本影响。所以要固定问题集、多次采样、按月对比比例，而不是看单次结果。',
      },
    ],
  },
  en: {
    title: 'The 30 questions overseas buyers ask AI: a self-check for manufacturers',
    seoTitle: 'The 30 questions overseas buyers ask AI',
    description:
      'Thirty questions overseas buyers actually ask AI, grouped by general topics, manufacturing, solar, storage, machinery, auto parts, PCB, medical and environmental engineering, with the evidence each question maps to.',
    answer:
      'Overseas buyers ask AI very specific questions: which Chinese suppliers make this, whether a certificate is valid, typical MOQ and lead times, customisation and after-sales support. This list groups 30 common phrasings so companies can check, question by question, whether their website answers them and whether AI retrieves them.',
    body: `## Why use this list

GEO is not about guessing which words AI likes. It is about answering the questions buyers actually ask. List those questions, compare them with your website, and you can see exactly which content and evidence are missing.

The 30 questions below are grouped by industry and written in the phrasing overseas buyers use. Take them to ChatGPT, Perplexity and Gemini, and record who gets recommended and which pages get cited.

## General questions (8)

1. **Which Chinese suppliers manufacture [product]?** — Does your product page state the category, specifications and factory details clearly?
2. **How do I verify a Chinese supplier before ordering?** — Are business licence, certifications, audits and test reports available to check?
3. **What are the typical MOQ and lead times for [product]?** — Does the site state MOQ, lead-time ranges and what affects them?
4. **Does this company have ISO 9001 / IATF 16949 certification?** — Are certificate numbers, issuing bodies, scope and validity public?
5. **What is the difference between [product A] and [product B]?** — Is there a comparison table and selection guidance?
6. **Can this factory do OEM / ODM and custom specifications?** — Are customisation capability, sampling flow and limits explained?
7. **What is the warranty and after-sales process?** — Can buyers find warranty terms, spare parts and service arrangements?
8. **Is this supplier reliable? What do reviews or certifications say?** — Are you present in third-party sources (directories, associations, media, customers)?

## Manufacturing and factories (3)

9. **How large is the factory and what equipment does it have?** — Plant size, equipment list and key processes.
10. **What is the production capacity and delivery record?** — Capacity, lead times and project records.
11. **Can you share test reports or inspection standards?** — Test reports and inspection criteria.

## Solar (3)

12. **Which grid certifications are required for solar modules in [country]?** — A certification matrix by country (IEC, UL, grid codes).
13. **What are the module efficiency, degradation and warranty terms?** — Datasheets and the calculation basis for degradation and warranty.
14. **Are PAN / OND files and supply-chain traceability available?** — How to obtain grid files and traceability notes.

## Energy storage and batteries (3)

15. **Which safety tests has this energy storage system passed?** — Report numbers and covered models for UN 38.3, IEC 62619, UL 9540A and similar.
16. **What are the cycle life, degradation and warranty conditions?** — Test conditions and calculation basis.
17. **What does the EU Battery Regulation require for imported batteries?** — Battery-passport fields and how to obtain them.

## Machinery (3)

18. **How is the machine’s accuracy verified?** — Test conditions and results against standards such as ISO 230-2.
19. **Does it comply with the EU Machinery Regulation?** — CE, regulation version and how to obtain the technical file.
20. **What spare parts and local service are available?** — Service locations, spare-parts list and response process.

## Auto parts (3)

21. **Which vehicles does this OE number fit?** — OE cross-reference and fitment tables.
22. **Is this supplier IATF 16949 certified and does it support PPAP?** — Certification scope and quality process.
23. **Does this part meet ECE R90 or other market standards?** — Certificate numbers, test standards and covered models.

## PCB and electronics (3)

24. **What is the PCB capability for layer count, trace width and surface finish?** — An HTML capability table, not a PDF.
25. **Is the factory UL recognised and what IPC class does it meet?** — Credential type, number and scope.
26. **How is RoHS / REACH compliance tested?** — Statements and testing evidence.

## Medical devices (2)

27. **Is this device FDA 510(k) cleared or CE MDR certified?** — Registration numbers, certification scope and validity.
28. **What clinical evidence and biocompatibility data are available?** — Publishable study summaries and test reports.

## Environmental and municipal engineering (2)

29. **Does this system comply with local standards such as BS EN or ASTM?** — Statements of conformity and test reports.
30. **Can you provide design calculations and project references?** — Selection calculations, node drawings and publishable project records.

## How to use the list

1. **Self-test**: rewrite the questions for your products, ask each two or three times on ChatGPT, Perplexity and Gemini, and record whether you are mentioned and who is cited;
2. **Compare with the website**: each question maps to a page or passage — add the checkable evidence first, then the copy;
3. **Re-test monthly**: same questions, once a month, tracking mentions, citations and positions.

You can save the list for your own use: [download the 30-question checklist (Markdown)](/resources/ai-buyer-questions-30.md).

The list is not a one-off task but a content map: answer the way buyers ask, and AI is more likely to cite you. For how to change the website, see [how to do AI search optimization](/insights/ai-search-optimization-guide); for correcting wrong brand facts, see [the AI answer correction process](/insights/ai-answer-accuracy).

For industry specifics, see the plans for [manufacturing](/solutions/manufacturing), [solar](/solutions/solar-pv), [energy storage](/solutions/energy-storage), [machinery](/solutions/machinery), [auto parts](/solutions/auto-parts) and [PCB and electronics](/solutions/pcb-electronics). To see where you stand, apply for the [free AI visibility audit](/audit).

## Sources

- [Gartner (20 May 2026)](https://www.gartner.com/en/newsroom/press-releases/2026-05-20-gartner-survey-finds-sixty-nine-percent-of-b-two-b-buyers-turn-to-sales-reps-to-validate-ai-generated-insights): 69% of B2B buyers turn to sales reps to validate AI-generated insights
- [EUR-Lex: Machinery Regulation (EU) 2023/1230](https://eur-lex.europa.eu/eli/reg/2023/1230/oj): the full legal text
- [EUR-Lex: RoHS Directive 2011/65/EU](https://eur-lex.europa.eu/eli/dir/2011/65/oj): the full legal text`,
    faqs: [
      {
        q: 'Should these questions be asked in Chinese or English?',
        a: 'It depends on the target market. Buyers in Europe and the US usually ask in English; Chinese buyers or domestic procurement ask in Chinese. Test each set in both languages, because the sources and language AI retrieves differ.',
      },
      {
        q: 'Do we have to cover all 30 questions?',
        a: 'No. Start with the 8–12 that most affect enquiries for your main products and target markets, complete the baseline and website comparison, then expand gradually.',
      },
      {
        q: 'Why does AI answer the same question differently each time?',
        a: 'AI answers are non-deterministic and depend on retrieval results and model versions. That is why you fix the question set, sample several times and compare rates month over month rather than single runs.',
      },
    ],
  },
};
