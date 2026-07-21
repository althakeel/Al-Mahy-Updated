import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import HeroWebGLLayer from "@/components/webgl/HeroWebGLLayer";
import HeroVideoBackground from "@/components/ui/HeroVideoBackground";

interface PageHeroProps {
  brand?: string;
  title: ReactNode;
  description?: ReactNode;
  imageSrc: string;
  imageAlt?: string;
  videoSrc?: string;
  ctaHref?: string;
  ctaLabel?: string;
  secondaryCtaHref?: string;
  secondaryCtaLabel?: string;
  isRTL?: boolean;
  compact?: boolean;
  animateImage?: boolean;
  imagePosition?: string;
  imageClassName?: string;
  overlayClassName?: string;
}

export default function PageHero({
  brand,
  title,
  description,
  imageSrc,
  imageAlt = "",
  videoSrc,
  ctaHref,
  ctaLabel,
  secondaryCtaHref,
  secondaryCtaLabel,
  isRTL = false,
  compact = false,
  animateImage = false,
  imagePosition = "center",
  imageClassName = "",
  overlayClassName = "bg-gradient-to-t from-brand-dark/90 via-brand-dark/60 to-brand-dark/25",
}: PageHeroProps) {
  const hasPrimary = Boolean(ctaHref && ctaLabel);
  const hasSecondary = Boolean(secondaryCtaHref && secondaryCtaLabel);

  return (
    <section
      dir={isRTL ? "rtl" : "ltr"}
      className={`relative flex w-full items-end overflow-hidden ${
        compact
          ? "min-h-[440px] pt-28 pb-14 md:min-h-[500px]"
          : "min-h-[600px] pt-32 pb-20 md:min-h-[680px]"
      }`}
    >
      <div className={`absolute inset-0 ${animateImage && !videoSrc ? "animate-page-hero-image" : ""}`}>
        {videoSrc ? (
          <HeroVideoBackground src={videoSrc} poster={imageSrc} />
        ) : (
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            priority
            sizes="100vw"
            className={`object-cover ${imageClassName}`}
            style={{ objectPosition: imagePosition }}
          />
        )}
        {!videoSrc ? <HeroWebGLLayer isRTL={isRTL} /> : null}
      </div>
      <div className={`absolute inset-0 z-[2] ${overlayClassName}`} />

      <div className="relative z-10 w-full">
        <div className="mx-auto w-full max-w-content px-4 md:px-8">
          <div className={`max-w-3xl ${isRTL ? "me-auto text-right" : "text-left"}`}>
            {brand ? (
              <span className="mb-4 inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.25em] text-brand-white/80">
                <span className="h-px w-8 bg-brand-accent" aria-hidden="true" />
                {brand}
              </span>
            ) : null}

            <h1 className="break-words font-display text-3xl font-medium leading-[1.05] tracking-tight text-brand-white sm:text-4xl md:text-5xl lg:text-6xl">
              {title}
            </h1>

            {description ? (
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-brand-white/85 md:text-lg">
                {description}
              </p>
            ) : null}

            {hasPrimary || hasSecondary ? (
              <div className="mt-8 flex flex-wrap gap-4">
                {hasPrimary ? (
                  <Link
                    href={ctaHref as string}
                    className="inline-flex w-full items-center justify-center gap-2 border border-brand-accent bg-brand-accent px-7 py-3.5 text-sm font-medium tracking-wide text-brand-ink transition-colors hover:border-brand-accent-hover hover:bg-brand-accent-hover sm:w-auto"
                  >
                    {ctaLabel}
                  </Link>
                ) : null}
                {hasSecondary ? (
                  <Link
                    href={secondaryCtaHref as string}
                    className="inline-flex w-full items-center justify-center gap-2 border border-brand-white/40 px-7 py-3.5 text-sm font-medium tracking-wide text-brand-white transition-colors hover:bg-brand-white/10 sm:w-auto"
                  >
                    {secondaryCtaLabel}
                  </Link>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
