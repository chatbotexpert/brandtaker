const services = [
  {
    slug: 'marketplace-management', icon: 'grid', color: 'lilac',
    title: 'Full Account Management', shortTitle: 'Account Management',
    imageAlt: 'Hands arranging coral and yellow retail boxes against a cobalt blue backdrop', imageCaption: 'One team for the day-to-day account',
    related: ['catalog-operations', 'growth-strategy'],
    summary: 'A dedicated team runs your day-to-day Amazon account and reports progress against your profit target.',
    detail: 'We manage Seller Central and Vendor Central workflows, handle support cases, and monitor account health. Your dedicated team sends a weekly report covering performance, open issues, and upcoming priorities.',
    deliverables: ['Seller & Vendor Central', 'Cases & compliance handling', 'Weekly performance reports', 'Dedicated account pod']
  },
  {
    slug: 'paid-media', icon: 'target', color: 'peach',
    title: 'Advertising & PPC', shortTitle: 'PPC',
    imageAlt: 'Coral and graphite camera lenses in an amber spotlight', imageCaption: 'Campaign spend with a clear purpose',
    related: ['listing-optimization', 'growth-strategy'],
    summary: 'Manage campaigns around product margins, search intent, and a shared profit goal.',
    detail: 'We separate campaigns that build search visibility from campaigns that maintain sales efficiency. We use Amazon Marketing Cloud (AMC) where eligible and adjust bids, targeting, and budgets as performance data comes in.',
    deliverables: ['Sponsored Products / Brands / Display', 'AMC audiences & retargeting', 'Ranking vs. maintenance campaigns', 'Bid & budget optimization']
  },
  {
    slug: 'listing-optimization', icon: 'search', color: 'lime',
    title: 'Listing Optimization', shortTitle: 'Listings',
    imageAlt: 'Ivory serum bottles on green display blocks', imageCaption: 'Product pages that help shoppers decide',
    related: ['creative-storefronts', 'paid-media'],
    summary: 'Improve Amazon search visibility and give shoppers the details they need to buy.',
    detail: 'Search data and shopper questions guide product titles, bullets, descriptions, and A+ content. We adapt copy for each marketplace and use available conversion data to prioritize updates.',
    deliverables: ['Keyword & SEO research', 'Copywriting & localization', 'A+ / Premium A+ content', 'Conversion improvements']
  },
  {
    slug: 'creative-storefronts', icon: 'spark', color: 'peach',
    title: 'Creative & Brand Store', shortTitle: 'Creative & Brand Store',
    imageAlt: 'A red perfume bottle with raspberry and violet packaging', imageCaption: 'A consistent look from listing to storefront',
    related: ['listing-optimization', 'growth-strategy'],
    summary: 'Create Amazon imagery, video, and Brand Stores, plus posts for your off-Amazon social channels.',
    detail: 'We produce listing imagery, infographics, A+ modules, and videos that help shoppers compare products. We design Amazon Brand Stores to make your catalog easy to navigate and create posts for your off-Amazon social channels.',
    deliverables: ['Main & secondary images', 'Infographics & A+ design', 'Brand Store design', 'Video & posts']
  },
  {
    slug: 'catalog-operations', icon: 'layers', color: 'lime',
    title: 'Catalog & Operations', shortTitle: 'Catalog & Operations',
    imageAlt: 'Organized shipping boxes and an inventory scanner on deep teal shelves', imageCaption: 'Better catalog data and stock visibility',
    related: ['marketplace-management', 'growth-strategy'],
    summary: 'Keep catalog data accurate and manage stock levels, replenishment, and storage costs.',
    detail: 'We fix catalog and variation issues, plan Fulfillment by Amazon (FBA) replenishment, and flag products at risk of stockouts or accumulating storage fees. We also identify slow-moving inventory and prioritize ways to clear it.',
    deliverables: ['Flat files & variations', 'FBA replenishment', 'Inventory health & storage fees', 'Slow-mover clean-up']
  },
  {
    slug: 'growth-strategy', icon: 'trend', color: 'lilac',
    title: 'Strategy & Expansion', shortTitle: 'Strategy',
    imageAlt: 'A cobalt glass globe with a lime-green ring', imageCaption: 'A roadmap for where to grow next',
    related: ['marketplace-management', 'paid-media'],
    summary: 'Plan launches, pricing tests, and marketplace expansion around demand and margins.',
    detail: 'We compare opportunities against demand, unit economics, and operational capacity. Your quarterly roadmap sets out what to launch, what to test, and how to measure each decision.',
    deliverables: ['Product launches', 'Price testing', 'New marketplaces', 'Quarterly growth roadmap']
  }
];

const engagements = [
  {
    slug: 'full-management', title: 'Full Management', heading: 'The growth partner',
    summary: 'A dedicated team runs your Amazon account, from campaigns and listings to catalog and operations. You get one point of contact and weekly reporting against an agreed profit target.',
    fit: 'Brands that want one team to own day-to-day Amazon work.',
    fee: 'Flat monthly fee',
    startingPrice: 1500, interval: 'month',
    includes: ['Dedicated account lead and weekly profit reporting', 'Amazon PPC management and budget planning', 'Listing SEO, A+ Content, and storefront planning', 'Catalog health, FBA inventory, and replenishment support']
  },
  {
    slug: 'advertising-only', title: 'Advertising Only', heading: 'The ad engine',
    summary: 'We manage campaign planning, bids, budgets, and reporting against a shared profit goal. Your team keeps control of listings, creative, catalog, and inventory.',
    fit: 'Teams with an in-house operation that need a dedicated PPC specialist.',
    fee: 'Flat monthly fee',
    startingPrice: 750, interval: 'month',
    includes: ['Campaign audit and account structure', 'Sponsored Products, Brands, and Display management', 'Keyword, bid, and budget optimization', 'Weekly reporting on spend, TACoS, and performance']
  },
  {
    slug: 'project-advisory', title: 'Project & Advisory', heading: 'The specialist',
    summary: 'We agree on the scope and deliverables up front, whether you need a listing refresh, a Brand Store, or a launch and expansion plan.',
    fit: 'Brands with a defined project or a decision to make before investing.',
    fee: 'Fixed project fee · retainer optional',
    startingPrice: 500, interval: 'project',
    includes: ['Defined scope, timeline, and deliverables', 'Choose from a listing refresh, Brand Store, or launch plan', 'Prioritized recommendations and implementation handoff', 'Optional follow-up advisory']
  }
];

const amazonFaqs = [
  { question: 'What does a full-service Amazon agency do?', answer: 'A full-service agency manages the related parts of your Amazon business, including ads, listings, A+ content, Brand Store, catalog data, and FBA inventory planning. BrandTaker coordinates that work through one team and reports progress against your agreed profit target.' },
  { question: 'What is the difference between SB, SD, and Sponsored Products?', answer: 'Sponsored Products promote individual listings. Sponsored Brands (SB) use formats such as video and product collections to help shoppers discover your brand. Sponsored Display (SD) is now part of Amazon’s display ads offering, which can reach and retarget relevant audiences on and off Amazon.' },
  { question: 'How much does a full-service Amazon agency cost?', answer: 'BrandTaker charges a flat monthly management fee based on the work your account needs. We agree on the scope and fee before work starts. Amazon ad spend is budgeted separately, and standalone projects are priced at a fixed fee with an optional retainer.' },
  { question: 'What is the difference between Seller Central and Vendor Central?', answer: 'Seller Central is for third-party sellers who sell directly to shoppers on Amazon. Vendor Central is an invitation-only wholesale relationship in which you sell to Amazon, and Amazon sells to shoppers. BrandTaker supports both account types.' },
  { question: 'Can I hire BrandTaker for advertising only?', answer: 'Yes. With Advertising Only, we manage your Amazon PPC campaigns, budgets, and reporting while your team handles listings, creative, catalog, and inventory.' }
];

const projects = [
  {
    id: 'dayshift', name: 'Dayshift', image: 'dayshift.webp', color: 'orange', category: 'Beverages · Advertising & PPC',
    alt: 'Three orange Dayshift beverage cans on an orange plinth',
    headline: 'Growing sales on the same ad budget',
    summary: 'A beverage brand with crowded campaigns and scattered spend. The plan separates branded and discovery traffic, shifts bids toward high-converting searches, and protects hero-ASIN stock before adding budget.',
    metrics: [
      { label: 'Monthly Amazon revenue', value: '+25%', detail: '$40k → $50k' },
      { label: 'Total ad cost of sales', value: '−2.8 pp', detail: '14.0% → 11.2%' },
      { label: 'Monthly ad spend', value: '$5.6k', detail: 'Same in both periods' }
    ]
  },
  {
    id: 'vesper', name: 'Vesper', image: 'vesper.webp', color: 'purple', category: 'Skincare · Listings & Brand Store',
    alt: 'A lilac Vesper skincare bottle and jar on a stepped display',
    headline: 'Making a product routine easier to shop',
    summary: 'A skincare storefront where customers struggle to tell products apart. The plan rewrites listings around skin concerns, uses A+ Content to compare routines, and reorganizes the Brand Store around those routines.',
    metrics: [
      { label: 'Listing conversion rate', value: '+2 pp', detail: '10.0% → 12.0%' },
      { label: 'Monthly contribution profit', value: '+30%', detail: '$8k → $10.4k' },
      { label: 'Brand Store navigation', value: '3', detail: 'Shop by skin concern, routine, or product' }
    ]
  }
];

const processSteps = [
  { title: 'Audit the account', description: 'Review campaigns, search visibility, listings, catalog health, and inventory. Establish baselines for revenue, advertising efficiency, and profit.' },
  { title: 'Build a 90-day roadmap', description: 'Agree on a profit target and prioritize the first 90 days of work. Assign owners and decide how each change will be measured.' },
  { title: 'Put the plan into action', description: 'Your dedicated team implements campaign, listing, creative, and catalog changes. We coordinate launch dates with your inventory plan.' },
  { title: 'Review and scale', description: 'Track weekly sales, TACoS, conversion, and stock. Use what the data shows to adjust spend, fix bottlenecks, and choose the next opportunity.' }
];

const roadmap = [
  {
    period: 'Week 1–2', title: 'Deep Audit & Profit Baseline',
    summary: 'We audit Amazon PPC, listings, catalog health, and Fulfillment by Amazon (FBA) fees. We pinpoint wasted ad spend and agree on target TACoS and profit goals.',
    tasks: [
      'Review campaign structure, keyword spend, and product-level profitability.',
      'Check listing visibility, suppressed items, variation setup, and catalog accuracy.',
      'Reconcile available sales, fees, and inventory costs to establish the profit baseline.'
    ],
    outcome: 'An account audit with a baseline, agreed targets, and a ranked list of fixes.'
  },
  {
    period: 'Week 3–4', title: 'Stabilization & Quick Wins',
    summary: 'We restructure campaigns that are spending inefficiently, address suppressed listings and compliance issues, and correct main images, titles, and flat files.',
    tasks: [
      'Separate branded and discovery campaigns, add negatives, and tighten bids and budgets.',
      'Correct catalog data and variation families, and document open cases that need an Amazon response.',
      'Update main images and titles where the audit identifies a clear discovery or conversion problem.'
    ],
    outcome: 'A record of changes shipped, issues still open, and the first performance checks against baseline.'
  },
  {
    period: 'Month 2–3', title: 'Growth & Creative Overhaul',
    summary: 'We expand keyword coverage, refresh the Brand Store, and launch A+ or Premium A+ Content. Where eligible, we use Amazon Marketing Cloud (AMC) audiences and Amazon display ads, formerly Sponsored Display, for retargeting.',
    tasks: [
      'Build listing copy and creative around search intent and the questions customers ask before buying.',
      'Plan Store navigation, A+ modules, and creative releases around product availability and promotions.',
      'Test new campaigns and relevant retargeting audiences against the agreed profit target.'
    ],
    outcome: 'A refreshed storefront and a record of which creative and campaign changes to keep, refine, or pause.'
  },
  {
    period: 'Ongoing', title: 'Scale & Marketplace Expansion',
    summary: 'We optimize for profit each week, plan product launches and seasonal demand, test prices, and build a quarterly roadmap for new markets.',
    tasks: [
      'Move budget toward products with healthy margins and enough inventory to support demand.',
      'Plan launch and pricing tests with clear decision points and replenishment dates.',
      'Assess new marketplaces against demand, operating costs, and your team’s capacity.'
    ],
    outcome: 'A quarterly growth roadmap with launch priorities, budget decisions, and owners for each action.'
  }
];

const weeklyReport = {
  metrics: [
    { label: 'Revenue', value: '$42,600', prior: 'Prior week $38,000' },
    { label: 'Ad spend', value: '$5,100', prior: 'Prior week $5,400' },
    { label: 'TACoS', value: '12.0%', prior: 'Prior week 14.2%' },
    { label: 'Net profit', value: '$7,860', prior: 'Prior week $6,460' }
  ],
  completed: [
    'Cut spend on low-intent search terms in two high-spend campaigns.',
    'Restored one suppressed listing by correcting its catalog attributes.',
    'Updated the main image and title on the top-selling product.'
  ],
  priorities: [
    'Check conversion and ad cost on the updated listings.',
    'Approve A+ Content for the next two priority products.',
    'Confirm replenishment for the upcoming promotion.'
  ]
};

const podRoles = [
  { title: 'Account Director', icon: 'grid', color: 'lilac', description: 'Owns the profit target, weekly report, and roadmap. Your main point of contact coordinates approvals and decisions across the pod.' },
  { title: 'PPC & AMC Specialist', icon: 'target', color: 'peach', description: 'Plans campaigns, manages bids and budgets, and tests search terms and audience strategies against your agreed targets.' },
  { title: 'Creative & Listing Designer', icon: 'spark', color: 'lime', description: 'Develops listing copy, imagery, A+ Content, and Brand Store layouts around what shoppers need to understand before buying.' },
  { title: 'Catalog & Operations Analyst', icon: 'layers', color: 'lilac', description: 'Maintains catalog data and variations, tracks listing issues, and flags stock, replenishment, and fee risks.' }
];

const processFaqs = [
  { question: 'How fast do we onboard?', answer: 'Once access and the key reports are available, we start the account audit. We plan for weeks one and two to establish the baseline. Missing data or marketplace approvals can change that timing.' },
  { question: 'Do we need to give you full admin access?', answer: 'You keep account ownership and your primary credentials. We agree on the permissions needed for the work, and your team approves any additional access as the scope changes.' },
  { question: 'How often do we communicate?', answer: 'Your account director sends a weekly report, is available through a dedicated Slack channel or email, and hosts a strategy call every two weeks. We flag urgent account or inventory issues as they arise.' },
  { question: 'What happens in the first 30 days?', answer: 'We establish your profit baseline and TACoS target, then address the most urgent campaign, listing, and catalog issues. By the end of the month, we review the first changes and agree on priorities for the next 60 days.' }
];

const aboutValues = [
  { title: 'Profit Over Traffic', icon: 'target', color: 'lilac', description: 'We measure ad spend and listing changes against net margin and TACoS. More clicks only matter when they contribute to healthier sales and profit.' },
  { title: 'Flat-Fee Alignment', icon: 'trend', color: 'peach', description: 'Your monthly fee is agreed up front and independent of ad spend. If the growing account needs more work, we agree on the expanded scope and fee together.' },
  { title: 'Dedicated Account Pods', icon: 'grid', color: 'lime', description: 'A named account lead and specialists in PPC, creative, and operations stay close to your catalog. The same pod reviews the work and follows through on decisions.' },
  { title: 'Radical Transparency', icon: 'search', color: 'lilac', description: 'We share a clear weekly report, explain what’s working and what needs attention, and stay in touch directly through Slack or email.' }
];

const leadershipRoles = [
  { title: 'Founder & Head of Strategy', icon: 'trend', color: 'peach', description: 'Sets the direction for the audit and 90-day roadmap. Helps each pod prioritize changes against the brand’s profit target.' },
  { title: 'Director of PPC & AMC', icon: 'target', color: 'lilac', description: 'Leads campaign planning, budget decisions, and Amazon Marketing Cloud audience tests where eligible. Reviews spend, TACoS, and margin together.' },
  { title: 'Lead Creative & Brand Director', icon: 'spark', color: 'lime', description: 'Shapes listing visuals, A+ Content, and Brand Stores around shopper questions, brand standards, and conversion goals.' },
  { title: 'Head of Catalog & Operations', icon: 'layers', color: 'peach', description: 'Oversees catalog accuracy, listing health, and inventory planning. Flags operational risks before they interrupt sales.' }
];

const agencyComparison = [
  { label: 'Pricing Model', typical: 'Percentage of ad spend, a retainer, or a mix of both.', brandtaker: 'Flat monthly management fee for an agreed scope.' },
  { label: 'Team Structure', typical: 'A shared account manager and specialists assigned as needed.', brandtaker: 'One account lead and a dedicated cross-functional pod.' },
  { label: 'Primary Metric', typical: 'Ad-attributed sales and return on ad spend often lead the report.', brandtaker: 'Profit and margin targets, tracked alongside revenue and TACoS.' },
  { label: 'Reporting Cadence', typical: 'Monthly review or access to a reporting dashboard.', brandtaker: 'Weekly performance report and a strategy call every two weeks.' },
  { label: 'Account Ownership', typical: 'Access and ownership arrangements depend on the provider.', brandtaker: 'You retain ownership and approve the access our team needs.' }
];

// Each entry starts with its portrait file number. Links are from HashTurn's team page.
const contactPortraits = [
  [1, 'Iqra Ahsan', 'https://www.linkedin.com/in/iqra-ahsan-dev'],
  [2, 'Maaz Ahmad', 'https://www.linkedin.com/in/maaz-ahmad-devs/'],
  [3, 'Zeeshan Bilal', 'https://www.linkedin.com/in/billalzeeshaan/'],
  [4, 'M. Zaid Nehal', 'https://www.linkedin.com/in/muhammad-zaid-nehal-ab0b3b223/'],
  [5, 'Rehana Ghaffar', 'https://www.linkedin.com/in/rehana-ghaffar-1703371b6'],
  [6, 'Aqsa Wazeer', 'https://www.linkedin.com/in/aqsa-wazeer-a899b6417'],
  [7, 'Muhammad Irfan', 'https://www.linkedin.com/in/irfan-khan1074/'],
  [10, 'Habibullah', 'https://www.linkedin.com/in/habibullah-rashid'],
  [11, 'Zohaib Rashid', 'https://www.linkedin.com/in/zohaibforai/'],
  [12, 'Hasnain Ahmad', 'https://www.linkedin.com/in/hasnain-ahmad-pcb'],
  [13, 'Muhammad Abubakar', 'https://www.linkedin.com/in/muhammadabubakarmughal/'],
  [14, 'M. Hassaan Sikandar', 'https://www.linkedin.com/in/hassaan-sikandar-ab43923ba/']
];

const contactSteps = [
  { title: 'Account Review', description: 'We review your brand, category, and public Amazon listings before we meet so we can focus the call on your account.' },
  { title: 'Free Strategy Call', description: 'In 30 minutes, we walk through likely sources of wasted ad spend and quick opportunities to improve profit. Share a recent report if you want to discuss specific numbers.' },
  { title: 'Custom Roadmap', description: 'If we’re a fit, we’ll send a flat-fee proposal and a 90-day growth plan tailored to your margins, with clear priorities and measures for each phase.' }
];

const contactFaqs = [
  { question: 'Is the initial strategy call really free?', answer: 'Yes. The first 30-minute call is free, with no commitment. We’ll review your goals, share what stands out, and explain where we’d start.' },
  { question: 'What information should I prepare before the call?', answer: 'Have a link to your Amazon storefront or a few priority listings, your marketplaces, and the problems you want to address. Recent sales, ad spend, TACoS, and margin figures are helpful if you have them.' },
  { question: 'Do you work with brands outside the US?', answer: 'Yes. We support brands selling in the US, UK, EU, UAE, and Canada. Tell us where you sell today and which marketplaces you want to enter.' },
  { question: 'How soon can BrandTaker start managing our account?', answer: 'We agree on a start date once the scope, access, and reporting are ready. Our first one to two weeks are usually spent auditing the account and establishing a profit baseline.' }
];

const homeFaqs = [
  amazonFaqs[0],
  { question: 'When will we see the first changes?', answer: 'We agree on an initial timeline after reviewing your account. Account fixes and campaign changes follow the first priorities in your roadmap. Listing and growth work takes longer to assess, and we review progress with you each week.' },
  { question: 'Do you work with new sellers and established brands?', answer: 'Yes. For a new seller, we prioritize catalog structure, listing readiness, and launch campaigns. For an established brand, we look for wasted ad spend, conversion problems, and stock constraints before recommending where to scale.' },
  amazonFaqs[4],
  { question: 'What happens on the free strategy call?', answer: 'We discuss your products, marketplace setup, and profit goals. Share your storefront link if you have one. We’ll agree on what an account audit should cover and identify a first step.' }
];

const testimonials = [];

module.exports = { services, engagements, amazonFaqs, projects, processSteps, roadmap, weeklyReport, podRoles, processFaqs, aboutValues, leadershipRoles, agencyComparison, contactPortraits, contactSteps, contactFaqs, homeFaqs, testimonials };
