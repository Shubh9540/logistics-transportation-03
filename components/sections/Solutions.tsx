'use client';

import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight, FiAward, FiCompass } from 'react-icons/fi';
import { SolutionsData } from '@/types/templates.types';

interface SolutionsProps {
  data: SolutionsData;
}

export function Solutions({ data }: SolutionsProps) {
  return (
    <section id="solutions" className="py-8 lg:py-14 bg-[var(--color-bg-main)] overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        {/* Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-6 mb-8 lg:mb-10">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight text-[var(--color-heading)]">
              {data.title}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base leading-relaxed text-[var(--color-text)]">
              {data.description}
            </p>
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left 8 Columns */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Top-Left Wide Image */}
            <div className="md:col-span-7 relative min-h-[240px] overflow-hidden rounded-3xl shadow-[0_12px_32px_var(--color-shadow)]">
              <Image
                src={data.topImage}
                alt={data.topImageAlt}
                fill
                unoptimized
                className="object-cover"
              />
            </div>

            {/* Top-Center Dark Card */}
            <div className="md:col-span-5 flex flex-col justify-between rounded-3xl bg-[var(--color-primary-dark)] p-7 text-white shadow-[0_12px_32px_var(--color-shadow)]">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-primary)] text-white">
                <FiCompass className="h-6 w-6" />
              </div>
              <div className="mt-6">
                <h3 className="font-display text-xl font-bold text-white">
                  {data.darkCardTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/80">
                  {data.darkCardDescription}
                </p>
              </div>
            </div>

            {/* Bottom-Left Highlight Card */}
            <div className="md:col-span-5 flex flex-col justify-between rounded-3xl bg-[var(--color-primary)] p-7 text-white shadow-[0_12px_32px_var(--color-shadow)]">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 text-white">
                <FiAward className="h-6 w-6" />
              </div>
              <div className="mt-6">
                <div className="font-display text-4xl font-extrabold text-white">
                  {data.highlightMetric}
                </div>
                <p className="mt-1 font-display text-lg font-semibold text-white/95">
                  {data.highlightLabel}
                </p>
              </div>
            </div>

            {/* Bottom-Center Feature Card */}
            <div className="md:col-span-7 flex flex-col sm:flex-row items-center gap-5 rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-6">
              <div className="relative h-40 w-full sm:h-full sm:w-40 shrink-0 overflow-hidden rounded-2xl">
                <Image
                  src={data.featureImage}
                  alt={data.featureImageAlt}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
              <div className="flex-1">
                <h3 className="font-display text-xl font-bold text-[var(--color-heading)]">
                  {data.featureTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-text)]">
                  {data.featureDescription}
                </p>
                <Link
                  href={data.featureCtaHref}
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-[var(--color-primary-dark)] px-5 py-2.5 font-display text-xs font-semibold text-white transition-colors hover:bg-[var(--color-primary)]"
                >
                  <span>{data.featureCtaLabel}</span>
                  <FiArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right 4 Columns Tall Image */}
          <div className="lg:col-span-4 relative min-h-[320px] lg:min-h-full overflow-hidden rounded-3xl shadow-[0_12px_32px_var(--color-shadow)]">
            <Image
              src={data.tallImage}
              alt={data.tallImageAlt}
              fill
              unoptimized
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

