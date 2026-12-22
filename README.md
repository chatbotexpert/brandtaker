# BrandTaker

A digital commerce agency site built with Node.js, Express, EJS, CSS, and vanilla JavaScript.

## Run locally

Install Node.js 22 or later, then run these commands from this folder.

```sh
npm ci
npm start
```

Open [localhost:3000](http://localhost:3000). Use `npm run dev` to restart automatically when server code changes. If PowerShell blocks `npm.ps1`, use `npm.cmd` for the commands above.

## Project layout

```text
app.js          Express setup and error responses
content.js      Agency content and testimonial entries
insights.js     Article guides, categories, and Amazon references
routes/         Page routes and contact form handling
views/          EJS pages and shared partials
public/         Styles, browser JavaScript, and original artwork
data/inquiries/ Created when the first inquiry is saved
```

## Contact form

The `POST /contact` route validates submissions and stores each accepted inquiry as a private JSON record. Local runs write to `data/inquiries/` unless `CONTACT_DATA_DIR` is set. Set `PORT` to change the default port of `3000`.

The Home page labels its featured scenarios and metrics as illustrative. Add approved case studies and client quotes in `content.js`. The client experience section displays BrandTaker’s service commitments until testimonial entries are available. Each testimonial uses a `quote`, `name`, and `context`.

The Case Studies page uses separate modeled scenarios in `case-studies.js`. Summary figures are calculated from the scenario data. Both pages draw approved quotes from the same testimonial list in `content.js`.

## Newsletter signups

`POST /insights/subscribe` validates and deduplicates email addresses. Local runs write to `data/newsletter/` unless `NEWSLETTER_DATA_DIR` is set. Email delivery is separate from the website.

## Inquiry email notifications

Set these server-only variables in the Vercel Production environment and redeploy to enable inbox notifications.

| Variable | Value |
| --- | --- |
| `RESEND_API_KEY` | A Resend API key with permission to send email |
| `CONTACT_EMAIL_FROM` | Sender on a domain verified in Resend, such as `BrandTaker <inquiries@updates.example.com>` |
| `CONTACT_EMAIL_TO` | Inbox that should receive new inquiries |

The visitor’s work email is the Reply-To address. Vercel logs the inquiry reference if email fails, and the private record remains available in Blob storage. For a pre-domain check, Resend’s `onboarding@resend.dev` sender can deliver to the email on the Resend account. [Resend email setup](https://vercel.com/academy/build-and-launch-with-ai/prepare-email)

After connecting storage and email, submit a labeled test through the live form, confirm it is saved in the private store, and check the destination inbox and Reply-To.

## Calendly bookings

Set `CALENDLY_URL` to the public scheduling link for BrandTaker's strategy call in the Vercel Production environment and redeploy. The Contact page embeds the booking calendar and provides a direct link to Calendly when the URL is configured. Calendly manages availability and bookings.

## Sitemap and robots.txt

The site serves `/sitemap.xml` and `/robots.txt`. The sitemap uses the same service, case study, and article data as the website. When the custom domain is ready, set `SITE_URL` to its full HTTPS URL in the Vercel Production environment and redeploy so the sitemap and robots.txt point to that domain.

## Vercel form storage

In the Vercel project’s Storage tab, create or connect a **Private Blob** store to the Production environment and deploy again. The connection supplies `BLOB_STORE_ID` for Vercel authentication. The app can also use `BLOB_READ_WRITE_TOKEN` when set. The store receives JSON records under `inquiries/` and `newsletter/`.

Before the store is connected, the Contact page directs visitors to email and newsletter signup is paused. After connecting the store, submit test entries and check the private store for both records. [Vercel private Blob setup](https://vercel.com/docs/vercel-blob/private-storage)
