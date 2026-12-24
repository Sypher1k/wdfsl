import { NextResponse } from 'next/server';
import { ENQUIRY_TOPICS } from '@/lib/enquiry';

export const runtime = 'nodejs';

type Enquiry = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  message?: unknown;
  topic?: unknown;
  company?: unknown;
};

const TOPICS = new Set(ENQUIRY_TOPICS as readonly string[]);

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
  const topic = typeof body.topic === 'string' && TOPICS.has(body.topic) ? body.topic : ENQUIRY_TOPICS[0];

  // Honeypot field: people never see it, so a filled value means a bot. Pretend success and send nothing.
  if (typeof body.company === 'string' && body.company.trim()) {
    return NextResponse.json({ sent: true });
  }

  if (!name || name.length > 120 || !email || email.length > 254 || !/^\S+@\S+\.\S+$/.test(email) || phone.length > 40 || !message || message.length > 5000) {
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
      subject: `WDF website enquiry (${topic}) from ${name}`,
      text: `Topic: ${topic}\nName: ${name}\nEmail: ${email}\nPhone: ${phone || 'Not given'}\n\nMessage:\n${message}`,
    }),
  });

  if (!resendResponse.ok) {
    console.error('Resend rejected a centre enquiry:', await resendResponse.text());
    return NextResponse.json({ error: 'Unable to send your enquiry. Please try again or contact the centre directly.' }, { status: 502 });
  }

  return NextResponse.json({ sent: true });
}
