'use client';

import { FormEvent, useState } from 'react';
import type { Errors } from '@/lib/validate';

const fields = [
  { id: 'name', label: 'Name', type: 'text' },
  { id: 'phone', label: 'Phone', type: 'tel' },
  { id: 'date', label: 'Visit date', type: 'date' },
] as const;

export default function Home() {
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setSending(true);
    setMessage('');
    setErrors({});
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage(`Thanks ${data.name}, your visit is booked.`);
        form.reset();
      } else {
        setErrors(data.errors ?? {});
      }
    } catch {
      setMessage('Something went wrong. Please try again.');
    } finally {
      setSending(false);
    }
  }

  return (
    <main>
      <h1>Book a visit</h1>
      <form onSubmit={submit} noValidate>
        {fields.map(({ id, label, type }) => (
          <div key={id}>
            <label htmlFor={id}>{label}</label>
            <input id={id} name={id} type={type} aria-invalid={Boolean(errors[id])} aria-describedby={errors[id] ? `${id}-error` : undefined} />
            {errors[id] && <p id={`${id}-error`} className="error">{errors[id]}</p>}
          </div>
        ))}
        <button type="submit" disabled={sending}>{sending ? 'Booking…' : 'Book visit'}</button>
      </form>
      <p role="status">{message}</p>
    </main>
  );
}
