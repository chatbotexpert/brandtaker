const { Router } = require('express');
const { services } = require('../content');
const { caseStudies } = require('../case-studies');
const { articles } = require('../insights');

const router = Router();
const siteUrl = new URL(process.env.SITE_URL || 'https://brandtaker.vercel.app').origin;
const pagePaths = [
  '/',
  '/services',
  ...services.map(({ slug }) => `/services/${encodeURIComponent(slug)}`),
  '/pricing',
  '/case-studies',
  ...caseStudies.map(({ id }) => `/case-studies/${encodeURIComponent(id)}`),
  '/process',
  '/about',
  '/insights',
  ...articles.map(({ slug }) => `/insights/${encodeURIComponent(slug)}`),
  '/contact'
];

router.get('/robots.txt', (req, res) => {
  const rules = process.env.VERCEL_ENV === 'preview'
    ? ['User-agent: *', 'Disallow: /']
    : ['User-agent: *', 'Allow: /', '', `Sitemap: ${siteUrl}/sitemap.xml`];
  res.type('text/plain').send(rules.join('\n') + '\n');
});

router.get('/sitemap.xml', (req, res) => {
  const entries = pagePaths.map((path) => `  <url><loc>${siteUrl}${path}</loc></url>`);
  res.type('application/xml').send([
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    '</urlset>',
    ''
  ].join('\n'));
});

module.exports = router;
