const caseCategories = {
  management: 'Full Management',
  advertising: 'Advertising & PPC',
  creative: 'Creative & Launch'
};

const cases = [
  {
    id: 'home-kitchen', category: 'management', niche: 'Home & Kitchen', markets: ['US', 'CA'],
    image: 'case-kitchen.webp', alt: 'Terracotta and cream baking dishes on a warm studio plinth',
    headline: 'Restoring margins while growing annual revenue',
    challenge: 'Stockouts on popular items sent shoppers to lower-margin products. Broad campaigns kept spending on listings that were short on stock, and inconsistent variations made it harder for customers to compare sizes.',
    strategy: 'Repair variation families, set reorder points for high-margin products, and tie campaign budgets to inventory coverage. Refresh A+ Content on selected listings and record each change in the weekly report.',
    results: 'The model assumes fewer stockouts and a larger share of sales from the refreshed listings. The account keeps a weekly watch on ad cost, availability, and contribution profit before raising budgets.',
    revenue: [900000, 1260000], tacos: [17.5, 12], additional: { label: 'Contribution profit', value: '+38%', detail: '$150k → $207k' },
    organicShare: [46, 61], aPlusListingConversion: [9.4, 12.1]
  },
  {
    id: 'dayshift', category: 'advertising', niche: 'Health & Wellness Beverages', markets: ['US'],
    image: 'dayshift.webp', alt: 'Three orange Dayshift beverage cans on an orange plinth',
    headline: 'More sales on the same ad budget',
    challenge: 'Branded and discovery searches shared a budget. Broad matches took spend away from high-intent product searches, and a few popular flavors were close to selling out.',
    strategy: 'Split branded and discovery campaigns, move converting queries into their own targets, and use negatives to reduce overlap. Reserve budget for products with enough stock to support demand.',
    results: 'At unchanged modeled ad spend of $5,600 per month, monthly revenue rises from $40,000 to $50,000. Compare both periods with the same attribution settings and flag promotion weeks during review.',
    revenue: [480000, 600000], tacos: [14, 11.2], additional: { label: 'Monthly ad spend', value: '$5.6k', detail: 'Same in both periods' }
  },
  {
    id: 'pet-care', category: 'management', niche: 'Pet Care', markets: ['US', 'UK'],
    image: 'case-pet.webp', alt: 'A sage slow-feeder bowl beside a pet travel pouch and leash',
    headline: 'Keeping high-margin products in stock',
    challenge: 'Peak demand for the core assortment collided with long supplier lead times. Overstock of slower bundle variations increased carrying costs.',
    strategy: 'Forecast demand by SKU, separate core and seasonal replenishment rules, and use promotion calendars to inform stock commitments. Pause low-margin variants and clear stranded inventory.',
    results: 'The modeled assortment sells more with fewer slow movers. Track stockout days and inventory age alongside profit to check whether the improvement can hold through another peak season.',
    revenue: [620000, 775000], tacos: [15.6, 12.6], additional: { label: 'Contribution profit', value: '+30%', detail: '$100k → $130k' }
  },
  {
    id: 'vesper', category: 'creative', niche: 'Beauty & Skincare', markets: ['US', 'CA'],
    image: 'vesper.webp', alt: 'A lilac Vesper skincare bottle and jar on a stepped display',
    headline: 'Turning skincare routines into clearer purchase paths',
    challenge: 'The listing images and Brand Store left customers unsure which product addressed their concerns and how to fit it into a routine.',
    strategy: 'Rewrite listings around shopper questions. Add texture, usage, and comparison visuals to A+ Content. Organize the Store by skin concern, routine, and product.',
    results: 'The model assumes better conversion on the refreshed listings. Review conversion using the same group of products and segment traffic by source so a change in ad mix does not explain the lift.',
    revenue: [550000, 660000], tacos: [13.2, 11.5], additional: { label: 'Listing conversion', value: '+2 pp', detail: '10.0% → 12.0%' }
  },
  {
    id: 'outdoor-gear', category: 'advertising', niche: 'Outdoor Gear', markets: ['US', 'DE'],
    image: 'case-outdoor.webp', alt: 'An insulated bottle and rolled dry bag on a slate display',
    headline: 'Spending efficiently through a seasonal peak',
    challenge: 'Seasonal search demand pushed bids up in both markets. The same campaign structure across countries obscured differences in search intent, fees, and margins.',
    strategy: 'Separate campaigns by marketplace and product margin, reserve peak-period budget for targets that convert, and check TACoS alongside return on ad spend (ROAS) before widening reach.',
    results: 'Modeled ROAS improves while TACoS falls. Compare equivalent seasonal windows and report by marketplace before aggregating, so a shift toward a higher-margin market does not mask weaker campaigns.',
    revenue: [750000, 900000], tacos: [18.2, 13.9], additional: { label: 'Ad ROAS', value: '4.1×', detail: '3.0× → 4.1×' }
  },
  {
    id: 'consumer-electronics', category: 'creative', niche: 'Consumer Electronics', markets: ['US', 'UK'],
    image: 'case-electronics.webp', alt: 'A graphite charging dock and wireless earbud case on lilac slabs',
    headline: 'Launching a charger with fewer compatibility questions',
    challenge: 'Early search traffic reached the right product but found little guidance on device compatibility, what came in the box, or how to use the dock.',
    strategy: 'Use compatibility diagrams, clear dimensions, and a short setup video. Sequence the launch around an eligibility and stock review, then use shopper questions to refine visuals and copy.',
    results: 'The modeled return rate falls as compatibility becomes clearer. The review compares cohorts with comparable return windows and tracks incorrect-fit reasons separately from product faults.',
    revenue: [400000, 520000], tacos: [16.5, 15], additional: { label: 'Return rate', value: '−1.4 pp', detail: '5.8% → 4.4%' }
  }
];

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', notation: 'compact', maximumFractionDigits: 2 });
const percentage = (value) => `${value.toFixed(1)}%`;
const difference = ([before, after]) => after - before;
const growth = ([before, after]) => ((after - before) / before) * 100;
const average = (values) => values.reduce((sum, value) => sum + value, 0) / values.length;

const caseStudies = cases.map((study) => ({
  ...study,
  metrics: [
    { label: 'Revenue growth', value: `+${Math.round(growth(study.revenue))}%`, detail: study.revenue.map((value) => money.format(value)).join(' → ') },
    { label: 'TACoS change', value: `−${Math.abs(difference(study.tacos)).toFixed(1)} pp`, detail: study.tacos.map(percentage).join(' → ') },
    study.additional
  ]
}));

const caseTotals = [
  { label: 'Combined annual revenue', value: money.format(cases.reduce((sum, { revenue }) => sum + revenue[1], 0)) },
  { label: 'Average YoY revenue growth', value: `+${percentage(average(cases.map(({ revenue }) => growth(revenue))))}` },
  { label: 'Average TACoS reduction', value: `${Math.abs(average(cases.map(({ tacos }) => difference(tacos)))).toFixed(1)} pp` },
  { label: 'Amazon marketplaces modeled', value: new Set(cases.flatMap(({ markets }) => markets)).size }
];

const spotlight = caseStudies[0];
const spotlightRows = [
  ['Annual Amazon revenue', ...spotlight.revenue.map((value) => money.format(value))],
  ['TACoS', ...spotlight.tacos.map(percentage)],
  ['Organic share of revenue', ...spotlight.organicShare.map(percentage)],
  ['Conversion on listings with A+ Content', ...spotlight.aPlusListingConversion.map(percentage)]
];

module.exports = { caseCategories, caseStudies, caseTotals, spotlight, spotlightRows };
