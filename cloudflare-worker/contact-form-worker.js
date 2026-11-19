const TO_ADDRESS = 'info@letsuan.com';
const FROM_ADDRESS = 'info@letsuan.com'; // must be verified as a sending address in Cloudflare Email

const ALLOWED_ORIGINS = ['https://letsuan.com', 'https://www.letsuan.com'];
const MAX_BODY_BYTES = 20000;
const LIMITS = { firstName: 100, lastName: 100, phone: 50, email: 254, company: 200, location: 200, question: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Collapse CR/LF and other control chars so user input can never inject mail headers.
function singleLine(s) {
  return s.replace(/[\u0000-\u001f\u007f]+/g, ' ').trim();
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

async function verifyTurnstile(token, secretKey, ip) {
  const body = new URLSearchParams();
  body.set('secret', secretKey);
  body.set('response', token);
  if (ip) body.set('remoteip', ip);

  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body,
    });
    const data = await res.json();
    if (data.success !== true) {
      console.warn('turnstile rejected', JSON.stringify(data['error-codes'] || []));
    }
    return data.success === true;
  } catch {
    return false;
  }
}

export default {
  async fetch(request, env) {
    if (request.method !== 'POST') {
      return new Response('Method Not Allowed', { status: 405 });
    }

    const origin = request.headers.get('Origin');
    if (origin && !ALLOWED_ORIGINS.includes(origin)) {
      return json({ success: false, error: 'Forbidden' }, 403);
    }

    const declaredLength = Number(request.headers.get('Content-Length') || 0);
    if (declaredLength > MAX_BODY_BYTES) {
      return json({ success: false, error: 'Request too large' }, 413);
    }

    let payload;
    try {
      const raw = await request.text();
      if (raw.length > MAX_BODY_BYTES) {
        return json({ success: false, error: 'Request too large' }, 413);
      }
      payload = JSON.parse(raw);
    } catch {
      return json({ success: false, error: 'Invalid request body' }, 400);
    }
    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      return json({ success: false, error: 'Invalid request body' }, 400);
    }

    const { requiresNda, turnstileToken } = payload;
    const f = {};
    for (const key of Object.keys(LIMITS)) {
      const v = payload[key];
      if (v != null && typeof v !== 'string') {
        return json({ success: false, error: 'Invalid field: ' + key }, 400);
      }
      f[key] = (v || '').trim();
      if (f[key].length > LIMITS[key]) {
        return json({ success: false, error: 'Field too long: ' + key }, 400);
      }
    }

    if (!f.firstName || !f.lastName || !f.email || !f.question) {
      return json({ success: false, error: 'Missing required fields' }, 400);
    }
    if (!EMAIL_RE.test(f.email)) {
      return json({ success: false, error: 'Invalid email' }, 400);
    }
    if (typeof turnstileToken !== 'string' || !turnstileToken || turnstileToken.length > 2048) {
      return json({ success: false, error: 'Missing verification token' }, 400);
    }

    const { firstName, lastName, phone, email, company, location, question } = f;

    const ip = request.headers.get('CF-Connecting-IP');
    const verified = await verifyTurnstile(turnstileToken, env.TURNSTILE_SECRET_KEY, ip);
    if (!verified) {
      return json({ success: false, error: 'Verification failed' }, 400);
    }

    const subject = singleLine(`New contact form submission — ${firstName} ${lastName}`);
    const text = [
      `Name: ${firstName} ${lastName}`,
      `Email: ${email}`,
      `Phone: ${phone || '(not provided)'}`,
      `Company: ${company || '(not provided)'}`,
      `Location / Venue: ${location || '(not provided)'}`,
      `Requires NDA: ${requiresNda ? 'Yes' : 'No'}`,
      '',
      'Project Details:',
      question,
    ].join('\n');

    const html = `
      <h2>New contact form submission</h2>
      <p><strong>Name:</strong> ${escapeHtml(firstName)} ${escapeHtml(lastName)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(phone || '(not provided)')}</p>
      <p><strong>Company:</strong> ${escapeHtml(company || '(not provided)')}</p>
      <p><strong>Location / Venue:</strong> ${escapeHtml(location || '(not provided)')}</p>
      <p><strong>Requires NDA:</strong> ${requiresNda ? 'Yes' : 'No'}</p>
      <p><strong>Project Details:</strong></p>
      <p>${escapeHtml(question).replace(/\n/g, '<br>')}</p>
    `;

    try {
      await env.EMAIL.send({
        to: TO_ADDRESS,
        from: FROM_ADDRESS,
        subject,
        text,
        html,
      });
    } catch (err) {
      console.error('send failed', err && err.message);
      return json({ success: false, error: 'Failed to send message' }, 500);
    }

    return json({ success: true });
  },
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}
