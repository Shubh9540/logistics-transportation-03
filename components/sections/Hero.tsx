'use client';

import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import { HeroData } from '@/types/templates.types';

interface HeroProps {
  data: HeroData;
}

export function Hero({ data }: HeroProps) {
  return (
    <section id="hero" className="relative overflow-hidden hero-surface pt-24 lg:pt-32">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8 pb-12 lg:pb-16">
        <div className="relative flex flex-col lg:flex-row items-center gap-10 lg:gap-14">
          {/* Left Content */}
          <div className="flex-1 w-full text-left">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[62px] font-extrabold leading-[1.2] tracking-tight text-[var(--color-heading)]">
              {data.headline}
            </h1>
            <p className="mt-6 max-w-xl text-base sm:text-lg leading-[1.8] text-[var(--color-text)]">
              {data.subtitle}
            </p>

            <div className="mt-9">
              <Link
                href={data.primaryCtaHref}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--color-primary-dark)] px-8 py-4 font-display text-sm sm:text-base font-semibold text-white shadow-sm transition-colors hover:bg-[var(--color-primary)]"
              >
                <span>{data.primaryCtaLabel}</span>
                <FiArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Right Circular Framed Image with Rotating Dashed Ring */}
          <div className="flex-1 w-full max-w-[480px] relative flex items-center justify-center py-4">
            <div className="relative w-full aspect-square max-w-[400px] sm:max-w-[430px] flex items-center justify-center">
              {/* Top-Right Geometric Outline Accent */}
              <svg
                viewBox="0 0 120 120"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute -right-2 -top-2 h-24 w-24 sm:h-28 sm:w-28 text-[var(--color-primary-dark)]/30"
              >
                <path
                  d="M50 8H70V42L99 25L109 42L80 59L109 76L99 93L70 76V110H50V76L21 93L11 76L40 59L11 42L21 25L50 42V8Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </svg>

              {/* Outer Rotating Dashed Circle with Orbiting Dot */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full border-2 border-dashed border-[var(--color-primary-dark)]/45 animate-[spin_24s_linear_infinite]"
              >
                <span className="absolute left-1/2 -top-1.5 -translate-x-1/2 h-3 w-3 rounded-full bg-[var(--color-primary)] ring-4 ring-[var(--color-bg-main)]" />
              </div>

              {/* Inner Accent Ring + Circular Photo */}
              <div className="relative h-[86%] w-[86%] rounded-full bg-[var(--color-primary)] p-2.5 shadow-[0_22px_55px_var(--color-shadow)]">
                <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-white bg-[var(--color-bg-soft)]">
                  <Image
                    src={data.image}
                    alt={data.imageAlt}
                    fill
                    unoptimized
                    priority
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
