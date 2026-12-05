'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight, FiMenu, FiX } from 'react-icons/fi';
import { HeaderData } from '@/types/templates.types';

interface HeaderProps {
  data: HeaderData;
}

function extractSectionId(href: string): string {
  const hashIdx = href.indexOf('#');
  return hashIdx >= 0 ? href.slice(hashIdx + 1) : '';
}

export function Header({ data }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');

  const trackedIds = useMemo(() => {
    const ids = new Set<string>();
    data.navLinks.forEach((link) => {
      const id = extractSectionId(link.href);
      if (id) ids.add(id);
    });
    const ctaId = extractSectionId(data.ctaHref);
    if (ctaId) ids.add(ctaId);
    return Array.from(ids);
  }, [data.navLinks, data.ctaHref]);

  useEffect(() => {
    const updateOnScroll = () => {
      setScrolled(window.scrollY > 24);

      const scrollPos = window.scrollY + 140;
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;

      if (nearBottom && trackedIds.length > 0) {
        setActiveSection(trackedIds[trackedIds.length - 1]);
        return;
      }

      let current = trackedIds[0] ?? 'hero';
      for (const id of trackedIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (scrollPos >= top) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    updateOnScroll();
    window.addEventListener('scroll', updateOnScroll, { passive: true });
    window.addEventListener('resize', updateOnScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateOnScroll);
      window.removeEventListener('resize', updateOnScroll);
    };
  }, [trackedIds]);

  const ctaSectionId = extractSectionId(data.ctaHref);
  const isCtaActive = Boolean(ctaSectionId) && activeSection === ctaSectionId;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[var(--color-bg-main)]/95 backdrop-blur-md shadow-[0_6px_24px_var(--color-shadow)] border-b border-[var(--color-border)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          <Link
            href="/#hero"
            onClick={() => setActiveSection('hero')}
            className="flex shrink-0 items-center"
          >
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
            {data.navLinks.map((link, idx) => {
              const targetId = extractSectionId(link.href);
              const isActive = Boolean(targetId) && activeSection === targetId;
              return (
                <Link
                  key={`${link.label}-${idx}`}
                  href={link.href}
                  onClick={() => {
                    if (targetId) setActiveSection(targetId);
                  }}
                  className={`relative py-1 font-display text-[15px] font-semibold transition-colors ${
                    isActive
                      ? 'text-[var(--color-primary)] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-[var(--color-primary)]'
                      : 'text-[var(--color-heading)] hover:text-[var(--color-primary)]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href={data.ctaHref}
              onClick={() => {
                if (ctaSectionId) setActiveSection(ctaSectionId);
              }}
              className={`hidden sm:inline-flex items-center gap-2 rounded-full px-6 py-2.5 font-display text-sm font-semibold text-white shadow-sm transition-all ${
                isCtaActive
                  ? 'bg-[var(--color-primary-dark)] ring-2 ring-[var(--color-primary)] ring-offset-2'
                  : 'bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)]'
              }`}
            >
              <span>{data.ctaLabel}</span>
              <FiArrowRight className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-heading)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
            >
              {mobileOpen ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <>
          <div
            onClick={() => setMobileOpen(false)}
            className="lg:hidden fixed inset-x-0 top-20 bottom-0 z-40 bg-black/30 backdrop-blur-[1px]"
          />
          <div className="lg:hidden fixed inset-x-0 top-20 z-50 max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-[var(--color-border)] bg-[var(--color-bg-main)] shadow-xl">
            <div className="max-w-[1280px] mx-auto px-4 py-5 flex flex-col gap-2">
              {data.navLinks.map((link, idx) => {
                const targetId = extractSectionId(link.href);
                const isActive = Boolean(targetId) && activeSection === targetId;
                return (
                  <Link
                    key={`${link.label}-mobile-${idx}`}
                    href={link.href}
                    onClick={() => {
                      if (targetId) setActiveSection(targetId);
                      setMobileOpen(false);
                    }}
                    className={`rounded-lg px-3 py-2.5 font-display text-base font-semibold transition-colors ${
                      isActive
                        ? 'bg-[var(--color-primary-soft)] text-[var(--color-primary)]'
                        : 'text-[var(--color-heading)] hover:bg-[var(--color-bg-soft)] hover:text-[var(--color-primary)]'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Link
                href={data.ctaHref}
                onClick={() => {
                  if (ctaSectionId) setActiveSection(ctaSectionId);
                  setMobileOpen(false);
                }}
                className={`mt-2 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-display text-sm font-semibold text-white transition-all ${
                  isCtaActive
                    ? 'bg-[var(--color-primary-dark)] ring-2 ring-[var(--color-primary)] ring-offset-2'
                    : 'bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)]'
                }`}
              >
                <span>{data.ctaLabel}</span>
                <FiArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
