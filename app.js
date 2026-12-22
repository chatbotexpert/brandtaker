const express = require('express');
const path = require('node:path');
const pages = require('./routes/pages');
const seo = require('./routes/seo');

const app = express();
app.disable('x-powered-by');
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: false, limit: '16kb', parameterLimit: 20 }));
app.use(seo);
app.use(pages);

app.use((req, res) => {
  res.status(404).render('error', { title: 'Page not found', page: '', message: 'That page could not be found.' });
});

app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  const tooLarge = error.status === 413;
  if (!tooLarge) console.error(error);
  return res.status(tooLarge ? 413 : 500).render('error', {
    title: tooLarge ? 'Submission too large' : 'Something went wrong',
    page: '',
    message: tooLarge ? 'Go back and shorten your message before sending it again.' : 'Please try again in a little while.'
  });
});

if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`BrandTaker is running on http://localhost:${port}`));
}

module.exports = app;
