'use client';

import Link from 'next/link';
import { FiArrowUpRight, FiNavigation, FiPackage, FiTruck } from 'react-icons/fi';
import { ServiceItem, ServicesData } from '@/types/templates.types';

interface ServicesProps {
  data: ServicesData;
}

function renderServiceIcon(icon: ServiceItem['icon']) {
  switch (icon) {
    case 'truck':
      return <FiTruck className="h-6 w-6" />;
    case 'ship':
      return <FiPackage className="h-6 w-6" />;
    default:
      return <FiNavigation className="h-6 w-6" />;
  }
}

export function Services({ data }: ServicesProps) {
  return (
    <section id="services" className="py-8 lg:py-14 bg-[var(--color-bg-main)] overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 lg:mb-10">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--color-heading)]">
            {data.title}
          </h2>
          <p className="mt-3 text-base text-[var(--color-text-muted)]">
            {data.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.items.map((item, idx) => (
            <div
              key={`${item.number}-${idx}`}
              className="group relative flex flex-col justify-between rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-7 shadow-[0_8px_30px_var(--color-shadow)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-primary)]/50"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-primary-soft)] text-[var(--color-primary)] transition-colors group-hover:bg-[var(--color-primary)] group-hover:text-white">
                    {renderServiceIcon(item.icon)}
                  </div>
                  <span className="font-display text-4xl font-extrabold text-[var(--color-border)] group-hover:text-[var(--color-primary)]/25 transition-colors">
                    {item.number}
                  </span>
                </div>

                <Link
                  href={item.href}
                  className="inline-flex items-start gap-2 font-display text-xl font-bold text-[var(--color-heading)] transition-colors group-hover:text-[var(--color-primary)]"
                >
                  <span>{item.title}</span>
                  <FiArrowUpRight className="mt-1 h-5 w-5 shrink-0 opacity-70" />
                </Link>

                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--color-text)]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
