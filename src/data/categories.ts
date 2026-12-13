import type { CategoryDefinition } from '../types/tools';

export const CATEGORY_DEFINITIONS: CategoryDefinition[] = [
  {
    slug: 'ai-writing',
    reviewed: false,
    name: 'AI Writing & Content',
    shortTitle: 'AI Writing Tools',
    headline: 'Best AI Writing Tools for Freelancers & Solo Businesses',
    metaDescription:
      'Compare Jasper, Copy.ai, and Notion on US solo pricing, brand-voice controls, free tiers, and workflow fit for independent writers and marketers.',
    intro:
      'Solo marketers and freelance writers rarely need enterprise AI seats. What matters is monthly cost at one seat, whether a free tier lets you test output first, and whether the tool keeps multiple client brand voices organized without sprawling workflow fees.',
    buyingCriteria: [
      'Monthly single-seat cost versus annual commitment',
      'Availability of a free plan or time-limited trial before billing',
      'Brand-voice consistency across separate freelance client accounts',
      'Whether you need a dedicated copywriter or workspace-embedded drafting',
    ],
    rankings: [
      {
        toolSlug: 'copy-ai',
        rank: 1,
        bestForLabel: 'Best for budget-conscious solo marketers',
        rationale:
          'At $29/mo ($24/mo annual) on Chat plus a free tier, Copy.ai lets solo operators draft ads, outreach emails, and social copy without paying $59–$69/mo upfront—provided you do not need the $1,000/mo Workflow tiers.',
      },
      {
        toolSlug: 'jasper',
        rank: 2,
        bestForLabel: 'Best for brand-voice client campaigns',
        rationale:
          'Jasper Pro ($69/mo, or $59/mo annually, with a 7-day trial) costs more per month, yet justifies its price for retainer copywriters managing structured multi-asset campaigns and distinct client style guides.',
      },
      {
        toolSlug: 'notion',
        rank: 3,
        bestForLabel: 'Best for drafting inside client docs',
        rationale:
          'If you already run client notes and briefs inside Notion (Free plan, Plus ~$10/mo), adding inline workspace AI keeps research and rough drafts in one document hub rather than adding another standalone app.',
      },
    ],
    faqs: [
      {
        question: 'Is Jasper worth $59–$69/mo over Copy.ai Chat for a solo freelancer?',
        answer:
          'Jasper Pro makes financial sense if you write recurring long-form marketing campaigns for multiple retainer clients and actively use Brand Voice profiles. If you mostly draft short-form copy, ads, or outreach messages, Copy.ai Chat at $24–$29/mo keeps fixed overhead significantly lower.',
      },
      {
        question: 'Which AI writing tool has a permanent free tier?',
        answer:
          'Copy.ai offers a limited free Chat tier and Notion offers a generous free workspace tier (with optional paid AI add-ons). Jasper offers a 7-day free trial on Pro rather than a permanent free plan.',
      },
    ],
    imageKey: 'writing',
  },
  {
    slug: 'productivity-workspaces',
    reviewed: false,
    name: 'Productivity & Client Hubs',
    shortTitle: 'Productivity Workspaces',
    headline: 'Best Productivity Workspaces for Freelancers & Solo Operators',
    metaDescription:
      'Side-by-side ranking of Notion and ClickUp for solo client portals, documentation, task boards, and billable time tracking with verified pricing.',
    intro:
      'Independent consultants usually pick between a document-first workspace they can share cleanly with clients and a structured task manager built around deadlines and billable hours. Both Notion and ClickUp offer capable free plans, making the choice about daily workflow friction rather than cost alone.',
    buyingCriteria: [
      'Free solo tier generosity versus paid upgrade triggers',
      'Client portal clarity when sharing deliverables with external guests',
      'Native time tracking and recurring task automation depth',
      'Setup overhead versus clean day-to-day writing comfort',
    ],
    rankings: [
      {
        toolSlug: 'notion',
        rank: 1,
        bestForLabel: 'Best for client portals & knowledge docs',
        rationale:
          'Notion gives solo consultants a calm block canvas for proposals, SOPs, and shared client portals on a free solo tier, with Plus (~$10/mo) and Business (~$18–$20/mo) scaling cleanly as needed.',
      },
      {
        toolSlug: 'clickup',
        rank: 2,
        bestForLabel: 'Best for structured tasks & time tracking',
        rationale:
          'ClickUp pairs a Free Forever plan and affordable paid tiers (Unlimited ~$7/mo, Business ~$12/mo) with native time tracking, subtasks, and recurring deadline automations that Notion lacks out of the box.',
      },
    ],
    faqs: [
      {
        question: 'Should a one-person business start with Notion or ClickUp?',
        answer:
          'Choose Notion if your day revolves around writing, client portals, meeting notes, and flexible project trackers. Choose ClickUp if you track billable hours, juggle strict recurring client deliverables, and prefer pre-built task hierarchies.',
      },
      {
        question: 'How do Notion and ClickUp paid plans compare in price?',
        answer:
          'ClickUp paid tiers start lower, around $7/mo on Unlimited and $12/mo on Business. Notion Plus sits around $10/mo and Business around $18–$20/mo. Both offer free entry plans for solo users.',
      },
    ],
    imageKey: 'ops',
  },
  {
    slug: 'project-management',
    reviewed: false,
    name: 'Project & Time Management',
    shortTitle: 'Project Management',
    headline: 'Best Project & Retainer Management Tools for Solo Businesses',
    metaDescription:
      'Compare ClickUp and Notion for solo client retainers, deadline automation, billable hours, and guest portal access with verified US pricing.',
    intro:
      'Once a solo practice grows past three active retainers, missed follow-ups and unbilled hours cut straight into margins. Here is how dedicated project hierarchy compares against a customizable database workspace.',
    buyingCriteria: [
      'Built-in timer and billable hour reporting without third-party integrations',
      'Recurring deliverable checklists and status triggers',
      'Guest permissions for external client status checks',
      'Low monthly cost per solo operator',
    ],
    rankings: [
      {
        toolSlug: 'clickup',
        rank: 1,
        bestForLabel: 'Best for deadline-driven retainers',
        rationale:
          'ClickUp includes native time tracking, List/Board/Gantt views, and automated recurring tasks starting on the Free plan and expanding at ~$7/mo (Unlimited) or ~$12/mo (Business).',
      },
      {
        toolSlug: 'notion',
        rank: 2,
        bestForLabel: 'Best for lightweight deliverable boards',
        rationale:
          'Notion works well for solo operators who prefer visual Kanban/Calendar databases attached directly to project briefs and client wikis (Free solo plan; Plus ~$10/mo).',
      },
    ],
    faqs: [
      {
        question: 'Does ClickUp include built-in time tracking for freelancers?',
        answer:
          'Yes. ClickUp includes native time tracking across tasks, letting solo contractors log billable and non-billable hours inside the same workspace where client deliverables live.',
      },
      {
        question: 'Can Notion replace a dedicated project management app?',
        answer:
          'For solo writers, designers, and consultants with straightforward milestones, Notion databases handle task tracking well. If you need native time tracking, strict task dependencies, or automated sprint rollovers, ClickUp is purpose-built for those workflows.',
      },
    ],
    imageKey: 'bench',
  },
  {
    slug: 'solo-business-software',
    reviewed: false,
    name: 'Core Solo Stack',
    shortTitle: 'Solo Business Stack',
    headline: 'Best Core AI & Productivity Stack for US Solo Businesses',
    metaDescription:
      'How Jasper, Copy.ai, Notion, and ClickUp fit into a lean solo business stack—with verified pricing, free tiers, and clear skip-if guidance.',
    intro:
      'Every recurring SaaS subscription comes straight out of solo take-home profit. This overview maps the four core tools in our catalog by job to be done—workspace hub, task execution, and AI copywriting—so you only pay for tools that earn their keep.',
    buyingCriteria: [
      'Avoiding overlapping subscriptions between docs, tasks, and AI',
      'Starting on verified free tiers before upgrading to paid seats',
      'Separating client-facing deliverable quality from internal speed',
      'Total monthly solo stack spend under $40–$80/mo',
    ],
    rankings: [
      {
        toolSlug: 'notion',
        rank: 1,
        bestForLabel: 'Best for central workspace & client portals',
        rationale:
          'Notion anchors most lean solo stacks on its free individual tier (or ~$10/mo Plus) by combining SOPs, meeting notes, and client-facing project hubs.',
      },
      {
        toolSlug: 'clickup',
        rank: 2,
        bestForLabel: 'Best for task execution & billable hours',
        rationale:
          'ClickUp covers structured client pipelines and native time tracking from Free up to ~$7–$12/mo, keeping retainer delivery predictable.',
      },
      {
        toolSlug: 'copy-ai',
        rank: 3,
        bestForLabel: 'Best for lean AI marketing copy',
        rationale:
          'Copy.ai Chat ($29/mo, $24/mo annual, with a free tier) delivers focused marketing copywriting without locking a solo operator into $60+/mo.',
      },
      {
        toolSlug: 'jasper',
        rank: 4,
        bestForLabel: 'Best for high-volume client copywriting',
        rationale:
          'Jasper Pro ($69/mo, $59/mo annual, 7-day trial) earns its slot when copywriting is your primary billable service and brand-voice consistency saves hours per week.',
      },
    ],
    faqs: [
      {
        question: 'What is the lowest-cost stack from these four tools?',
        answer:
          'You can run Notion Free or ClickUp Free for operations alongside Copy.ai’s free Chat tier at $0/mo while validating workflows, then upgrade only the single bottleneck tool—such as ClickUp Unlimited (~$7/mo), Notion Plus (~$10/mo), or Copy.ai Chat ($24/mo annual).',
      },
      {
        question: 'Do solo freelancers need both Notion and ClickUp?',
        answer:
          'Usually no. Most solo businesses run smoother by picking one primary hub—Notion if deliverables and client wikis lead, or ClickUp if task deadlines and time logs lead—and avoiding duplicate status updates.',
      },
    ],
    imageKey: 'hero',
  },
];

export function getAllCategories(): CategoryDefinition[] {
  return CATEGORY_DEFINITIONS;
}

export function getCategoryBySlug(slug: string): CategoryDefinition | undefined {
  return CATEGORY_DEFINITIONS.find((c) => c.slug === slug);
}

export function getBuyerTypeLabel(toolSlug: string): string | undefined {
  for (const cat of CATEGORY_DEFINITIONS) {
    const match = cat.rankings.find((r) => r.toolSlug === toolSlug);
    if (match) return match.bestForLabel;
  }
  return undefined;
}
