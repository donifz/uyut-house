import type { Metadata } from "next";
import { kyContent } from "./content-ky";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.NEXT_PUBLIC_SITE_DOMAIN ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "") ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "") ||
  "https://uyut-house-git-main-donifz.vercel.app"
).replace(/\/$/, "");

export const defaultLocale = "ru";
export const routeLocales = ["ru", "ky", "en"] as const;
export const visibleLocales = ["ru", "ky", "en"] as const;

export type RouteLocale = (typeof routeLocales)[number];

export const hotelInfo = {
  name: "Уют хаус хостел",
  latinName: "Uyut House Osh Hostel",
  shortName: "Уют хаус",
  address: "Ош, ул. Алиева 49",
  addressEn: "Osh, Aliev St. 49",
  streetAddress: "ул. Алиева 49",
  city: "Ош",
  cityEn: "Osh",
  country: "KG",
  phones: ["+996 553 00 29 92", "+996 772 10 05 06"],
  primaryPhoneHref: "tel:+996553002992",
  instagramUrl: "https://www.instagram.com/uyuthouse.osh/",
  whatsappUrl: "https://wa.me/996553002992",
  googleMapsUrl: "https://g.co/kgs/9HQ7HGA",
  bookingUrl: "https://www.booking.com/hotel/kg/uiut-khostel-osh.ru.html",
  twoGisUrl: "https://go.2gis.com/m7utj",
  googleReviewUrl: "https://g.page/r/CWQHgffxtZt0EAI/review",
  twoGisReviewsUrl:
    "https://2gis.kg/osh/firm/70000001061053448/tab/reviews",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Uyut%20House%20Osh%2C%20%D1%83%D0%BB.%20%D0%90%D0%BB%D0%B8%D0%B5%D0%B2%D0%B0%2049%2C%20%D0%9E%D1%88&z=16&output=embed",
  ostrovokUrl:
    "https://ostrovok.ru/hotel/kyrgyzstan/osh2/mid10479279/uyut_house_osh_hostel/",
  checkinTime: "12:00",
  checkoutTime: "12:00",
  minPrice: 800,
  currency: "KGS",
};

export const localeLabels: Record<(typeof visibleLocales)[number], string> = {
  ru: "RU",
  ky: "KG",
  en: "EN",
};

export const seoKeywords = [
  "гостиница Ош",
  "гостиницы в Оше",
  "хостел Ош",
  "хостел в Оше",
  "отель Ош",
  "номер в Оше",
  "комната посуточно Ош",
  "квартира посуточно Ош",
  "недорогая гостиница Ош",
  "жилье в Оше",
  "Uyut House Osh Hostel",
  "hotel Osh",
  "hostel Osh",
  "guest house Osh",
];

export const roomOffers = [
  {
    name: "Четырехместный номер",
    places: 4,
    roomPrice: 3200,
    personPrice: 800,
  },
  {
    name: "Двухместный номер",
    places: 2,
    roomPrice: 1600,
    personPrice: 800,
  },
  {
    name: "Трехместный номер",
    places: 3,
    roomPrice: 2400,
    personPrice: 800,
  },
  {
    name: "Комфортный номер",
    places: 2,
    roomPrice: 1600,
    personPrice: 1500,
  },
];

export type PageContent = {
  seoImageAlt: string;
  address: string;
  header: {
    logoAlt: string;
    heroAlt: string;
    navRooms: string;
    navBooking: string;
    navMap: string;
    call: string;
    eyebrow: string;
    title: string;
    description: string;
    roomsCta: string;
    facts: Array<{ label: string; value: string }>;
    phoneLead: string;
  };
  rooms: {
    eyebrow: string;
    title: string;
    description: string;
    roomLabel: string;
    placesLabel: string;
    perPersonLabel: string;
    currencyLabel: string;
    imageAltSuffix: string;
    bookingButton: string;
    bookingMessage: string;
    items: Array<{ title: string; placesText: string }>;
  };
  features: Array<{ title: string; text: string }>;
  localSeo: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    highlights: Array<{ title: string; text: string }>;
    faqs: Array<{ question: string; answer: string }>;
  };
  cooperation: {
    eyebrow: string;
    title: string;
    description: string;
    openLabel: string;
  };
  structuredData: {
    priceRange: string;
    amenities: string[];
    breadcrumbHome: string;
    breadcrumbRooms: string;
  };
};

const ruContent: PageContent = {
  seoImageAlt: "Уют хаус хостел в Оше - номера и бронирование",
  address: hotelInfo.address,
  header: {
    logoAlt: "Логотип Уют хаус хостел Ош",
    heroAlt: "Гостиная хостела и гостиницы Уют хаус в Оше",
    navRooms: "Номера",
    navBooking: "Бронирование",
    navMap: "Карта",
    call: "Позвонить",
    eyebrow: "Хостел и гостиница в Оше",
    title: "Уют хаус — номера и хостел в Оше",
    description:
      "Чистые комнаты от 800 сом, спокойная атмосфера и понятные условия для гостей, которым нужен ночлег, гостиница или альтернатива квартире посуточно.",
    roomsCta: "Смотреть номера",
    facts: [
      { label: "Заезд", value: hotelInfo.checkinTime },
      { label: "Отъезд", value: hotelInfo.checkoutTime },
      { label: "Стоимость", value: "место от 800 сом" },
      { label: "Адрес", value: hotelInfo.address },
    ],
    phoneLead: "Быстрое бронирование по телефону",
  },
  rooms: {
    eyebrow: "Номера",
    title: "Номера в Оше с понятной ценой",
    description:
      "Выберите хостел или комнату под свою поездку: от отдельного места до номера для семьи или небольшой компании.",
    roomLabel: "Номер",
    placesLabel: "Мест",
    perPersonLabel: "С человека",
    currencyLabel: "сом",
    imageAltSuffix: "в Уют хаус хостел Ош",
    bookingButton: "Забронировать",
    bookingMessage: "Здравствуйте, я хотел бы забронировать комнату №",
    items: [
      { title: "Четырехместный номер", placesText: "4 места" },
      { title: "Двухместный номер", placesText: "2 места" },
      { title: "Трехместный номер", placesText: "3 места" },
      { title: "Комфортный номер", placesText: "2 места" },
    ],
  },
  features: [
    {
      title: "Чистота",
      text: "Свежие комнаты и аккуратные общие зоны для спокойного отдыха.",
    },
    {
      title: "Тишина",
      text: "Домашняя атмосфера без перегруженного сервиса и лишнего шума.",
    },
    {
      title: "Удобство",
      text: "Центральная локация в Оше и простое бронирование по телефону.",
    },
  ],
  localSeo: {
    eyebrow: "Жилье в Оше",
    title: "Гостиница, хостел и комнаты посуточно в Оше",
    paragraphs: [
      `Уют хаус находится по адресу ${hotelInfo.address}. Это спокойный вариант для тех, кто ищет хостел в Оше, недорогую гостиницу, отдельный номер или комнату на короткий срок.`,
      `Если вместо квартиры посуточно в Оше нужен чистый номер с простой оплатой и быстрым бронированием, можно уточнить свободные места напрямую по телефону. Стоимость места начинается от ${hotelInfo.minPrice} сом.`,
    ],
    highlights: [
      {
        title: "Гостям города",
        text: "Удобный вариант для туристов и гостей Оша: отдельные номера, понятная цена и быстрый контакт для бронирования.",
      },
      {
        title: "Командировкам",
        text: "Спокойная остановка на ночь или несколько дней рядом с городскими маршрутами и сервисами бронирования.",
      },
      {
        title: "Семьям и компаниям",
        text: "Двухместные, трехместные и четырехместные комнаты подходят тем, кто ищет жилье в Оше без переплаты за большую квартиру.",
      },
    ],
    faqs: [
      {
        question: "Можно ли забронировать хостел в Оше напрямую?",
        answer:
          "Да, номер в Уют хаус можно уточнить и забронировать по телефону: +996 553 00 29 92 или +996 772 10 05 06.",
      },
      {
        question: "Есть ли недорогие номера в Оше от 800 сом?",
        answer:
          "Да, стоимость места начинается от 800 сом. Итоговая цена зависит от выбранного номера и количества гостей.",
      },
      {
        question: "Подойдет ли Уют хаус вместо квартиры посуточно в Оше?",
        answer:
          "Если вам нужен чистый ночлег, отдельная комната или место на короткий срок, Уют хаус может быть удобной альтернативой квартире посуточно.",
      },
      {
        question: "Где находится Уют хаус в Оше?",
        answer:
          "Хостел находится по адресу: Ош, ул. Алиева 49. Маршрут можно открыть через Google Maps или 2GIS.",
      },
    ],
  },
  cooperation: {
    eyebrow: "Бронирование",
    title: "Свяжитесь напрямую или выберите площадку",
    description:
      "Актуальную свободную комнату удобнее всего уточнить по телефону. Также нас можно найти в Instagram, Google Maps, 2GIS и сервисах бронирования.",
    openLabel: "Открыть",
  },
  structuredData: {
    priceRange: "от 800 сом",
    amenities: [
      "Бронирование по телефону",
      "Номера для семей и небольших компаний",
      "Размещение от 800 сом",
    ],
    breadcrumbHome: "Главная",
    breadcrumbRooms: "Хостел в Оше",
  },
};

const enContent: PageContent = {
  seoImageAlt: "Uyut House Osh Hostel - rooms and direct booking",
  address: hotelInfo.addressEn,
  header: {
    logoAlt: "Uyut House Osh Hostel logo",
    heroAlt: "Lounge at Uyut House hostel and hotel in Osh",
    navRooms: "Rooms",
    navBooking: "Booking",
    navMap: "Map",
    call: "Call",
    eyebrow: "Hostel and hotel in Osh",
    title: "Uyut House — rooms and hostel in Osh",
    description:
      "Clean rooms from 800 KGS, a calm atmosphere and simple booking for guests who need a hostel, hotel room or short-stay accommodation in Osh.",
    roomsCta: "View rooms",
    facts: [
      { label: "Check-in", value: hotelInfo.checkinTime },
      { label: "Check-out", value: hotelInfo.checkoutTime },
      { label: "Price", value: "bed from 800 KGS" },
      { label: "Address", value: hotelInfo.addressEn },
    ],
    phoneLead: "Fast booking by phone",
  },
  rooms: {
    eyebrow: "Rooms",
    title: "Affordable rooms in Osh",
    description:
      "Choose a room for your trip: a single bed, a private room, or a comfortable option for a family or small group.",
    roomLabel: "Room",
    placesLabel: "Beds",
    perPersonLabel: "Per person",
    currencyLabel: "KGS",
    imageAltSuffix: "at Uyut House Osh Hostel",
    bookingButton: "Book on WhatsApp",
    bookingMessage: "Hello, I would like to book room No. ",
    items: [
      { title: "Quadruple room", placesText: "4 beds" },
      { title: "Double room", placesText: "2 beds" },
      { title: "Triple room", placesText: "3 beds" },
      { title: "Comfort room", placesText: "2 beds" },
    ],
  },
  features: [
    {
      title: "Clean",
      text: "Fresh rooms and tidy shared areas for a quiet stay in Osh.",
    },
    {
      title: "Calm",
      text: "A home-like atmosphere without unnecessary noise or complicated service.",
    },
    {
      title: "Convenient",
      text: "A central Osh location with simple booking directly by phone.",
    },
  ],
  localSeo: {
    eyebrow: "Accommodation in Osh",
    title: "Hostel, hotel rooms and short-stay rooms in Osh",
    paragraphs: [
      `Uyut House is located at ${hotelInfo.addressEn}. It is a practical choice for travelers looking for a hostel in Osh, an affordable hotel room, a private room or a short-stay place to sleep.`,
      `If you need a clean room instead of an apartment rental in Osh, you can check availability directly by phone. Bed prices start from ${hotelInfo.minPrice} KGS.`,
    ],
    highlights: [
      {
        title: "City guests",
        text: "A convenient option for tourists and guests of Osh: private rooms, clear prices and quick booking contact.",
      },
      {
        title: "Business trips",
        text: "A calm place to stay for one night or several days, close to city routes and booking platforms.",
      },
      {
        title: "Families and groups",
        text: "Double, triple and quadruple rooms are useful when you need accommodation in Osh without paying for a full apartment.",
      },
    ],
    faqs: [
      {
        question: "Can I book a hostel in Osh directly?",
        answer:
          "Yes. You can check room availability and book Uyut House by phone: +996 553 00 29 92 or +996 772 10 05 06.",
      },
      {
        question: "Are there affordable rooms in Osh from 800 KGS?",
        answer:
          "Yes. Bed prices start from 800 KGS. The final price depends on the selected room and the number of guests.",
      },
      {
        question: "Is Uyut House an alternative to a short-stay apartment in Osh?",
        answer:
          "Yes. If you need a clean place to sleep, a private room or short-term accommodation, Uyut House can be a convenient alternative.",
      },
      {
        question: "Where is Uyut House located in Osh?",
        answer:
          "Uyut House is located at Osh, Aliev St. 49. You can open the route on Google Maps or 2GIS.",
      },
    ],
  },
  cooperation: {
    eyebrow: "Booking",
    title: "Contact us directly or choose a platform",
    description:
      "The fastest way to check an available room is by phone. You can also find us on Instagram, Google Maps, 2GIS and booking platforms.",
    openLabel: "Open",
  },
  structuredData: {
    priceRange: "from 800 KGS",
    amenities: [
      "Booking by phone",
      "Rooms for families and small groups",
      "Accommodation from 800 KGS",
    ],
    breadcrumbHome: "Home",
    breadcrumbRooms: "Hostel in Osh",
  },
};

export const pageContent: Record<RouteLocale, PageContent> = {
  ru: ruContent,
  ky: kyContent,
  en: enContent,
};

const localeSeo: Record<
  RouteLocale,
  {
    htmlLang: string;
    ogLocale: string;
    title: string;
    description: string;
  }
> = {
  ru: {
    htmlLang: "ru-KG",
    ogLocale: "ru_KG",
    title: "Гостиница и хостел в Оше - Уют хаус, комнаты посуточно от 800 сом",
    description:
      "Недорогая гостиница и хостел в центре Оша: комнаты посуточно от 800 сом, номера на 2-4 человека, кухня и Wi-Fi. Уют хаус, ул. Алиева 49. Бронь в WhatsApp.",
  },
  ky: {
    htmlLang: "ky-KG",
    ogLocale: "ky_KG",
    title: "Оштогу мейманкана жана хостел - Уют хаус, суткалык бөлмөлөр 800 сомдон",
    description:
      "Уют хаус Ошто: хостел, арзан мейманкана жана суткалык бөлмөлөр, Алиев көч. 49. Үй-бүлө, иш сапары жана туристтер үчүн бөлмөлөр, WhatsApp аркылуу брондоо.",
  },
  en: {
    htmlLang: "en",
    ogLocale: "en_US",
    title: "Uyut House Osh | Hostel, hotel rooms and guest house in Osh",
    description:
      "Uyut House Osh Hostel offers affordable rooms in Osh, Kyrgyzstan, from 800 KGS. Direct booking by phone, Google Maps, Booking and Ostrovok links.",
  },
};

export function normalizeLocale(locale?: string): RouteLocale {
  return routeLocales.includes(locale as RouteLocale)
    ? (locale as RouteLocale)
    : defaultLocale;
}

export function getLocaleSeo(locale?: string) {
  return localeSeo[normalizeLocale(locale)];
}

export function getPageContent(locale?: string) {
  return pageContent[normalizeLocale(locale)];
}

export function absoluteUrl(path = "") {
  if (!path) {
    return SITE_URL;
  }

  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function localizedPath(locale?: string) {
  const normalizedLocale = normalizeLocale(locale);

  return normalizedLocale === defaultLocale ? "" : `/${normalizedLocale}`;
}

export function getSeoMetadata(locale?: string): Metadata {
  const normalizedLocale = normalizeLocale(locale);
  const seo = getLocaleSeo(normalizedLocale);
  const content = getPageContent(normalizedLocale);
  const canonical = absoluteUrl(localizedPath(normalizedLocale));
  const ogImage = absoluteUrl("/og-uyut-house.jpg");

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: seo.title,
      template: `%s | ${hotelInfo.shortName} Ош`,
    },
    description: seo.description,
    applicationName: hotelInfo.latinName,
    authors: [{ name: hotelInfo.name, url: SITE_URL }],
    creator: hotelInfo.name,
    publisher: hotelInfo.name,
    category: "travel",
    keywords: seoKeywords,
    alternates: {
      canonical,
      languages: languageAlternates(),
    },
    icons: {
      icon: "/static/favicons/favicon.ico",
      shortcut: "/static/favicons/favicon.ico",
    },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: canonical,
      siteName: hotelInfo.latinName,
      type: "website",
      locale: seo.ogLocale,
      alternateLocale: ["ru_KG", "ky_KG", "en_US"].filter(
        (item) => item !== seo.ogLocale,
      ),
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: content.seoImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    verification: {
      google: "M0w3Yyft_ONe2sw-GrSkFiYt1TrfyM9Pte5G1sUY5xE",
    },
    formatDetection: {
      address: false,
      email: false,
      telephone: false,
    },
    other: {
      "geo.region": hotelInfo.country,
      "geo.placename": "Osh, Kyrgyzstan",
      "business:contact_data:locality": hotelInfo.city,
      "business:contact_data:country_name": "Kyrgyzstan",
      "business:contact_data:phone_number": hotelInfo.phones[0],
    },
  };
}

export function getStructuredData(locale?: string) {
  const normalizedLocale = normalizeLocale(locale);
  const seo = getLocaleSeo(normalizedLocale);
  const content = getPageContent(normalizedLocale);
  const pageUrl = absoluteUrl(localizedPath(normalizedLocale));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: hotelInfo.latinName,
        alternateName: hotelInfo.name,
        url: SITE_URL,
        inLanguage: seo.htmlLang,
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: seo.title,
        description: seo.description,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#lodging` },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: absoluteUrl("/og-uyut-house.jpg"),
        },
        inLanguage: seo.htmlLang,
      },
      {
        "@type": ["Hostel", "Hotel", "LodgingBusiness"],
        "@id": `${SITE_URL}/#lodging`,
        name: hotelInfo.name,
        alternateName: [hotelInfo.latinName, "Uyut House Hostel"],
        url: pageUrl,
        logo: absoluteUrl("/static/favicons/favicon.ico"),
        image: absoluteUrl("/og-uyut-house.jpg"),
        description: seo.description,
        telephone: hotelInfo.phones,
        priceRange: content.structuredData.priceRange,
        currenciesAccepted: hotelInfo.currency,
        checkinTime: hotelInfo.checkinTime,
        checkoutTime: hotelInfo.checkoutTime,
        address: {
          "@type": "PostalAddress",
          streetAddress:
            normalizedLocale === "en" ? "Aliev St. 49" : hotelInfo.streetAddress,
          addressLocality:
            normalizedLocale === "en" ? hotelInfo.cityEn : hotelInfo.city,
          addressCountry: hotelInfo.country,
        },
        hasMap: hotelInfo.googleMapsUrl,
        sameAs: [
          hotelInfo.instagramUrl,
          hotelInfo.whatsappUrl,
          hotelInfo.googleMapsUrl,
          hotelInfo.bookingUrl,
          hotelInfo.twoGisUrl,
          hotelInfo.ostrovokUrl,
        ],
        amenityFeature: content.structuredData.amenities.map((name) => ({
          "@type": "LocationFeatureSpecification",
          name,
          value: true,
        })),
        makesOffer: roomOffers.map((room, index) => ({
          "@type": "Offer",
          name: content.rooms.items[index]?.title ?? room.name,
          price: room.personPrice,
          priceCurrency: hotelInfo.currency,
          url: `${pageUrl}#rooms`,
          itemOffered: {
            "@type": "Accommodation",
            name: content.rooms.items[index]?.title ?? room.name,
            occupancy: {
              "@type": "QuantitativeValue",
              value: room.places,
            },
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: content.structuredData.breadcrumbHome,
            item: pageUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: content.structuredData.breadcrumbRooms,
            item: `${pageUrl}#rooms`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: content.localSeo.faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };
}

/** hreflang map for a page; `path` is the part after the locale prefix, e.g. "/rooms/double-room". */
export function languageAlternates(path = ""): Record<string, string> {
  return {
    "ru-KG": absoluteUrl(`${localizedPath("ru")}${path}`),
    "ky-KG": absoluteUrl(`/ky${path}`),
    en: absoluteUrl(`/en${path}`),
    "x-default": absoluteUrl(`${localizedPath("ru")}${path}`),
  };
}

export function stringifyJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
