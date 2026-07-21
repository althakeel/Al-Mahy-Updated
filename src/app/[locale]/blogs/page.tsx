"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { Locale } from "@/lib/translations";
import {
  BlogPost,
  loadBlogsFromServer,
  loadBlogsPageBannerConfigFromServer,
} from "@/lib/blogs";
import { FormattedText } from "@/components/BoldTextField";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import ScrollReveal from "@/components/ScrollReveal";

const FEATURED_BLOG_SLUG =
  "understanding-the-latest-tax-law-changes-in-the-uae-what-residents-non-residents-and-businesses-should-know";

export default function BlogsPage() {
  const params = useParams();
  const locale = (params?.locale as string) || "en";
  const lang: Locale = locale === "ar" ? "ar" : "en";
  const isRTL = lang === "ar";
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [bannerCardTitle, setBannerCardTitle] = useState("");
  const [bannerCardSub, setBannerCardSub] = useState("");
  const [bannerUrl, setBannerUrl] = useState("");
  const fallbackBanner = "/assets/banner/blog-legal-desk-banner.png";

  useEffect(() => {
    const loadServerData = async () => {
      setIsLoading(true);
      try {
        const [serverBlogs, bannerConfig] = await Promise.all([
          loadBlogsFromServer(),
          loadBlogsPageBannerConfigFromServer(),
        ]);

        setBlogs(serverBlogs);
        setBannerUrl(bannerConfig.bannerUrl);
        setBannerCardTitle(lang === "ar" ? bannerConfig.card.titleAr : bannerConfig.card.titleEn);
        setBannerCardSub(lang === "ar" ? bannerConfig.card.subAr : bannerConfig.card.subEn);
      } finally {
        setIsLoading(false);
      }
    };

    void loadServerData();
  }, [lang]);

  const tx = useMemo(
    () => ({
      label: lang === "ar" ? "رؤى قانونية" : "Legal Insights",
      exploreTitle: lang === "ar" ? "استكشف المقالات" : "Explore Articles",
      exploreSub:
        lang === "ar"
          ? "اطلع على أحدث المقالات القانونية والتحديثات التنظيمية في الإمارات."
          : "Browse expert legal articles, UAE updates, and practical guidance from our team.",
      articlesCount: lang === "ar" ? "مقال" : "Articles",
      noBlogs: lang === "ar" ? "لا توجد مقالات منشورة بعد." : "No articles published yet.",
      readMore: lang === "ar" ? "اقرأ المزيد" : "Read more",
      bannerTitle: lang === "ar" ? "المدونة القانونية" : "Latest legal updates",
      bannerSub:
        lang === "ar"
          ? "مقالات قانونية حديثة من فريقنا."
          : "Stay informed with expert legal articles, UAE regulatory updates, court decisions, and practical guidance for individuals, businesses, and investors.",
    }),
    [lang],
  );

  const effectiveBanner =
    !bannerUrl || bannerUrl === "/assets/banner/blogs-background.webp"
      ? fallbackBanner
      : bannerUrl;
  const orderedBlogs = useMemo(
    () =>
      [...blogs].sort((first, second) => {
        if (first.slug === FEATURED_BLOG_SLUG) return -1;
        if (second.slug === FEATURED_BLOG_SLUG) return 1;
        return second.createdAt - first.createdAt;
      }),
    [blogs],
  );

  return (
    <main className="min-h-screen bg-white" dir={isRTL ? "rtl" : "ltr"}>
      <PageHero
        brand="Almahy"
        title={bannerCardTitle || tx.bannerTitle}
        description={bannerCardSub || tx.bannerSub}
        imageSrc={effectiveBanner}
        imageAlt={tx.bannerTitle}
        imagePosition="center 48%"
        imageClassName="brightness-[1.45] saturate-[1.15] contrast-[1.02]"
        overlayClassName={
          isRTL
            ? "bg-gradient-to-l from-black/50 via-black/10 to-transparent"
            : "bg-gradient-to-r from-black/50 via-black/10 to-transparent"
        }
        animateImage
        isRTL={isRTL}
        compact
      />

      <section className="py-16 md:py-20">
        <Container>
          <ScrollReveal variant="up" className="mb-12 border-b border-brand-border pb-12">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeader
                eyebrow={tx.label}
                title={tx.exploreTitle}
                description={tx.exploreSub}
              />
              {!isLoading && blogs.length > 0 ? (
                <div className="flex shrink-0 items-center gap-4">
                  <div className="text-start">
                    <p dir="ltr" className="font-display text-4xl font-medium text-brand-accent">{blogs.length}</p>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-brand-ink-muted">
                      {tx.articlesCount}
                    </p>
                  </div>
                  <div className="h-10 w-px bg-brand-border" />
                  <a
                    href="#articles"
                    className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-accent transition hover:text-brand-accent-hover"
                  >
                    {lang === "ar" ? "عرض الكل" : "View all"}
                  </a>
                </div>
              ) : null}
            </div>
          </ScrollReveal>

          {!isLoading && blogs.length === 0 && (
            <ScrollReveal variant="fade">
              <p className="text-sm text-brand-ink-muted">{tx.noBlogs}</p>
            </ScrollReveal>
          )}

          <div id="articles" className="scroll-mt-24 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {isLoading &&
              Array.from({ length: 6 }).map((_, index) => (
                <article
                  key={`skeleton-${index}`}
                  className="flex animate-pulse flex-col overflow-hidden border border-brand-border"
                >
                  <div className="aspect-[16/10] w-full bg-brand-paper" />
                  <div className="px-5 pb-5 pt-4">
                    <div className="mb-2 h-5 w-[88%] rounded bg-brand-paper" />
                    <div className="mb-4 h-5 w-[70%] rounded bg-brand-paper" />
                    <div className="mb-4 h-3 w-24 rounded bg-brand-paper" />
                    <div className="mb-4 h-px w-8 bg-brand-border" />
                    <div className="mb-2 h-3 w-full rounded bg-brand-paper" />
                    <div className="mb-2 h-3 w-[95%] rounded bg-brand-paper" />
                    <div className="mb-5 h-3 w-[80%] rounded bg-brand-paper" />
                    <div className="h-3 w-28 rounded bg-brand-paper" />
                  </div>
                </article>
              ))}

            {orderedBlogs.map((blog, index) => {
              const cardImage = lang === "ar" ? blog.imageAr || blog.image : blog.image;
              const cardTitle = lang === "ar" ? blog.titleAr || blog.title : blog.title;
              const cardShortDescription =
                lang === "ar" ? blog.shortDescriptionAr || blog.shortDescription : blog.shortDescription;

              return (
                <ScrollReveal
                  key={blog.id}
                  as="article"
                  variant="up"
                  delay={Math.min(index * 80, 400)}
                  className="group flex flex-col overflow-hidden border border-brand-border bg-white transition-colors hover:border-brand-accent"
                >
                  <Link href={`/${locale}/blogs/${blog.slug}`} className="block w-full overflow-hidden">
                    <img
                      src={cardImage}
                      alt={cardTitle}
                      className="aspect-[16/10] h-auto w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                      loading="lazy"
                      decoding="async"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
                    <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-ink-muted">
                      {blog.date}
                    </p>
                    <Link href={`/${locale}/blogs/${blog.slug}`}>
                      <h3 className="font-display text-xl font-medium leading-snug text-brand-ink transition-colors group-hover:text-brand-accent line-clamp-2">
                        {cardTitle}
                      </h3>
                    </Link>
                    <div className="my-3 h-px w-8 bg-brand-accent" />
                    <div className="mb-4 flex-1 text-sm leading-relaxed text-brand-ink-muted">
                      <FormattedText text={cardShortDescription} compact />
                    </div>
                    <Link
                      href={`/${locale}/blogs/${blog.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-brand-accent transition hover:gap-3"
                    >
                      {tx.readMore}
                      <span className="text-sm leading-none">{isRTL ? "←" : "→"}</span>
                    </Link>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </Container>
      </section>
    </main>
  );
}
