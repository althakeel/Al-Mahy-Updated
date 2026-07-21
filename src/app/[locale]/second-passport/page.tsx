import { Locale } from "@/lib/translations";
import Link from "next/link";
import ServiceLandingLayout from "@/components/ServiceLandingLayout";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";

const countries = [
  {
    slug: "antigua-barbuda",
    name: "Antigua & Barbuda",
    enSummary: "Family-focused route with donation and real-estate options.",
    arSummary: "مسار مناسب للعائلات مع خيارات التبرع والعقار.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=500&fit=crop",
    ref: "https://advent-citizen.com/citizenship/antigua-barbuda/",
  },
  {
    slug: "st-kitts-nevis",
    name: "St. Kitts & Nevis",
    enSummary: "Long-established premium program with fast-track options.",
    arSummary: "برنامج راسخ ومميز مع خيارات مسار سريع.",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=500&fit=crop",
    ref: "https://advent-citizen.com/citizenship/st-kitts-nevis/",
  },
  {
    slug: "saint-lucia",
    name: "Saint Lucia",
    enSummary: "Flexible options including contribution, real estate, and bonds.",
    arSummary: "خيارات مرنة تشمل المساهمة والعقار والسندات.",
    image: "https://images.unsplash.com/photo-1483683804023-6ccdb62f86ef?w=800&h=500&fit=crop",
    ref: "https://advent-citizen.com/citizenship/saint-lucia/",
  },
  {
    slug: "dominica",
    name: "Dominica",
    enSummary: "Cost-efficient option with streamlined processing timelines.",
    arSummary: "خيار اقتصادي مع فترات معالجة سريعة نسبيًا.",
    image: "https://images.unsplash.com/photo-1473116763249-2faaef81ccda?w=800&h=500&fit=crop",
    ref: "https://advent-citizen.com/citizenship/dominica/",
  },
  {
    slug: "turkiye",
    name: "Türkiye",
    enSummary: "Popular route with real-estate based eligibility and strong regional access.",
    arSummary: "مسار شائع يعتمد على الاستثمار العقاري مع وصول إقليمي قوي.",
    image: "https://images.unsplash.com/photo-1527838832700-5059252407fa?w=800&h=500&fit=crop",
    ref: "https://advent-citizen.com/citizenship/turkiye/",
  },
];

type NewsItem = {
  title: string;
  image: string;
  url?: string;
};

async function fetchLatestNews(isArabic: boolean, fallbackItems: NewsItem[]): Promise<NewsItem[]> {
  const newsApiKey = process.env.NEWS_API_KEY;

  if (!newsApiKey) {
    return fallbackItems;
  }

  const query = isArabic
    ? "الجنسية عبر الاستثمار OR التأشيرة الذهبية OR هجرة الاستثمار"
    : "citizenship by investment OR golden visa OR investment migration";

  const apiUrl = `https://newsapi.org/v2/everything?q=${encodeURIComponent(query)}&language=${isArabic ? "ar" : "en"}&sortBy=publishedAt&pageSize=6`;

  try {
    const response = await fetch(apiUrl, {
      headers: {
        "X-Api-Key": newsApiKey,
      },
      next: { revalidate: 21600 },
    });

    if (!response.ok) {
      return fallbackItems;
    }

    const payload = await response.json() as {
      articles?: Array<{
        title?: string;
        urlToImage?: string;
        url?: string;
      }>;
    };

    const parsed = (payload.articles ?? [])
      .filter((article) => article.title && article.urlToImage)
      .slice(0, 6)
      .map((article) => ({
        title: article.title as string,
        image: article.urlToImage as string,
        url: article.url,
      }));

    return parsed.length ? parsed : fallbackItems;
  } catch {
    return fallbackItems;
  }
}


export default async function SecondPassportPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isValidLoc = locale === "en" || locale === "ar";
  const lang = isValidLoc ? (locale as Locale) : "en";
  const isArabic = lang === "ar";

  const quickSteps = isArabic
    ? ["اختر الدولة", "جهز المستندات", "أرسل الطلب"]
    : ["Choose country", "Prepare documents", "Submit application"];

  const highlights = isArabic
    ? [
        {
          title: "تنقل عالمي أفضل",
          desc: "البرامج المعروضة تمنحك فرص تنقل دولي أوسع حسب الدولة المختارة.",
        },
        {
          title: "خطة بديلة للمستقبل",
          desc: "الجواز الثاني يوفر خيارًا استراتيجيًا لحماية الأسرة والفرص المستقبلية.",
        },
        {
          title: "مسارات استثمار مختلفة",
          desc: "تشمل التبرع، العقار، وصيغ استثمار أخرى وفق متطلبات كل دولة.",
        },
        {
          title: "إدارة ملف كاملة",
          desc: "متابعة خطوة بخطوة من التقييم الأولي حتى استلام الجنسية.",
        },
      ]
    : [
        {
          title: "Stronger global mobility",
          desc: "The listed programs can provide broader travel access depending on the country.",
        },
        {
          title: "Future backup plan",
          desc: "A second passport can add a strategic layer of family and lifestyle security.",
        },
        {
          title: "Multiple investment routes",
          desc: "Options may include donations, real estate, and other approved pathways.",
        },
        {
          title: "End-to-end case handling",
          desc: "Guided support from first assessment to final citizenship approval.",
        },
      ];

  const faqItems = isArabic
    ? [
        {
          q: "كم تستغرق المعاملة عادة؟",
          a: "تعتمد المدة على الدولة المختارة والفحص الأمني واكتمال المستندات.",
        },
        {
          q: "هل أحتاج إلى السفر؟",
          a: "بعض البرامج لا تتطلب إقامة دائمة، وقد تختلف متطلبات الحضور حسب الدولة.",
        },
        {
          q: "هل يمكن إضافة الأسرة؟",
          a: "غالبًا نعم، وتختلف الفئات المؤهلة حسب شروط برنامج كل دولة.",
        },
        {
          q: "هل يمكنني الاحتفاظ بجنسيتي الحالية؟",
          a: "في كثير من البرامج نعم، لكن يجب دائمًا مراجعة قانون الجنسية في بلدك الأصلي.",
        },
        {
          q: "ما أهم المستندات المطلوبة؟",
          a: "عادةً تشمل جواز السفر، إثبات مصدر الأموال، السجل الجنائي، ومستندات الحالة العائلية.",
        },
        {
          q: "هل توجد مقابلة شخصية؟",
          a: "يختلف ذلك حسب الدولة والملف، وبعض البرامج قد تطلب مقابلة في مراحل محددة.",
        },
        {
          q: "هل الاستثمار قابل للاسترداد؟",
          a: "يعتمد على المسار: التبرعات غالبًا غير مستردة، بينما بعض المسارات العقارية قد تكون قابلة لإعادة البيع حسب الشروط.",
        },
        {
          q: "هل يمكنني إضافة طفل جديد بعد الحصول على الجنسية؟",
          a: "في العديد من البرامج يمكن إضافة أفراد مؤهلين لاحقًا وفق رسوم وإجراءات البرنامج.",
        },
        {
          q: "متى أحصل على الجواز؟",
          a: "بعد الموافقة النهائية واستكمال المتطلبات الحكومية، يتم إصدار وثائق الجنسية ثم الجواز.",
        },
        {
          q: "هل هناك ضرائب جديدة بعد الحصول على الجنسية؟",
          a: "الوضع الضريبي يعتمد على دولة الجنسية الجديدة وإقامتك الفعلية ووضعك الضريبي الدولي.",
        },
        {
          q: "كيف يتم تقييم الأهلية قبل البدء؟",
          a: "نقوم بمراجعة أولية للخلفية والميزانية والهدف لاختيار البرنامج الأنسب لك.",
        },
        {
          q: "هل البيانات سرية؟",
          a: "نعم، يتم التعامل مع الملف بسرية مهنية مع الالتزام بمتطلبات الامتثال الرسمية.",
        },
        {
          q: "هل يوجد حد أدنى للعمر؟",
          a: "عادةً يجب أن يكون مقدم الطلب الرئيسي بعمر 18 سنة أو أكثر وفق شروط البرنامج.",
        },
        {
          q: "هل يمكن تغيير البرنامج بعد بدء الإجراءات؟",
          a: "قد يكون ذلك ممكنًا في بعض الحالات المبكرة، لكنه يعتمد على مرحلة الملف والمتطلبات الحكومية.",
        },
        {
          q: "هل أحتاج إلى فتح حساب بنكي خارجي؟",
          a: "حسب مسار الاستثمار المختار، قد تتطلب بعض البرامج ترتيبات بنكية محددة.",
        },
        {
          q: "هل تشمل الخدمة مراجعة قانونية للمستندات؟",
          a: "نعم، تتم مراجعة المستندات قبل التقديم لتقليل الأخطاء وتسريع المعالجة.",
        },
        {
          q: "هل توجد رسوم حكومية إضافية؟",
          a: "نعم، غالبًا توجد رسوم تدقيق ومعالجة تختلف حسب الدولة وعدد أفراد الأسرة.",
        },
        {
          q: "هل يتم تحديثي بحالة الملف؟",
          a: "بالتأكيد، يتم إرسال تحديثات دورية في كل مرحلة من مراحل الطلب.",
        },
      ]
    : [
        {
          q: "How long does the process usually take?",
          a: "Timing depends on the selected country, due diligence, and document readiness.",
        },
        {
          q: "Do I need to travel?",
          a: "Some programs have no residency requirement, but attendance rules vary by jurisdiction.",
        },
        {
          q: "Can I include my family?",
          a: "Usually yes, with eligible dependents defined by each country program.",
        },
        {
          q: "Can I keep my current citizenship?",
          a: "In many programs, yes. You should also confirm dual-citizenship rules in your home country.",
        },
        {
          q: "What documents are commonly required?",
          a: "Typically passport copies, source-of-funds evidence, police clearance, and civil-status documents.",
        },
        {
          q: "Is an interview required?",
          a: "Requirements vary by country and profile. Some jurisdictions may request interviews.",
        },
        {
          q: "Is the investment refundable?",
          a: "It depends on the route: donations are usually non-refundable, while some real-estate routes may allow resale under rules.",
        },
        {
          q: "Can I add a newborn or dependents later?",
          a: "Many programs allow post-approval additions for eligible dependents, subject to fees and checks.",
        },
        {
          q: "When do I receive the passport?",
          a: "After final approval and completion of required steps, citizenship documents and passport issuance follow.",
        },
        {
          q: "Are there tax implications after citizenship?",
          a: "Tax outcomes depend on jurisdiction, residency status, and your wider international tax position.",
        },
        {
          q: "How do you assess eligibility first?",
          a: "We run a pre-assessment on profile, budget, timeline, and goals to recommend suitable programs.",
        },
        {
          q: "Is my application confidential?",
          a: "Yes. Files are handled with strict professional confidentiality and compliance standards.",
        },
        {
          q: "Is there a minimum age for the main applicant?",
          a: "Most programs require the principal applicant to be at least 18 years old.",
        },
        {
          q: "Can I switch programs after starting?",
          a: "In some early-stage cases, yes. It depends on file status and government process stage.",
        },
        {
          q: "Do I need an international bank account?",
          a: "Depending on the selected route, some programs may require specific banking arrangements.",
        },
        {
          q: "Do you provide legal document review?",
          a: "Yes. Documents are reviewed before submission to reduce errors and delays.",
        },
        {
          q: "Are there additional government fees?",
          a: "Yes. Due diligence and processing fees usually apply and vary by country and family size.",
        },
        {
          q: "Will I receive status updates during the process?",
          a: "Yes. You receive structured updates at each major milestone.",
        },
      ];

  const investBenefits = isArabic
    ? [
        {
          icon: "travel" as const,
          title: "سفر بدون تأشيرة",
          desc: "وصول أفضل لوجهات متعددة، وقد يشمل المملكة المتحدة، شنغن، وسنغافورة حسب البرنامج.",
        },
        {
          icon: "tax" as const,
          title: "مزايا ضريبية",
          desc: "هيكلة مالية مرنة مع فرص تحسين الوضع الضريبي وفق القوانين المعمول بها.",
        },
        {
          icon: "business" as const,
          title: "تنقل الأعمال",
          desc: "توسيع حضورك التجاري وفتح فرص في أسواق عالمية بشكل أسرع.",
        },
        {
          icon: "social" as const,
          title: "مزايا اجتماعية",
          desc: "خيارات تعليم ورعاية صحية أفضل للعائلة حسب الدولة المختارة.",
        },
      ]
    : [
        {
          icon: "travel" as const,
          title: "Visa Free Travel",
          desc: "Travel to 130+ countries visa-free, including UK, Schengen area, and Singapore depending on program.",
        },
        {
          icon: "tax" as const,
          title: "Tax Benefits",
          desc: "Flexible structuring with potential tax optimization pathways under applicable regulations.",
        },
        {
          icon: "business" as const,
          title: "Business Mobility",
          desc: "Expand your business footprint and access global markets with fewer barriers.",
        },
        {
          icon: "social" as const,
          title: "Social Benefits",
          desc: "Potential access to stronger healthcare and education options for the family.",
        },
      ];

  const fallbackNewsItems: NewsItem[] = isArabic
    ? [
        {
          title: "تصنيف جواز سانت كيتس ونيفيس",
          image: "https://images.unsplash.com/photo-1534996858221-380b92700493?w=900&h=600&fit=crop",
        },
        {
          title: "دول الدخول بدون تأشيرة لجواز دومينيكا",
          image: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=900&h=600&fit=crop",
        },
        {
          title: "برنامج الطالب الدولي في كندا",
          image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=900&h=600&fit=crop",
        },
        {
          title: "تحديثات برنامج الإقامة الدائمة في مالطا",
          image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=900&h=600&fit=crop",
        },
        {
          title: "جنسية الكاريبي والفيزا الذهبية الأوروبية",
          image: "https://images.unsplash.com/photo-1581553673739-c4906b5d0de8?w=900&h=600&fit=crop",
        },
        {
          title: "السندات الحكومية",
          image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=900&h=600&fit=crop",
        },
      ]
    : [
        {
          title: "St Kitts and Nevis Passport Rank",
          image: "https://images.unsplash.com/photo-1534996858221-380b92700493?w=900&h=600&fit=crop",
        },
        {
          title: "Dominica Passport Visa Free Countries",
          image: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=900&h=600&fit=crop",
        },
        {
          title: "Canada International Student Program",
          image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=900&h=600&fit=crop",
        },
        {
          title: "Changes in Malta Permanent Residency Program (MPRP)",
          image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=900&h=600&fit=crop",
        },
        {
          title: "Caribbean Citizenship and Europe Golden Visas",
          image: "https://images.unsplash.com/photo-1581553673739-c4906b5d0de8?w=900&h=600&fit=crop",
        },
        {
          title: "Government Bonds",
          image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=900&h=600&fit=crop",
        },
      ];

  const newsItems = await fetchLatestNews(isArabic, fallbackNewsItems);

  const heroTitle = isArabic
    ? "بوابتك إلى الجنسية الثانية"
    : "Your Gateway to Global Opportunities";
  const heroDescription = isArabic
    ? "اختر الدولة المناسبة لك، ثم نساعدك خطوة بخطوة حتى إصدار الجواز."
    : "Pick the country that fits you best, then we guide you step by step until passport issuance.";

  const capabilities = highlights.map((item) => ({
    title: item.title,
    description: item.desc,
  }));

  return (
    <ServiceLandingLayout
      locale={lang}
      title={heroTitle}
      description={heroDescription}
      imageSrc="https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?w=1800&h=900&fit=crop"
      imageAlt={
        isArabic
          ? "برامج الجنسية عبر الاستثمار"
          : "Second citizenship and residency advisory services"
      }
      introTitle={isArabic ? "لماذا هذا المسار؟" : "Why this route?"}
      introBody={heroDescription}
      capabilities={capabilities}
      capabilitiesTitle={
        isArabic ? "مزايا الجنسية الثانية" : "Benefits of second citizenship"
      }
    >
      <section className="bg-white py-16 md:py-24">
        <Container>
          <SectionHeader
            title={isArabic ? "الدول المتاحة" : "Available countries"}
            description={
              isArabic
                ? "اختر الدولة المناسبة لك واضغط على التفاصيل لمراجعة المسارات والمتطلبات الأساسية."
                : "Select a country and open details to review routes and key requirements."
            }
            className="mb-12"
          />
          <ul className="divide-y divide-brand-border border-y border-brand-border">
            {countries.map((country) => (
              <li key={country.slug}>
                <Link
                  href={`/${lang}/second-passport/${country.slug}`}
                  className="group flex flex-col gap-2 py-6 pe-6 transition-colors hover:bg-brand-paper/50 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <h3 className="font-display text-xl font-medium text-brand-ink transition-colors group-hover:text-brand-accent md:text-2xl">
                      {country.name}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-brand-ink-muted md:text-base">
                      {isArabic ? country.arSummary : country.enSummary}
                    </p>
                  </div>
                  <span className="text-sm font-medium text-brand-accent">
                    {isArabic ? "عرض التفاصيل" : "View details"}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-brand-ink-muted">
            {isArabic
              ? "*الأرقام والمزايا المعروضة إرشادية وقد تتغير حسب تحديثات البرامج الرسمية."
              : "*Displayed thresholds and benefits are indicative and can change based on official program updates."}
          </p>
        </Container>
      </section>

      <section className="border-y border-brand-border bg-brand-paper py-16 md:py-24">
        <Container>
          <SectionHeader
            eyebrow={isArabic ? "فوائد أساسية" : "Core benefits"}
            title={
              isArabic
                ? "لماذا تستثمر في جنسية ثانية؟"
                : "Why invest in a second citizenship?"
            }
            className="mb-12"
          />
          <ul className="grid gap-0 sm:grid-cols-2 lg:grid-cols-4">
            {investBenefits.map((item) => (
              <li
                key={item.title}
                className="border-t border-brand-border py-6 pe-6"
              >
                <h3 className="font-display text-xl font-medium text-brand-ink md:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-ink-muted md:text-base">
                  {item.desc}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-white py-16 md:py-24">
        <Container>
          <SectionHeader
            title={isArabic ? "الخطوات" : "Simple steps"}
            description={
              isArabic
                ? "3 خطوات واضحة للبدء بشكل صحيح"
                : "3 clear steps to get started the right way"
            }
            className="mb-12"
          />
          <ol className="grid gap-0 md:grid-cols-3">
            {quickSteps.map((step, index) => (
              <li
                key={step}
                className="border-t border-brand-border py-6 pe-6 md:border-e md:last:border-e-0"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-ink-muted">
                  {(index + 1).toString().padStart(2, "0")}
                </p>
                <p className="mt-2 font-display text-xl font-medium text-brand-ink md:text-2xl">
                  {step}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-y border-brand-border bg-brand-paper py-16 md:py-24">
        <Container>
          <SectionHeader
            title="FAQ"
            description={
              isArabic
                ? "إجابات سريعة على الأسئلة الأكثر شيوعًا حول برامج الجواز الثاني، من المدة إلى المتطلبات وخيارات الأسرة."
                : "Quick answers to the most common questions about second passport programs, from timeline and requirements to family inclusion."
            }
            className="mb-12"
          />
          <div className="divide-y divide-brand-border border-y border-brand-border">
            {faqItems.map((item) => (
              <details key={item.q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-brand-ink [&::-webkit-details-marker]:hidden">
                  <span>{item.q}</span>
                  <span className="text-brand-accent transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-brand-ink-muted md:text-base">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 md:py-24">
        <Container>
          <SectionHeader
            eyebrow={isArabic ? "المستجدات" : "Latest"}
            title={isArabic ? "الأخبار والتحديثات" : "News & updates"}
            description={
              isArabic
                ? "آخر أخبار وبرامج الجنسية والإقامة عبر الاستثمار في مكان واحد."
                : "Fresh updates about citizenship and residency by investment programs."
            }
            className="mb-12"
          />
          <ul className="divide-y divide-brand-border border-y border-brand-border">
            {newsItems.map((item) => (
              <li key={item.title} className="py-6 pe-6">
                <h3 className="font-display text-lg font-medium text-brand-ink md:text-xl">
                  {item.url ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-brand-accent"
                    >
                      {item.title}
                    </a>
                  ) : (
                    item.title
                  )}
                </h3>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </ServiceLandingLayout>
  );
}
