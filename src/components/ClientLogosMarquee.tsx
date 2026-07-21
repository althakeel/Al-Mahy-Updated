"use client";

import { useState } from "react";
import { Locale } from "@/lib/translations";
import ScrollReveal from "@/components/ScrollReveal";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface ClientLogosMarqueeProps {
  locale: Locale;
}

const clientLogos = [
  "040031_4e4c054a279d43dbbb2e32def9e72924mv2-768x274.png",
  "1.png",
  "1613050665_logo.png",
  "1685008699800.png",
  "Asset-1-3-1-768x286.png",
  "ax-768x280.png",
  "BHM-capital-Logo-768x232.png",
  "Bonyan-Holding-Logo-sq-01-e1623654456180.png",
  "cropped-respect-services-logo-3.png",
  "da4hrg7jK2jcFpBjt6JYw5XMcWlBW9bMwfWf8mPx.png",
  "download-1.png",
  "download.png",
  "dsi-logo-dark-2020.png",
  "f8160898-1de9-4e45-8a47-6c3d54f86a3e_16x9_1200x676-768x432.png",
  "IMG-20241120-WA0060.png",
  "IMG-20241120-WA0067.png",
  "IMG-20241120-WA0075 (1).png",
  "IMG-20241120-WA0077 (1).png",
  "IMG-20241120-WA0078 (1).png",
  "IMG-20241121-WA0000 (1).png",
  "jointscopetechnologies_logo (1).png",
  "logo-1.png",
  "logo-2-768x146 (1).png",
  "logo-2-768x146.png",
  "logo-400-px.png",
  "Mansory-logo-1600x400-1-768x192.png",
  "Masha-Text-horizontal-logo-768x179.png",
  "Novo-Nordisk-Logo-768x480.png",
  "PGI-Group-Logo-01-1-768x630.png",
  "R.png",
  "Schneider-Electric-768x388.png",
  "tabarak_logo_03.png",
  "Tadbery-150-x-60-px.png",
  "the-ONE-Clinic-logo-768x463.png",
  "white_logo_transparent_background-2048x1229-1-768x461.png",
];

function LogoCard({ src, alt }: { src: string; alt: string }) {
  const [imgSrc, setImgSrc] = useState(src);

  return (
    <li className="flex h-[88px] min-w-[180px] items-center justify-center rounded-xl bg-white px-6 shadow-[0_8px_24px_rgba(0,0,0,0.06)] ring-1 ring-black/[0.04]">
      <img
        src={imgSrc}
        alt={alt}
        width={160}
        height={56}
        className="max-h-12 w-auto object-contain"
        onError={() => setImgSrc("/assets/logos/fallback.png")}
      />
    </li>
  );
}

export default function ClientLogosMarquee({ locale }: ClientLogosMarqueeProps) {
  const isArabic = locale === "ar";
  const logos = [...clientLogos, ...clientLogos];
  const reduceMotion = usePrefersReducedMotion();

  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-content px-4 md:px-8">
        <ScrollReveal className="mb-10 text-center md:mb-12">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#9a9590]">
            {isArabic ? "عملاؤنا" : "Our Clients"}
          </p>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-[#14110f] md:text-4xl">
            {isArabic ? "موثوقون من شركات رائدة" : "Trusted by leading companies"}
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={120} variant="fade">
        <div className="relative h-28 overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 start-0 z-10 w-16 bg-gradient-to-r from-white to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 end-0 z-10 w-16 bg-gradient-to-l from-white to-transparent" />

          <div className="absolute inset-0 overflow-hidden">
            <ul
              className="mt-3 flex gap-4 whitespace-nowrap"
              style={{
                width: "200%",
                animation: reduceMotion
                  ? "none"
                  : `${isArabic ? "marquee-rtl" : "marquee"} 40s linear infinite`,
              }}
            >
              {logos.map((logo, index) => (
                <LogoCard
                  key={`${logo}-${index}`}
                  src={`/assets/logos/${logo}`}
                  alt={logo}
                />
              ))}
            </ul>
          </div>
        </div>
        </ScrollReveal>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-rtl {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          ul {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}
