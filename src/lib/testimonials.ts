import { normalizeLocale, type RouteLocale } from "./seo";

/**
 * Real guest reviews copied from the hotel's Google Business Profile on 2026-12-15.
 * Quotes are kept in the guest's own words (shortened at a sentence end); `translation`
 * is our translation for readers of other languages. Names are shortened for privacy.
 */
type Quote = {
  name: string;
  date: string;
  lang: RouteLocale | "es";
  text: string;
  translation: Partial<Record<RouteLocale, string>>;
};

export const testimonials: Quote[] = [
  {
    name: "Bronté A.",
    date: "2025",
    lang: "en",
    text: "Kind hosts, clean, spacious rooms, great value for money and safe quiet. 5 mins walk to Globus supermarket and multiple restaurants. Would stay again.",
    translation: {
      ru: "Добрые хозяева, чисто, просторные номера, отличное соотношение цены и качества, безопасно и тихо. 5 минут пешком до «Глобуса» и ресторанов. Остановилась бы снова.",
      ky: "Боорукер ээлери, таза, кенен бөлмөлөр, баасы сапатына жараша, коопсуз жана тынч. «Глобуска» жана ресторандарга 5 мүнөт жөө. Дагы келмекмин.",
    },
  },
  {
    name: "Александр Д.",
    date: "2025",
    lang: "ru",
    text: "Очень уютный хостел с приятной домашней атмосферой. Здесь чисто, комфортно и есть всё необходимое для проживания.",
    translation: {
      ky: "Үйдөгүдөй жагымдуу маанайы бар абдан ыңгайлуу хостел. Таза, жайлуу жана жашоо үчүн баары бар.",
      en: "A very cosy hostel with a pleasant homely atmosphere. Clean, comfortable, with everything you need for your stay.",
    },
  },
  {
    name: "Elisa M.",
    date: "2025",
    lang: "es",
    text: "¡Una casa magnífica! La dueña es muy amable, las habitaciones son cómodas y limpias. Las camas son muy confortables y pudimos descansar tranquilos. Sin duda lo recomendamos!",
    translation: {
      ru: "Прекрасный дом! Хозяйка очень любезная, номера удобные и чистые. Кровати очень удобные, мы спокойно отдохнули. Однозначно рекомендуем!",
      ky: "Сонун үй! Ээси абдан боорукер, бөлмөлөр ыңгайлуу жана таза. Керебеттер абдан жайлуу, тынч эс алдык. Сөзсүз сунуштайбыз!",
      en: "A wonderful house! The owner is very kind, the rooms are comfortable and clean. The beds are very comfy and we rested well. We definitely recommend it!",
    },
  },
  {
    name: "Жылдыз Д.",
    date: "2025",
    lang: "ru",
    text: "Отличный хостел. Приемлемая цена. Замечательное расположение возле фрунзенского рынка.",
    translation: {
      ky: "Сонун хостел. Баасы ылайыктуу. Фрунзе базарынын жанында, жайгашкан жери абдан жакшы.",
      en: "Excellent hostel. Reasonable price. Great location near the Frunze market.",
    },
  },
  {
    name: "Sebastian F.",
    date: "2025",
    lang: "en",
    text: "Nice little Hotel with everything I needed. The bed was comfortable the price was fair and they have a yard or garden to sit outside and park your bike safe. Everything was clean.",
    translation: {
      ru: "Приятная небольшая гостиница, где есть всё нужное. Удобная кровать, честная цена, есть двор, где можно посидеть и безопасно оставить велосипед. Всё было чисто.",
      ky: "Керектүүнүн баары бар жагымдуу чакан мейманкана. Керебет ыңгайлуу, баасы адилет, отуруп эс ала турган жана велосипедди коопсуз калтыра турган короо бар. Баары таза болчу.",
    },
  },
  {
    name: "Жамгыр С.",
    date: "2024",
    lang: "ru",
    text: "Хороший чистый уютный отель.",
    translation: {
      ky: "Жакшы, таза, ыңгайлуу мейманкана.",
      en: "A good, clean, cosy hotel.",
    },
  },
];

const labels: Record<RouteLocale, { translation: string; via: string; reviewsCount: string; ratingsCount: string; all: string; leave: string }> = {
  ru: { translation: "Перевод", via: "Отзыв в Google", reviewsCount: "23 отзыва", ratingsCount: "57 оценок", all: "Все отзывы в Google", leave: "Оставить отзыв" },
  ky: { translation: "Котормосу", via: "Googleдагы пикир", reviewsCount: "23 пикир", ratingsCount: "57 баа", all: "Googleдагы бардык пикирлер", leave: "Пикир калтыруу" },
  en: { translation: "Translation", via: "Google review", reviewsCount: "23 reviews", ratingsCount: "57 ratings", all: "All reviews on Google", leave: "Leave a review" },
};

export function getTestimonialLabels(locale?: string) {
  return labels[normalizeLocale(locale)];
}
