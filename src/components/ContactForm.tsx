'use client';

import { useState, type FormEvent } from 'react';

export default function ContactForm() {
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setStatus('');
    const form = event.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch('/api/centre-enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          email: data.get('email'),
          phone: data.get('phone'),
          message: data.get('message'),
        }),
      });
      if (!response.ok) throw new Error('Unable to send your enquiry. Please try again or contact us directly.');
      form.reset();
      setStatus('Thank you. Your enquiry has been sent.');
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Unable to send your enquiry. Please try again.');
    } finally {
      setSending(false);
    }
  }

  return <form className="site-contact-form" onSubmit={handleSubmit}>
    <label>Name<input name="name" autoComplete="name" maxLength={120} required /></label>
    <label>Email<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
    <label>Phone<input name="phone" type="tel" autoComplete="tel" maxLength={40} required /></label>
    <label>Message<textarea name="message" rows={3} maxLength={5000} required /></label>
    <button type="submit" disabled={sending}>{sending ? 'Sending…' : 'Send enquiry'} <span>↗</span></button>
    <p role="status" aria-live="polite">{status}</p>
  </form>;
}
