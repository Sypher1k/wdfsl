import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

type Enquiry = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  message?: unknown;
};

export async function POST(request: Request) {
  let body: Enquiry;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid submission.' }, { status: 400 });
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  if (!name || name.length > 120 || !email || email.length > 254 || !/^\S+@\S+\.\S+$/.test(email) || !phone || phone.length > 40 || !message || message.length > 5000) {
    return NextResponse.json({ error: 'Please check the required fields and try again.' }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.RESEND_EMAIL;
  if (!apiKey || !recipient) {
    console.error('Centre enquiry email is not configured: RESEND_API_KEY or RESEND_EMAIL is missing.');
    return NextResponse.json({ error: 'The enquiry form is temporarily unavailable. Please contact the centre directly.' }, { status: 503 });
  }

  const resendResponse = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: 'WDF Website <onboarding@resend.dev>',
      to: [recipient],
      reply_to: email,
      subject: `WDF website enquiry from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\nMessage:\n${message}`,
    }),
  });

  if (!resendResponse.ok) {
    console.error('Resend rejected a centre enquiry:', await resendResponse.text());
    return NextResponse.json({ error: 'Unable to send your enquiry. Please try again or contact the centre directly.' }, { status: 502 });
  }

  return NextResponse.json({ sent: true });
}
