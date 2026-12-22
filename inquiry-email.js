async function notifyInquiry(inquiry) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_EMAIL_FROM;
  const to = process.env.CONTACT_EMAIL_TO;
  if (!apiKey && !from && !to) return;
  if (!apiKey || !from || !to) throw new Error('Contact email settings are incomplete');

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      'Idempotency-Key': `brandtaker-inquiry/${inquiry.id}`
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: inquiry.email,
      subject: 'New BrandTaker strategy call inquiry',
      text: [
        `Name: ${inquiry.name}`,
        `Work email: ${inquiry.email}`,
        `Company / brand URL: ${inquiry.company || 'Not provided'}`,
        `Service: ${inquiry.service || 'Not selected'}`,
        ...(inquiry.package ? [`Package: ${inquiry.package}`] : []),
        '',
        inquiry.message,
        '',
        `Inquiry reference: ${inquiry.id}`
      ].join('\n')
    }),
    signal: AbortSignal.timeout(8000)
  });

  if (!response.ok) throw new Error(`Email provider returned HTTP ${response.status}`);
  const result = await response.json();
  if (typeof result.id !== 'string' || !result.id) throw new Error('Email provider did not return a delivery ID');
  return result.id;
}

module.exports = { notifyInquiry };
