'use client';

import { useId, useState, type FocusEvent, type FormEvent } from 'react';
import ContactIcon from './ContactIcon';

import { ENQUIRY_TOPICS } from '@/lib/enquiry';

const MESSAGE_MAX = 2000;

type Field = 'name' | 'email' | 'phone' | 'message';
type Errors = Partial<Record<Field, string>>;
type Status = 'idle' | 'sending' | 'sent' | 'error';

function validate(field: Field, raw: FormDataEntryValue | null): string | undefined {
  const value = typeof raw === 'string' ? raw.trim() : '';
  switch (field) {
    case 'name':
      return value ? undefined : 'Please enter your name.';
    case 'email':
      if (!value) return 'Please enter your email address.';
      return /^\S+@\S+\.\S+$/.test(value) ? undefined : 'Please enter a valid email, for example name@example.com.';
    case 'phone':
      if (!value) return undefined;
      return /^[+\d][\d\s()-]{6,}$/.test(value) ? undefined : 'Please enter a valid phone number, for example 077 123 4567.';
    case 'message':
      if (!value) return 'Please tell us how we can help.';
      return value.length < 10 ? 'Please add a little more detail (at least 10 characters).' : undefined;
  }
}

const FIELDS: Field[] = ['name', 'email', 'phone', 'message'];

export default function ContactForm() {
  const id = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [serverError, setServerError] = useState('');
  const [messageLength, setMessageLength] = useState(0);

  const fid = (f: string) => `${id}-${f}`;

  function onBlur(event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const field = event.target.name as Field;
    if (!FIELDS.includes(field)) return;
    // Validate on blur only once the person has typed something, so empty fields aren't flagged while tabbing through.
    if (!event.target.value && !errors[field]) return;
    setErrors(prev => ({ ...prev, [field]: validate(field, event.target.value) }));
  }

  function onInput(field: Field, value: string) {
    if (field === 'message') setMessageLength(value.length);
    // Clear an error as soon as the field becomes valid.
    if (errors[field] && !validate(field, value)) setErrors(prev => ({ ...prev, [field]: undefined }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const nextErrors: Errors = {};
    for (const field of FIELDS) {
      const error = validate(field, data.get(field));
      if (error) nextErrors[field] = error;
    }
    setErrors(nextErrors);
    const firstInvalid = FIELDS.find(f => nextErrors[f]);
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setStatus('sending');
    setServerError('');
    try {
      const response = await fetch('/api/centre-enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          email: data.get('email'),
          phone: data.get('phone'),
          topic: data.get('topic'),
          message: data.get('message'),
          company: data.get('company'),
        }),
      });
      if (!response.ok) {
        const body = await response.json().catch(() => null);
        throw new Error(body?.error || 'We couldn’t send your message.');
      }
      form.reset();
      setMessageLength(0);
      setStatus('sent');
    } catch (error) {
      setServerError(error instanceof Error ? error.message : 'We couldn’t send your message.');
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div className="cf-card cf-success" role="status" aria-live="polite">
        <span className="cf-success-icon"><ContactIcon name="check" size={28}/></span>
        <h3>Thank you, your message has been sent.</h3>
        <p>Our team will reply to you by email or phone. For anything urgent, please call <a href="tel:0472220499">047-2220499</a>.</p>
        <button type="button" className="cf-link-button" onClick={() => { setStatus('idle'); setErrors({}); }}>Send another message</button>
      </div>
    );
  }

  const sending = status === 'sending';
  const describe = (f: Field, hint?: string) => [hint && fid(`${f}-hint`), errors[f] && fid(`${f}-error`)].filter(Boolean).join(' ') || undefined;
  const fieldError = (f: Field) => errors[f] && <p className="cf-error" id={fid(`${f}-error`)}><ContactIcon name="alert" size={15}/>{errors[f]}</p>;

  return (
    <form className="cf-card cf-form" onSubmit={handleSubmit} noValidate aria-busy={sending} aria-describedby={fid('required-note')}>
      <p className="cf-required-note" id={fid('required-note')}>Fields marked <span aria-hidden="true">*</span><span className="sr-only">with an asterisk</span> are required.</p>

      {status === 'error' && (
        <div className="cf-alert" role="alert">
          <ContactIcon name="alert" size={18}/>
          <div><b>{serverError}</b> Please try again, or call <a href="tel:0472220499">047-2220499</a> or email <a href="mailto:wdfhambantota@gmail.com">wdfhambantota@gmail.com</a>.</div>
        </div>
      )}

      <div className={`cf-field${errors.name ? ' has-error' : ''}`}>
        <label htmlFor={fid('name')}>Full name <span className="cf-req" aria-hidden="true">*</span></label>
        <input id={fid('name')} name="name" autoComplete="name" maxLength={120} required enterKeyHint="next"
          aria-invalid={!!errors.name} aria-describedby={describe('name')} onBlur={onBlur} onChange={e => onInput('name', e.target.value)}/>
        {fieldError('name')}
      </div>

      <div className={`cf-field${errors.email ? ' has-error' : ''}`}>
        <label htmlFor={fid('email')}>Email address <span className="cf-req" aria-hidden="true">*</span></label>
        <input id={fid('email')} name="email" type="email" inputMode="email" autoComplete="email" autoCapitalize="off" spellCheck={false} maxLength={254} required enterKeyHint="next"
          aria-invalid={!!errors.email} aria-describedby={describe('email')} onBlur={onBlur} onChange={e => onInput('email', e.target.value)}/>
        {fieldError('email')}
      </div>

      <div className={`cf-field${errors.phone ? ' has-error' : ''}`}>
        <label htmlFor={fid('phone')}>Phone number <span className="cf-optional">(optional)</span></label>
        <input id={fid('phone')} name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={40} enterKeyHint="next"
          aria-invalid={!!errors.phone} aria-describedby={describe('phone', 'hint')} onBlur={onBlur} onChange={e => onInput('phone', e.target.value)}/>
        <p className="cf-hint" id={fid('phone-hint')}>So we can call you back if that’s easier.</p>
        {fieldError('phone')}
      </div>

      <div className="cf-field">
        <label htmlFor={fid('topic')}>What is this about?</label>
        <div className="cf-select">
          <select id={fid('topic')} name="topic" defaultValue={ENQUIRY_TOPICS[0]}>
            {ENQUIRY_TOPICS.map(topic => <option key={topic}>{topic}</option>)}
          </select>
        </div>
      </div>

      <div className={`cf-field cf-full${errors.message ? ' has-error' : ''}`}>
        <div className="cf-label-row">
          <label htmlFor={fid('message')}>Your message <span className="cf-req" aria-hidden="true">*</span></label>
          <span className="cf-count" aria-hidden="true">{messageLength}/{MESSAGE_MAX}</span>
        </div>
        <textarea id={fid('message')} name="message" rows={4} maxLength={MESSAGE_MAX} required
          aria-invalid={!!errors.message} aria-describedby={describe('message')} onBlur={onBlur} onChange={e => onInput('message', e.target.value)}/>
        {fieldError('message')}
      </div>

      {/* Honeypot: hidden from people and screen readers; bots that fill it are ignored by the server. */}
      <div className="cf-hp" aria-hidden="true">
        <label htmlFor={fid('company')}>Company</label>
        <input id={fid('company')} name="company" tabIndex={-1} autoComplete="off"/>
      </div>

      <div className="cf-actions cf-full">
        <button type="submit" className="cf-submit" disabled={sending}>
          {sending ? <><span className="cf-spinner" aria-hidden="true"/>Sending…</> : <>Send message <ContactIcon name="arrow" size={18}/></>}
        </button>
        <p className="cf-privacy">We only use your details to reply to your enquiry.</p>
      </div>
    </form>
  );
}
