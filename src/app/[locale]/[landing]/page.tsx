import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import hall from "@/assets/images/holl.jpg";
import Footer from "@/components/Footer";
import Layout from "@/components/Layout";
import {
  absoluteUrl,
  getLocaleSeo,
  getPageContent,
  hotelInfo,
  languageAlternates,
  localizedPath,
  normalizeLocale,
  routeLocales,
  stringifyJsonLd,
} from "@/lib/seo";
import { getLanding, getLandings, landingSlugs } from "@/lib/landings";
import { getRooms, roomPath } from "@/lib/rooms";

type Params = { locale: string; landing: string };

export const dynamicParams = false;

export function generateStaticParams() {
  return routeLocales.flatMap((locale) => landingSlugs.map((landing) => ({ locale, landing })));
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  const locale = normalizeLocale(params.locale);
  const page = getLanding(locale, params.landing);
  if (!page) return {};
  const url = absoluteUrl(`${localizedPath(locale)}/${params.landing}`);
  return {
    title: { absolute: page.title },
    description: page.description,
    alternates: { canonical: url, languages: languageAlternates(`/${params.landing}`) },
    openGraph: {
      title: page.title,
      description: page.description,
      url,
      siteName: hotelInfo.latinName,
      type: "website",
      locale: getLocaleSeo(locale).ogLocale,
      images: [{ url: absoluteUrl(hall.src), alt: page.h1 }],
    },
  };
}

export default function LandingPage({ params }: { params: Params }) {
  const locale = normalizeLocale(params.locale);
  const page = getLanding(locale, params.landing);
  if (!page) notFound();

  const content = getPageContent(locale);
  const base = localizedPath(locale);
  const url = absoluteUrl(`${base}/${params.landing}`);
  const rooms = getRooms(locale);
  const others = getLandings(locale).filter((item) => item.slug !== params.landing);
  const currency = content.rooms.currencyLabel;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: page.title,
        description: page.description,
        about: { "@id": `${absoluteUrl("")}/#lodging` },
        inLanguage: getLocaleSeo(locale).htmlLang,
      },
      {
        "@type": "FAQPage",
        mainEntity: page.faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: content.structuredData.breadcrumbHome, item: absoluteUrl(base) },
          { "@type": "ListItem", position: 2, name: page.navLabel, item: url },
        ],
      },
    ],
  };

  return (
    <Layout locale={locale} path={`/${params.landing}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: stringifyJsonLd(jsonLd) }} />
      <main>
        <section className="px-5 pb-16 pt-8 md:px-8 md:pb-24 md:pt-12">
          <div className="mx-auto max-w-7xl">
            <nav className="mb-6 flex flex-wrap items-center gap-2 text-[13px] text-[#7a857e]" aria-label="breadcrumb">
              <Link href={base || "/"} className="hover:text-[#9b5e43]">{content.structuredData.breadcrumbHome}</Link>
              <span>/</span>
              <span className="text-[#17231f]">{page.navLabel}</span>
            </nav>
            <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
              <div>
                <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#9b5e43]">{page.eyebrow}</p>
                <h1 className="text-[38px] font-semibold leading-[1.04] tracking-[-0.035em] text-[#17231f] md:text-[60px]">{page.h1}</h1>
                <p className="mt-6 text-[17px] leading-8 text-[#3d4a44] md:text-[19px]">{page.lead}</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={hotelInfo.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-[#17352f] px-6 text-[15px] font-semibold text-white transition hover:bg-[#9b5e43]"
                  >
                    {page.cta}
                  </a>
                  <a
                    href={hotelInfo.primaryPhoneHref}
                    className="inline-flex min-h-[52px] items-center justify-center rounded-xl border border-[#17352f]/15 px-6 text-[15px] font-semibold text-[#17352f] transition hover:border-[#9b5e43] hover:text-[#9b5e43]"
                  >
                    {hotelInfo.phones[0]}
                  </a>
                </div>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-[#e9e1d5] shadow-[0_24px_70px_rgba(23,53,47,0.14)]">
                <Image src={hall} alt={page.h1} fill priority placeholder="blur" sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white px-5 py-16 md:px-8 md:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-10">
              {page.sections.map((section) => (
                <div key={section.heading}>
                  <h2 className="text-[28px] font-semibold leading-tight tracking-[-0.02em] text-[#17231f] md:text-[34px]">{section.heading}</h2>
                  <div className="mt-4 space-y-4 text-[17px] leading-8 text-[#3d4a44]">
                    {section.text.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="h-fit rounded-[24px] bg-[#f7f4ee] p-6 md:p-8 lg:sticky lg:top-6">
              <h2 className="text-[22px] font-semibold text-[#17231f]">{page.pricesHeading}</h2>
              <ul className="mt-5 divide-y divide-[#17352f]/10">
                {rooms.map((room) => (
                  <li key={room.slug}>
                    <Link href={`${base}${roomPath(room.slug)}`} className="flex items-center justify-between gap-4 py-4 transition hover:text-[#9b5e43]">
                      <span>
                        <span className="block font-semibold text-[#17231f]">{room.title}</span>
                        <span className="text-[13px] text-[#647069]">{room.placesText}</span>
                      </span>
                      <span className="text-right font-semibold text-[#9b5e43]">
                        {room.price} {currency}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="px-5 py-16 md:px-8 md:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
              {rooms.map((room) => (
                <Link
                  key={room.slug}
                  href={`${base}${roomPath(room.slug)}`}
                  className="group relative aspect-[4/3] overflow-hidden rounded-[22px] bg-[#e9e1d5]"
                >
                  <Image
                    src={room.image}
                    alt={`${room.title} ${content.rooms.imageAltSuffix}`}
                    fill
                    placeholder="blur"
                    sizes="(min-width: 768px) 25vw, 50vw"
                    className="object-cover transition duration-700 group-hover:scale-[1.06]"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-[#0f2a24]/70 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-4 right-4 text-[14px] font-semibold text-white">{room.title}</span>
                </Link>
              ))}
            </div>

            <div className="mt-14 max-w-4xl overflow-hidden rounded-[20px] border border-[#17352f]/10 bg-white">
              {page.faqs.map((item, index) => (
                <details key={item.question} className="group border-b border-[#17352f]/10 p-5 last:border-b-0 open:bg-[#f7f4ee]" open={index === 0}>
                  <summary className="cursor-pointer list-none text-[17px] font-semibold leading-7 text-[#17231f]">
                    <span className="flex items-center justify-between gap-4">
                      {item.question}
                      <span className="text-[22px] font-normal text-[#9b5e43] transition group-open:rotate-45">+</span>
                    </span>
                  </summary>
                  <p className="mt-3 text-[15px] leading-7 text-[#647069]">{item.answer}</p>
                </details>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              {others.map((item) => (
                <Link
                  key={item.slug}
                  href={`${base}/${item.slug}`}
                  className="inline-flex min-h-[44px] items-center rounded-full border border-[#17352f]/15 bg-white px-5 text-[14px] font-semibold text-[#17352f] transition hover:border-[#9b5e43] hover:text-[#9b5e43]"
                >
                  {item.landing.navLabel}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </Layout>
  );
}
