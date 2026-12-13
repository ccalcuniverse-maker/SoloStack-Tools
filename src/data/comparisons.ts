import type { ComparisonContent } from '../types/tools';

export const COMPARISON_CONTENT: ComparisonContent[] = [
  {
    slug: 'jasper-vs-copy-ai',
    toolASlug: 'jasper',
    toolBSlug: 'copy-ai',
    reviewed: false,
    title: 'Jasper vs. Copy.ai: Pricing & Fit for Solo Businesses',
    metaDescription:
      'Compare Jasper Pro ($69/mo, $59/mo annual, 7-day trial) vs. Copy.ai Chat ($29/mo, $24/mo annual; Workflows from ~$1,000/mo) using verified US data.',
    verdictHeadline:
      'Copy.ai Chat lowers monthly fixed cost; Jasper Pro focuses on brand-voice campaigns',
    verdictSummary:
      'Based on listed solo pricing, Copy.ai Chat ($29/mo monthly or $24/mo annually, plus a limited free Chat tier) starts well below Jasper Pro ($69/mo monthly or $59/mo annually, 7-day free trial with no permanent free plan). Jasper targets recurring multi-asset marketing campaigns and Brand Voice profiles, while Copy.ai splits between solo Chat and enterprise Workflow plans starting around $1,000/mo.',
    chooseAIf:
      'Choose Jasper if you need Brand Voice and style guide training across client profiles, a long-form document editor, and flat single-seat Pro pricing ($59/mo annual or $69/mo monthly).',
    chooseBIf:
      'Choose Copy.ai if you want a free Chat tier to test prompts first or a lower-cost Chat subscription ($24/mo annual or $29/mo monthly) for short-form social, ad, and outreach copy.',
    decisionFactors: [
      {
        factor: 'Single-seat pricing',
        summary:
          'Jasper Pro is listed at $69/mo ($59/mo billed annually). Copy.ai Chat is listed at $29/mo ($24/mo billed annually), while Copy.ai Workflow tiers start around $1,000/mo.',
        toolANote: '$69/mo (Pro); $59/mo billed annually',
        toolBNote: '$29/mo (Chat); $24/mo annual; Workflows ~$1,000/mo',
      },
      {
        factor: 'Free tier vs. trial access',
        summary:
          'Copy.ai lists a Free Chat tier with word and usage limits. Jasper has no permanent free plan and offers a 7-day free trial on Pro.',
        toolANote: 'No permanent free plan; 7-day free trial on Pro',
        toolBNote: 'Free Chat tier available with word and usage limits',
      },
      {
        factor: 'Exact word caps & enterprise tiers',
        summary:
          'Exact free Chat word allowances, multi-seat add-on pricing, and enterprise custom plan limits are not listed in our summary dataset.',
        toolANote: 'Multi-seat / Business pricing: check vendor site',
        toolBNote: 'Exact Chat word cap & Workflow limits: check vendor site',
      },
      {
        factor: 'Workflow focus',
        summary:
          'Jasper emphasizes Brand Voice training and campaign brief workflows; Copy.ai emphasizes conversational Chat drafting and Infobase snippets on solo tiers.',
        toolANote: 'Brand Voice guides & multi-asset campaign editor',
        toolBNote: 'Multi-model Chat workspace & reusable prompt library',
      },
    ],
    faqs: [
      {
        question: 'Does Jasper have a permanent free plan?',
        answer:
          'No. Based on our verified catalog, Jasper offers a 7-day free trial on Pro ($69/mo monthly or $59/mo annually) without a permanent free tier.',
      },
      {
        question: 'What do Copy.ai Workflow plans cost compared to Chat?',
        answer:
          'Copy.ai Chat starts at $29/mo ($24/mo annual) with a limited free tier, whereas automated Workflow plans start around $1,000/mo.',
      },
      {
        question: 'Where can I check exact word limits or extra seat pricing?',
        answer:
          'Exact word caps, fair-use limits, and custom multi-seat rates change periodically—check the vendor site directly before subscribing.',
      },
    ],
  },
  {
    slug: 'notion-vs-clickup',
    toolASlug: 'notion',
    toolBSlug: 'clickup',
    reviewed: false,
    title: 'Notion vs. ClickUp: Docs & Client Portals vs. Task Tracking',
    metaDescription:
      'Compare Notion (Free, Plus ~$10/mo, Business ~$18–$20/mo) vs. ClickUp (Free, Unlimited ~$7/mo, Business ~$12/mo) for solo operators.',
    verdictHeadline:
      'Notion leads for client portals and docs; ClickUp leads for structured tasks and native time tracking',
    verdictSummary:
      'Both Notion and ClickUp offer free entry plans for individuals. Notion (Free, Plus ~$10/mo, Business ~$18–$20/mo) centers on a modular block editor for SOPs, wikis, and shareable client portals. ClickUp (Free Forever, Unlimited ~$7/mo, Business ~$12/mo) centers on hierarchical task lists, recurring automations, and native billable time tracking.',
    chooseAIf:
      'Choose Notion if your solo business relies on clean client deliverable hubs, SOPs, and flexible relational databases you design yourself.',
    chooseBIf:
      'Choose ClickUp if you want built-in native time tracking with billable hour flags, nested subtasks, and lower-priced paid tiers (~$7–$12/mo).',
    decisionFactors: [
      {
        factor: 'Entry and paid solo pricing',
        summary:
          'Both provide free solo plans. Paid upgrades start around $7/mo (Unlimited) and $12/mo (Business) on ClickUp versus around $10/mo (Plus) and $18–$20/mo (Business) on Notion.',
        toolANote: 'Free; Plus ~$10/mo; Business ~$18–$20/mo',
        toolBNote: 'Free; Unlimited ~$7/mo; Business ~$12/mo',
      },
      {
        factor: 'Native time tracking',
        summary:
          'ClickUp includes built-in native time tracking with billable hour flags. Notion lacks a native timer in its core workspace.',
        toolANote: 'No native timer; relies on manual fields or integrations',
        toolBNote: 'Built-in native time tracking with billable flags',
      },
      {
        factor: 'Client portals & documentation',
        summary:
          'Notion provides a modular block editor tailored for shareable client portals with per-page guest permissions. ClickUp includes ClickUp Docs and guest access alongside task hierarchies.',
        toolANote: 'Block editor for docs, wikis, and client portals',
        toolBNote: 'ClickUp Docs, Whiteboards, and task guest access',
      },
      {
        factor: 'Guest caps, storage & automation quotas',
        summary:
          'Exact free-plan file upload caps, guest seat limits, and monthly automation quotas vary by billing tier.',
        toolANote: 'Exact guest & upload caps: check vendor site',
        toolBNote: 'Exact storage & automation quotas: check vendor site',
      },
    ],
    faqs: [
      {
        question: 'Which platform has lower paid tiers for a solo operator?',
        answer:
          'ClickUp Unlimited (~$7/mo) and Business (~$12/mo) sit slightly lower than Notion Plus (~$10/mo) and Business (~$18–$20/mo). Both start with free solo plans.',
      },
      {
        question: 'Does Notion include native billable time tracking?',
        answer:
          'No. Native time tracking with billable hour flags is built into ClickUp, while Notion requires manual properties or external integrations.',
      },
    ],
  },
  {
    slug: 'jasper-vs-notion',
    toolASlug: 'jasper',
    toolBSlug: 'notion',
    reviewed: false,
    title: 'Jasper vs. Notion: Dedicated AI Copywriter vs. Workspace Hub',
    metaDescription:
      'Compare Jasper Pro ($69/mo, $59/mo annual, 7-day trial) vs. Notion (Free, Plus ~$10/mo, Business ~$18–$20/mo) for solo businesses.',
    verdictHeadline:
      'Use Notion as your solo business hub; add Jasper only if marketing copy is your main workload',
    verdictSummary:
      'Jasper and Notion serve different primary roles. Notion (Free solo tier, Plus ~$10/mo, Business ~$18–$20/mo) organizes documentation, client portals, and relational databases with an optional Notion AI add-on. Jasper Pro ($69/mo, $59/mo annual, 7-day trial) is a standalone AI copywriting platform built around Brand Voice guides and campaign workflows.',
    chooseAIf:
      'Choose Jasper if you already manage tasks elsewhere and produce recurring client marketing assets that benefit from Brand Voice training and campaign templates.',
    chooseBIf:
      'Choose Notion if you need a central workspace for proposals, SOPs, client portals, and inline summarizing or drafting.',
    decisionFactors: [
      {
        factor: 'Core role in a solo stack',
        summary:
          'Jasper focuses strictly on AI marketing copywriting; Notion runs documentation, wikis, client portals, and database tracking.',
        toolANote: 'Standalone brand-voice AI copywriting platform',
        toolBNote: 'Connected workspace for docs, portals, and databases',
      },
      {
        factor: 'Pricing & free access',
        summary:
          'Notion provides a free solo plan with paid tiers around $10–$20/mo. Jasper Pro starts at $69/mo ($59/mo annual) with a 7-day trial and no permanent free tier.',
        toolANote: '$69/mo ($59/mo annual); 7-day trial',
        toolBNote: 'Free plan; Plus ~$10/mo; Business ~$18–$20/mo',
      },
      {
        factor: 'Add-on & usage details',
        summary:
          'Notion offers an optional Notion AI add-on, whose exact standalone fee is not stored in our catalog.',
        toolANote: 'Additional seats & plan caps: check vendor site',
        toolBNote: 'Optional Notion AI add-on pricing: check vendor site',
      },
      {
        factor: 'Client collaboration',
        summary:
          'Notion lets you share client portals with per-page guest permissions; Jasper is built for drafting copy you export to a CMS or client doc.',
        toolANote: 'Browser extension & doc export workflows',
        toolBNote: 'Shareable client portals with guest permissions',
      },
    ],
    faqs: [
      {
        question: 'Does Notion include free AI copywriting on its Free plan?',
        answer:
          'Notion’s Free plan covers unlimited solo pages and blocks, while Notion AI is an optional add-on—check vendor site for current AI add-on pricing and trial allowances.',
      },
      {
        question: 'Which tool should a solo consultant buy first?',
        answer:
          'Most solo operators start with a workspace hub like Notion (Free or Plus ~$10/mo) to organize client deliverables before paying $59–$69/mo for a specialized AI writer.',
      },
    ],
  },
  {
    slug: 'jasper-vs-notion-ai',
    toolASlug: 'jasper',
    toolBSlug: 'notion',
    reviewed: false,
    title: 'Jasper vs. Notion AI: Specialized Copywriter vs. Workspace AI',
    metaDescription:
      'Compare Jasper Pro ($59–$69/mo) vs. Notion with optional Notion AI add-on (Notion Free, Plus ~$10/mo, Business ~$18–$20/mo; AI add-on: check vendor site).',
    verdictHeadline:
      'Jasper wins for structured marketing campaigns; Notion AI fits inline drafting inside existing docs',
    verdictSummary:
      'Comparing Jasper against Notion AI comes down to dedicated campaign workflows versus convenience inside your existing notes. Jasper Pro ($69/mo monthly, $59/mo annual, 7-day trial) provides Brand Voice training, campaign briefs, and marketing templates. Notion (Free solo plan, Plus ~$10/mo, Business ~$18–$20/mo) offers an optional Notion AI add-on for summarizing notes and drafting inline without leaving your workspace.',
    chooseAIf:
      'Choose Jasper if you write multi-asset marketing campaigns for clients and want dedicated Brand Voice profiles, tone controls, and a CMS browser extension.',
    chooseBIf:
      'Choose Notion with its optional AI add-on if you already live inside Notion docs and mainly want inline summarization and rough drafting.',
    decisionFactors: [
      {
        factor: 'Verified base pricing',
        summary:
          'Jasper Pro is $69/mo ($59/mo annual) with a 7-day trial. Notion’s workspace plans run Free, Plus (~$10/mo), and Business (~$18–$20/mo), plus an optional Notion AI add-on.',
        toolANote: '$69/mo ($59/mo annual); 7-day trial',
        toolBNote: 'Workspace Free / ~$10 / ~$18–$20/mo; AI add-on: check vendor site',
      },
      {
        factor: 'Marketing workflow depth',
        summary:
          'Jasper offers campaign brief to multi-asset marketing workflows and dedicated ad/landing-page/blog templates. Notion AI focuses on summarizing notes and inline workspace drafting.',
        toolANote: 'Brand Voice training & marketing templates',
        toolBNote: 'Inline note summarization & workspace drafting',
      },
      {
        factor: 'Where content lives',
        summary:
          'Notion keeps SOPs, meeting notes, and client portals in one place alongside AI assistance. Jasper requires exporting or pasting copy via its editor or browser extension.',
        toolANote: 'Dedicated drafting editor + CMS browser extension',
        toolBNote: 'Built directly into Notion docs, wikis, and databases',
      },
      {
        factor: 'AI usage caps & model details',
        summary:
          'Exact Notion AI add-on monthly pricing, plan inclusions, and fair-use caps are not stored in our catalog.',
        toolANote: 'Fair-use & multi-seat limits: check vendor site',
        toolBNote: 'Notion AI add-on fee & usage caps: check vendor site',
      },
    ],
    faqs: [
      {
        question: 'How much does the Notion AI add-on cost?',
        answer:
          'Our dataset records Notion’s base workspace tiers (Free, Plus ~$10/mo, Business ~$18–$20/mo) and notes that Notion AI is an optional add-on—check vendor site for the exact current add-on price.',
      },
      {
        question: 'Can Notion AI replace Jasper for freelance copywriters?',
        answer:
          'If you mostly summarize client calls and draft internal memos, Notion AI keeps everything in one workspace. If you produce recurring multi-channel marketing campaigns across client brand voices, Jasper is purpose-built for that workflow.',
      },
    ],
  },
  {
    slug: 'copy-ai-vs-notion',
    toolASlug: 'copy-ai',
    toolBSlug: 'notion',
    reviewed: false,
    title: 'Copy.ai vs. Notion: AI Copy Chat vs. Solo Business Workspace',
    metaDescription:
      'Compare Copy.ai (Free Chat tier, Chat $24–$29/mo) vs. Notion (Free, Plus ~$10/mo, Business ~$18–$20/mo) using verified pricing.',
    verdictHeadline:
      'Notion anchors your solo workspace; Copy.ai Chat handles fast marketing & outreach drafts',
    verdictSummary:
      'Notion and Copy.ai address separate needs in a solo stack. Notion (Free solo plan, Plus ~$10/mo, Business ~$18–$20/mo) acts as your documentation hub, wiki, and client portal. Copy.ai (Free Chat tier; Chat $29/mo or $24/mo annual; Workflows from ~$1,000/mo) focuses on conversational ad, social, and cold outreach drafting.',
    chooseAIf:
      'Choose Copy.ai if you want conversational AI drafting for ad copy, social posts, and outreach emails without building workspace databases.',
    chooseBIf:
      'Choose Notion if you need a central home for client portals, SOPs, project databases, and optional inline AI drafting.',
    decisionFactors: [
      {
        factor: 'Primary job to be done',
        summary:
          'Copy.ai focuses on AI marketing and outreach copy; Notion focuses on connected docs, wikis, client portals, and relational databases.',
        toolANote: 'AI copywriting Chat & Infobase prompt library',
        toolBNote: 'Docs, wikis, client portals, and database views',
      },
      {
        factor: 'Solo pricing comparison',
        summary:
          'Both offer free entry plans. Notion paid plans start around $10/mo (Plus) and $18–$20/mo (Business); Copy.ai Chat is $29/mo ($24/mo annual), with Workflow plans from ~$1,000/mo.',
        toolANote: 'Free Chat tier; Chat $29/mo ($24/mo annual); Workflows ~$1,000/mo',
        toolBNote: 'Free solo plan; Plus ~$10/mo; Business ~$18–$20/mo',
      },
      {
        factor: 'Unlisted quotas & add-ons',
        summary:
          'Exact Copy.ai Free Chat word limits and standalone Notion AI add-on pricing are not listed in our catalog.',
        toolANote: 'Exact free word/credit caps: check vendor site',
        toolBNote: 'Notion AI add-on pricing & guest caps: check vendor site',
      },
      {
        factor: 'Client delivery',
        summary:
          'Notion supports shareable client portals with per-page guest permissions; Copy.ai outputs are copied into your email or CMS tools.',
        toolANote: 'Drafting studio; export text to external tools',
        toolBNote: 'Shareable client portals with guest permissions',
      },
    ],
    faqs: [
      {
        question: 'Should a solo founder pay for Copy.ai Workflow plans?',
        answer:
          'Copy.ai Workflow plans start around $1,000/mo, placing them outside typical solo freelancer budgets compared to the $24–$29/mo Chat tier.',
      },
      {
        question: 'Can you use Notion Free alongside Copy.ai Chat?',
        answer:
          'Yes. Using Notion’s free individual tier for client docs alongside Copy.ai’s free or Chat tier avoids overlapping workspace fees.',
      },
    ],
  },
  {
    slug: 'jasper-vs-clickup',
    toolASlug: 'jasper',
    toolBSlug: 'clickup',
    reviewed: false,
    title: 'Jasper vs. ClickUp: AI Marketing Copy vs. Project Operations',
    metaDescription:
      'Compare Jasper ($69/mo, $59/mo annual, 7-day trial) vs. ClickUp (Free, Unlimited ~$7/mo, Business ~$12/mo) for solo businesses.',
    verdictHeadline:
      'Use ClickUp to manage client tasks and billable hours; add Jasper only for dedicated marketing copy',
    verdictSummary:
      'Jasper and ClickUp solve completely different bottlenecks for solo businesses. ClickUp (Free Forever, Unlimited ~$7/mo, Business ~$12/mo) handles task hierarchies, recurring deadline automations, ClickUp Docs, and native billable time tracking. Jasper Pro ($69/mo, $59/mo annual, 7-day trial) focuses strictly on brand-voice marketing copywriting and includes no task or time management.',
    chooseAIf:
      'Choose Jasper if your client delivery system is already handled and you want Brand Voice profiles plus structured campaign templates for marketing writing.',
    chooseBIf:
      'Choose ClickUp if you need task pipelines, recurring deliverable reminders, guest access, and built-in billable time tracking from $0–$12/mo.',
    decisionFactors: [
      {
        factor: 'Verified pricing gap',
        summary:
          'ClickUp offers a Free Forever plan, Unlimited around $7/mo, and Business around $12/mo. Jasper Pro has no permanent free tier and runs $69/mo ($59/mo annual) after a 7-day trial.',
        toolANote: '$69/mo ($59/mo annual); 7-day free trial',
        toolBNote: 'Free Forever; Unlimited ~$7/mo; Business ~$12/mo',
      },
      {
        factor: 'Task tracking & time billing',
        summary:
          'ClickUp provides nested subtasks, 15+ views (List, Board, Calendar, Gantt), recurring automations, and native time tracking. Jasper does not manage projects or hours.',
        toolANote: 'No task tracking or time management features',
        toolBNote: 'Full task hierarchy, automations, and native time tracking',
      },
      {
        factor: 'Writing & brand-voice capabilities',
        summary:
          'Jasper offers Brand Voice style training, campaign briefs, and a browser extension for CMS/email drafting. ClickUp provides ClickUp Docs for project documentation.',
        toolANote: 'Dedicated brand-voice AI marketing editor',
        toolBNote: 'ClickUp Docs & Whiteboards tied to project tasks',
      },
      {
        factor: 'Unknown plan limits & add-ons',
        summary:
          'Exact ClickUp storage/automation limits per plan and Jasper plagiarism add-on or multi-seat costs are not stored in our catalog.',
        toolANote: 'Plagiarism add-on & team seat rates: check vendor site',
        toolBNote: 'Storage, guest & AI add-on rates: check vendor site',
      },
    ],
    faqs: [
      {
        question: 'Does ClickUp replace a specialized AI copywriter like Jasper?',
        answer:
          'ClickUp Docs handles project notes and operational documentation, whereas Jasper is built specifically for Brand Voice training and multi-asset marketing campaigns.',
      },
      {
        question: 'Which tool offers a permanent free plan?',
        answer:
          'ClickUp includes a Free Forever plan with unlimited tasks and core views. Jasper provides a 7-day free trial on Pro rather than a permanent free tier.',
      },
    ],
  },
  {
    slug: 'copy-ai-vs-clickup',
    toolASlug: 'copy-ai',
    toolBSlug: 'clickup',
    reviewed: false,
    title: 'Copy.ai vs. ClickUp: AI Copy Chat vs. Solo Project Tracking',
    metaDescription:
      'Compare Copy.ai (Free tier, Chat $24–$29/mo; Workflows ~$1,000/mo) vs. ClickUp (Free, Unlimited ~$7/mo, Business ~$12/mo).',
    verdictHeadline:
      'ClickUp organizes client delivery and time logs; Copy.ai Chat drafts marketing and outreach copy',
    verdictSummary:
      'Copy.ai and ClickUp do not compete for the same workflow slot—most solo operators start with ClickUp for operations and add Copy.ai only when copy output slows them down. ClickUp (Free Forever, Unlimited ~$7/mo, Business ~$12/mo) tracks tasks, docs, and billable hours. Copy.ai (Free Chat tier; Chat $29/mo or $24/mo annual) generates ad copy, cold outreach, and social posts, while its enterprise Workflow tiers jump to around $1,000/mo.',
    chooseAIf:
      'Choose Copy.ai if you need a dedicated AI chat workspace ($0–$29/mo) for fast ad variations, social captions, and outbound email copy.',
    chooseBIf:
      'Choose ClickUp if you need structured Spaces, Lists, recurring deadline automations, ClickUp Docs, and native billable time tracking.',
    decisionFactors: [
      {
        factor: 'Operational vs. copywriting focus',
        summary:
          'ClickUp runs tasks, deadlines, docs, and billable time tracking; Copy.ai generates marketing, ad, and outreach messaging.',
        toolANote: 'AI chat copywriting & prompt templates',
        toolBNote: 'Tasks, 15+ views, docs, and native time tracking',
      },
      {
        factor: 'Verified solo pricing',
        summary:
          'Both offer free entry plans. ClickUp Unlimited (~$7/mo) and Business (~$12/mo) sit below Copy.ai Chat ($29/mo, $24/mo annual); Copy.ai Workflows jump to ~$1,000/mo.',
        toolANote: 'Free Chat tier; Chat $29/mo ($24/mo annual); Workflows ~$1,000/mo',
        toolBNote: 'Free Forever; Unlimited ~$7/mo; Business ~$12/mo',
      },
      {
        factor: 'Automation tiers',
        summary:
          'ClickUp includes rule-based recurring task automations on its project plans. Copy.ai automated multi-step GTM workflows live on enterprise tiers starting around $1,000/mo.',
        toolANote: 'GTM Workflow automation from ~$1,000/mo',
        toolBNote: 'Recurring task automations built into project tiers',
      },
      {
        factor: 'Exact limits & AI add-ons',
        summary:
          'Exact Copy.ai Free Chat word limits and ClickUp storage/guest/AI add-on limits are not stored in our catalog.',
        toolANote: 'Free Chat word cap & seat limits: check vendor site',
        toolBNote: 'Storage, guest & AI add-on pricing: check vendor site',
      },
    ],
    faqs: [
      {
        question: 'Can both Copy.ai and ClickUp be tested free?',
        answer:
          'Yes. ClickUp offers a Free Forever plan with unlimited tasks and core views, and Copy.ai offers a Free Chat tier with word and usage limits—check each vendor site for exact current caps.',
      },
      {
        question: 'Are Copy.ai Workflow plans meant for solo freelancers?',
        answer:
          'With Workflow plans starting around $1,000/mo, those tiers target larger GTM teams rather than typical solo operators.',
      },
    ],
  },
];

export function getComparisonContent(canonicalSlug: string): ComparisonContent | undefined {
  return COMPARISON_CONTENT.find((c) => c.slug === canonicalSlug);
}
