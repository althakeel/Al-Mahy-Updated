"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { Locale } from "@/lib/translations";
import { BlogPost, loadBlogBySlugFromServer, loadBlogsFromServer } from "@/lib/blogs";
import { FormattedText } from "@/components/BoldTextField";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function BlogDetailsPage() {
  const params = useParams();
  const locale = (params?.locale as string) || "en";
  const slug = (params?.slug as string) || "";
  const lang: Locale = locale === "ar" ? "ar" : "en";
  const isRTL = lang === "ar";
  const [blog, setBlog] = useState<BlogPost | null>(null);
  const [recentBlogs, setRecentBlogs] = useState<BlogPost[]>([]);

  useEffect(() => {
    const loadPage = async () => {
      const [post, allBlogs] = await Promise.all([loadBlogBySlugFromServer(slug), loadBlogsFromServer()]);
      setBlog(post);
      setRecentBlogs(allBlogs.filter((item) => item.slug !== slug).slice(0, 4));
    };
    void loadPage();
  }, [slug]);

  const text = useMemo(
    () => ({
      back: lang === "ar" ? "الرجوع إلى المدونة" : "Back to Blogs",
      notFound: lang === "ar" ? "المقالة غير موجودة." : "Blog not found.",
      label: lang === "ar" ? "رؤى قانونية" : "Legal Insights",
      published: lang === "ar" ? "تاريخ النشر" : "Published",
      recent: lang === "ar" ? "أحدث المقالات" : "Recent Posts",
      guidance: lang === "ar" ? "إرشادات قانونية" : "Legal Guidance",
      guidanceText:
        lang === "ar"
          ? "للحصول على إرشاد مخصص، تواصل مع فريقنا القانوني."
          : "For advice tailored to your circumstances, speak with our legal team.",
      contact: lang === "ar" ? "تواصل معنا" : "Contact us",
    }),
    [lang],
  );

  const bannerImage =
    lang === "ar"
      ? blog?.bannerImageAr || blog?.bannerImage || blog?.imageAr || blog?.image || ""
      : blog?.bannerImage || blog?.image || "";
  const title = lang === "ar" ? blog?.titleAr || blog?.title || "" : blog?.title || "";
  const shortDescription =
    lang === "ar" ? blog?.shortDescriptionAr || blog?.shortDescription || "" : blog?.shortDescription || "";
  const content = lang === "ar" ? blog?.contentAr || blog?.content || "" : blog?.content || "";

  return (
    <main className="min-h-screen bg-white" dir={isRTL ? "rtl" : "ltr"}>
      <Container className="pb-20 pt-28 md:pt-36">
        <Link
          href={`/${locale}/blogs`}
          className="inline-flex items-center gap-2 text-sm text-brand-accent transition-colors hover:text-brand-accent-hover"
        >
          <span className="text-base leading-none">{isRTL ? "→" : "←"}</span>
          {text.back}
        </Link>

        {!blog ? (
          <p className="mt-12 text-brand-ink-muted">{text.notFound}</p>
        ) : (
          <article
            className={`mt-10 grid gap-12 lg:grid-cols-[minmax(0,72fr)_minmax(220px,28fr)] lg:gap-16 ${
              isRTL ? "lg:text-right" : "lg:text-left"
            }`}
          >
            <div>
              <header className="border-b border-brand-border pb-8">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand-accent">
                  {text.label}
                  <span className="mx-2 text-brand-border">/</span>
                  <span className="text-brand-ink-muted">{blog.date}</span>
                </p>
                <h1 className="font-display text-3xl font-medium leading-tight text-brand-ink md:text-4xl lg:text-5xl">
                  {title}
                </h1>
                <FormattedText
                  text={shortDescription}
                  compact
                  className="mt-5 max-w-3xl text-base leading-relaxed text-brand-ink-muted"
                />
              </header>

              {bannerImage && (
                <div className="mt-10 w-full overflow-hidden bg-brand-paper">
                  <img
                    src={bannerImage}
                    alt={title}
                    className="block aspect-[16/10] w-full object-cover object-center md:aspect-[570/352]"
                    loading="eager"
                    decoding="async"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 72vw, 840px"
                  />
                </div>
              )}

              <div className="max-w-3xl py-10 md:py-12">
                <FormattedText
                  text={content}
                  className="blog-html-content max-w-none text-base leading-relaxed text-brand-ink"
                />
              </div>
            </div>

            <aside className="h-fit lg:mt-2">
              <div className="border border-brand-border bg-brand-paper">
                <div className="border-b border-brand-border bg-brand-dark px-6 py-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">{text.published}</p>
                  <p className="mt-2 text-sm font-medium text-white">{blog.date}</p>
                </div>

                <div className="px-6 py-7">
                  <div className="flex items-center gap-3">
                    <span className="h-px w-7 bg-brand-accent" aria-hidden="true" />
                    <h2 className="font-display text-xl font-medium text-brand-ink">{text.recent}</h2>
                  </div>
                  <div className="mt-5 divide-y divide-brand-border">
                    {recentBlogs.map((recentBlog, index) => (
                      <Link
                        key={recentBlog.id}
                        href={`/${locale}/blogs/${recentBlog.slug}`}
                        className={`group flex gap-3 py-4 ${isRTL ? "flex-row-reverse text-right" : "text-left"}`}
                      >
                        <span className="mt-0.5 text-xs font-semibold text-brand-accent/70">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="text-sm leading-relaxed text-brand-ink-muted transition-colors group-hover:text-brand-accent">
                          {lang === "ar" ? recentBlog.titleAr || recentBlog.title : recentBlog.title}
                        </span>
                      </Link>
                    ))}
                  </div>

                  <div className="my-7 h-px bg-brand-border" />
                  <h2 className="font-display text-lg font-medium text-brand-ink">{text.guidance}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-brand-ink-muted">{text.guidanceText}</p>
                  <div className="mt-5">
                    <Button href={`/${locale}/contact`} variant="primary">
                      {text.contact}
                    </Button>
                  </div>
                </div>
              </div>
            </aside>
          </article>
        )}
      </Container>
    </main>
  );
}
