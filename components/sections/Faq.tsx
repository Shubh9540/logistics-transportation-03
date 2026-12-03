'use client';

import { useState } from 'react';
import { FiMinus, FiPlus } from 'react-icons/fi';
import { FaqData } from '@/types/templates.types';

interface FaqProps {
  data: FaqData;
}

export function Faq({ data }: FaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-8 lg:py-14 bg-[var(--color-bg-main)] overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 lg:mb-10">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--color-heading)]">
            {data.title}
          </h2>
          <p className="mt-3 text-base text-[var(--color-text-muted)]">
            {data.subtitle}
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {data.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={`${item.number}-${idx}`}
                className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <div className="flex items-center gap-4">
                    <span className="font-display text-lg font-extrabold text-[var(--color-primary)]">
                      {item.number}.
                    </span>
                    <span className="font-display text-lg font-bold text-[var(--color-heading)]">
                      {item.question}
                    </span>
                  </div>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors ${
                      isOpen
                        ? 'bg-[var(--color-primary-dark)] text-white'
                        : 'bg-[var(--color-bg-soft)] text-[var(--color-heading)]'
                    }`}
                  >
                    {isOpen ? <FiMinus className="h-4 w-4" /> : <FiPlus className="h-4 w-4" />}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 pt-0 text-sm sm:text-base leading-relaxed text-[var(--color-text)]">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
