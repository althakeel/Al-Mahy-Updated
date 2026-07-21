"use client";

import { useState, useRef } from "react";
import ScrollReveal from "@/components/ScrollReveal";

interface AboutSectionWithVideoProps {
  t: {
    aboutTestimonial: string;
    aboutUsLabel?: string;
    aboutHeadline: string;
    aboutDescription: string;
  };
  isRTL: boolean;
}

export default function AboutSectionWithVideo({ t, isRTL }: AboutSectionWithVideoProps) {
  const [showVideo, setShowVideo] = useState(false);
  const videoRef = useRef(null);

  return (
    <section className="w-full bg-white py-10 md:py-16">
      {showVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80"
          onClick={() => setShowVideo(false)}
        >
          <div
            className="relative aspect-video w-[90vw] max-w-2xl overflow-hidden rounded-2xl bg-black"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              ref={videoRef}
              width="100%"
              height="100%"
              src="https://www.youtube.com/embed/RDLS01Qs4Ok?autoplay=1&mute=1&playsinline=1&rel=0"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="h-full w-full"
            />
            <button
              className="absolute top-3 end-3 rounded-full border border-white/20 bg-white/10 px-3 py-2 text-white transition-colors hover:bg-white/20"
              onClick={() => setShowVideo(false)}
              aria-label="Close video"
            >
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M6 18L18 6" />
              </svg>
            </button>
          </div>
        </div>
      )}

      <div className="mx-auto max-w-content px-4 md:px-8">
        <div className="rounded-[28px] bg-white p-6 shadow-[0_24px_70px_rgba(20,17,15,0.08)] ring-1 ring-black/[0.04] md:p-10 lg:p-12">
          <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14 lg:gap-16">
            {/* Circular video + testimonial */}
            <ScrollReveal
              variant={isRTL ? "right" : "left"}
              className="flex flex-col items-center gap-6"
            >
              <div className="relative aspect-square w-full max-w-[340px] overflow-hidden rounded-full bg-[#f3f1ee] shadow-[0_16px_40px_rgba(0,0,0,0.08)]">
                <img
                  src="/assets/videotump.webp"
                  alt="Experienced legal professionals providing legal services in Dubai"
                  className="h-full w-full object-cover"
                />
                <button
                  className="absolute inset-0 flex items-center justify-center bg-black/20 transition-colors hover:bg-black/30"
                  onClick={() => setShowVideo(true)}
                  aria-label="Play video"
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-[#14110f] shadow-lg transition-transform hover:scale-105 md:h-[72px] md:w-[72px] animate-pulse">
                    <svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24" className="ms-0.5" aria-hidden="true">
                      <polygon points="8,5 19,12 8,19" />
                    </svg>
                  </span>
                </button>
              </div>

              <blockquote
                className="max-w-md text-center font-display text-[15px] italic leading-relaxed text-[#8a857e] md:text-base"
                style={{ direction: isRTL ? "rtl" : "ltr" }}
              >
                {t.aboutTestimonial}
              </blockquote>
            </ScrollReveal>

            {/* About content */}
            <ScrollReveal
              variant={isRTL ? "left" : "right"}
              delay={120}
              className={`flex flex-col justify-center ${isRTL ? "text-right" : "text-left"}`}
            >
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#9a9590]">
                {t.aboutUsLabel || "About Us"}
              </p>
              <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-[#14110f] md:text-4xl lg:text-[2.6rem]">
                {t.aboutHeadline}
              </h2>
              <span className="my-5 h-px w-16 bg-[#d9d4cd]" aria-hidden="true" />
              <p className="font-display text-base leading-relaxed text-[#3f3a35] md:text-lg md:leading-8">
                {t.aboutDescription}
              </p>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
