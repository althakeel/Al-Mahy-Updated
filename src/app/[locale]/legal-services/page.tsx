import { Locale } from "@/lib/translations";
import { getLegalAreas, getLegalServicesCopy } from "@/lib/legal-services-content";
import ServiceLandingLayout from "@/components/ServiceLandingLayout";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";

type NewsItem = {
  title: string;
  image: string;
  url?: string;
};

const defaultImage =
  "https://images.unsplash.com/photo-1505664194779-8beaceb93744?w=1200&h=700&fit=crop";

function getSafeImageUrl(imageUrl?: string): string {
  if (!imageUrl) return defaultImage;
  if (imageUrl.startsWith("https://images.unsplash.com/")) return imageUrl;
  return defaultImage;
}

async function fetchLatestLegalNews(
  isArabic: boolean,
  fallbackItems: NewsItem[]
): Promise<NewsItem[]> {
  const newsApiKey = process.env.NEWS_API_KEY;
  if (!newsApiKey) return fallbackItems;

  const query = isArabic
    ? "القانون الإماراتي OR التحكيم التجاري OR النزاعات التجارية"
    : "UAE legal news OR commercial arbitration OR corporate disputes";

  const apiUrl = `https://newsapi.org/v2/everything?q=${encodeURIComponent(query)}&language=${isArabic ? "ar" : "en"}&sortBy=publishedAt&pageSize=10`;

  try {
    const response = await fetch(apiUrl, {
      headers: { "X-Api-Key": newsApiKey },
      next: { revalidate: 21600 },
    });

    if (!response.ok) return fallbackItems;

    const payload = (await response.json()) as {
      articles?: Array<{ title?: string; urlToImage?: string; url?: string }>;
    };

    const parsed = (payload.articles ?? [])
      .filter((article) => article.title && article.urlToImage)
      .slice(0, 10)
      .map((article) => ({
        title: article.title as string,
        image: getSafeImageUrl(article.urlToImage),
        url: article.url,
      }));

    return parsed.length ? parsed : fallbackItems;
  } catch {
    return fallbackItems;
  }
}

export default async function LegalServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isValidLoc = locale === "en" || locale === "ar";
  const lang = isValidLoc ? (locale as Locale) : "en";
  const isArabic = lang === "ar";
  const copy = getLegalServicesCopy(lang);
  const legalAreas = getLegalAreas(lang);

  const fallbackNews: NewsItem[] = isArabic
    ? [
        {
          title:
            "تحديثات قانونية في الإمارات حول التحكيم التجاري وتسوية المنازعات",
          image:
            "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&h=700&fit=crop",
          url: "https://u.ae/ar-ae/information-and-services/justice-safety-and-the-law",
        },
        {
          title: "أحدث المستجدات التنظيمية في الحوكمة والامتثال للشركات",
          image:
            "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=1200&h=700&fit=crop",
          url: "https://u.ae/ar-ae/information-and-services/business",
        },
        {
          title: "تطورات في قضايا العمل والأسرة والعقود المدنية في دولة الإمارات",
          image:
            "https://images.unsplash.com/photo-1505664194779-8beaceb93744?w=1200&h=700&fit=crop",
          url: "https://u.ae/ar-ae/information-and-services/justice-safety-and-the-law",
        },
        {
          title: "تحديثات ضريبية وتنظيمية للشركات في الإمارات",
          image:
            "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&h=700&fit=crop",
          url: "https://u.ae/ar-ae/information-and-services/business/taxation",
        },
        {
          title: "قرارات قضائية جديدة وملاحظات قانونية مهمة للمنشآت",
          image:
            "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?w=1200&h=700&fit=crop",
          url: "https://u.ae/ar-ae/information-and-services/justice-safety-and-the-law",
        },
      ]
    : [
        {
          title:
            "UAE legal updates on commercial arbitration and dispute resolution",
          image:
            "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&h=700&fit=crop",
          url: "https://u.ae/en/information-and-services/justice-safety-and-the-law",
        },
        {
          title:
            "Recent regulatory developments in corporate compliance and governance",
          image:
            "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=1200&h=700&fit=crop",
          url: "https://u.ae/en/information-and-services/business",
        },
        {
          title: "Latest UAE insights on labor, family, and civil legal matters",
          image:
            "https://images.unsplash.com/photo-1505664194779-8beaceb93744?w=1200&h=700&fit=crop",
          url: "https://u.ae/en/information-and-services/justice-safety-and-the-law",
        },
        {
          title: "Tax and VAT compliance updates for UAE businesses",
          image:
            "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&h=700&fit=crop",
          url: "https://u.ae/en/information-and-services/business/taxation",
        },
        {
          title: "Recent UAE court decisions and practical legal guidance",
          image:
            "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?w=1200&h=700&fit=crop",
          url: "https://u.ae/en/information-and-services/justice-safety-and-the-law",
        },
      ];

  const legalNews = await fetchLatestLegalNews(isArabic, fallbackNews);

  const capabilities = legalAreas.map((area) => ({
    title: area.title,
    description: area.paragraphs.join(" "),
  }));

  return (
    <ServiceLandingLayout
      locale={lang}
      title={copy.title}
      description={`${copy.subtitle} ${copy.description}`}
      imageSrc={defaultImage}
      imageAlt={copy.badge}
      introTitle={copy.expertiseTitle}
      introBody={copy.description}
      capabilities={capabilities}
      capabilitiesTitle={
        isArabic ? "مجالات ممارستنا القانونية" : "Our legal practice areas"
      }
    >
      <section id="legal-news" className="bg-white py-16 md:py-24">
        <Container>
          <SectionHeader
            eyebrow={copy.autoUpdated}
            title={copy.newsTitle}
            description={copy.newsSub}
            className="mb-12"
          />
          <ul className="divide-y divide-brand-border border-y border-brand-border">
            {legalNews.map((news, index) => (
              <li key={`${news.title}-${index}`} className="py-6 pe-6">
                <h3 className="font-display text-lg font-medium text-brand-ink md:text-xl">
                  {news.url ? (
                    <a
                      href={news.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-brand-accent"
                    >
                      {news.title}
                    </a>
                  ) : (
                    news.title
                  )}
                </h3>
                {news.url ? (
                  <a
                    href={news.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-sm font-medium text-brand-accent hover:underline"
                  >
                    {copy.readMore}
                  </a>
                ) : null}
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </ServiceLandingLayout>
  );
}
