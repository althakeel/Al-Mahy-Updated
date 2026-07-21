'use client';

import Image from 'next/image';
import { HeroSlide } from '@/lib/hero-slides';
import HeroWebGLLayer from '@/components/webgl/HeroWebGLLayer';

interface HeroBackgroundSliderProps {
  slides: HeroSlide[];
  activeIndex: number;
  isRTL: boolean;
}

export default function HeroBackgroundSlider({ slides, activeIndex, isRTL }: HeroBackgroundSliderProps) {
  const safeIndex = activeIndex % slides.length;

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {slides.map((slide, index) => {
        const isActive = index === safeIndex;
        const objectPosition = slide.objectPosition ?? 'center';
        const depthAnimation = [
          'animate-hero-depth-one',
          'animate-hero-depth-two',
          'animate-hero-depth-three',
        ][index % 3];

        return (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-[1400ms] ease-in-out ${
              isActive ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div
              className={`absolute ${
                index === 0
                  ? 'inset-0 origin-right'
                  : index === 1
                    ? 'inset-0'
                    : 'inset-0 origin-left'
              } ${isActive ? depthAnimation : ''}`}
            >
              <Image
                src={slide.mobile}
                alt=""
                fill
                priority={index === 0}
                sizes="100vw"
                className="object-cover brightness-[1.12] contrast-[1.06] saturate-[1.12] md:hidden"
                style={{ objectPosition: index === 0 ? '58% top' : 'center' }}
              />
              <Image
                src={slide.desktop}
                alt=""
                fill
                priority={index === 0}
                sizes="100vw"
                className="hidden object-cover brightness-[1.12] contrast-[1.06] saturate-[1.12] md:block"
                style={{ objectPosition: isRTL ? 'center' : objectPosition }}
              />
            </div>
            <div className={`absolute inset-0 bg-gradient-to-br from-[#C9A84C]/10 via-transparent to-white/5 ${isActive ? 'animate-hero-light-sweep' : ''}`} />
          </div>
        );
      })}
      <HeroWebGLLayer isRTL={isRTL} />
    </div>
  );
}

interface HeroSlideIndicatorsProps {
  count: number;
  activeIndex: number;
  onSelect: (index: number) => void;
  isRTL: boolean;
}

export function HeroSlideIndicators({ count, activeIndex, onSelect, isRTL }: HeroSlideIndicatorsProps) {
  const safeIndex = activeIndex % count;

  return (
    <div
      className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2"
      role="tablist"
      aria-label={isRTL ? 'شرائح البانر' : 'Hero slides'}
    >
      {Array.from({ length: count }).map((_, index) => (
        <button
          key={index}
          type="button"
          role="tab"
          aria-selected={index === safeIndex}
          aria-label={`${isRTL ? 'شريحة' : 'Slide'} ${index + 1}`}
          onClick={() => onSelect(index)}
          className={`h-0.5 transition-all duration-300 ${
            index === safeIndex
              ? 'w-10 bg-white'
              : 'w-4 bg-white/40 hover:bg-white/70'
          }`}
        />
      ))}
    </div>
  );
}
