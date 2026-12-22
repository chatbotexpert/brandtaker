const { Router } = require('express');
const { createHash, randomUUID } = require('node:crypto');
const {
  services, engagements, amazonFaqs, projects, processSteps, roadmap, weeklyReport, podRoles, processFaqs,
  aboutValues, leadershipRoles, agencyComparison, contactPortraits, contactSteps, contactFaqs, homeFaqs, testimonials
} = require('../content');
const { caseCategories, caseStudies, caseTotals, spotlight, spotlightRows } = require('../case-studies');
const { articles, categories: insightCategories } = require('../insights');
const { inquiryExists, saveSubmission, submissionsAvailable } = require('../submission-store');
const { notifyInquiry } = require('../inquiry-email');

const router = Router();
const limits = { name: 100, email: 254, company: 300, service: 80, package: 80, message: 3000 };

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

router.get('/pricing', (req, res) => {
  res.render('pricing', {
    title: 'Amazon Agency Pricing', page: 'pricing', engagements,
    description: 'Compare BrandTaker’s Amazon account management, PPC, and project packages. See starting prices and request a quote.'
  });
});

router.get('/case-studies', (req, res) => {
  res.render('case-studies', { title: 'Amazon Case Studies', page: 'case-studies', caseCategories, caseStudies, caseTotals, spotlight, spotlightRows, testimonials });
});

router.get('/case-studies/:id', (req, res, next) => {
  const study = caseStudies.find(({ id }) => id === req.params.id);
  if (!study) return next();

  const otherStudies = caseStudies.filter((item) => item !== study);
  const related = [
    ...otherStudies.filter((item) => item.category === study.category),
    ...otherStudies.filter((item) => item.category !== study.category)
  ].slice(0, 2);

  return res.render('case-study', {
    title: study.headline, description: study.challenge, page: 'case-studies', study, caseCategories, related
  });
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
  const canSubscribe = submissionsAvailable();
  return res.status(status).render('insights', {
    title: 'Amazon Growth Insights', page: 'insights', featured, guides, insightCategories,
    subscribed: canSubscribe && subscribed, canSubscribe, email, error, invalidEmail: status === 422
  });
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
  if (!submissionsAvailable()) return renderInsights(res, { status: 503 });

  const email = typeof req.body?.email === 'string' ? req.body.email.trim() : '';
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return renderInsights(res, { status: 422, email: email.slice(0, 254), error: 'Enter a valid email address.' });
  }

  const normalized = email.toLowerCase();
  const id = createHash('sha256').update(normalized).digest('hex');
  try {
    await saveSubmission('newsletter', id, { email: normalized, subscribedAt: new Date().toISOString() });
  } catch (error) {
    console.error('Newsletter signup could not be saved:', error.code || error.name);
    return renderInsights(res, { status: 503, email, error: 'We couldn’t save your signup. Please try again.' });
  }

  return res.redirect(303, '/insights?subscribed=1#newsletter-status');
});

function renderContact(res, { fields = {}, errors = {}, sent = false, status = 200 } = {}) {
  const canSendInquiry = submissionsAvailable();
  const bookingUrl = URL.canParse(process.env.CALENDLY_URL ?? '') ? new URL(process.env.CALENDLY_URL) : null;
  const calendlyUrl = bookingUrl?.protocol === 'https:' &&
    ['calendly.com', 'www.calendly.com'].includes(bookingUrl.hostname) &&
    bookingUrl.pathname !== '/' ? bookingUrl.href : '';
  return res.set('Cache-Control', 'no-store').status(status).render('contact', {
    title: 'Contact', page: 'contact', services, engagements, contactPortraits, contactSteps, contactFaqs, fields, errors,
    sent: canSendInquiry && sent, canSendInquiry, calendlyUrl
  });
}

router.get('/contact', async (req, res) => {
  const service = services.find(({ slug }) => slug === req.query.service);
  const engagement = engagements.find(({ slug }) => slug === req.query.package);
  renderContact(res, { fields: { service: service?.slug, package: engagement?.slug }, sent: await inquiryExists(req.query.sent) });
});

router.post('/contact', async (req, res) => {
  if (!submissionsAvailable()) return renderContact(res, { status: 503 });

  const body = req.body || {};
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
  const engagement = engagements.find(({ slug }) => slug === fields.package);
  if (fields.package && !engagement) errors.package = 'Choose a package from the list.';
  if (body.contactCheck) errors.form = 'We couldn’t submit your inquiry. Refresh the page and try again.';
  if (Object.keys(errors).length) return renderContact(res, { fields, errors, status: 422 });

  const id = randomUUID();
  const inquiry = {
    id,
    receivedAt: new Date().toISOString(),
    ...fields,
    service: service?.title || '',
    package: engagement?.title || ''
  };
  try {
    await saveSubmission('inquiries', id, inquiry);
  } catch (error) {
    console.error('Contact submission could not be saved:', error.code || error.name);
    return renderContact(res, { fields, errors: { form: 'We couldn’t save your inquiry. Try again or email hello@brandtaker.com.' }, status: 503 });
  }

  try {
    const emailId = await notifyInquiry(inquiry);
    if (emailId) console.info('Inquiry email accepted by Resend:', id, emailId);
  } catch (error) {
    console.error('Inquiry saved but email notification failed:', id, error.message);
  }

  return res.redirect(303, `/contact?sent=${id}#contact-success`);
});

module.exports = router;
