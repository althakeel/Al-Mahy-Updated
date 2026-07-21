import { Locale } from '@/lib/translations';

export interface HeroSlide {
  id: string;
  headline: string[];
  desktop: string;
  mobile: string;
  objectPosition?: string;
}

/** Pexels legal-consultancy landscapes (3 animated banner slides) */
const bannerImages = {
  justice: '/assets/bannerSlider/lady-justice-banner-v2.jpg',
  scales: '/assets/bannerSlider/legal-consultation-7876197.jpg',
  counsel: '/assets/bannerSlider/legal-meeting-8112162.jpg',
};

const enSlides: HeroSlide[] = [
  {
    id: 'corporate',
    headline: ['Corporate & Legal Solutions', 'For Businesses Across the UAE'],
    desktop: bannerImages.justice,
    mobile: bannerImages.justice,
    objectPosition: 'center',
  },
  {
    id: 'trusted-firm',
    headline: ['Trusted Law Firm', '38 Years of Excellence', 'In Legal Services.'],
    desktop: bannerImages.scales,
    mobile: bannerImages.scales,
    objectPosition: 'center 30%',
  },
  {
    id: 'results',
    headline: ['Results That Matter', 'Dedicated to Your Case', 'With Integrity.'],
    desktop: bannerImages.counsel,
    mobile: bannerImages.counsel,
    objectPosition: 'center 38%',
  },
];

const arSlides: HeroSlide[] = [
  {
    id: 'integrity',
    headline: ['نتائج تهمك', 'مكرسون لقضيتك', 'بكل نزاهة.'],
    desktop: bannerImages.justice,
    mobile: bannerImages.justice,
    objectPosition: 'center',
  },
  {
    id: 'excellence',
    headline: ['شركة محاماة موثوقة', '38 عامًا من التميز', 'في الخدمات القانونية.'],
    desktop: bannerImages.scales,
    mobile: bannerImages.scales,
    objectPosition: 'center 30%',
  },
  {
    id: 'justice',
    headline: ['عدالتك، مهمتنا', 'إرشاد قانوني خبير', 'في كل خطوة.'],
    desktop: bannerImages.counsel,
    mobile: bannerImages.counsel,
    objectPosition: 'center 38%',
  },
];

export function getHeroSlides(locale: Locale): HeroSlide[] {
  return locale === 'ar' ? arSlides : enSlides;
}
