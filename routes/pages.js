const { Router } = require('express');
const { link, mkdir, rename, unlink, writeFile } = require('node:fs/promises');
const { createHash, randomUUID } = require('node:crypto');
const path = require('node:path');
const {
  services, engagements, amazonFaqs, projects, processSteps, roadmap, weeklyReport, podRoles, processFaqs,
  aboutValues, leadershipRoles, agencyComparison, contactSteps, contactFaqs, homeFaqs, testimonials
} = require('../content');
const { caseCategories, caseStudies, caseTotals, spotlight, spotlightRows } = require('../case-studies');
const { articles, categories: insightCategories } = require('../insights');

const router = Router();
const inbox = process.env.CONTACT_DATA_DIR || path.join(__dirname, '..', 'data', 'inquiries');
const newsletterDir = process.env.NEWSLETTER_DATA_DIR || path.join(__dirname, '..', 'data', 'newsletter');
const limits = { name: 100, email: 254, company: 300, service: 80, message: 3000 };

router.get('/', (req, res) => {
  res.render('home', { title: 'Amazon Account Management', page: 'home', services, projects, processSteps, homeFaqs, testimonials });
});

router.get('/services', (req, res) => {
  res.render('services', { title: 'Amazon Growth Services', page: 'services', services, engagements, amazonFaqs });
});

router.get('/services/:slug', (req, res, next) => {
  const service = services.find(({ slug }) => slug === req.params.slug);
  if (!service) return next();
  return res.render('service', { title: service.title, page: 'services', service });
});

router.get('/case-studies', (req, res) => {
  res.render('case-studies', { title: 'Amazon Case Studies', page: 'case-studies', caseCategories, caseStudies, caseTotals, spotlight, spotlightRows, testimonials });
});

router.get('/process', (req, res) => {
  res.render('process', { title: 'Our Amazon Growth Process', page: 'process', roadmap, weeklyReport, podRoles, processFaqs });
});

router.get('/about', (req, res) => {
  res.render('about', {
    title: 'About Us', page: 'about', aboutValues, leadershipRoles, agencyComparison,
    serviceCount: services.length, podRoleCount: podRoles.length
  });
});

function renderInsights(res, { subscribed = false, email = '', error = '', status = 200 } = {}) {
  const [featured, ...guides] = articles;
  return res.status(status).render('insights', { title: 'Amazon Growth Insights', page: 'insights', featured, guides, insightCategories, subscribed, email, error, invalidEmail: status === 422 });
}

router.get('/insights', (req, res) => {
  renderInsights(res, { subscribed: req.query.subscribed === '1' });
});

router.get('/insights/:slug', (req, res, next) => {
  const article = articles.find(({ slug }) => slug === req.params.slug);
  if (!article) return next();
  const related = articles.filter((guide) => guide !== article && guide.category === article.category);
  if (related.length < 2) {
    related.push(...articles.filter((guide) => guide !== article && guide.category !== article.category).slice(0, 2 - related.length));
  }
  return res.render('insight', { title: article.title, description: article.excerpt, page: 'insights', article, insightCategories, related: related.slice(0, 2) });
});

router.post('/insights/subscribe', async (req, res) => {
  const email = typeof req.body?.email === 'string' ? req.body.email.trim() : '';
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return renderInsights(res, { status: 422, email: email.slice(0, 254), error: 'Enter a valid email address.' });
  }

  const normalized = email.toLowerCase();
  const id = createHash('sha256').update(normalized).digest('hex');
  const draft = path.join(newsletterDir, `${randomUUID()}.tmp`);
  try {
    await mkdir(newsletterDir, { recursive: true, mode: 0o700 });
    await writeFile(draft, JSON.stringify({ email: normalized, subscribedAt: new Date().toISOString() }, null, 2), { flag: 'wx', mode: 0o600 });
    await link(draft, path.join(newsletterDir, `${id}.json`)).catch((error) => {
      if (error.code !== 'EEXIST') throw error;
    });
  } catch (error) {
    console.error('Newsletter signup could not be saved:', error.code || error.message);
    return renderInsights(res, { status: 500, email, error: 'We couldn’t save your signup. Please try again.' });
  } finally {
    await unlink(draft).catch((error) => {
      if (error.code !== 'ENOENT') console.error('Newsletter temporary file could not be removed:', error.code || error.message);
    });
  }

  return res.redirect(303, '/insights?subscribed=1#newsletter-status');
});

function renderContact(res, { fields = {}, errors = {}, sent = false, status = 200 } = {}) {
  return res.set('Cache-Control', 'no-store').status(status).render('contact', {
    title: 'Contact', page: 'contact', services, contactSteps, contactFaqs, fields, errors, sent
  });
}

router.get('/contact', (req, res) => {
  const service = services.find(({ slug }) => slug === req.query.service);
  renderContact(res, { fields: { service: service?.slug }, sent: req.query.sent === '1' });
});

router.post('/contact', async (req, res) => {
  const body = req.body || {};
  if (body.websiteConfirm) return res.redirect(303, '/contact?sent=1#contact-success');

  const fields = {};
  const errors = {};
  for (const [key, limit] of Object.entries(limits)) {
    const value = typeof body[key] === 'string' ? body[key].trim() : '';
    fields[key] = value.slice(0, limit);
    if (value.length > limit) errors[key] = `Use ${limit} characters or fewer.`;
  }

  if (!fields.name) errors.name = 'Enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) errors.email ||= 'Enter a valid email address.';
  if (!fields.message) errors.message = 'Tell us a little about your project.';
  const service = services.find(({ slug }) => slug === fields.service);
  if (fields.service && !service) errors.service = 'Choose a service from the list.';
  if (Object.keys(errors).length) return renderContact(res, { fields, errors, status: 422 });

  const id = randomUUID();
  const draft = path.join(inbox, `${id}.tmp`);
  try {
    await mkdir(inbox, { recursive: true, mode: 0o700 });
    await writeFile(draft, JSON.stringify({
      id,
      receivedAt: new Date().toISOString(),
      ...fields,
      service: service?.title || ''
    }, null, 2), { flag: 'wx', mode: 0o600 });
    await rename(draft, path.join(inbox, `${id}.json`));
  } catch (error) {
    await unlink(draft).catch((cleanupError) => {
      if (cleanupError.code !== 'ENOENT') console.error('Contact temporary file could not be removed:', cleanupError.code || cleanupError.message);
    });
    console.error('Contact submission could not be saved:', error.code || error.message);
    return renderContact(res, { fields, errors: { form: 'We could not save your message. Please try again.' }, status: 500 });
  }

  return res.redirect(303, '/contact?sent=1#contact-success');
});

module.exports = router;
