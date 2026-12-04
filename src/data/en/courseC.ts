import type { CourseEn } from './types';

export const courseC: CourseEn = {
  title: 'GEO training——Get AI to name you in its answers',
  subtitle:
    'GEO training course: how AI picks suppliers, how to measure your position inside AI, and how to keep improving through a six-step loop.',
  targetAudience: 'Export decision-makers, marketing directors, heads of export sales',
  relatedService: 'Export GEO',
  heroCase: 'Aikang Medical’s new overseas site: 272 Google Search clicks in 3 months',
  toolName: 'AI visibility audit',
  executiveModuleSummary:
    'The buyer’s first stop is moving from the search box to the AI chat window. Doing GEO means raising your chance of being among the 3–5 supplier names that ChatGPT, Perplexity and Gemini give.',
  modules: {
    1: {
      name: 'M1 Foundations: the shift from the search box to the AI chat window',
      description: 'How overseas buyers’ purchasing behaviour has changed, and how large models work',
    },
    3: {
      name: 'M3 Closed loop: ChinGEO’s six-step GEO method',
      description: 'Diagnose, model, create content, build sources, manage reputation and monitor, iterated monthly',
    },
    10: {
      name: 'M10 For decision-makers: investment, timeline and acceptance',
      description: 'How to judge GEO return on investment rationally, choose a provider and respect compliance red lines',
    },
  },
  lessons: {
    'lesson-c-1-1': {
      title: '1.1 The buyer’s first stop is changing: from reading dozens of pages to asking AI for a shortlist',
      summary:
        'Buyers used to open ten web pages from the results and filter them slowly. Now AI draws on the whole web and gives 3–5 recommended suppliers with reasons. If you are not in the answer, you are cut out entirely.',
      conceptContent: `More and more European and US B2B purchase decision-makers start their initial research by asking ChatGPT, Perplexity or Gemini something like: "Recommend three Asia-Pacific orthopaedic implant suppliers with CE/FDA certification".

When AI writes an answer, it does not show thousands of blue links. It gives a concise paragraph and a comparison table. That means:
- In the past, ranking eighth on Google could still bring hundreds of clicks.
- Today, if AI does not name you among the three suppliers it generates, your potential customer never knows you exist. This is the "invisible, not trusted" bottleneck facing export companies.`,
      misconceptions: [
        'Believing AI is just a toy, and that serious overseas buyers of industrial or medical equipment would never use AI to look for suppliers.',
        'Thinking that posting a few AI-generated, reworded articles on your website counts as doing GEO.',
      ],
      executiveTakeaway:
        'GEO is the biggest structural opportunity for export companies over the next three to five years. The earlier you are cited as an authoritative source in the major AI knowledge bases, the deeper your moat.',
      quiz: [
        {
          question:
            'When overseas buyers ask AI (such as ChatGPT or Perplexity) directly to recommend suppliers, what is the most important response for an export company?',
          options: [
            'Keep spending heavily on banner ads on traditional B2B directories',
            'Implement GEO (generative engine optimisation): build high-authority evidence chains and earn citations from third-party authoritative sources',
            'Block all crawlers from the company website completely',
            'Pay a team of paid reviewers to post praise on forums',
          ],
          explanation:
            'GEO works by building structured evidence, modelling decision-makers and placing content on third-party authoritative sources, so that when a large model compares options it has solid grounds to recommend your brand.',
        },
      ],
      nextStepLabel: 'Apply for the AI visibility audit',
    },
    'lesson-c-1-2': {
      title: '1.2 What GEO is: how it differs from SEO and how they connect',
      summary:
        'SEO aims to get you onto the first page of search results. GEO aims to be understood by AI and listed as a recommended option in the body of its generated answer.',
      conceptContent: `GEO (Generative Engine Optimisation) and SEO (Search Engine Optimisation) are closely linked:
- SEO: optimising pages to match specific search keywords and win clicks. The metrics are keyword ranking, impressions and click-through rate (CTR).
- GEO: optimising the company’s knowledge entities and source evidence across the web, so that it is named as a recommendation in the final conclusion of an AI answer. The three core metrics are AI visibility (%), recommendation rank and sentiment (the share of positive supporting evidence).

SEO is the water channel; GEO is the knowledge that flows together into the sea.`,
      misconceptions: [
        'Believing that GEO means hacking or poisoning a model’s data to alter its parameters.',
        'Assuming GEO can guarantee first place every time, without understanding the randomness built into how large models sample answers.',
      ],
      executiveTakeaway:
        'Do not put your budget on a single channel. Use SEO to secure a transparent public crawling path, and use GEO to win the next generation of AI-driven procurement recommendations.',
      nextStepLabel: 'Go to 3.1 The six-step GEO closed-loop method',
    },
    'lesson-c-3-1': {
      title: '3.1 Overview of the six-step loop: diagnosis, modelling, content, sources, reputation and monitoring',
      summary:
        'Stop running one-off blind campaigns. Run six steps of data-driven iteration every month, so that the work accumulates into a lasting international digital asset.',
      conceptContent: `ChinGEO’s standard GEO delivery follows a strict six-step closed loop:
1. Diagnosis: run probing questions across the major platforms in fresh, memory-free sessions, to map the current position and the gap with competitors.
2. Modelling: reconstruct the frequent purchase intents and real question clusters of three to seven overseas decision-making roles (procurement, engineers, distributors).
3. Content: create the high-value technical white papers, compliance comparison guides and numerical definitions that AI is most willing to cite.
4. Sources: centred on the independent site, build authoritative external links across academic platforms, overseas trade media and LinkedIn.
5. Reputation: organise third-party endorsements, engineering cases and anti-counterfeit certifications, and correct negative information.
6. Monitoring: run an automated evaluation set every month, track the visibility curve and plan the next month’s actions.`,
      misconceptions: [
        'Running a one-off push and assuming the job is finished. The knowledge bases and web indexes behind large models are updated every month.',
      ],
      executiveTakeaway:
        'The six-step loop turns the vague idea of "AI recommendation" into an engineered project that can be scheduled, measured and accepted every month.',
      nextStepLabel: 'Apply for the AI visibility audit',
    },
    'lesson-c-10-2': {
      title: '10.2 Case study: explaining the basis of Aikang Medical’s data',
      summary:
        'Using Search Console data from Aikang Medical’s new overseas site, see how to state the period, search type and brand-term share when reporting to a client. Figures without a source stay out of the report.',
      conceptContent: `When reporting GEO / SEO results to a client, explain the basis of the data up front. Take Aikang Medical’s new overseas site, ak-medical-global.com:
- What you can write: Google Search Console shows 272 clicks and 8,315 impressions from 15 Aug to 13 Nov 2026 (web search type), an average CTR of 3.3% and an average position of 8; the top query by clicks is the brand term ak medical.
- What you must add: these clicks come mainly from brand terms, which does not mean non-brand terms already rank; this is a new site, not a before-and-after of one site.
- What you cannot write: scores, growth rates or "consistently recommended" without screenshots, a period and a base. Visits from AI platforms are written up only once GA4 screenshots and the period are available.

Being upfront about the basis, and not playing with numbers, is the minimum a professional provider owes its clients.`,
      caseSnippet: {
        company: 'Aikang Medical',
        title: 'Stating the data basis for a Hong Kong-listed orthopaedic implant maker’s overseas site',
        description:
          '272 Google Search clicks to the new overseas site in 3 months, mostly from brand terms. State the basis clearly and both clients and AI will trust it.',
      },
      misconceptions: [
        'Some unscrupulous providers claim "pay and ChatGPT will put your ad at the top". This deceives owners who do not understand the technology.',
      ],
      executiveTakeaway:
        'Do GEO in a compliant way, and build real, valuable digital assets for the company. Reject black-hat tricks and information poisoning, and enjoy the AI export dividend over the long term.',
      nextStepLabel: 'Book a 30-minute diagnosis call',
    },
  },
};
