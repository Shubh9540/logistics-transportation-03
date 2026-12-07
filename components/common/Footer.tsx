'use client';

import { FormEvent, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  FiMail,
  FiMapPin,
  FiPhone,
  FiSend,
} from 'react-icons/fi';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from 'react-icons/fa';
import { FooterData, SocialLinkItem } from '@/types/templates.types';

interface FooterProps {
  data: FooterData;
}

function renderSocialIcon(platform: SocialLinkItem['platform']) {
  switch (platform) {
    case 'facebook':
      return <FaFacebookF className="h-3.5 w-3.5" />;
    case 'linkedin':
      return <FaLinkedinIn className="h-3.5 w-3.5" />;
    case 'twitter':
      return <FaTwitter className="h-3.5 w-3.5" />;
    default:
      return <FaInstagram className="h-3.5 w-3.5" />;
  }
}

export function Footer({ data }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="relative overflow-hidden bg-[var(--color-primary-deep)] text-white">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8 pt-4 pb-8">
        {/* 4-Column Main Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 py-12 border-b border-white/15">
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <Link href="/#hero" className="inline-block">
              <Image
                src={data.logoLight}
                alt={data.logoAlt}
                width={230}
                height={54}
                unoptimized
                className="h-12 sm:h-14 w-auto object-contain"
              />
            </Link>
            <p className="text-sm leading-relaxed text-white/75">
              {data.description}
            </p>
          </div>

          {/* Column 2: Pages */}
          <div>
            <h3 className="font-display text-lg font-bold text-white mb-4">
              {data.pagesTitle}
            </h3>
            <ul className="space-y-2.5">
              {data.pagesLinks.map((link, idx) => (
                <li key={`${link.label}-${idx}`}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-2 text-sm text-white/75 transition-colors hover:text-[var(--color-primary)]"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h3 className="font-display text-lg font-bold text-white mb-4">
              {data.contactTitle}
            </h3>
            <ul className="space-y-3.5 text-sm text-white/80">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)] text-white">
                  <FiMapPin className="h-4 w-4" />
                </span>
                <span>{data.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)] text-white">
                  <FiPhone className="h-4 w-4" />
                </span>
                <a href={data.phoneHref} className="hover:text-[var(--color-primary)] transition-colors">
                  {data.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)] text-white">
                  <FiMail className="h-4 w-4" />
                </span>
                <a href={data.emailHref} className="hover:text-[var(--color-primary)] transition-colors">
                  {data.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Stay Connected */}
          <div>
            <h3 className="font-display text-lg font-bold text-white mb-4">
              {data.newsletterTitle}
            </h3>
            <form onSubmit={handleSubmit} className="flex items-center rounded-full bg-white/10 p-1 border border-white/15">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={data.newsletterPlaceholder}
                className="w-full min-w-0 bg-transparent px-4 py-2 text-sm text-white placeholder:text-white/55 focus:outline-none"
              />
              <button
                type="submit"
                aria-label={data.newsletterTitle}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)] text-white transition-colors hover:bg-[var(--color-primary-hover)]"
              >
                <FiSend className="h-4 w-4" />
              </button>
            </form>
            {subscribed && (
              <p className="mt-2 text-xs text-emerald-300">{data.newsletterSuccess}</p>
            )}

            <div className="mt-5 flex items-center gap-2.5">
              {data.socialLinks.map((social, idx) => (
                <a
                  key={`${social.platform}-${idx}`}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/80 transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white"
                >
                  {renderSocialIcon(social.platform)}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="pt-6 flex items-center justify-center text-xs sm:text-sm text-white/70">
          <p className="text-center">
            {data.copyrightText}{' '}
            <span className="text-white/50">| Powered By </span>
            <a
              href={data.poweredByUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--color-primary)] hover:underline"
            >
              {data.poweredByLabel}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
