/**
 * Netlify Function: submit lead form via Resend
 * Set RESEND_API_KEY in Netlify dashboard (Site settings > Environment variables)
 */
const RESEND_TO = 'Nilegoddess11@gmail.com';
const FROM_EMAIL = 'Digital Business Card <onboarding@resend.dev>';

exports.handler = async function (event, context) {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: JSON.stringify({ ok: false, error: 'Method not allowed' }) };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error('RESEND_API_KEY is not set');
    return { statusCode: 500, body: JSON.stringify({ ok: false, error: 'Server not configured' }) };
  }

  let data;
  try {
    data = typeof event.body === 'string' ? JSON.parse(event.body) : event.body;
  } catch (e) {
    return { statusCode: 400, body: JSON.stringify({ ok: false, error: 'Invalid JSON' }) };
  }

  const name = data.name || '—';
  const organization = data.organization || '—';
  const phone = data.phone || '—';
  const email = data.email || '—';
  const contactPref = data.contact_preference || 'Not specified';
  const submittedAt = data.submitted_at || new Date().toISOString();

  const textBody = [
    'NEW LEAD — Digital Business Card',
    '────────────────────────────────────',
    '',
    'Name: ' + name,
    'Organization: ' + organization,
    'Phone: ' + phone,
    'Email: ' + email,
    'Best way to reach: ' + contactPref,
    '',
    'Submitted: ' + submittedAt,
  ].join('\r\n');

  const htmlBody = [
    '<h2 style="margin:0 0 12px 0;">NEW LEAD — Digital Business Card</h2>',
    '<hr style="border:none;border-top:1px solid #eee;margin:16px 0;" />',
    '<table style="border-collapse:collapse;font-family:sans-serif;font-size:15px;line-height:1.6;">',
    '<tr><td style="padding:6px 12px 6px 0;color:#666;vertical-align:top;">Name</td><td style="padding:6px 0;">' + escapeHtml(name) + '</td></tr>',
    '<tr><td style="padding:6px 12px 6px 0;color:#666;">Organization</td><td style="padding:6px 0;">' + escapeHtml(organization) + '</td></tr>',
    '<tr><td style="padding:6px 12px 6px 0;color:#666;">Phone</td><td style="padding:6px 0;">' + escapeHtml(phone) + '</td></tr>',
    '<tr><td style="padding:6px 12px 6px 0;color:#666;">Email</td><td style="padding:6px 0;">' + escapeHtml(email) + '</td></tr>',
    '<tr><td style="padding:6px 12px 6px 0;color:#666;">Best way to reach</td><td style="padding:6px 0;">' + escapeHtml(contactPref) + '</td></tr>',
    '</table>',
    '<hr style="border:none;border-top:1px solid #eee;margin:16px 0;" />',
    '<p style="margin:0;color:#888;font-size:13px;">Submitted: ' + escapeHtml(submittedAt) + '</p>',
  ].join('');

  function escapeHtml(s) {
    if (s == null) return '—';
    const str = String(s);
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  const resendPayload = {
    from: FROM_EMAIL,
    to: [RESEND_TO],
    subject: 'Card lead: ' + (name !== '—' ? name : 'New lead'),
    text: textBody,
    html: htmlBody,
    reply_to: email && email !== '—' ? email : undefined,
  };

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer ' + apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(resendPayload),
    });

    const result = await res.json();

    if (!res.ok) {
      console.error('Resend API error', res.status, result);
      return {
        statusCode: 200,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ok: false, error: result.message || 'Failed to send' }),
      };
    }

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ok: true, id: result.id }),
    };
  } catch (err) {
    console.error('submit-lead error', err);
    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ok: false, error: 'Network error' }),
    };
  }
};
