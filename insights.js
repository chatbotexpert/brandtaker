const categories = {
  advertising: { name: 'Advertising & PPC', icon: 'target', color: 'peach' },
  creative: { name: 'Creative & Listings', icon: 'spark', color: 'lilac' },
  operations: { name: 'Operations & FBA', icon: 'layers', color: 'lime' },
  strategy: { name: 'Strategy', icon: 'trend', color: 'lilac' }
};

const library = [
  {
    slug: 'roas-tacos-amazon-profit', category: 'advertising', author: 'PPC & AMC Specialist',
    title: 'Why High ROAS Can Still Kill Your Amazon Profit (And How to Fix It With TACoS)',
    excerpt: 'A strong ROAS can hide thin margins and rising account-wide ad costs. Build a weekly review that connects attributed sales to total revenue and contribution profit.',
    sections: [
      { title: 'Give each metric one job', paragraphs: ['ROAS is attributed ad revenue divided by ad spend. TACoS is ad spend divided by total Amazon revenue for the same scope and period. The first describes attributed efficiency. The second shows how much of your overall sales goes back into paid media.'], bullets: ['Pair campaign ROAS with account or ASIN-level TACoS.', 'Calculate contribution after advertising using a consistent view of net sales, landed cost, marketplace fees, fulfillment, and returns.', 'Use the same marketplace, currency, and reporting period when you compare the measures.'] },
      { title: 'Walk through the numbers', paragraphs: ['In an illustrative month, $10,000 of ad spend drives $40,000 in attributed sales. ROAS is 4.0×. Total Amazon sales are $60,000, putting TACoS at 16.7%. If contribution before ads is 15% of those sales, you have $9,000 before advertising and a $1,000 contribution loss after it.', 'A 4.0× ROAS is still useful campaign data. The loss tells you to inspect which products and queries are absorbing budget and whether those sales can support their cost.'] },
      { title: 'Use a weekly decision rule', paragraphs: ['Start with the biggest spenders and annotate stockouts, price changes, and promotions before comparing weeks. Allow attribution to mature and examine branded and discovery campaigns separately.'], bullets: ['Trim search terms or placements that repeatedly miss their margin target.', 'Protect campaigns supporting a launch while they are within their agreed test budget.', 'Scale only after total sales and contribution are moving in the right direction together.'] }
    ],
    sources: [{ label: 'Amazon Ads guide to ROAS', url: 'https://advertising.amazon.com/library/guides/return-on-ad-spend-roas' }]
  },
  {
    slug: 'sponsored-brands-display-products', category: 'advertising', author: 'PPC & AMC Specialist',
    title: 'Structuring Sponsored Brands & Display Alongside SP',
    excerpt: 'Give each format its own job, budget, and review criteria so multiple campaigns can support the same product without muddying the results.',
    sections: [
      { title: 'Start with the shopper’s job', paragraphs: ['Sponsored Products (SP) can promote an individual listing. Sponsored Brands can introduce a product range through collection or video creative. Amazon’s display ads offering, which now includes Sponsored Display, can use audience or contextual targeting to reach shoppers.'], bullets: ['Use SP around high-intent search terms and product targets.', 'Use Sponsored Brands to explain the range when the product choice calls for context.', 'Use a separate display test to re-engage a relevant audience or test an adjacent product context.'] },
      { title: 'Give the campaigns separate budgets', paragraphs: ['Split branded and non-branded activity where it makes the results easier to read. For every test, record the landing page, featured products, target audience, and spend cap. Keep the destination consistent with what the creative promises.'] },
      { title: 'Review the portfolio together', paragraphs: ['Review format-level results and your account’s overall revenue and contribution. Overlapping audiences and different attribution settings can make attributed sales difficult to compare across formats.'], bullets: ['Compare matched time windows and note any price or stock changes.', 'Review broader reach and new-to-brand indicators where available for discovery campaigns.', 'Give each budget one measurable objective before reallocating it.'] }
    ],
    sources: [{ label: 'Amazon Ads sponsored ad formats', url: 'https://advertising.amazon.com/products/sponsored-ads' }, { label: 'Amazon Ads display advertising', url: 'https://advertising.amazon.com/products/display-ads' }]
  },
  {
    slug: 'a-plus-content-conversion-layouts', category: 'creative', author: 'Creative & Listing Designer',
    title: 'A+ Content Layouts That Actually Lift Conversion Rate',
    excerpt: 'Build each module around a question the shopper needs answered, then isolate the changes that improve purchase confidence.',
    sections: [
      { title: 'Map the objections first', paragraphs: ['Review product questions, support feedback, and return reasons. A bedding shopper might need dimensions. A skincare shopper may need to understand how a product fits into a routine. Use the first modules to resolve those questions.'], bullets: ['Show the product in context with one clear benefit.', 'Use dimensions, materials, or compatibility visuals when fit drives the decision.', 'Compare variants when shoppers commonly pick the wrong one.'] },
      { title: 'Build a sequence that works on mobile', paragraphs: ['Place the most decision-critical module early and use one job per graphic. Review text at phone widths and place essential details in readable content fields. Available A+ modules depend on the account and content type.'] },
      { title: 'Test a decision, not a graphics package', paragraphs: ['For eligible products, use Manage Your Experiments to compare versions of A+ Content. Write down the hypothesis first and keep the creative change narrow enough to interpret.'], bullets: ['Record the product set, timeframe, and test objective.', 'Review conversion or sales alongside the test sample and marketplace context.', 'If the results are inconclusive, keep the clearer layout and test the next important objection.'] }
    ],
    sources: [{ label: 'Sell on Amazon guide to A+ Content', url: 'https://sell.amazon.com/tools/a-content' }, { label: 'Amazon Manage Your Experiments', url: 'https://sell.amazon.com/tools/manage-your-experiments' }]
  },
  {
    slug: 'fba-storage-fees-before-q4', category: 'operations', author: 'Catalog & Operations Analyst',
    title: 'How to Clean Up FBA Storage Fees Before Q4',
    excerpt: 'Decide which inventory to hold, promote, or remove before peak season by comparing projected fees with realistic sell-through.',
    sections: [
      { title: 'Build an inventory aging view', paragraphs: ['Review available, inbound, and stranded units by SKU. Add inventory age, days of cover, actual sell-through, and estimated storage costs. Amazon describes storage charges in terms of occupied volume, and aged inventory can incur additional costs. Check current fees in your marketplace.'], bullets: ['Separate healthy core products from seasonal or discontinued variants.', 'Flag stock that is likely to remain in fulfillment centers beyond the next demand peak.', 'Check that package dimensions and weights match the fee estimates you are using.'] },
      { title: 'Price out the three choices', paragraphs: ['Compare the net recovery from holding, discounting, and removing the units. Holding adds storage exposure. Discounting trades margin for faster sell-through. Removing can incur fees and downstream freight, handling, or disposal costs.'] },
      { title: 'Protect replenishment for products that sell', paragraphs: ['Use a weekly review to check projected stock before the next receiving date. Keep slow-unit cleanup separate from replenishment decisions for profitable core products.'], bullets: ['Assign an owner and decision date to each aging SKU.', 'Record the assumptions behind the chosen option and revisit them if demand shifts.', 'Evaluate net profit and stockout exposure after the plan goes live.'] }
    ],
    sources: [{ label: 'Sell on Amazon FBA fee guide', url: 'https://sell.amazon.com/blog/fba-fees-guide' }, { label: 'Amazon FBA costs and Revenue Calculator', url: 'https://sell.amazon.com/fulfillment-by-amazon' }]
  },
  {
    slug: 'new-sku-launch-budget', category: 'strategy', author: 'Account Director',
    title: 'Launching a New SKU Without Burning Your Ad Budget',
    excerpt: 'Set a learning budget, check listing and inventory readiness, and agree on the signals that justify expanding your launch.',
    sections: [
      { title: 'Set a budget for learning', paragraphs: ['Estimate contribution before advertising from the planned selling price, discounts, product cost, and marketplace and fulfillment fees. Agree on what you are willing to spend to learn whether search demand and conversion support the offer.'], bullets: ['Set a test spend cap and a review date before launch.', 'Allocate enough inventory for the test and check the next replenishment date.', 'Make sure images, claims, compatibility, and variations are accurate before running traffic.'] },
      { title: 'Start with a narrow set of targets', paragraphs: ['Choose a manageable group of high-intent queries and related products. Split discovery from known purchase intent so you can see whether poor results come from targeting or from the page. Keep track of price, promotions, and listing changes.'] },
      { title: 'Decide what earns another round', paragraphs: ['A launch review should cover the search terms that convert, the cost to acquire those orders, and whether the rest of the economics support scaling. A campaign that is gathering information can have different thresholds from a mature campaign.'], bullets: ['If relevance is weak, revise targeting first.', 'If relevant clicks rarely convert, investigate the offer and listing before raising bids.', 'Expand when there is enough evidence and inventory to support the next test.'] }
    ],
    sources: [{ label: 'Sell on Amazon fee estimation tools', url: 'https://sell.amazon.com/pricing/estimate' }, { label: 'Amazon Ads guide to sponsored advertising', url: 'https://advertising.amazon.com/products/sponsored-ads' }]
  },
  {
    slug: 'amc-audiences-retargeting', category: 'advertising', author: 'PPC & AMC Specialist',
    title: 'AMC Audiences: Retargeting Beyond Basic PPC',
    excerpt: 'Define a cohort, pick an activation use case, and test the audience against a meaningful comparison before expanding it.',
    sections: [
      { title: 'Start with one cohort and a reason to reach it', paragraphs: ['Amazon Marketing Cloud (AMC) lets advertisers analyze available signals and build audiences. A practical first example is a product-detail visitor cohort with no observed purchase in a chosen window. Define what the signal covers before you decide how to use it.'], bullets: ['Match the audience window to the product’s purchase cycle.', 'Choose a relevant product and creative message for the cohort.', 'Document useful exclusions, such as recent purchasers for a prospecting test.'] },
      { title: 'Choose where the audience changes the campaign', paragraphs: ['Amazon has documented use cases for audience targeting in display and audience-based bid adjustments for some sponsored ads. Check the activation options and audience eligibility in your account before making the test design depend on them.'] },
      { title: 'Measure what the audience adds', paragraphs: ['Define the spend, timeframe, and success measure in advance. Use a holdout or another meaningful comparison where your setup allows. Compare results with the account’s overall revenue and costs.'], bullets: ['Avoid treating attributed orders as proof that every purchase was incremental.', 'Check for overlap with existing remarketing campaigns.', 'Review reach and cost before expanding a cohort that delivered too little data to judge.'] }
    ],
    sources: [{ label: 'Amazon Ads AMC for sponsored advertisers', url: 'https://advertising.amazon.com/library/news/amc-for-sponsored-ads' }, { label: 'Amazon Ads guide to AMC audiences for sponsored ads', url: 'https://advertising.amazon.com/resources/whats-new/amc-audiences-for-sponsored-ads' }]
  },
  {
    slug: 'seller-central-vendor-central-margin', category: 'strategy', author: 'Head of Strategy',
    title: 'Seller Central vs. Vendor Central: Choosing the Right Margin Model',
    excerpt: 'Compare the same SKU across third-party and wholesale economics before deciding which model fits your products and operations.',
    sections: [
      { title: 'Start with who buys the product from you', paragraphs: ['Through Seller Central, a third-party seller offers products directly to Amazon customers. In the invitation-only Vendor Central model, a vendor sells products wholesale to Amazon. Those relationships produce different revenue and cost lines.'] },
      { title: 'Build a contribution comparison for one SKU', paragraphs: ['Use the same time period, currency, and product. For a seller model, start with net retail sales. For a vendor model, start with net wholesale revenue. Use the costs and terms that actually apply to each model.'], bullets: ['Seller model: stock costs, marketplace fees, fulfillment, returns, and advertising.', 'Vendor model: stock costs, freight, allowances, deductions, and promotional commitments where applicable.', 'For both, record when cash arrives and how much stock the model requires.'] },
      { title: 'Test the model under ordinary pressure', paragraphs: ['Compare scenarios with a promotion, a slower sales period, and a change in freight or inventory needs. A higher contribution percentage can still leave less room for growth if the cash cycle makes replenishment difficult.'], bullets: ['Compare contribution per unit and total contribution at realistic sales volume.', 'Identify the assumptions that change the outcome most.', 'Review availability of Vendor Central and the actual offered terms before deciding.'] }
    ],
    sources: [{ label: 'Amazon Seller Central and Vendor Central overview', url: 'https://sell.amazon.com/tools/seller-central' }, { label: 'Sell on Amazon fee estimation', url: 'https://sell.amazon.com/pricing/estimate' }]
  }
];

const date = '2026-12-19';
const dateLabel = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(date));
const articles = library.map((article) => {
  const words = article.sections.flatMap((section) => [...section.paragraphs, ...(section.bullets || [])]).join(' ').split(/\s+/).length;
  return { ...article, date, dateLabel, readTime: Math.max(2, Math.ceil(words / 175)) };
});

module.exports = { articles, categories };
