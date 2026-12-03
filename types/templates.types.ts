export interface NavLink {
  label: string;
  href: string;
}

export interface HeaderData {
  logoDark: string;
  logoAlt: string;
  navLinks: NavLink[];
  ctaLabel: string;
  ctaHref: string;
}

export interface CounterStat {
  value: string;
  label: string;
}

export interface CounterData {
  stats: CounterStat[];
}

export interface SocialLinkItem {
  platform: 'facebook' | 'linkedin' | 'twitter' | 'instagram';
  label: string;
  href: string;
}

export interface HeroData {
  headline: string;
  subtitle: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  image: string;
  imageAlt: string;
}

export interface ServiceItem {
  number: string;
  icon: 'truck' | 'ship' | 'plane';
  title: string;
  description: string;
  href: string;
}

export interface ServicesData {
  title: string;
  subtitle: string;
  items: ServiceItem[];
}

export interface AboutUsData {
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  experienceNumber: string;
  experienceLabel: string;
  image: string;
  imageAlt: string;
}

export interface GalleryItem {
  image: string;
  alt: string;
  caption: string;
}

export interface GalleryData {
  title: string;
  subtitle: string;
  items: GalleryItem[];
}

export interface SolutionsData {
  title: string;
  description: string;
  topImage: string;
  topImageAlt: string;
  darkCardTitle: string;
  darkCardDescription: string;
  tallImage: string;
  tallImageAlt: string;
  highlightMetric: string;
  highlightLabel: string;
  featureTitle: string;
  featureDescription: string;
  featureImage: string;
  featureImageAlt: string;
  featureCtaLabel: string;
  featureCtaHref: string;
}

export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
}

export interface TestimonialsData {
  title: string;
  subtitle: string;
  items: TestimonialItem[];
}

export interface FaqItem {
  number: string;
  question: string;
  answer: string;
}

export interface FaqData {
  title: string;
  subtitle: string;
  items: FaqItem[];
}

export interface ContactInfoItem {
  type: 'phone' | 'address' | 'email';
  label: string;
  value: string;
  href: string;
}

export interface ContactData {
  title: string;
  description: string;
  contactItems: ContactInfoItem[];
  namePlaceholder: string;
  emailPlaceholder: string;
  optionPlaceholder: string;
  options: string[];
  messagePlaceholder: string;
  submitLabel: string;
  successMessage: string;
  image: string;
  imageAlt: string;
}

export interface FooterData {
  logoLight: string;
  logoAlt: string;
  description: string;
  pagesTitle: string;
  pagesLinks: NavLink[];
  contactTitle: string;
  address: string;
  phone: string;
  phoneHref: string;
  email: string;
  emailHref: string;
  newsletterTitle: string;
  newsletterPlaceholder: string;
  newsletterSuccess: string;
  socialLinks: SocialLinkItem[];
  copyrightText: string;
  poweredByLabel: string;
  poweredByUrl: string;
}

export interface ThemeConfig {
  fontFamily: string;
  displayFontFamily: string;
}

export interface LogisticsTransportationSections {
  Header: {
    variants: {
      LogisticsTransportationHeader2: HeaderData;
    };
  };
  Hero: {
    variants: {
      LogisticsTransportationHero2: HeroData;
    };
  };
  Counter: {
    variants: {
      LogisticsTransportationCounter2: CounterData;
    };
  };
  Services: {
    variants: {
      LogisticsTransportationServices2: ServicesData;
    };
  };
  AboutUs: {
    variants: {
      LogisticsTransportationAboutUs2: AboutUsData;
    };
  };
  Gallery: {
    variants: {
      LogisticsTransportationGallery2: GalleryData;
    };
  };
  Solutions: {
    variants: {
      LogisticsTransportationSolutions2: SolutionsData;
    };
  };
  Testimonials: {
    variants: {
      LogisticsTransportationTestimonials2: TestimonialsData;
    };
  };
  Faq: {
    variants: {
      LogisticsTransportationFaq2: FaqData;
    };
  };
  Contact: {
    variants: {
      LogisticsTransportationContact2: ContactData;
    };
  };
}

export interface PageComponentRef {
  key: keyof LogisticsTransportationSections;
  component: string;
}

export interface LogisticsTransportationTemplateData {
  common: {
    theme: ThemeConfig;
    Footer: FooterData;
  };
  categories: {
    LogisticsTransportation: {
      sections: LogisticsTransportationSections;
    };
  };
  pages: {
    home: {
      components: PageComponentRef[];
    };
  };
}
