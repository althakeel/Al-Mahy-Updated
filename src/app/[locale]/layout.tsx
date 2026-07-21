import type { Metadata } from "next";
import "../globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SearchStructuredData from "@/components/SearchStructuredData";
import { isValidLocale } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Almahy Legal Service",
  description: "Professional accounting services",
};

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "ar" }];
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  const isValidLoc = isValidLocale(locale);
  const lang = isValidLoc ? (locale as "en" | "ar") : "en";
  const direction = lang === "ar" ? "rtl" : "ltr";

  return (
    <div lang={lang} dir={direction} className={lang === "ar" ? "locale-ar" : "locale-en"}>
      <SearchStructuredData locale={lang} />
      <Navbar locale={lang} />
      {children}
      <Footer locale={lang} />
    </div>
  );
}
