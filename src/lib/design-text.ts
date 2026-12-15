import { normalizeLocale, type RouteLocale } from "./seo";

/** Ratings shown on the site. Checked on Google/2GIS on 2026-12-15 - update when they change. */
export const ratings = {
  google: { value: "4.7", label: "Google" },
  twoGis: { value: "5.0", label: "2GIS" },
};

type DesignText = {
  booking: {
    title: string;
    checkIn: string;
    checkOut: string;
    guests: string;
    submit: string;
    hint: string;
    /** WhatsApp text; {in} {out} {guests} are replaced. */
    message: string;
    messageNoDates: string;
  };
  story: {
    eyebrow: string;
    title: string;
    text: string[];
    stats: Array<{ value: string; label: string }>;
  };
  floating: string;
  galleryClose: string;
};

const ru: DesignText = {
  booking: {
    title: "Проверить свободные номера",
    checkIn: "Заезд",
    checkOut: "Выезд",
    guests: "Гостей",
    submit: "Узнать в WhatsApp",
    hint: "Ответим за пару минут",
    message: "Здравствуйте! Хочу забронировать с {in} по {out}, гостей: {guests}. Есть свободные номера?",
    messageNoDates: "Здравствуйте! Хочу узнать свободные номера, гостей: {guests}.",
  },
  story: {
    eyebrow: "Как дома",
    title: "Небольшой гостевой дом на тихой улице Оша",
    text: [
      "Уют хаус - это не огромный отель, а дом, где вас встречают по-домашнему. Светлая гостиная, чистые комнаты, чай и кофе в любое время.",
      "Мы в центре города, но на спокойной улице Алиева - утром тихо, а до рынков, кафе и транспорта рукой подать.",
    ],
    stats: [
      { value: "800 сом", label: "место в номере" },
      { value: "12:00", label: "заезд и выезд" },
      { value: "★ 4.7", label: "оценка в Google" },
    ],
  },
  floating: "Забронировать",
  galleryClose: "Закрыть",
};

const ky: DesignText = {
  booking: {
    title: "Бош бөлмөлөрдү текшерүү",
    checkIn: "Кирүү",
    checkOut: "Чыгуу",
    guests: "Конок",
    submit: "WhatsAppтан билүү",
    hint: "Бир-эки мүнөттө жооп беребиз",
    message: "Саламатсызбы! {in} – {out} брондогум келет, {guests} киши. Бош бөлмө барбы?",
    messageNoDates: "Саламатсызбы! Бош бөлмөлөрдү билгим келет, {guests} киши.",
  },
  story: {
    eyebrow: "Үйдөгүдөй",
    title: "Оштун тынч көчөсүндөгү чакан конок үй",
    text: [
      "Уют хаус - чоң отель эмес, сизди үйдөгүдөй тосуп алган жай. Жарык конок бөлмө, таза бөлмөлөр, каалаган убакта чай жана кофе.",
      "Биз шаардын борборундабыз, бирок тынч Алиев көчөсүндө - эртең менен тынч, базар, кафе жана транспорт жакын.",
    ],
    stats: [
      { value: "800 сом", label: "бир орун" },
      { value: "12:00", label: "кирүү жана чыгуу" },
      { value: "★ 4.7", label: "Googleдагы баа" },
    ],
  },
  floating: "Брондоо",
  galleryClose: "Жабуу",
};

const en: DesignText = {
  booking: {
    title: "Check free rooms",
    checkIn: "Check-in",
    checkOut: "Check-out",
    guests: "Guests",
    submit: "Ask on WhatsApp",
    hint: "We reply within minutes",
    message: "Hello! I would like to book from {in} to {out}, guests: {guests}. Do you have free rooms?",
    messageNoDates: "Hello! I would like to check free rooms, guests: {guests}.",
  },
  story: {
    eyebrow: "Feels like home",
    title: "A small guest house on a quiet street in Osh",
    text: [
      "Uyut House is not a huge hotel but a home where you are welcomed like family. A bright lounge, clean rooms, tea and coffee at any time.",
      "We are in the city centre, yet on quiet Aliev Street - calm mornings, with markets, cafes and transport close by.",
    ],
    stats: [
      { value: "800 KGS", label: "per bed" },
      { value: "12:00", label: "check-in & check-out" },
      { value: "★ 4.7", label: "Google rating" },
    ],
  },
  floating: "Book",
  galleryClose: "Close",
};

const texts: Record<RouteLocale, DesignText> = { ru, ky, en };

export function getDesignText(locale?: string): DesignText {
  return texts[normalizeLocale(locale)];
}
