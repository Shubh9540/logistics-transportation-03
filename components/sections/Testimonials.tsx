'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import useEmblaCarousel from 'embla-carousel-react';
import { FaQuoteRight, FaStar } from 'react-icons/fa';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { TestimonialsData } from '@/types/templates.types';

interface TestimonialsProps {
  data: TestimonialsData;
}

export function Testimonials({ data }: TestimonialsProps) {
  const isSlider = data.items.length > 1;
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: isSlider });
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    if (!emblaApi || !isSlider) return;
    const onSelect = () => setActiveIdx(emblaApi.selectedScrollSnap());
    onSelect();
    emblaApi.on('select', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi, isSlider]);

  return (
    <section
      id="testimonials"
      className="py-8 lg:py-14 bg-[var(--color-primary-soft)] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 lg:mb-10">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--color-heading)]">
            {data.title}
          </h2>
          <p className="mt-3 text-base text-[var(--color-text)]">
            {data.subtitle}
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {isSlider ? (
            <>
              <div ref={emblaRef} className="overflow-hidden -mx-4 -my-6">
                <div className="flex">
                  {data.items.map((item, idx) => (
                    <div key={`${item.name}-${idx}`} className="min-w-0 shrink-0 basis-full px-4 py-6">
                      <div className="relative rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)] p-7 sm:p-10 shadow-[0_0_32px_var(--color-shadow)]">
                        <div className="flex items-center justify-between gap-4 mb-5">
                          <div className="flex items-center gap-1 text-amber-500">
                            {Array.from({ length: item.rating }).map((_, sIdx) => (
                              <FaStar key={`${item.name}-star-${sIdx}`} className="h-4 w-4" />
                            ))}
                          </div>
                          <FaQuoteRight className="h-8 w-8 text-[var(--color-primary)]/20" />
                        </div>

                        <p className="text-base sm:text-lg leading-relaxed text-[var(--color-heading)]">
                          &ldquo;{item.quote}&rdquo;
                        </p>

                        <div className="mt-7 flex items-center gap-4">
                          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-[var(--color-primary)]/30">
                            <Image
                              src={item.avatar}
                              alt={item.name}
                              fill
                              unoptimized
                              className="object-cover"
                            />
                          </div>
                          <div>
                            <h3 className="font-display text-lg font-bold text-[var(--color-heading)]">
                              {item.name}
                            </h3>
                            <p className="text-sm text-[var(--color-text-muted)]">{item.role}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => emblaApi?.scrollPrev()}
                  aria-label="Previous testimonial"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-heading)] transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white"
                >
                  <FiChevronLeft className="h-5 w-5" />
                </button>
                <div className="flex items-center gap-2">
                  {data.items.map((item, idx) => (
                    <button
                      key={`${item.name}-dot-${idx}`}
                      type="button"
                      onClick={() => emblaApi?.scrollTo(idx)}
                      aria-label={`Testimonial ${idx + 1}`}
                      className={`h-2.5 rounded-full transition-all ${
                        activeIdx === idx
                          ? 'w-7 bg-[var(--color-primary)]'
                          : 'w-2.5 bg-[var(--color-border)]'
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => emblaApi?.scrollNext()}
                  aria-label="Next testimonial"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-heading)] transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white"
                >
                  <FiChevronRight className="h-5 w-5" />
                </button>
              </div>
            </>
          ) : (
            data.items.map((item, idx) => (
              <div
                key={`${item.name}-${idx}`}
                className="relative rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)] p-7 sm:p-10 shadow-[0_0_32px_var(--color-shadow)]"
              >
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div className="flex items-center gap-1 text-amber-500">
                    {Array.from({ length: item.rating }).map((_, sIdx) => (
                      <FaStar key={`${item.name}-star-${sIdx}`} className="h-4 w-4" />
                    ))}
                  </div>
                  <FaQuoteRight className="h-8 w-8 text-[var(--color-primary)]/20" />
                </div>
                <p className="text-base sm:text-lg leading-relaxed text-[var(--color-heading)]">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className="mt-7 flex items-center gap-4">
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-[var(--color-primary)]/30">
                    <Image
                      src={item.avatar}
                      alt={item.name}
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[var(--color-heading)]">
                      {item.name}
                    </h3>
                    <p className="text-sm text-[var(--color-text-muted)]">{item.role}</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
