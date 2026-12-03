'use client';

import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import { AboutUsData } from '@/types/templates.types';

interface AboutUsProps {
  data: AboutUsData;
}

export function AboutUs({ data }: AboutUsProps) {
  return (
    <section id="about" className="py-8 lg:py-14 bg-[var(--color-bg-main)] overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-0">
          {/* Left Image */}
          <div className="lg:col-span-7 relative">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl shadow-[0_18px_45px_var(--color-shadow)]">
              <Image
                src={data.image}
                alt={data.imageAlt}
                fill
                unoptimized
                className="object-cover"
              />
            </div>
          </div>

          {/* Right Overlapping Content Card */}
          <div className="lg:col-span-5 lg:-ml-16 relative z-10 space-y-6">
            <div className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)] p-7 sm:p-9 shadow-[0_20px_50px_var(--color-shadow)]">
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight text-[var(--color-heading)]">
                {data.title}
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[var(--color-text)]">
                {data.description}
              </p>
              <Link
                href={data.ctaHref}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--color-primary-dark)] px-7 py-3 font-display text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary)]"
              >
                <span>{data.ctaLabel}</span>
                <FiArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="inline-flex items-center gap-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] px-6 py-4">
              <span className="font-display text-3xl font-extrabold text-[var(--color-primary)]">
                {data.experienceNumber}
              </span>
              <span className="font-display text-sm font-semibold text-[var(--color-heading)]">
                {data.experienceLabel}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
