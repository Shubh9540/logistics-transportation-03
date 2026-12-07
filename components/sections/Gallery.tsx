'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import useEmblaCarousel from 'embla-carousel-react';
import { FiChevronLeft, FiChevronRight, FiX, FiZoomIn } from 'react-icons/fi';
import { GalleryData } from '@/types/templates.types';

interface GalleryProps {
  data: GalleryData;
}

export function Gallery({ data }: GalleryProps) {
  const isSlider = data.items.length > 3;
  const sliderItems =
    isSlider && data.items.length < 6 ? [...data.items, ...data.items] : data.items;
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: isSlider,
    align: 'start',
    slidesToScroll: 1,
  });
  const [selectedDot, setSelectedDot] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    if (!emblaApi || !isSlider) return;
    const onSelect = () => setSelectedDot(emblaApi.selectedScrollSnap() % data.items.length);
    onSelect();
    emblaApi.on('select', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi, isSlider, data.items.length]);

  useEffect(() => {
    if (!emblaApi || !isSlider || lightboxIdx !== null) return;
    const timer = window.setInterval(() => {
      emblaApi.scrollNext();
    }, 3200);
    return () => window.clearInterval(timer);
  }, [emblaApi, isSlider, lightboxIdx]);

  const closeLightbox = useCallback(() => setLightboxIdx(null), []);
  const prevLightbox = useCallback(() => {
    setLightboxIdx((prev) =>
      prev === null ? null : (prev - 1 + data.items.length) % data.items.length
    );
  }, [data.items.length]);
  const nextLightbox = useCallback(() => {
    setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % data.items.length));
  }, [data.items.length]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prevLightbox();
      if (e.key === 'ArrowRight') nextLightbox();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx, closeLightbox, prevLightbox, nextLightbox]);

  return (
    <section id="gallery" className="py-8 lg:py-14 bg-[var(--color-bg-soft)] overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 lg:mb-10">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--color-heading)]">
            {data.title}
          </h2>
          <p className="mt-3 text-base text-[var(--color-text-muted)]">
            {data.subtitle}
          </p>
        </div>

        {isSlider ? (
          <div className="relative">
            <div ref={emblaRef} className="overflow-hidden">
              <div className="flex -mx-3">
                {sliderItems.map((item, idx) => (
                  <div
                    key={`${item.caption}-${idx}`}
                    className="min-w-0 shrink-0 basis-full md:basis-1/2 lg:basis-1/3 px-3"
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxIdx(idx % data.items.length)}
                      className="group relative block w-full aspect-[4/3] overflow-hidden rounded-2xl bg-[var(--color-card)] shadow-[0_10px_28px_var(--color-shadow)] cursor-pointer text-left"
                    >
                      <Image
                        src={item.image}
                        alt={item.alt}
                        fill
                        unoptimized
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[var(--color-heading)] opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
                        <FiZoomIn className="h-4 w-4" />
                      </span>
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-7 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => emblaApi?.scrollPrev()}
                aria-label="Previous slide"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-heading)] transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white"
              >
                <FiChevronLeft className="h-5 w-5" />
              </button>

              <div className="flex items-center gap-2">
                {data.items.map((item, idx) => (
                  <button
                    key={`${item.alt}-dot-${idx}`}
                    type="button"
                    onClick={() => emblaApi?.scrollTo(idx)}
                    aria-label={`Slide ${idx + 1}`}
                    className={`h-2.5 rounded-full transition-all ${
                      selectedDot === idx
                        ? 'w-7 bg-[var(--color-primary)]'
                        : 'w-2.5 bg-[var(--color-border)]'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => emblaApi?.scrollNext()}
                aria-label="Next slide"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-heading)] transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white"
              >
                <FiChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-center">
            {data.items.map((item, idx) => (
              <button
                key={`${item.caption}-${idx}`}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group relative block w-full aspect-[4/3] overflow-hidden rounded-2xl bg-[var(--color-card)] shadow-[0_10px_28px_var(--color-shadow)] cursor-pointer text-left"
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  unoptimized
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[var(--color-heading)] opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
                  <FiZoomIn className="h-4 w-4" />
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {lightboxIdx !== null && data.items[lightboxIdx] && (
        <div
          onClick={closeLightbox}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
        >
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Close lightbox"
            className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-[var(--color-primary)]"
          >
            <FiX className="h-6 w-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prevLightbox();
            }}
            aria-label="Previous image"
            className="absolute left-3 sm:left-6 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-[var(--color-primary)]"
          >
            <FiChevronLeft className="h-6 w-6" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 w-full max-w-4xl overflow-hidden rounded-2xl bg-[var(--color-primary-deep)]"
          >
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={data.items[lightboxIdx].image}
                alt={data.items[lightboxIdx].alt}
                fill
                unoptimized
                className="object-contain"
              />
            </div>
            <div className="px-5 py-3 text-center text-sm font-medium text-white/90">
              {data.items[lightboxIdx].caption}
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              nextLightbox();
            }}
            aria-label="Next image"
            className="absolute right-3 sm:right-6 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-[var(--color-primary)]"
          >
            <FiChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </section>
  );
}

