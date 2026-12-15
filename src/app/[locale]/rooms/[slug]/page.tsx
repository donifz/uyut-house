import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import Layout from "@/components/Layout";
import { roomWhatsappUrl } from "@/components/Rooms/Room";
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
import { findRoom, getRooms, roomPath, roomSlugs } from "@/lib/rooms";
import { getSiteText, type RoomSlug } from "@/lib/site-text";

type Params = { locale: string; slug: string };

export function generateStaticParams() {
  return routeLocales.flatMap((locale) => roomSlugs.map((slug) => ({ locale, slug })));
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  const locale = normalizeLocale(params.locale);
  const room = findRoom(locale, params.slug);
  if (!room) return {};
  const text = getSiteText(locale).roomPage.descriptions[room.slug];
  const url = absoluteUrl(`${localizedPath(locale)}${roomPath(room.slug)}`);
  const image = absoluteUrl(room.image.src);

  return {
    title: text.title,
    description: text.description,
    alternates: { canonical: url, languages: languageAlternates(roomPath(room.slug)) },
    openGraph: {
      title: text.title,
      description: text.description,
      url,
      siteName: hotelInfo.latinName,
      type: "website",
      locale: getLocaleSeo(locale).ogLocale,
      images: [{ url: image, alt: room.title }],
    },
  };
}

export default function RoomPage({ params }: { params: Params }) {
  const locale = normalizeLocale(params.locale);
  const room = findRoom(locale, params.slug);
  if (!room) notFound();

  const content = getPageContent(locale);
  const site = getSiteText(locale);
  const text = site.roomPage.descriptions[room.slug as RoomSlug];
  const base = localizedPath(locale);
  const url = absoluteUrl(`${base}${roomPath(room.slug)}`);
  const whatsapp = roomWhatsappUrl(locale, room);
  const others = getRooms(locale).filter((item) => item.slug !== room.slug);
  const showPrice = room.slug !== "comfort-room";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HotelRoom",
        "@id": `${url}#room`,
        name: room.title,
        description: text.description,
        url,
        image: absoluteUrl(room.image.src),
        occupancy: { "@type": "QuantitativeValue", maxValue: room.places },
        containedInPlace: { "@id": `${absoluteUrl("")}/#lodging` },
        ...(showPrice
          ? {
              offers: {
                "@type": "Offer",
                price: room.price,
                priceCurrency: hotelInfo.currency,
                url,
              },
            }
          : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: content.structuredData.breadcrumbHome, item: absoluteUrl(base) },
          { "@type": "ListItem", position: 2, name: content.header.navRooms, item: `${absoluteUrl(base)}/#rooms` },
          { "@type": "ListItem", position: 3, name: room.title, item: url },
        ],
      },
    ],
  };

  return (
    <Layout locale={locale} path={roomPath(room.slug)} whatsappHref={whatsapp}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: stringifyJsonLd(jsonLd) }} />
      <main className="px-5 pb-20 pt-8 md:px-8 md:pb-28 md:pt-12">
        <div className="mx-auto max-w-7xl">
          <nav className="mb-6 flex flex-wrap items-center gap-2 text-[13px] text-[#7a857e]" aria-label="breadcrumb">
            <Link href={base || "/"} className="hover:text-[#9b5e43]">{content.structuredData.breadcrumbHome}</Link>
            <span>/</span>
            <Link href={`${base}/#rooms`} className="hover:text-[#9b5e43]">{content.header.navRooms}</Link>
            <span>/</span>
            <span className="text-[#17231f]">{room.title}</span>
          </nav>

          <div className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-start">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-[#e9e1d5] shadow-[0_24px_70px_rgba(23,53,47,0.14)]">
              <Image
                src={room.image}
                alt={`${room.title} ${content.rooms.imageAltSuffix}`}
                fill
                priority
                placeholder="blur"
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-cover"
              />
              <span className="absolute left-4 top-4 rounded-full bg-white/90 px-4 py-2 text-[13px] font-semibold text-[#17352f] backdrop-blur">
                {room.placesText}
              </span>
            </div>

            <div className="rounded-[28px] bg-white p-7 shadow-[0_18px_48px_rgba(23,53,47,0.07)] md:p-9 lg:sticky lg:top-6">
              <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#9b5e43]">{site.roomPage.eyebrow}</p>
              <h1 className="text-[34px] font-semibold leading-[1.08] tracking-[-0.03em] text-[#17231f] md:text-[44px]">{room.title}</h1>

              {showPrice && (
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-[#f7f4ee] p-4">
                    <p className="text-[26px] font-semibold text-[#9b5e43]">{room.price} <span className="text-[14px] font-medium">{content.rooms.currencyLabel}</span></p>
                    <p className="mt-1 text-[13px] text-[#647069]">{site.roomPage.priceLabel}</p>
                  </div>
                  <div className="rounded-2xl bg-[#f7f4ee] p-4">
                    <p className="text-[26px] font-semibold text-[#17231f]">{room.person} <span className="text-[14px] font-medium">{content.rooms.currencyLabel}</span></p>
                    <p className="mt-1 text-[13px] text-[#647069]">{site.roomPage.perPersonLabel}</p>
                  </div>
                </div>
              )}

              <ul className="mt-6 space-y-2 text-[15px] text-[#3d4a44]">
                <li>• {room.places} {site.roomPage.placesLabel}</li>
                <li>• {site.roomPage.checkInOut}</li>
                <li>• {content.address}</li>
              </ul>

              <div className="mt-7 grid gap-3">
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-[#17352f] px-5 text-[15px] font-semibold text-white transition hover:bg-[#9b5e43]"
                >
                  {site.roomPage.book}
                </a>
                <a
                  href={hotelInfo.primaryPhoneHref}
                  className="inline-flex min-h-[52px] items-center justify-center rounded-xl border border-[#17352f]/15 px-5 text-[15px] font-semibold text-[#17352f] transition hover:border-[#9b5e43] hover:text-[#9b5e43]"
                >
                  {site.ui.call} {hotelInfo.phones[0]}
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 max-w-3xl space-y-5 text-[17px] leading-8 text-[#3d4a44]">
            {text.text.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <section className="mt-16">
            <h2 className="text-[28px] font-semibold tracking-[-0.02em] text-[#17231f] md:text-[36px]">{site.roomPage.otherRooms}</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {others.map((item) => (
                <Link
                  key={item.slug}
                  href={`${base}${roomPath(item.slug)}`}
                  className="group overflow-hidden rounded-[22px] border border-[#17352f]/10 bg-white transition hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(23,53,47,0.1)]"
                >
                  <span className="relative block aspect-[4/3] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={`${item.title} ${content.rooms.imageAltSuffix}`}
                      fill
                      placeholder="blur"
                      sizes="(min-width: 640px) 33vw, 100vw"
                      className="object-cover transition duration-700 group-hover:scale-[1.05]"
                    />
                  </span>
                  <span className="flex items-center justify-between gap-3 p-4">
                    <span className="font-semibold text-[#17231f]">{item.title}</span>
                    <span className="text-[14px] font-semibold text-[#9b5e43]">{item.price} {content.rooms.currencyLabel}</span>
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer locale={locale} />
    </Layout>
  );
}
