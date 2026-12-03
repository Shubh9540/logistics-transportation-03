'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight, FiMenu, FiX } from 'react-icons/fi';
import { HeaderData } from '@/types/templates.types';

interface HeaderProps {
  data: HeaderData;
}

export function Header({ data }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled
          ? 'bg-[var(--color-bg-main)]/95 backdrop-blur-md shadow-[0_6px_24px_var(--color-shadow)] border-b border-[var(--color-border)]'
          : 'bg-transparent'
        }`}
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          <Link href="/#hero" className="flex shrink-0 items-center">
            <Image
              src={data.logoDark}
              alt={data.logoAlt}
              width={220}
              height={52}
              unoptimized
              className="h-11 sm:h-12 w-auto object-contain"
              priority
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-7">
            {data.navLinks.map((link, idx) => (
              <Link
                key={`${link.label}-${idx}`}
                href={link.href}
                className="font-display text-[15px] font-semibold text-[var(--color-heading)] transition-colors hover:text-[var(--color-primary)]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href={data.ctaHref}
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[var(--color-primary)] px-6 py-2.5 font-display text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[var(--color-primary-hover)]"
            >
              <span>{data.ctaLabel}</span>
              <FiArrowRight className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-heading)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
            >
              {mobileOpen ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[var(--color-border)] bg-[var(--color-bg-main)] shadow-lg">
          <div className="max-w-[1280px] mx-auto px-4 py-5 flex flex-col gap-3">
            {data.navLinks.map((link, idx) => (
              <Link
                key={`${link.label}-mobile-${idx}`}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 font-display text-base font-semibold text-[var(--color-heading)] transition-colors hover:bg-[var(--color-bg-soft)] hover:text-[var(--color-primary)]"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href={data.ctaHref}
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-primary)] px-6 py-3 font-display text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-hover)]"
            >
              <span>{data.ctaLabel}</span>
              <FiArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
