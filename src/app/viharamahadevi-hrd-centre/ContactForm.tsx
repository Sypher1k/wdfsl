'use client';

import type { FormEvent } from 'react';

export default function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const subject = `Centre enquiry: ${String(data.get('topic'))}`;
    const body = [
      `Name: ${String(data.get('name'))}`,
      `Email: ${String(data.get('email'))}`,
      '',
      String(data.get('message')),
    ].join('\n');
    window.location.href = `mailto:cviharamahadevi@yahoo.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return <form className="hrd-contact-form" onSubmit={handleSubmit}>
    <label>Your name<input name="name" autoComplete="name" required /></label>
    <label>Email address<input name="email" type="email" autoComplete="email" required /></label>
    <label>What is your enquiry about?<select name="topic" defaultValue="Training programme"><option>Training programme</option><option>Accommodation</option><option>Conference or workshop</option><option>Food and catering</option><option>Other</option></select></label>
    <label>Message<textarea name="message" rows={4} required /></label>
    <button className="hrd-button" type="submit">Prepare email <span>↗</span></button>
    <p className="hrd-form-note">Your email app will open with your message ready to send.</p>
  </form>;
}
