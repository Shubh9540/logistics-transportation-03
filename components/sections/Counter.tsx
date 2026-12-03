'use client';

import { useEffect, useRef, useState } from 'react';
import { CounterData } from '@/types/templates.types';

interface CounterProps {
  data: CounterData;
}

function parseCounterValue(raw: string): { target: number; suffix: string; decimals: number } {
  const match = raw.trim().match(/^(\d+(?:\.\d+)?)(.*)$/);
  if (!match) {
    return { target: 0, suffix: raw, decimals: 0 };
  }
  const numStr = match[1];
  const decimals = numStr.includes('.') ? numStr.split('.')[1].length : 0;
  return {
    target: Number(numStr),
    suffix: match[2] ?? '',
    decimals,
  };
}

function AnimatedCounter({ value, active }: { value: string; active: boolean }) {
  const { target, suffix, decimals } = parseCounterValue(value);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!active || target <= 0) return;

    const duration = 1400;
    const startTime = performance.now();
    let rafId = 0;

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(target * eased);
      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        setDisplay(target);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [active, target]);

  const formatted = decimals > 0 ? display.toFixed(decimals) : Math.round(display).toString();
  return (
    <span>
      {formatted}
      {suffix}
    </span>
  );
}

export function Counter({ data }: CounterProps) {
  const stripRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = stripRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="counter"
      ref={stripRef}
      className="bg-[var(--color-primary-dark)] text-white overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8 py-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-white/15">
          {data.stats.map((stat, idx) => (
            <div
              key={`${stat.label}-${idx}`}
              className="flex flex-col items-center justify-center text-center px-4"
            >
              <span className="font-display text-3xl sm:text-4xl font-extrabold text-[var(--color-primary)]">
                <AnimatedCounter value={stat.value} active={visible} />
              </span>
              <span className="mt-1 text-sm font-medium text-white/80">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

