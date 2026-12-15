import { normalizeLocale, type RouteLocale } from "./seo";

export type AmenityIcon = "wifi" | "kitchen" | "tea" | "laundry" | "shower" | "quiet";

type SiteText = {
  ui: {
    review: string;
    more: string;
    allRooms: string;
    perNight: string;
    whatsapp: string;
    call: string;
  };
  gallery: { eyebrow: string; title: string; description: string; hall: string };
  amenities: {
    eyebrow: string;
    title: string;
    items: Array<{ icon: AmenityIcon; title: string; text: string }>;
  };
  location: {
    eyebrow: string;
    title: string;
    text: string;
    googleMaps: string;
    twoGis: string;
    mapTitle: string;
  };
  reviews: { eyebrow: string; title: string; text: string; google: string; twoGis: string };
  roomPage: {
    eyebrow: string;
    priceLabel: string;
    perPersonLabel: string;
    placesLabel: string;
    checkInOut: string;
    book: string;
    otherRooms: string;
    descriptions: Record<RoomSlug, { title: string; description: string; text: string[] }>;
  };
};

export type RoomSlug = "quadruple-room" | "double-room" | "triple-room" | "comfort-room";

const ru: SiteText = {
  ui: {
    review: "Оставить отзыв",
    more: "Подробнее",
    allRooms: "Все номера",
    perNight: "за номер / сутки",
    whatsapp: "WhatsApp",
    call: "Позвонить",
  },
  gallery: {
    eyebrow: "Фото",
    title: "Как у нас внутри",
    description: "Светлые комнаты, чистое бельё и спокойная гостиная - всё как на фото.",
    hall: "Гостиная Уют хаус в Оше",
  },
  amenities: {
    eyebrow: "Удобства",
    title: "Всё, что нужно в поездке",
    items: [
      { icon: "wifi", title: "Wi-Fi", text: "Бесплатный интернет для гостей." },
      { icon: "kitchen", title: "Кухня", text: "Общая кухня с посудой - можно готовить самим." },
      { icon: "tea", title: "Чай и кофе", text: "Для гостей бесплатно в любое время." },
      { icon: "laundry", title: "Стиральная машина", text: "Можно постирать вещи в дороге." },
      { icon: "shower", title: "Горячая вода", text: "Душ с горячей водой, фен, шампунь и гель." },
      { icon: "quiet", title: "Тихая улица", text: "В центре Оша, но без шума главных дорог." },
    ],
  },
  location: {
    eyebrow: "Как добраться",
    title: "Ош, ул. Алиева 49",
    text: "Центр города, тихая улица. Откройте маршрут в Google Maps или 2GIS - или напишите нам в WhatsApp, подскажем дорогу.",
    googleMaps: "Маршрут в Google Maps",
    twoGis: "Открыть в 2GIS",
    mapTitle: "Уют хаус на карте Оша",
  },
  reviews: {
    eyebrow: "Отзывы",
    title: "Гости ставят нам высокие оценки",
    text: "Почитайте отзывы на 2GIS и Google. Если вы уже были у нас - оставьте пару слов, нам это очень помогает.",
    google: "Отзывы в Google",
    twoGis: "Отзывы в 2GIS",
  },
  roomPage: {
    eyebrow: "Номер в Оше",
    priceLabel: "за номер в сутки",
    perPersonLabel: "с человека",
    placesLabel: "мест",
    checkInOut: "Заезд с 12:00, выезд до 12:00",
    book: "Забронировать в WhatsApp",
    otherRooms: "Другие номера",
    descriptions: {
      "quadruple-room": {
        title: "Четырехместный номер в Оше - 3200 сом",
        description:
          "Четырехместный номер в Уют хаус, Ош, ул. Алиева 49: 4 места, 3200 сом за номер или 800 сом с человека. Для семьи или компании. Бронирование в WhatsApp.",
        text: [
          "Просторный номер на четырёх человек - для семьи, друзей или небольшой рабочей группы. Отдельные кровати, чистое бельё и свет из больших окон.",
          "Можно снять весь номер за 3200 сом или место в нём за 800 сом с человека. Свободные даты уточняйте в WhatsApp - отвечаем быстро.",
        ],
      },
      "double-room": {
        title: "Двухместный номер в Оше - 1600 сом",
        description:
          "Двухместный номер в Уют хаус, Ош, ул. Алиева 49: 2 места, 1600 сом за номер или 800 сом с человека. Тихо и чисто. Бронирование в WhatsApp.",
        text: [
          "Уютный номер на двоих - для пары, друзей или коллег в командировке. Две кровати, чистое бельё и спокойная атмосфера.",
          "Весь номер стоит 1600 сом в сутки, место - 800 сом с человека. Напишите в WhatsApp даты, и мы сразу скажем, свободно ли.",
        ],
      },
      "triple-room": {
        title: "Трехместный номер в Оше - 2400 сом",
        description:
          "Трехместный номер в Уют хаус, Ош, ул. Алиева 49: 3 места, 2400 сом за номер или 800 сом с человека. Для семьи и друзей. Бронирование в WhatsApp.",
        text: [
          "Светлый номер на троих - удобно для семьи с ребёнком или троих друзей. Три кровати и место для вещей.",
          "Номер целиком - 2400 сом в сутки, место - 800 сом с человека. Даты и свободные места уточняйте в WhatsApp.",
        ],
      },
      "comfort-room": {
        title: "Комфортный номер в Оше",
        description:
          "Комфортный номер в Уют хаус, Ош, ул. Алиева 49: 2 места, уютный интерьер. Цены и свободные даты - в WhatsApp.",
        text: [
          "Самый уютный номер для двоих: большая кровать, туалетный столик и мягкие кресла.",
          "Цену и свободные даты на этот номер уточняйте в WhatsApp - ответим быстро.",
        ],
      },
    },
  },
};

const ky: SiteText = {
  ui: {
    review: "Пикир калтыруу",
    more: "Толугураак",
    allRooms: "Бардык бөлмөлөр",
    perNight: "бөлмө / сутка",
    whatsapp: "WhatsApp",
    call: "Чалуу",
  },
  gallery: {
    eyebrow: "Сүрөттөр",
    title: "Ичибиз кандай",
    description: "Жарык бөлмөлөр, таза шейшептер жана тынч конок бөлмө - баары сүрөттөгүдөй.",
    hall: "Уют хаустун конок бөлмөсү, Ош",
  },
  amenities: {
    eyebrow: "Ыңгайлуулуктар",
    title: "Сапарга керектүүнүн баары бар",
    items: [
      { icon: "wifi", title: "Wi-Fi", text: "Конокторго акысыз интернет." },
      { icon: "kitchen", title: "Ашкана", text: "Идиш-аягы бар жалпы ашкана - өзүңүз тамак жасасаңыз болот." },
      { icon: "tea", title: "Чай жана кофе", text: "Конокторго каалаган убакта акысыз." },
      { icon: "laundry", title: "Кир жуугуч", text: "Жолдо кийимдерди жууп алсаңыз болот." },
      { icon: "shower", title: "Ысык суу", text: "Ысык суулуу душ, фен, шампунь жана гель." },
      { icon: "quiet", title: "Тынч көчө", text: "Оштун борборунда, бирок чоң жолдун ызы-чуусу жок." },
    ],
  },
  location: {
    eyebrow: "Кантип жетүүгө болот",
    title: "Ош ш., Алиев көч. 49",
    text: "Шаардын борбору, тынч көчө. Жолду Google Maps же 2GIS аркылуу ачыңыз - же WhatsAppка жазыңыз, жолду айтып беребиз.",
    googleMaps: "Google Maps аркылуу жол",
    twoGis: "2GISте ачуу",
    mapTitle: "Уют хаус Ош картасында",
  },
  reviews: {
    eyebrow: "Пикирлер",
    title: "Коноктор бизге жогору баа беришет",
    text: "2GIS жана Googleдагы пикирлерди окуңуз. Эгер бизде болгон болсоңуз - бир-эки сөз жазып коюңуз, бул бизге абдан жардам берет.",
    google: "Googleдагы пикирлер",
    twoGis: "2GISтеги пикирлер",
  },
  roomPage: {
    eyebrow: "Оштогу бөлмө",
    priceLabel: "бөлмө, суткасына",
    perPersonLabel: "бир кишиге",
    placesLabel: "орун",
    checkInOut: "Кирүү 12:00дөн, чыгуу 12:00гө чейин",
    book: "WhatsApp аркылуу брондоо",
    otherRooms: "Башка бөлмөлөр",
    descriptions: {
      "quadruple-room": {
        title: "Оштогу төрт кишилик бөлмө - 3200 сом",
        description:
          "Уют хаустагы төрт кишилик бөлмө, Ош, Алиев көч. 49: 4 орун, бөлмө 3200 сом же бир кишиге 800 сом. Үй-бүлө же топ үчүн. WhatsApp аркылуу брондоо.",
        text: [
          "Төрт кишиге кең бөлмө - үй-бүлө, достор же чакан жумушчу топ үчүн. Өзүнчө керебеттер, таза шейшептер жана чоң терезелер.",
          "Бөлмөнү толугу менен 3200 сомго же бир орунду 800 сомго алсаңыз болот. Бош күндөрдү WhatsApp аркылуу тактаңыз.",
        ],
      },
      "double-room": {
        title: "Оштогу эки кишилик бөлмө - 1600 сом",
        description:
          "Уют хаустагы эки кишилик бөлмө, Ош, Алиев көч. 49: 2 орун, бөлмө 1600 сом же бир кишиге 800 сом. Тынч жана таза. WhatsApp аркылуу брондоо.",
        text: [
          "Экөөгө ыңгайлуу бөлмө - жубайларга, досторго же иш сапарындагы кесиптештерге. Эки керебет, таза шейшеп жана тынч маанай.",
          "Бөлмө толугу менен суткасына 1600 сом, бир орун - 800 сом. Күндөрдү WhatsAppка жазыңыз, бош экенин дароо айтабыз.",
        ],
      },
      "triple-room": {
        title: "Оштогу үч кишилик бөлмө - 2400 сом",
        description:
          "Уют хаустагы үч кишилик бөлмө, Ош, Алиев көч. 49: 3 орун, бөлмө 2400 сом же бир кишиге 800 сом. Үй-бүлө жана достор үчүн. WhatsApp аркылуу брондоо.",
        text: [
          "Үч кишиге жарык бөлмө - баласы бар үй-бүлөгө же үч досқо ыңгайлуу. Үч керебет жана буюмдар үчүн орун.",
          "Бөлмө толугу менен суткасына 2400 сом, бир орун - 800 сом. Күндөрдү WhatsApp аркылуу тактаңыз.",
        ],
      },
      "comfort-room": {
        title: "Оштогу комфорт бөлмө",
        description:
          "Уют хаустагы комфорт бөлмө, Ош, Алиев көч. 49: 2 орун, жайлуу интерьер. Баасын жана бош күндөрдү WhatsApp аркылуу тактаңыз.",
        text: [
          "Экөөгө эң жайлуу бөлмө: чоң керебет, туалет үстөлү жана жумшак отургучтар.",
          "Бул бөлмөнүн баасын жана бош күндөрүн WhatsApp аркылуу тактаңыз - тез жооп беребиз.",
        ],
      },
    },
  },
};

const en: SiteText = {
  ui: {
    review: "Write a review",
    more: "Details",
    allRooms: "All rooms",
    perNight: "per room / night",
    whatsapp: "WhatsApp",
    call: "Call",
  },
  gallery: {
    eyebrow: "Photos",
    title: "Inside Uyut House",
    description: "Bright rooms, fresh linen and a calm lounge - exactly as in the photos.",
    hall: "Lounge at Uyut House, Osh",
  },
  amenities: {
    eyebrow: "Amenities",
    title: "Everything you need on the road",
    items: [
      { icon: "wifi", title: "Wi-Fi", text: "Free internet for guests." },
      { icon: "kitchen", title: "Kitchen", text: "Shared kitchen with dishes - cook for yourself." },
      { icon: "tea", title: "Tea & coffee", text: "Free for guests at any time." },
      { icon: "laundry", title: "Washing machine", text: "Do your laundry while travelling." },
      { icon: "shower", title: "Hot water", text: "Hot shower, hair dryer, shampoo and shower gel." },
      { icon: "quiet", title: "Quiet street", text: "Central Osh, away from busy main roads." },
    ],
  },
  location: {
    eyebrow: "How to get here",
    title: "Osh, Aliev St. 49",
    text: "City centre, quiet street. Open the route in Google Maps or 2GIS - or message us on WhatsApp and we will guide you.",
    googleMaps: "Route in Google Maps",
    twoGis: "Open in 2GIS",
    mapTitle: "Uyut House on the map of Osh",
  },
  reviews: {
    eyebrow: "Reviews",
    title: "Guests rate us highly",
    text: "Read our reviews on 2GIS and Google. If you have stayed with us, please leave a few words - it helps us a lot.",
    google: "Google reviews",
    twoGis: "2GIS reviews",
  },
  roomPage: {
    eyebrow: "Room in Osh",
    priceLabel: "per room / night",
    perPersonLabel: "per person",
    placesLabel: "beds",
    checkInOut: "Check-in from 12:00, check-out until 12:00",
    book: "Book on WhatsApp",
    otherRooms: "Other rooms",
    descriptions: {
      "quadruple-room": {
        title: "Quadruple room in Osh - 3200 KGS",
        description:
          "Quadruple room at Uyut House, Osh, Aliev St. 49: 4 beds, 3200 KGS per room or 800 KGS per person. For families and groups. Book on WhatsApp.",
        text: [
          "A spacious room for four - for a family, friends or a small work group. Separate beds, fresh linen and plenty of daylight.",
          "Book the whole room for 3200 KGS or a single bed for 800 KGS per person. Ask about free dates on WhatsApp - we reply fast.",
        ],
      },
      "double-room": {
        title: "Double room in Osh - 1600 KGS",
        description:
          "Double room at Uyut House, Osh, Aliev St. 49: 2 beds, 1600 KGS per room or 800 KGS per person. Quiet and clean. Book on WhatsApp.",
        text: [
          "A cosy room for two - for a couple, friends or colleagues on a business trip. Two beds, fresh linen and a calm atmosphere.",
          "The whole room is 1600 KGS per night, a bed is 800 KGS per person. Send us your dates on WhatsApp and we will confirm right away.",
        ],
      },
      "triple-room": {
        title: "Triple room in Osh - 2400 KGS",
        description:
          "Triple room at Uyut House, Osh, Aliev St. 49: 3 beds, 2400 KGS per room or 800 KGS per person. For families and friends. Book on WhatsApp.",
        text: [
          "A bright room for three - good for a family with a child or three friends. Three beds and room for luggage.",
          "The whole room is 2400 KGS per night, a bed is 800 KGS per person. Check dates and availability on WhatsApp.",
        ],
      },
      "comfort-room": {
        title: "Comfort room in Osh",
        description:
          "Comfort room at Uyut House, Osh, Aliev St. 49: 2 guests, cosy interior. Ask for prices and free dates on WhatsApp.",
        text: [
          "Our cosiest room for two: a large bed, a dressing table and soft armchairs.",
          "Ask for the price and free dates for this room on WhatsApp - we reply fast.",
        ],
      },
    },
  },
};

const texts: Record<RouteLocale, SiteText> = { ru, ky, en };

export function getSiteText(locale?: string): SiteText {
  return texts[normalizeLocale(locale)];
}
