// 标杆案例与行业方案的英文覆盖层，按 id 合并到 src/data/caseStudiesData.ts 的中文数据上。
// 结构与中文一一对应；typicalProblemClusters、relatedCaseId、iconName 等本身就是英文或无需翻译的字段，沿用中文数据。

export interface CaseStudyEn {
  clientName: string;
  industry: string;
  status: string;
  targetMarket: string;
  buyerRoles: string[];
  startingPointFriction: string;
  scoreComparison?: { metric: string; beforeLabel: string; afterLabel: string };
  whatWeDid: string[];
  results: { metrics: string[]; directOutcome: string };
  dataScopeStatement: string;
  evidenceLinks?: { label: string; url: string }[];
  /** 与中文 aiChecks 按顺序对应，只需要翻译 question 与 result */
  aiChecks?: { question: string; result: string }[];
  reusableExperience: string[];
  testimonial?: { quote: string; author: string; title: string };
}

export interface SolutionEn {
  name: string;
  description: string;
  /** 可选：SEO 标题与描述（缺省用 name / description） */
  seo?: { title: string; description: string };
  /** 可选：行业方案正文（Markdown 子集，站内链接写相对路径，会自动加 /en 前缀） */
  guide?: string;
  /** 可选：常见问题 */
  faqs?: { q: string; a: string }[];
  overseasDecisionMakers: { role: string; focusPoints: string[] }[];
  recommendedContentFormat: string[];
  complianceNotes: string[];
}

export const CASE_STUDIES_EN: Record<string, CaseStudyEn> = {
  'case-ak-medical': {
    clientName: 'Aikang Medical (AK Medical)',
    industry: 'Medical devices · orthopaedic implants and 3D-printed prostheses',
    status: 'Hong Kong-listed company (1789.HK) · orthopaedic implants and 3D-printed prostheses',
    targetMarket: 'Major public and specialist medical institutions in Western Europe, North America, Latin America and Southeast Asia',
    buyerRoles: [
      'Orthopaedic surgeons',
      'Chairs of hospital medical device procurement committees',
      'Regional medical device distributors overseas',
      'National health registration review engineers',
    ],
    startingPointFriction:
      'The English content on the domestic site (ak-medical.net) was a machine translation of a Chinese brochure, with no three-reader technical architecture and no structured knowledge, which held back overseas awareness.',
    whatWeDid: [
      'Built a new English overseas site (ak-medical-global.com) as the main overseas front, meeting Core Web Vitals and multilingual standards',
      'Modelled the questions of four types of overseas medical decision-makers and planned the year’s English technical content around them',
      'Turned the clinical results of China’s 3D-printed porous titanium into bilingual parameter comparison guides and white papers that meet FDA and CE technical requirements',
      'Built authoritative sources across platforms (academic indexes, LinkedIn, official trade-fair directories) and ran monthly probe monitoring',
    ],
    results: {
      metrics: [
        'The new overseas site had 272 clicks and 8,315 impressions on Google Search in 3 months (Search Console, 15 Aug to 13 Nov 2026; the top query by clicks is a brand term)',
      ],
      directOutcome:
        'Built a new English overseas site, ak-medical-global.com, which had 272 clicks and 8,315 impressions on Google Search in 3 months (Search Console, 15 Aug to 13 Nov 2026; the top query by clicks is a brand term).',
    },
    dataScopeStatement:
      'Note: search data comes from Google Search Console for ak-medical-global.com (15 Aug to 13 Nov 2026, web search type), and the top query by clicks is a brand term. AI referral traffic, enquiry volume and AI answer screenshots will be added once the client approves publication.',
    evidenceLinks: [
      { label: 'New overseas site: ak-medical-global.com', url: 'https://ak-medical-global.com' },
      { label: 'Current domestic site: ak-medical.net', url: 'https://ak-medical.net' },
    ],
    reusableExperience: [
      'Find out what overseas buyers ask AI before writing content',
      'Make the official site the single source of truth: every third-party media report and LinkedIn post links back to the site’s definition pages',
      'Be rigorous about how data is explained: overseas medical companies care about authenticity, and clean data earns international trust',
    ],
  },
  'case-tide-lion': {
    clientName: 'Taining Tech (Tide Lion)',
    industry: 'Environmental technology · rainwater management and municipal sponge-city works',
    status: 'Rainwater management and sponge-city solutions company',
    targetMarket:
      'Municipal infrastructure contracting and water engineering in Europe (UK, Germany), the Middle East and Southeast Asia',
    buyerRoles: [
      'ESG investment officers at multinational companies',
      'Municipal rainwater drainage planning engineers in Europe',
      'Chief engineers at overseas water conservancy design institutes',
      'Procurement directors at international EPC contractors',
    ],
    startingPointFriction:
      'The company had large municipal engineering experience in China, but was almost invisible in overseas Google and AI search. Its English keywords did not match the words overseas engineers use.',
    whatWeDid: [
      'Mapped a 60-group English core keyword library with high commercial value, covering informational, comparison and procurement search intent',
      'Against the UK SuDS (sustainable drainage systems) standard, wrote a full set of English compliance guides and a selection and calculation handbook',
      'Published a technical article, "Lifecycle cost comparison: siphonic vs gravity drainage", with interactive data tables',
      'Deployed 24/7 AI customer service to answer large engineering enquiries from the Middle East and Europe in several languages, across time zones',
    ],
    results: {
      metrics: [
      ],
      directOutcome:
        'We built 60 English core keyword groups, wrote English compliance guides and a selection handbook against the UK SuDS standard, and deployed multilingual AI customer service for enquiries across time zones. Results will be published once the client approves.',
    },
    dataScopeStatement:
      'Note: this case currently describes only what we delivered. Results need the client’s Search Console screenshots, dated AI answer screenshots and approval to publish, and will be added once available.',
    reusableExperience: [
      'Turn domestic engineering experience into technical evidence that can be checked against overseas standards such as SuDS and ASTM',
      'Map one keyword to one page, so the company’s own pages never compete for the same term',
      'AI customer service picks up the overseas engineers who ask late at night, so they are not lost before the buyer shortlists',
    ],
  },
  'case-icetech': {
    clientName: 'ICETECH',
    industry: 'Smart parking · license plate recognition and bay guidance',
    status: 'Smart parking terminals and license plate recognition equipment',
    targetMarket:
      'Parking system integrators, parking operators, municipal parking authorities and charging operators worldwide',
    buyerRoles: ['Parking system integrators', 'Parking operators', 'Municipal parking authorities', 'Charging operators'],
    startingPointFriction:
      'The site already held strong evidence, including the countries covered, patents and certifications, but it was not organized around the way overseas buyers select products. Buyers could not check country coverage, interfaces and certifications model by model.',
    whatWeDid: [
      'Completed 42 checks along the buyer path (found, understood, trusted, selected, contacted), 31 of them measured',
      'Mapped 15 models, 4 product lines and 4 buyer types, and set the order in which each line should receive English selection material',
      'Turned plate coverage, certifications, interface protocols and overseas project evidence into a structured proposal for the product pages',
      'Delivered five changes the team could make in week one and a four-week validation plan',
    ],
    results: {
      metrics: [],
      directOutcome:
        'Delivered a buyer-view acquisition diagnosis for ICETECH: 42 checks, 15 models, 4 product lines and 4 buyer types, plus a first-week change list. Results will be published once the client provides backend data and approval.',
    },
    dataScopeStatement:
      'Note: this case describes the work and scope only. Dates, models and check counts come from the ICETECH Overseas Buyer-View Acquisition Diagnosis (October 2026). Product lines, buyer types and market judgments come from the report’s preliminary analysis of public information, not from client backend data. Search observations in the report are a sample taken at that time, not official Google rankings. No client result data is published; rankings, AI recommendation rates and enquiry changes are not claimed.',
    evidenceLinks: [{ label: 'ICETECH website', url: 'https://icetechglobal.com' }],
    reusableExperience: [
      'Put strong evidence on the product pages buyers actually check during selection, not only on the About page',
      'Organize country coverage, certifications, interfaces and project evidence into material that can be checked item by item',
      'Fix the enquiry path and contact details before spending on content distribution or rankings',
    ],
  },
  'case-hongming-shieldtechnic': {
    clientName: 'Shieldtechnic',
    industry: 'Electronic components · film capacitors and EMI filters',
    status: 'Electronic component manufacturer · overseas sales team',
    targetMarket:
      'Industrial control, test and measurement, medical devices, communications, solar and wind power, DC fast charging and rail customers',
    buyerRoles: ['Power electronics engineers', 'EMC engineers', 'Procurement and supplier quality engineers', 'Distributors and agents'],
    startingPointFriction:
      'The product range covered DC-link film capacitors, feedthrough filters, pulse capacitors, planar array capacitors and specialty engineering plastics, but its English selection material was not organized like that of its Western peers. Series names, single-part datasheets, public catalogues and lead times were hard for overseas engineers to check on the product pages.',
    whatWeDid: [
      'Completed 32 checks (24 measured), covering 5 product lines and 5 buyer types',
      'Compared public peer selection material and mapped gaps in series and part numbers, single-part datasheets, public catalogues, commercial terms and enquiry handling',
      'Planned an English selection-material system by product line and buyer priority, with a first-week list of no-cost changes',
      'Delivered a four-week validation plan so enquiry quality can be checked before further investment',
    ],
    results: {
      metrics: [],
      directOutcome:
        'Delivered a buyer-view diagnosis for Shieldtechnic: 32 checks and 5 product lines, plus an English selection-material plan and a first-week change list. Results will be published once the client approves.',
    },
    dataScopeStatement:
      'Note: this case describes the work and scope only. Dates, product lines and check counts come from the Shieldtechnic Overseas Buyer-View Acquisition Diagnosis (October 2026). Product lines, buyer types and market judgments come from the report’s preliminary analysis of public information, not from client backend data; peer comparisons use public material. No client result data is published; rankings, AI recommendation rates and enquiry changes are not claimed.',
    evidenceLinks: [{ label: 'Shieldtechnic website', url: 'https://shieldtechnic.com' }],
    reusableExperience: [
      'Western engineers check series, part numbers, single-part specifications and lead times first; a technical narrative cannot replace those tables',
      'State certifications, commercial terms and how to obtain the catalogue clearly; this lowers the cost of checking before an enquiry',
      'For high-voltage or dual-use categories, complete export-control classification before producing overseas content',
    ],
  },
  'case-nuobikan': {
    clientName: 'Nuobikan',
    industry: 'Rail and airports · overhead line inspection and A-VDGS',
    status: 'Rail intelligent operations and smart airport equipment',
    targetMarket: 'Rail owners, EPC contractors and airport owners in the Middle East, Asia and Belt and Road markets',
    buyerRoles: [
      'Overseas rail owners and maintenance contractors',
      'Chinese EPC contractors',
      'Airport owners and operators',
      'Airport EPCs and M&E integrators',
    ],
    startingPointFriction:
      'The company had technical and project experience in domestic rail and airport projects, but lacked verifiable English material for overseas buyers. Rail owners and airport owners need to see checkable qualifications, standards compliance and cases before shortlisting.',
    whatWeDid: [
      'Completed 30 checks (12 measured) along the buying path of overseas rail owners, EPC contractors and airport owners',
      'Mapped 5 business lines, including 4C overhead line inspection and A-VDGS, and 4 buyer types; prioritized 4C inspection and A-VDGS',
      'Set out the gaps in the English project-material system: company profile, de-identified cases, standards comparison tables and a partner pack',
      'Delivered five no-cost changes for week one and a four-week validation plan',
    ],
    results: {
      metrics: [],
      directOutcome:
        'Delivered a buyer-view diagnosis for Nuobikan and its smart-airport team: 30 checks, 5 business lines, plus an English project-material plan and a first-week change list. Results will be published once the client provides backend data and approval.',
    },
    dataScopeStatement:
      'Note: this case describes the work and scope only. Dates, business lines and check counts come from the Nuobikan Overseas Buyer-View Acquisition Diagnosis (October 2026). Business lines, buyer types and market judgments come from the report’s preliminary analysis of public information, not from client backend data; the report uses only public information available at that time. No client result data is published; rankings, AI recommendation rates and enquiry changes are not claimed.',
    evidenceLinks: [{ label: 'Nuobikan website', url: 'https://www.nuobikan.com' }],
    reusableExperience: [
      'Overseas infrastructure buyers check verifiable overseas cases and standards compliance first',
      'Write domestic qualifications, coverage and project experience in English and attach it to specific evidence',
      'Use one English brand name and product names consistently, so buyers and AI do not mistake the entity',
    ],
  },
  'case-chiangmai-cedar': {
    clientName: 'Chiangmai Cedar International School (CCS)',
    industry: 'International education · K-12 multilingual admissions',
    status: 'K-12 international school in Chiang Mai, Thailand',
    targetMarket:
      'Families from mainland China, Korea, Myanmar and Thailand, plus expatriate families in Chiang Mai',
    buyerRoles: [
      'Chinese families relocating with children or sending younger children to study abroad',
      'Korean early-study-abroad families',
      'Myanmar cross-border and Thai local families',
      'Expatriate and digital-nomad families in Chiang Mai',
    ],
    startingPointFriction:
      'The school already had a five-language website, published tuition and a multilingual admissions team. When parents ask AI which international schools exist in Chiang Mai, however, the shortlist comes mainly from a few aggregator sources. The school needed its verifiable information organized as an entity that search engines and AI could cite consistently.',
    whatWeDid: [
      'Completed a five-language (English, Chinese, Thai, Korean and Burmese) SEO/GEO strategy, version 1.2',
      'Mapped five target family profiles, search and AI questions, language priorities and keyword tiers',
      'Planned three layers: entity injection, structured verifiable facts and third-party citations, with content-structure rules',
      'Built a 22-question baseline monitoring set and a four-stage annual content plan',
    ],
    results: {
      metrics: [],
      directOutcome:
        'Completed a five-language SEO/GEO strategy (v1.2) for Chiangmai Cedar International School: target family profiles, keyword tiers, content-structure rules and a 22-question baseline monitoring set. Implementation results are not public.',
    },
    dataScopeStatement:
      'Note: this case describes the work and scope only. Dates and content come from the Chiangmai Cedar International School SEO & GEO Strategy Report v1.2 (September 2026). Target family profiles and strategy judgments come from the report’s analysis. No post-implementation search or admissions results are published; rankings, AI recommendation rates and enrolment changes are not claimed.',
    evidenceLinks: [{ label: 'Chiangmai Cedar International School website', url: 'https://www.chiangmaicedar.ac.th' }],
    reusableExperience: [
      'Parents ask AI directly which international schools exist in Chiang Mai; a school needs to appear in the aggregator sources and entity information AI retrieves',
      'Organize verifiable facts such as tuition, grade levels, languages and address into structured pages AI can cite',
      'Match each of the five language sites to the words families use in that language, rather than only translating the English pages',
    ],
  },
};

export const SOLUTIONS_EN: Record<string, SolutionEn> = {
  'solution-medical': {
    name: 'Medical devices and premium consumables export plan',
    description: 'A plan to win enquiries from overseas hospitals, procurement committees and drug regulators.',
    seo: {
      title: 'Medical devices export plan for Chinese manufacturers',
      description:
        'A plan for overseas hospitals and procurement committees: what specialist physicians, procurement chairs and distributors ask, and how to answer it.',
    },
    overseasDecisionMakers: [
      {
        role: 'Specialist attending physicians',
        focusPoints: ['Clinical evidence', 'Biocompatibility', 'Instrument feel and ease of use in surgery'],
      },
      {
        role: 'Procurement committee chairs',
        focusPoints: ['Total procurement cost', 'FDA/CE certification numbers', 'Batch consistency and supply-chain delivery'],
      },
      {
        role: 'Regional distributors overseas',
        focusPoints: ['Exclusive distribution protection policies', 'Minimum order quantities', 'Local after-sales and technical training'],
      },
    ],
    recommendedContentFormat: [
      'Abstracts of peer-reviewed retrospective clinical studies',
      'Product technical white papers with downloadable national registration certificates',
      'Tables of surgery volumes across countries and five-year survival follow-up data',
    ],
    complianceNotes: [
      'Strictly follow local advertising law, and do not exaggerate efficacy',
      'Publish CE MDR and FDA registration numbers for verification',
    ],
  },
  'solution-environmental': {
    name: 'Environmental technology and municipal engineering export plan',
    description:
      'Helps international contractors, overseas municipal planning institutes and water agencies find you, and trust you, when they select suppliers.',
    seo: {
      title: 'Environmental tech export plan: reach water utilities and EPCs',
      description:
        'Help municipal water utilities, EPC contractors and ESG teams find and trust you: the standards and delivery questions they ask, and content that answers them.',
    },
    overseasDecisionMakers: [
      {
        role: 'Municipal water engineering chief engineers',
        focusPoints: ['Basis for return-period rainfall calculations', 'Material compressive strength class', 'ASTM test reports'],
      },
      {
        role: 'International EPC procurement',
        focusPoints: ['Container shipping volume ratio', 'On-site assembly labour savings', 'International payment terms and warranty'],
      },
      {
        role: 'Multinational ESG officers',
        focusPoints: ['Share of recycled materials', 'Full lifecycle carbon footprint', 'Bonus points for LEED green building certification'],
      },
    ],
    recommendedContentFormat: [
      'Engineering selection calculators and CAD node drawings that comply with local codes, available to download',
      'English construction and operating performance reports for landmark projects',
      'Third-party laboratory reports on compressive strength and service life',
    ],
    complianceNotes: [
      'State clearly that the products apply to local European and US engineering standards (such as BS EN 17152-1 and ASTM)',
    ],
  },
  'solution-manufacturing': {
    name: 'GEO for Chinese manufacturers: get found when buyers ask AI',
    description:
      'An industry plan for Chinese factories: turn capacity, equipment, certifications and delivery capability into public material AI can verify and cite, so overseas buyers are more likely to see you when they ask AI for suppliers.',
    seo: {
      title: 'GEO for Chinese manufacturers and factories',
      description:
        'A GEO plan for Chinese manufacturers: publish verifiable capacity, equipment, certification and delivery evidence so AI can cite you when buyers ask.',
    },
    guide: `## What overseas buyers ask AI

Procurement managers and engineers now ask AI directly: "Is this Chinese factory reliable?", "Which suppliers can do this process?", "What are the MOQ and lead times?", "Do they have ISO or IATF certification?" AI assembles its shortlist from public material it can find, not only from whoever advertises.

## What to publish as verifiable evidence

- Factory and lines: floor area, equipment list, key processes, capacity and lead-time ranges (with checkable figures);
- Quality and certification: certificate name, number, validity and scope;
- Products and processes: material grades, tolerances, surface treatment, packaging and container loading;
- Real projects: industries and applications that customers have agreed to publish;
- Organisation: legal name, address, founding date and checkable official accounts.

## How we work

1. Map the buyers' question clusters and choose which to own;
2. Rewrite the website material into passages and tables AI can quote directly;
3. Build third-party sources in industry directories, associations, trade-fair listings and certification databases;
4. Re-test with the same question set every month and record changes in mentions and citations.

## Common mistakes

- Keeping parameters only in PDFs and images that AI cannot read;
- Writing "a professional manufacturer" with nothing checkable behind it;
- Checking search engines only, without checking whether AI crawlers can access the site;
- Describing one test result as "consistently recommended".

See where you stand with a [free AI visibility audit](/audit); more detail by industry: [machinery and machine tools](/insights/geo-industrial-machinery), [PCB and electronics](/insights/geo-electronics-pcb), [auto parts](/insights/geo-auto-parts).`,
    faqs: [
      {
        q: 'How is GEO different from export SEO for a manufacturer?',
        a: 'SEO aims to rank a page in search results; GEO aims to be mentioned and cited inside AI answers, which also needs verifiable material and third-party sources. Both share the same website, so fix the SEO foundation first and build citation assets on top.',
      },
      {
        q: 'Can a factory with no English material do GEO?',
        a: 'Yes, usually starting with certifications, equipment lists and product parameters. What matters is not the writing style but whether a third party can check the facts: certificate numbers, standards and test reports must be clear.',
      },
      {
        q: 'How long does it take to see a change?',
        a: 'We do not promise a timeline. We start with a baseline audit, then re-test the same question set monthly and record changes in mentions and citations, alongside visits and enquiries from AI platforms.',
      },
    ],
    overseasDecisionMakers: [
      { role: 'OEM and distributor procurement', focusPoints: ['Checkable capacity and lead times', 'Certification scope and validity', 'MOQ and payment terms'] },
      { role: 'Design and process engineers', focusPoints: ['Tolerances and process capability', 'Material grades and test reports', 'Sampling and change control'] },
      { role: 'Compliance and quality leads', focusPoints: ['ISO / IATF system certification', 'Third-party testing and factory audits', 'Traceability and batch consistency'] },
    ],
    recommendedContentFormat: [
      'A factory capability page with equipment, key processes and capacity in HTML tables',
      'A certification register with standards, numbers, issuing bodies and validity',
      'Process capability and tolerance tables with test methods',
      'Project case pages with industries, applications and regions, where customers allow',
    ],
    complianceNotes: [
      'No invented capacity, customers or certifications; certificates must match the originals',
      'Customer names and projects need written permission before publication',
      'No unprovable terms such as "leading" or "number one"',
      'No promise that AI will recommend you or that rankings are guaranteed',
    ],
  },
  'solution-solar-pv': {
    name: 'GEO for solar exporters: get your modules and inverters cited',
    description:
      'An industry plan for solar module, inverter and storage suppliers: organise certifications, grid files, parameters and warranty terms by market so AI can find and cite your material when buyers ask.',
    seo: {
      title: 'GEO for solar manufacturers and exporters',
      description:
        'A GEO plan for solar makers: publish IEC, UL and grid certificates by country, PAN / OND files and warranty terms as citable content, plus third-party sources.',
    },
    guide: `## What overseas buyers ask AI

Project developers, EPC procurement and O&M engineers ask AI: "Which grid certifications does this market require?", "How are this brand's degradation and warranty written?", "Are there UL or IEC reports?", "Is the supply chain traceable?" AI builds its shortlist from public material and explains the basis.

## What to publish as verifiable evidence

- Certifications by country: standard, certificate number, issuing body, covered models and validity;
- Grid files: what PAN / OND-type documents are available and how to get them;
- Product data: efficiency, temperature coefficients, degradation and warranty terms in tables;
- Supply chain: key material sources and traceability notes;
- Projects and cases: project types and regions that customers have agreed to publish.

## How we work

1. Map certification and grid requirements for the target markets, then the question clusters;
2. Turn certifications, parameters and warranty terms into citable tables and passages;
3. Build third-party sources in certification databases, trade media and association directories;
4. Re-test the same question set monthly and record mentions and citations per market.

## Common mistakes

- Publishing certificate images without numbers or validity dates;
- Mixing certifications for different markets on one page, so AI cannot judge applicability;
- Using unverifiable claims such as "highest efficiency";
- Leaving warranty and degradation calculations undefined.

Apply for a [free AI visibility audit](/audit); more detail in [GEO for solar module and inverter makers](/insights/geo-solar-pv).`,
    faqs: [
      {
        q: 'Where should a solar company start with GEO?',
        a: 'Start with certification information split by country and written as checkable tables (standard, certificate number, issuing body, covered models, validity), then grid files and warranty terms. These are what AI most often cites when answering whether a brand can be used in a given market.',
      },
      {
        q: 'How should efficiency figures be written?',
        a: 'State the test standard and testing body, distinguish lab from mass-production figures, and note which models the numbers apply to. An unsourced "highest efficiency" claim is worse than none.',
      },
      {
        q: 'Can GEO guarantee that AI recommends us?',
        a: 'No. AI answers depend on the public sources it can find. We work to raise the chance of being retrieved, cited and described correctly, and we re-test monthly and report the change.',
      },
    ],
    overseasDecisionMakers: [
      { role: 'Project developers and EPC procurement', focusPoints: ['Grid certification for the target market', 'Warranty and degradation terms', 'Delivery and project records'] },
      { role: 'O&M and engineering teams', focusPoints: ['Datasheets and monitoring capability', 'Spare parts and local service', 'Fault-handling process'] },
      { role: 'Compliance and finance parties', focusPoints: ['Certification scope and validity', 'Bankability documents', 'Supply-chain traceability'] },
    ],
    recommendedContentFormat: [
      'A certification matrix by country (standard, number, body, validity)',
      'The scope and availability of PAN / OND-type grid files',
      'Datasheets, degradation and warranty terms as tables',
      'Supply-chain traceability and project case notes',
    ],
    complianceNotes: [
      'Certifications must state the standard version, covered models and applicable countries',
      'No absolute terms such as "highest efficiency"',
      'Warranty and degradation must state test conditions and calculation basis',
      'No promise of rankings or guaranteed AI recommendations',
    ],
  },
  'solution-energy-storage': {
    name: 'GEO for energy storage: get your systems and cells recommended',
    description:
      'An industry plan for storage system integrators, cell makers and battery companies: turn safety tests, transport compliance, performance and warranty terms into public material AI can verify and cite.',
    seo: {
      title: 'GEO for energy storage and battery exporters',
      description:
        'A GEO plan for storage companies: publish safety tests, battery passport fields, cycle life and warranty terms as citable content, with third-party sources.',
    },
    guide: `## What overseas buyers ask AI

Storage integrators, EPCs and utility procurement teams ask AI: "Which safety tests has this system passed?", "How are cycle life and warranty written?", "What does the EU Battery Regulation require?", "Is there local service?" AI screens suppliers using publicly checkable material.

## What to publish as verifiable evidence

- Safety and transport: test reports such as UN 38.3, IEC 62619 and UL 9540A, with report numbers, versions and covered models;
- Regulation: the battery passport fields required by the EU Battery Regulation and how to obtain them;
- Performance: cycle life, degradation and warranty terms with their calculation basis;
- Systems and service: system configuration, parallel capability, local service locations;
- Projects: project scale and regions that customers have agreed to publish.

## How we work

1. Map safety, transport and regulatory requirements for the target markets;
2. Turn test reports, parameters and warranty terms into structured tables;
3. Build third-party sources in certification and testing databases, industry associations and trade-fair listings;
4. Re-test the same question set monthly and record changes in mentions and citations.

## Common mistakes

- Writing "multiple international certifications" without standard numbers or report numbers;
- Cycle life without test conditions or calculation basis;
- Treating battery-passport requirements as a slogan;
- Mixing cell, module and system-level certifications together.

Apply for a [free AI visibility audit](/audit); more detail in [GEO for energy storage and battery makers](/insights/geo-energy-storage-batteries).`,
    faqs: [
      {
        q: 'How should storage companies write certifications?',
        a: 'Write by level and model: which tests the cell, module and system each passed, under which standard, with the report number, issuing body and validity. "Multiple international certifications" alone cannot be checked.',
      },
      {
        q: 'Should battery passport rules be published now?',
        a: 'If you export to the EU, start with a page describing the fields that will need to be public and how to obtain them, naming the regulation and its effective date. Where you are unsure, say "subject to the official text" rather than inventing requirements.',
      },
      {
        q: 'How is GEO related to product page optimisation?',
        a: 'Product pages are the main GEO carrier: turn parameters, test reports and warranty into tables and passages AI can quote, then add third-party sources and monthly re-testing.',
      },
    ],
    overseasDecisionMakers: [
      { role: 'System integrators and EPCs', focusPoints: ['Safety tests and certification coverage', 'System configuration and parallel capability', 'Delivery and local service'] },
      { role: 'Utility and project-owner procurement', focusPoints: ['Bankability documents', 'Warranty and cycle-life terms', 'Project records'] },
      { role: 'Safety and compliance engineers', focusPoints: ['UL 9540A and similar test reports', 'Transport and installation compliance', 'Battery passport fields'] },
    ],
    recommendedContentFormat: [
      'A safety and transport test register (standard, number, version, covered models)',
      'Battery-passport field descriptions and how to obtain them',
      'Performance, cycle-life and warranty terms as tables',
      'System configuration and local service pages',
    ],
    complianceNotes: [
      'Certifications must be separated by cell, module and system level',
      'Report numbers and versions must be checkable',
      'No claim of absolute safety and no unprovable terms',
      'No prices and no promise that AI will recommend you',
    ],
  },
  'solution-machinery': {
    name: 'GEO for machinery exporters: get recommended at selection time',
    description:
      'An industry plan for machine tool and industrial equipment makers: turn accuracy definitions, regulatory compliance, applications and after-sales capability into public material AI can verify and cite.',
    seo: {
      title: 'GEO for machinery and machine tool exporters',
      description:
        'A GEO plan for machinery makers: publish CE and Machinery Regulation statements, accuracy test conditions, service and spare parts, and third-party sources.',
    },
    guide: `## What overseas buyers ask AI

Equipment buyers, selection engineers and overseas distributors ask AI: "How is the accuracy of this machine verified?", "Does it comply with the EU Machinery Regulation?", "How are after-sales and spare parts handled?", "What materials and workpieces does it suit?" AI builds its shortlist from public material and explains the basis.

## What to publish as verifiable evidence

- Accuracy and specifications: test conditions and results against standards such as ISO 230-2, not just a single accuracy figure;
- Regulatory compliance: the applicable version of the EU Machinery Regulation (2023/1230), declaration of conformity, risk assessment and how to obtain the technical file;
- Application capability: materials, workpiece sizes, cycle times and capacity ranges;
- After-sales and spare parts: service locations, spare-parts lists and response process;
- Cases: industries and applications that customers have agreed to publish.

## How we work

1. Map regulations and buyer questions for the target markets;
2. Turn accuracy, configuration and service information into citable tables and passages;
3. Build third-party sources in industry associations, trade-fair listings and testing databases;
4. Re-test the same question set monthly and record changes in mentions and citations.

## Common mistakes

- Giving an accuracy figure such as "±0.001 mm" without the test standard and conditions;
- Citing the wrong or outdated regulation version or scope;
- Promising after-sales support without service locations or spare-parts evidence;
- Describing one test as "consistently stable".

Apply for a [free AI visibility audit](/audit); more detail in [GEO for machinery and machine tool makers](/insights/geo-industrial-machinery).`,
    faqs: [
      {
        q: 'How is GEO different from a product brochure for machinery?',
        a: 'A brochure introduces you in your own words; GEO requires parameters, accuracy and compliance to be checkable by a third party and directly citable by AI. Public verifiable material comes first.',
      },
      {
        q: 'What should be written about the EU Machinery Regulation?',
        a: 'State the applicable regulation version, the declaration of conformity, risk assessment and how to obtain the technical file. Always follow the official EU text, and do not invent requirements where you are unsure.',
      },
      {
        q: 'Can we do GEO without overseas cases?',
        a: 'Yes. Start with accuracy tests, certifications and test reports, then add applications that can be published. Customer cases need written permission and must never be invented.',
      },
    ],
    overseasDecisionMakers: [
      { role: 'Equipment procurement and selection engineers', focusPoints: ['Accuracy and test standards', 'Working range and cycle time', 'Lead time and acceptance'] },
      { role: 'Overseas distributors', focusPoints: ['Training and after-sales support', 'Spare-parts supply', 'Territory protection'] },
      { role: 'Compliance and safety leads', focusPoints: ['CE and Machinery Regulation conformity', 'Risk assessment documents', 'Safety instructions and markings'] },
    ],
    recommendedContentFormat: [
      'An accuracy and specification table (test standard, conditions, results)',
      'A declaration of conformity and how to obtain the technical file',
      'After-sales and spare-parts pages',
      'Application case pages where customers allow',
    ],
    complianceNotes: [
      'Regulation versions and scope must be accurate, following the official text',
      'Accuracy must state the test standard and conditions',
      'No promise of capacity or machining results',
      'No prices and no promise that AI will recommend you',
    ],
  },
  'solution-auto-parts': {
    name: 'GEO for auto parts exporters: get recommended for fitment and sourcing',
    description:
      'An industry plan for automotive parts makers: turn OE cross references, fitment data, certifications and testing information into public material AI can verify and cite, so buyers asking AI for parts see you.',
    seo: {
      title: 'GEO for auto parts and aftermarket suppliers',
      description:
        'A GEO plan for auto parts makers: publish OE cross references, fitment data, IATF 16949 and E-mark certifications as citable content, plus directory listings.',
    },
    guide: `## What overseas buyers ask AI

Overseas distributors, repair-chain buyers and Tier 1 quality engineers ask AI: "Which vehicles does this OE number fit?", "Is this supplier IATF 16949 certified?", "Do these brake pads meet ECE R90?", "Where can I check the fitment data?" AI builds its shortlist from public material and explains the basis.

## What to publish as verifiable evidence

- OE cross references: a table mapping OE numbers to your part numbers, with vehicle models and years;
- Fitment data: what ACES / PIES or TecDoc data is available and how to obtain it;
- Certification and testing: IATF 16949, ECE R90 and similar certificate numbers, scope and validity;
- Product data: materials, dimensions, performance and packaging;
- Quality and traceability: batch and inspection process notes.

## How we work

1. Map buyer questions and certification requirements for the target markets;
2. Turn OE cross references, fitment and certification into citable tables;
3. Build checkable sources in industry directories, associations and data providers;
4. Re-test the same question set monthly and record changes in mentions and citations.

## Common mistakes

- Writing only "high-quality parts" with no fitment or certification information;
- Keeping fitment data only in PDFs or a lookup system that AI cannot read;
- Certification scope that does not match the models listed;
- Using other companies' trademarks or misleading phrases such as "OEM quality".

Apply for a [free AI visibility audit](/audit); more detail in [GEO for auto parts makers](/insights/geo-auto-parts).`,
    faqs: [
      {
        q: 'How should OE numbers and fitment data be published?',
        a: 'Use tables that map OE numbers, your part numbers, vehicle models and years. If you already have ACES / PIES or TecDoc data, state how to obtain it and what it covers. The data must be checkable, never guessed.',
      },
      {
        q: 'How should IATF 16949 be shown?',
        a: 'Write the certificate number, certification scope and validity, and make sure the scope matches the products listed. Do not present uncertified categories as certified.',
      },
      {
        q: 'How is GEO different from being listed in an auto parts directory?',
        a: 'A directory is a third-party channel; GEO is about being cited by AI from your own site and third-party sources. Do both: the site provides checkable fitment and certification, while directories and media provide third-party confirmation.',
      },
    ],
    overseasDecisionMakers: [
      { role: 'Overseas aftermarket distributors', focusPoints: ['OE cross reference and fitment accuracy', 'Stock and lead time', 'Certification and test reports'] },
      { role: 'Repair-chain technical buyers', focusPoints: ['Fitment lookup experience', 'Warranty and returns', 'Installation instructions'] },
      { role: 'Tier 1 and OEM quality teams', focusPoints: ['IATF 16949 scope', 'Inspection and traceability', 'Change management'] },
    ],
    recommendedContentFormat: [
      'OE cross-reference and fitment tables (HTML)',
      'A certification and testing register',
      'Product catalogue and packaging information',
      'Quality and traceability notes',
    ],
    complianceNotes: [
      'Fitment data must be checkable and must not mislead buyers',
      'Do not use other companies\u2019 trademarks or phrases such as "OEM quality"',
      'Certification scope must match the models listed',
      'No prices and no promise that AI will recommend you',
    ],
  },
  'solution-pcb-electronics': {
    name: 'GEO for PCB and electronics manufacturers: get your capability cited',
    description:
      'An industry plan for PCB, PCBA and electronics manufacturers: turn process capability, certifications, testing and prototyping-to-production flow into public material AI can verify and cite.',
    seo: {
      title: 'GEO for PCB and electronics manufacturers',
      description:
        'A GEO plan for PCB and electronics makers: publish capability tables, UL and IPC credentials, RoHS / REACH statements and third-party sources AI can check.',
    },
    guide: `## What overseas buyers ask AI

Hardware engineers, EMS buyers and quality engineers ask AI: "How many layers and what minimum trace width can this PCB factory do?", "Is it UL recognised?", "How is RoHS / REACH compliance assured?", "What are the prototype and production lead times?" AI screens suppliers using publicly checkable material.

## What to publish as verifiable evidence

- Process capability: layer count, trace width / spacing, board thickness, surface finish, HDI and special processes in a capability table;
- Certification and testing: UL, ISO 9001, IATF 16949 where applicable, and what IPC class means;
- Environmental compliance: RoHS / REACH statements and how compliance is tested;
- Process and lead time: prototyping, production, panelisation and packaging;
- Quality data: inspection process and sample reports that can be published.

## How we work

1. Map buyer questions and requirements for the target industries;
2. Turn process capability and certifications into citable tables;
3. Build third-party sources in certification databases, industry associations and directories;
4. Re-test the same question set monthly and record changes in mentions and citations.

## Common mistakes

- Keeping capability data only in PDFs that AI cannot read;
- Writing "multiple certifications" without standards or numbers;
- Mixing prototyping and mass-production capability in one statement;
- Environmental claims without testing evidence.

Apply for a [free AI visibility audit](/audit); more detail in [GEO for PCB and electronics manufacturers](/insights/geo-electronics-pcb).`,
    faqs: [
      {
        q: 'How should PCB capability be written so AI can read it?',
        a: 'Use HTML tables listing capability ranges by layer count, trace width / spacing, board thickness and surface finish, rather than PDFs or images only. State test methods and limits.',
      },
      {
        q: 'How should UL and IPC credentials be shown?',
        a: 'Write the credential type, number, scope and validity. For IPC, state whether it refers to product class or process capability. Do not present processes outside the certified scope as certified.',
      },
      {
        q: 'How can environmental compliance be written credibly?',
        a: 'Publish the RoHS / REACH statement, the testing body and how to obtain the evidence. Where requirements are unclear, follow the official text rather than inventing test conclusions.',
      },
    ],
    overseasDecisionMakers: [
      { role: 'Hardware and sourcing engineers', focusPoints: ['Process capability range', 'Quick-turn prototyping', 'Lead time and panelisation'] },
      { role: 'EMS and ODM buyers', focusPoints: ['Quality system and capacity', 'Engineering support and change control', 'Inspection reports'] },
      { role: 'Quality and compliance leads', focusPoints: ['UL / IPC / ISO credentials', 'RoHS / REACH statements', 'Traceability and batch records'] },
    ],
    recommendedContentFormat: [
      'A process capability matrix (HTML)',
      'A certification and testing register',
      'Prototyping and production flow notes',
      'Inspection and sample report pages',
    ],
    complianceNotes: [
      'Process capability ranges must be real and checkable',
      'Credential types, numbers and scope must be stated',
      'Environmental statements need testing evidence',
      'No prices and no promise that AI will recommend you',
    ],
  },
};
