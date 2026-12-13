import { getToolBySlug } from '../lib/tools';
import type { StructuredContentPage, Tool } from '../types/tools';

function mustTool(slug: string): Tool {
  const tool = getToolBySlug(slug);
  if (!tool) {
    throw new Error(`Missing required tool in data/tools.json: ${slug}`);
  }
  return tool;
}

export function getStructuredContentPages(): StructuredContentPage[] {
  const jasper = mustTool('jasper');
  const copyAi = mustTool('copy-ai');
  const notion = mustTool('notion');
  const clickup = mustTool('clickup');
  const chatgpt = mustTool('chatgpt');
  const claude = mustTool('claude');
  const rytr = mustTool('rytr');
  const writesonic = mustTool('writesonic');

  return [
    // 1. /compare/jasper-vs-copy-ai
    {
      path: '/compare/jasper-vs-copy-ai',
      title: 'Jasper vs Copy.ai (2026): Pricing and Verdict',
      h1: 'Jasper vs Copy.ai (2026): Pricing and Verdict',
      metaDescription:
        'Compare Jasper Pro ($59–$69/mo) and Copy.ai Chat ($24–$29/mo) with verified prices, plan limits, pros, cons, and solo workflow fit.',
      breadcrumbLabel: 'Jasper vs Copy.ai',
      breadcrumbParent: { name: 'Comparisons', path: '/#comparisons' },
      reviewed: false,
      verifiedOn:
        jasper.verifiedOn > copyAi.verifiedOn ? jasper.verifiedOn : copyAi.verifiedOn,
      quickVerdict: {
        summary:
          'Jasper fits brand-focused marketing work with campaign briefs and style guides, while Copy.ai Chat is the lower-cost multi-model chat workspace for solo operators.',
        suits:
          'Pick Jasper if you manage recurring client marketing campaigns that rely on Brand Voice guides and a long-form editor. Pick Copy.ai Chat if you want lower monthly overhead ($24–$29/mo) for ads, social captions, and outreach emails.',
        skipIf:
          'Skip Jasper if you need a permanent free plan or only write occasional copy. Skip Copy.ai if you are shopping for automated multi-step Workflows on a solo budget, because Workflow plans start around $1,000/mo.',
      },
      pricingTable: [
        {
          label: `${jasper.name} (Pro)`,
          price: `${jasper.monthlyPrice} · ${jasper.annualPrice}`,
          freePlan: jasper.freePlan,
          limits: 'Exact word caps and multi-seat rates: Check vendor site',
          lastVerified: jasper.verifiedOn,
        },
        {
          label: `${copyAi.name} (Chat & Workflows)`,
          price: `${copyAi.monthlyPrice} · ${copyAi.annualPrice}`,
          freePlan: copyAi.freePlan,
          limits: 'Exact free word/usage caps and Workflow credits: Check vendor site',
          lastVerified: copyAi.verifiedOn,
        },
      ],
      prosAndCons: [
        {
          name: jasper.name,
          pros: jasper.pros,
          cons: jasper.cons,
        },
        {
          name: copyAi.name,
          pros: copyAi.pros,
          cons: copyAi.cons,
        },
      ],
      sections: [
        {
          heading: 'Who each is for',
          paragraphs: [
            'Jasper is built for freelance copywriters and solo marketers who run structured campaigns across landing pages, blogs, and ads. Its main advantage is storing Brand Voice rules and style guides per client profile inside a single Pro seat.',
            'Copy.ai Chat suits solo consultants and indie founders who prefer a direct chat prompt with multi-model flexibility for short-form social copy, ad hooks, and cold email sequences.',
          ],
        },
        {
          heading: 'How the plans differ',
          paragraphs: [
            'Jasper keeps solo pricing straightforward on one Pro tier at $69/mo monthly or $59/mo billed annually after a 7-day free trial. Additional Business or enterprise seat pricing is not listed in our catalog—check vendor site for custom quotes.',
            'Copy.ai splits its lineup sharply: the solo Chat plan sits at $29/mo monthly ($24/mo annual), while automated go-to-market Workflow plans start around $1,000/mo. Our dataset lists a free Chat tier with word and usage limits; confirm exact caps on Copy.ai’s official pricing page.',
          ],
        },
        {
          heading: 'Is brand voice worth the price gap?',
          paragraphs: [
            'Choosing Copy.ai Chat ($24/mo annual) over Jasper Pro ($59/mo annual) saves $35 per month—or $420 a year—before taxes. For a solo consultant drafting occasional outbound emails, Copy.ai Infobase snippets are often enough.',
            'When you bill retainer clients weekly for long-form marketing assets, keeping client tone guides separate in Jasper can offset the $35 monthly difference if it cuts editing rounds. Exact Brand Voice profile caps on Pro are not in our dataset—check vendor site.',
          ],
        },
      ],
      testingSlotHint:
        'Add screenshots showing Jasper Brand Voice setup alongside Copy.ai Chat multi-model output.',
      relatedToolSlugs: [jasper.slug, copyAi.slug],
      faqs: [
        {
          question: 'Does Copy.ai have a free plan?',
          answer:
            'Our data lists a Free Chat tier with word and usage limits, though exact current allowances should be confirmed directly—check vendor site before signing up.',
        },
        {
          question: 'Does Jasper have a free trial?',
          answer:
            'Yes. Jasper offers a 7-day free trial on its Pro plan ($69/mo monthly or $59/mo billed annually), with no permanent free plan afterward.',
        },
        {
          question: 'Which is cheaper for a solo freelancer?',
          answer:
            'Copy.ai Chat is cheaper at $29/mo ($24/mo billed annually), compared with Jasper Pro at $69/mo ($59/mo billed annually).',
        },
      ],
      buyToolSlugs: [jasper.slug, copyAi.slug],
    },

    // 2. /compare/notion-vs-clickup-for-freelancers
    {
      path: '/compare/notion-vs-clickup-for-freelancers',
      title: 'Notion vs ClickUp for Freelancers (2026)',
      h1: 'Notion vs ClickUp for Freelancers (2026)',
      metaDescription:
        'Compare Notion (Free, Plus ~$10/mo) and ClickUp (Free, Unlimited ~$7/mo) for freelance client portals, task deadlines, and time tracking.',
      breadcrumbLabel: 'Notion vs ClickUp for Freelancers',
      breadcrumbParent: { name: 'Comparisons', path: '/#comparisons' },
      reviewed: false,
      verifiedOn:
        notion.verifiedOn > clickup.verifiedOn ? notion.verifiedOn : clickup.verifiedOn,
      quickVerdict: {
        summary:
          'Notion fits freelancers who center their work on client portals, wikis, and written deliverables, while ClickUp fits freelancers who live by task deadlines, subtasks, and native time tracking.',
        suits:
          'Choose Notion if you want a calm writing canvas and clean guest pages for sharing proposals and SOPs. Choose ClickUp if you juggle multiple retainers with strict due dates and need built-in billable time logs.',
        skipIf:
          'Skip Notion if you require a native timer or automated recurring task rules out of the box. Skip ClickUp if dense menus slow down simple solo note-taking.',
      },
      pricingTable: [
        {
          label: `${notion.name} (Free, Plus, Business)`,
          price: `${notion.monthlyPrice} · ${notion.annualPrice}`,
          freePlan: notion.freePlan,
          limits: 'Exact team block caps, file upload sizes, and Notion AI add-on fee: Check vendor site',
          lastVerified: notion.verifiedOn,
        },
        {
          label: `${clickup.name} (Free Forever, Unlimited, Business)`,
          price: `${clickup.monthlyPrice} · ${clickup.annualPrice}`,
          freePlan: clickup.freePlan,
          limits: 'Exact storage caps, guest seat counts, and automation quotas: Check vendor site',
          lastVerified: clickup.verifiedOn,
        },
      ],
      prosAndCons: [
        {
          name: notion.name,
          pros: notion.pros,
          cons: notion.cons,
        },
        {
          name: clickup.name,
          pros: clickup.pros,
          cons: clickup.cons,
        },
      ],
      sections: [
        {
          heading: 'One client vs many clients',
          paragraphs: [
            'With one or two steady clients, a single Notion database showing Table, Kanban, or Calendar views keeps briefs, meeting notes, and deliverable links together without extra setup.',
            'Once you manage five or more active retainers with overlapping subtasks, ClickUp’s hierarchy of Spaces, Folders, Lists, and nested subtasks—plus rule-based recurring task automations and native billable-hour tracking—keeps deadlines from slipping.',
          ],
        },
        {
          heading: 'Free plan limits',
          paragraphs: [
            'Notion’s Free plan gives solo individuals unlimited pages and blocks for personal notes and boards. ClickUp’s Free Forever plan includes unlimited tasks and core project views.',
            'Our dataset does not record exact free-tier file upload caps, storage ceilings, or what happens to Notion’s block allowance when adding workspace members—check vendor site for those thresholds.',
          ],
        },
        {
          heading: 'Scaling cost with collaborators',
          paragraphs: [
            'When you upgrade past free solo usage, ClickUp starts around $7/mo on Unlimited and $12/mo on Business, while Notion sits around $10/mo on Plus and $18–$20/mo on Business.',
            'Both support sharing work with external clients via guest permissions. Exact free guest counts per paid seat and contractor permission tiers are not listed in our catalog—check vendor site before inviting a large client roster.',
          ],
        },
      ],
      testingSlotHint:
        'Add screenshots of your client portal page in Notion next to a retainer task list with time tracking in ClickUp.',
      relatedToolSlugs: [notion.slug, clickup.slug],
      faqs: [
        {
          question: 'Is ClickUp free?',
          answer:
            'Yes. ClickUp offers a Free Forever plan with unlimited tasks and core project views. Check vendor site for exact storage and guest limits.',
        },
        {
          question: "Is Notion's free plan enough for a freelancer?",
          answer:
            'For a solo operator working on one account, Notion’s Free plan includes unlimited pages and blocks. If you need advanced team controls, higher upload limits, or Notion AI, check vendor site for Plus (~$10/mo) and add-on details.',
        },
        {
          question: 'Can I use both?',
          answer:
            'You can keep Notion as a client-facing wiki and ClickUp for internal tasks and time logs, though most solo businesses save time by picking one primary hub.',
        },
      ],
      buyToolSlugs: [notion.slug, clickup.slug],
    },

    // 3. /tools/jasper/pricing
    {
      path: '/tools/jasper/pricing',
      title: 'Jasper Pricing (2026): Is It Worth It for Freelancers?',
      h1: 'Jasper Pricing (2026): Is It Worth It for Freelancers?',
      metaDescription:
        'Break down Jasper Pro pricing ($69/mo or $59/mo annual, 7-day trial), unlisted limits, when it pays off, and lower-cost solo options.',
      breadcrumbLabel: 'Jasper Pricing',
      breadcrumbParent: { name: 'Jasper Review', path: `/tools/${jasper.slug}` },
      reviewed: false,
      verifiedOn: jasper.verifiedOn,
      quickVerdict: {
        summary:
          'Jasper Pro ($69/mo monthly or $59/mo annually) pays off only when client copywriting is a primary billable service and Brand Voice profiles save hours each week.',
        suits:
          'Freelance content strategists, retainer copywriters, and solo marketers drafting recurring blogs, ads, and landing pages for multiple clients.',
        skipIf:
          'Skip Jasper if you want a permanent free tier, write copy only a few times a month, or need project management alongside writing.',
      },
      pricingTable: [
        {
          label: 'Jasper Pro (Monthly)',
          price: jasper.monthlyPrice,
          freePlan: jasper.freePlan,
          limits: 'Exact generation caps, Brand Voice slot limits, and add-ons: Check vendor site',
          lastVerified: jasper.verifiedOn,
        },
        {
          label: 'Jasper Pro (Annual)',
          price: jasper.annualPrice,
          freePlan: jasper.freePlan,
          limits: 'Plagiarism check add-on cost and extra seat rates: Check vendor site',
          lastVerified: jasper.verifiedOn,
        },
        {
          label: 'Jasper Business / Custom Teams',
          price: 'Check vendor site',
          freePlan: 'Check vendor site',
          limits: 'Team seat minimums and custom governance limits: Check vendor site',
          lastVerified: jasper.verifiedOn,
        },
      ],
      prosAndCons: [
        {
          name: jasper.name,
          pros: jasper.pros,
          cons: jasper.cons,
        },
      ],
      sections: [
        {
          heading: 'Plans',
          paragraphs: [
            'Our verified catalog records one solo-friendly tier: Jasper Pro at $69/mo billed monthly, or $59/mo when billed annually. That puts the annual commitment at $708 per year for a single seat.',
            'There is no permanent free tier; new users get a 7-day free trial on Pro. Higher team or Business tier pricing is not stored in our dataset—check vendor site for current multi-seat quotes.',
          ],
        },
        {
          heading: 'What is not included',
          paragraphs: [
            'Jasper is strictly an AI marketing copywriting studio. It does not replace a client portal, documentation wiki, task tracker, or native billable-hour timer.',
            'Our catalog notes a built-in plagiarism check add-on and team seat options, while exact add-on fees, API access, and any per-plan Brand Voice quotas are unlisted—check vendor site.',
          ],
        },
        {
          heading: 'When it saves time',
          paragraphs: [
            'If you manage three or four retainer accounts with distinct tones, loading each client’s Brand Voice and style guide avoids repeating background instructions in every prompt. Its campaign brief workflow also helps turn one brief into matching landing-page, email, and ad drafts.',
          ],
        },
        {
          heading: 'Cheaper options',
          paragraphs: [
            'Copy.ai Chat costs $29/mo monthly ($24/mo annually) and lists a limited free Chat tier. If you already run client docs in Notion (Free solo tier, Plus ~$10/mo), its optional Notion AI add-on keeps drafting inside existing pages (add-on price: check vendor site).',
          ],
        },
      ],
      testingSlotHint:
        'Add screenshots of your Jasper billing page, trial timer, and a real Brand Voice campaign draft.',
      relatedToolSlugs: [jasper.slug, copyAi.slug, notion.slug],
      faqs: [
        {
          question: 'How much will I really pay?',
          answer:
            'On Jasper Pro, expect $69/mo if paying month-to-month or $59/mo billed annually ($708 upfront per year). Any plagiarism add-on fees, extra seats, or taxes vary—check vendor site at checkout.',
        },
        {
          question: 'Is the 7-day trial enough?',
          answer:
            'Seven days is enough to test Brand Voice setup and draft a sample client campaign if you prepare your briefs before starting the clock. Check vendor site for current trial billing terms.',
        },
        {
          question: 'How do I cancel?',
          answer:
            'Exact self-serve billing menu steps and refund cutoffs are not stored in our catalog—check vendor site and account billing settings before the 7-day trial ends.',
        },
      ],
      buyToolSlugs: [jasper.slug],
    },

    // 4. /tools/copy-ai/pricing
    {
      path: '/tools/copy-ai/pricing',
      title: 'Copy.ai Pricing and Free Plan (2026): What You Get',
      h1: 'Copy.ai Pricing and Free Plan (2026): What You Get',
      metaDescription:
        'Review Copy.ai Chat ($24–$29/mo), Workflow plans (~$1,000/mo), and why freelancers should confirm current free-tier availability on site.',
      breadcrumbLabel: 'Copy.ai Pricing',
      breadcrumbParent: { name: 'Copy.ai Review', path: `/tools/${copyAi.slug}` },
      reviewed: false,
      verifiedOn: copyAi.verifiedOn,
      quickVerdict: {
        summary:
          'Copy.ai Chat ($29/mo or $24/mo annually) offers affordable conversational copywriting for freelancers, while its automated Workflow tiers jump to enterprise pricing around $1,000/mo.',
        suits:
          'Solo founders, outbound consultants, and freelance marketers who want multi-model AI chat for ads, social posts, and cold emails without paying $59–$69/mo.',
        skipIf:
          'Skip Copy.ai if you expect automated multi-step Workflow pipelines on a freelancer budget or want a deep long-form campaign document editor.',
      },
      pricingTable: [
        {
          label: 'Copy.ai Free Chat tier',
          price: '$0 (confirm live availability on site)',
          freePlan: copyAi.freePlan,
          limits: 'Word/usage caps vary and sources disagree on availability: Check vendor site',
          lastVerified: copyAi.verifiedOn,
        },
        {
          label: 'Copy.ai Chat (Monthly / Annual)',
          price: `${copyAi.monthlyPrice} · $24/mo billed annually (Chat)`,
          freePlan: copyAi.freePlan,
          limits: 'Exact Chat seat count and monthly usage caps: Check vendor site',
          lastVerified: copyAi.verifiedOn,
        },
        {
          label: 'Copy.ai Workflow Plans',
          price: 'From about $1,000/mo',
          freePlan: 'Not included on free tier',
          limits: 'Workflow credit quotas and annual contract terms: Check vendor site',
          lastVerified: copyAi.verifiedOn,
        },
      ],
      prosAndCons: [
        {
          name: copyAi.name,
          pros: copyAi.pros,
          cons: copyAi.cons,
        },
      ],
      sections: [
        {
          heading: 'Chat plan',
          paragraphs: [
            'For solo operators, the Chat tier is the practical entry point at $29/mo month-to-month or $24/mo billed annually. It provides a conversational workspace with multi-model flexibility, Infobase brand snippets, reusable prompt templates, and multi-language translation.',
            'Our catalog records a Free Chat tier available with word and usage limits. Because third-party pricing trackers disagree on current free-plan availability and exact word caps, confirm the active free tier directly on Copy.ai’s official pricing page before relying on it.',
          ],
        },
        {
          heading: 'Workflow plans',
          paragraphs: [
            'Copy.ai’s automated multi-step go-to-market Workflow builder lives on enterprise-oriented Workflow plans starting around $1,000/mo. Exact credit quotas, team seat counts, and billing commitments on those tiers are not stored in our catalog—check vendor site.',
          ],
        },
        {
          heading: 'Who needs which',
          paragraphs: [
            'Individual freelancers and one-person agencies should look exclusively at the Free or Chat ($24–$29/mo) tiers for fast ad, social, and email drafting. Only sales or marketing teams running high-volume automated GTM pipelines have budgets suited for ~$1,000/mo Workflow tiers.',
          ],
        },
      ],
      testingSlotHint:
        'Add screenshots of Copy.ai’s live pricing page and your Infobase prompt test inside Chat.',
      relatedToolSlugs: [copyAi.slug, jasper.slug],
      faqs: [
        {
          question: 'Is there a free Copy.ai plan?',
          answer:
            'Our data lists a Free Chat tier with word and usage limits, though outside sources disagree on current free-plan terms—check vendor site to confirm what is active today.',
        },
        {
          question: 'What is the difference between Chat and workflow plans?',
          answer:
            'Chat ($29/mo or $24/mo annually) is a conversational workspace with prompt templates and Infobase snippets for solo drafting. Workflow plans start around $1,000/mo and add automated multi-step GTM workflow builders.',
        },
        {
          question: 'Is it good for freelancers?',
          answer:
            'Yes, on the Chat tier—especially if you draft short-form social copy, ads, and outbound emails and want to spend less than half of Jasper Pro’s $59–$69/mo rate.',
        },
      ],
      buyToolSlugs: [copyAi.slug],
    },

    // 5. /best/cheaper-jasper-alternatives
    {
      path: '/best/cheaper-jasper-alternatives',
      title: 'Cheaper Jasper Alternatives for Freelancers (2026)',
      h1: 'Cheaper Jasper Alternatives for Freelancers (2026)',
      metaDescription:
        'Compare lower-cost Jasper alternatives from our catalog by freelance need, with side-by-side pricing and verified facts.',
      breadcrumbLabel: 'Cheaper Jasper Alternatives',
      breadcrumbParent: { name: 'Categories', path: '/#categories' },
      reviewed: false,
      verifiedOn: jasper.verifiedOn,
      quickVerdict: {
        summary:
          'Copy.ai Chat ($24–$29/mo) and Notion (Free solo tier, Plus ~$10/mo plus optional AI add-on) are the two verified lower-cost alternatives in our catalog; ChatGPT, Claude, Rytr, and Writesonic are listed with unverified fields marked Check vendor site.',
        suits:
          'Freelancers who find Jasper Pro ($59–$69/mo) too steep for their monthly writing volume or prefer drafting inside an existing docs workspace.',
        skipIf:
          'Stick with Jasper Pro if multi-client Brand Voice training and structured marketing campaign briefs directly speed up paid retainer work.',
      },
      pricingTable: [
        {
          label: `${copyAi.name} (Chat)`,
          price: `${copyAi.monthlyPrice} · $24/mo annual`,
          freePlan: copyAi.freePlan,
          limits: 'Exact Chat word limits: Check vendor site (Workflow plans ~$1,000/mo)',
          lastVerified: copyAi.verifiedOn,
        },
        {
          label: `${notion.name} (Workspace + optional AI)`,
          price: notion.monthlyPrice,
          freePlan: notion.freePlan,
          limits: 'Optional Notion AI add-on price & team block caps: Check vendor site',
          lastVerified: notion.verifiedOn,
        },
        {
          label: `${chatgpt.name} (Unverified entry)`,
          price: chatgpt.monthlyPrice,
          freePlan: chatgpt.freePlan,
          limits: 'Check vendor site',
          lastVerified: chatgpt.verifiedOn,
        },
        {
          label: `${claude.name} (Unverified entry)`,
          price: claude.monthlyPrice,
          freePlan: claude.freePlan,
          limits: 'Check vendor site',
          lastVerified: claude.verifiedOn,
        },
        {
          label: `${rytr.name} (Unverified entry)`,
          price: rytr.monthlyPrice,
          freePlan: rytr.freePlan,
          limits: 'Check vendor site',
          lastVerified: rytr.verifiedOn,
        },
        {
          label: `${writesonic.name} (Unverified entry)`,
          price: writesonic.monthlyPrice,
          freePlan: writesonic.freePlan,
          limits: 'Check vendor site',
          lastVerified: writesonic.verifiedOn,
        },
      ],
      prosAndCons: [
        {
          name: copyAi.name,
          pros: copyAi.pros,
          cons: copyAi.cons,
        },
        {
          name: notion.name,
          pros: notion.pros,
          cons: notion.cons,
        },
      ],
      sections: [
        {
          heading: 'If you write for one client',
          paragraphs: [
            'When you only write for your own business or a single steady client, paying $59–$69/mo for Jasper Pro is hard to justify. Notion lets you keep briefs, research, and client portals on a Free solo tier (or ~$10/mo Plus) and add inline summarizing or rough drafting via its optional Notion AI add-on (price: check vendor site).',
            'General chat tools like ChatGPT and Claude are also common single-client drafting options, though their exact current plan pricing and usage caps are not yet verified in our catalog—check vendor site before comparing final totals.',
          ],
        },
        {
          heading: 'If you need brand voice',
          paragraphs: [
            'Copy.ai Chat ($29/mo, $24/mo annual) includes Infobase brand snippets and reusable prompt templates for keeping tone consistent across ads, emails, and social captions without Jasper’s $59–$69/mo cost.',
            'Dedicated budget AI writers such as Rytr and Writesonic are included in our catalog as unreviewed placeholders (reviewed: false) until their current USD pricing and brand-voice limits are verified—check vendor site.',
          ],
        },
        {
          heading: 'Side-by-side price per seat',
          paragraphs: [
            'Among verified tools in our catalog: Jasper Pro is $69/mo ($59/mo annual); Copy.ai Chat is $29/mo ($24/mo annual); and Notion runs Free for solo use, ~$10/mo on Plus, and ~$18–$20/mo on Business (optional Notion AI add-on: check vendor site).',
            'Unverified entries—ChatGPT, Claude, Rytr, and Writesonic—remain marked Check vendor site for price per seat and free-tier quotas until reviewed.',
          ],
        },
      ],
      testingSlotHint:
        'Add side-by-side draft screenshots from Copy.ai Chat, Notion AI, and your verified lower-cost picks.',
      relatedToolSlugs: [
        copyAi.slug,
        notion.slug,
        jasper.slug,
        chatgpt.slug,
        claude.slug,
        rytr.slug,
        writesonic.slug,
      ],
      faqs: [
        {
          question: 'What is the best free Jasper alternative?',
          answer:
            'In our verified catalog, Copy.ai lists a Free Chat tier with word and usage limits (confirm live availability on the vendor site), and Notion offers a free solo workspace with optional paid AI. For ChatGPT, Claude, Rytr, and Writesonic free tiers, check vendor site.',
        },
        {
          question: 'Is ChatGPT enough?',
          answer:
            'For solo freelancers who only need flexible ad-hoc drafting and do not need client-specific marketing templates or team governance, a general AI chat subscription may suffice—check vendor site for ChatGPT’s current pricing and workspace features.',
        },
        {
          question: 'When is Jasper still worth it?',
          answer:
            'Jasper Pro ($59/mo annual, $69/mo monthly) stays worthwhile if you bill multiple retainer clients for recurring marketing campaigns and rely on dedicated Brand Voice guides and a structured CMS browser workflow.',
        },
      ],
      buyToolSlugs: [copyAi.slug, notion.slug, jasper.slug],
    },
  ];
}

export function getStructuredContentPageByPath(
  pathname: string
): StructuredContentPage | undefined {
  const clean = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  return getStructuredContentPages().find((p) => p.path === clean);
}
