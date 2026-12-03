'use client';

import { FormEvent, useState } from 'react';
import Image from 'next/image';
import { FiArrowRight, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { ContactData, ContactInfoItem } from '@/types/templates.types';

interface ContactProps {
  data: ContactData;
}

function renderContactIcon(type: ContactInfoItem['type']) {
  switch (type) {
    case 'phone':
      return <FiPhone className="h-5 w-5" />;
    case 'email':
      return <FiMail className="h-5 w-5" />;
    default:
      return <FiMapPin className="h-5 w-5" />;
  }
}

export function Contact({ data }: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setService('');
    setMessage('');
  };

  return (
    <section id="contact" className="py-8 lg:py-14 bg-[var(--color-bg-soft)] overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
          {/* Left Contact Info */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--color-heading)]">
                {data.title}
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--color-text)]">
                {data.description}
              </p>
            </div>

            <div className="space-y-4">
              {data.contactItems.map((item, idx) => (
                <a
                  key={`${item.type}-${idx}`}
                  href={item.href}
                  className="flex items-center gap-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-4 transition-colors hover:border-[var(--color-primary)]"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
                    {renderContactIcon(item.type)}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[var(--color-text-muted)]">
                      {item.label}
                    </p>
                    <p className="font-display text-sm sm:text-base font-bold text-[var(--color-heading)] break-words">
                      {item.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Center Form Card */}
          <div className="lg:col-span-5">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 sm:p-8 shadow-[0_14px_40px_var(--color-shadow)] space-y-4"
            >
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={data.namePlaceholder}
                className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] px-4 py-3 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:outline-none"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={data.emailPlaceholder}
                className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] px-4 py-3 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:outline-none"
              />
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] px-4 py-3 text-sm text-[var(--color-heading)] focus:border-[var(--color-primary)] focus:outline-none"
              >
                <option value="">{data.optionPlaceholder}</option>
                {data.options.map((option, idx) => (
                  <option key={`${option}-${idx}`} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={data.messagePlaceholder}
                className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] px-4 py-3 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:outline-none"
              />

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--color-primary-dark)] px-7 py-3.5 font-display text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary)]"
              >
                <span>{data.submitLabel}</span>
                <FiArrowRight className="h-4 w-4" />
              </button>

              {submitted && (
                <p className="text-center text-sm font-medium text-emerald-700">
                  {data.successMessage}
                </p>
              )}
            </form>
          </div>

          {/* Right Delivery Photo */}
          <div className="lg:col-span-3">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-3xl shadow-[0_14px_40px_var(--color-shadow)]">
              <Image
                src={data.image}
                alt={data.imageAlt}
                fill
                unoptimized
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
