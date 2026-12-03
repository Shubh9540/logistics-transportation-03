import type { ReactNode } from 'react';
import rawData from '@/data/templates.json';
import { LogisticsTransportationTemplateData } from '@/types/templates.types';
import { Hero } from '@/components/sections/Hero';
import { Counter } from '@/components/sections/Counter';
import { Services } from '@/components/sections/Services';
import { AboutUs } from '@/components/sections/AboutUs';
import { Gallery } from '@/components/sections/Gallery';
import { Solutions } from '@/components/sections/Solutions';
import { Testimonials } from '@/components/sections/Testimonials';
import { Faq } from '@/components/sections/Faq';
import { Contact } from '@/components/sections/Contact';

export default function Home() {
  const data = rawData as LogisticsTransportationTemplateData;
  const sections = data.categories.LogisticsTransportation.sections;
  const order = data.pages.home.components;

  const sectionMap: Record<string, ReactNode> = {
    Hero: <Hero data={sections.Hero.variants.LogisticsTransportationHero2} />,
    Counter: <Counter data={sections.Counter.variants.LogisticsTransportationCounter2} />,
    Services: <Services data={sections.Services.variants.LogisticsTransportationServices2} />,
    AboutUs: <AboutUs data={sections.AboutUs.variants.LogisticsTransportationAboutUs2} />,
    Gallery: <Gallery data={sections.Gallery.variants.LogisticsTransportationGallery2} />,
    Solutions: <Solutions data={sections.Solutions.variants.LogisticsTransportationSolutions2} />,
    Testimonials: (
      <Testimonials data={sections.Testimonials.variants.LogisticsTransportationTestimonials2} />
    ),
    Faq: <Faq data={sections.Faq.variants.LogisticsTransportationFaq2} />,
    Contact: <Contact data={sections.Contact.variants.LogisticsTransportationContact2} />,
  };

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      {order.map((item, idx) => (
        <div key={`${item.key}-${idx}`}>{sectionMap[item.key]}</div>
      ))}
    </main>
  );
}
