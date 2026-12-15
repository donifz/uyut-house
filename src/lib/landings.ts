import { normalizeLocale, type RouteLocale } from "./seo";

/** Search-intent landing pages: "гостиница Ош", "квартира посуточно Ош", "комнаты посуточно Ош". */
export type LandingSlug = "gostinica-osh" | "kvartira-posutochno-osh" | "komnaty-posutochno-osh";

export const landingSlugs: LandingSlug[] = ["gostinica-osh", "kvartira-posutochno-osh", "komnaty-posutochno-osh"];

export type Landing = {
  navLabel: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  lead: string;
  sections: Array<{ heading: string; text: string[] }>;
  pricesHeading: string;
  faqs: Array<{ question: string; answer: string }>;
  cta: string;
};

const ru: Record<LandingSlug, Landing> = {
  "gostinica-osh": {
    navLabel: "Гостиница в Оше",
    title: "Гостиница в Оше недорого - Уют хаус, номера от 1600 сом",
    description:
      "Недорогая гостиница в центре Оша: Уют хаус, ул. Алиева 49. Номера на 2, 3 и 4 человека от 1600 сом, место от 800 сом. Заезд с 12:00, бронь в WhatsApp.",
    eyebrow: "Гостиница в Оше",
    h1: "Недорогая гостиница в центре Оша",
    lead: "Уют хаус - небольшая семейная гостиница на тихой улице Алиева 49. Чистые номера, спокойная атмосфера и понятные цены: номер на двоих - 1600 сом в сутки, место в номере - 800 сом.",
    sections: [
      {
        heading: "Почему гости выбирают Уют хаус",
        text: [
          "Мы не большой отель с лобби и ресепшеном, а уютный гостевой дом: здесь тихо, чисто и по-домашнему. Гостям доступны Wi-Fi, кухня, бесплатный чай и кофе, стиральная машина и душ с горячей водой.",
          "Гостиница находится в центре Оша, в тихом районе - удобно и туристам, и тем, кто приехал по делам или в командировку.",
        ],
      },
      {
        heading: "Номера и цены",
        text: [
          "У нас двухместные, трёхместные и четырёхместные номера, а также комфортный номер для двоих. Можно снять номер целиком или одно место в номере - это выгоднее, чем гостиница в Оше с ресепшеном или квартира посуточно.",
        ],
      },
      {
        heading: "Как забронировать",
        text: [
          "Напишите в WhatsApp или позвоните: +996 553 00 29 92. Назовите даты и сколько вас человек - сразу скажем, что свободно, и запишем бронь. Заезд с 12:00, выезд до 12:00.",
        ],
      },
    ],
    pricesHeading: "Цены на номера в гостинице",
    faqs: [
      {
        question: "Сколько стоит номер в гостинице в Оше?",
        answer: "В Уют хаус двухместный номер - 1600 сом в сутки, трёхместный - 2400 сом, четырёхместный - 3200 сом. Место в номере - от 800 сом с человека.",
      },
      {
        question: "Где находится гостиница?",
        answer: "Ош, ул. Алиева 49 - центр города, тихая улица. Маршрут есть в Google Maps и 2GIS.",
      },
      {
        question: "Во сколько заезд и выезд?",
        answer: "Заезд с 12:00, выезд до 12:00. Если нужно раньше или позже - напишите, постараемся помочь.",
      },
      {
        question: "Как забронировать номер?",
        answer: "Через WhatsApp или по телефону +996 553 00 29 92. Также мы есть на Booking и Ostrovok.",
      },
    ],
    cta: "Узнать свободные номера",
  },
  "kvartira-posutochno-osh": {
    navLabel: "Вместо квартиры посуточно",
    title: "Квартира посуточно в Оше? Номер в Уют хаус - дешевле, от 800 сом",
    description:
      "Ищете квартиру посуточно в Оше? Снимите чистый номер в Уют хаус: от 1600 сом за номер, 800 сом за место. Кухня, Wi-Fi, стиральная машина. Ош, ул. Алиева 49.",
    eyebrow: "Посуточно в Оше",
    h1: "Квартира посуточно в Оше - или уютный номер дешевле",
    lead: "Если вы ищете квартиру посуточно в Оше, посмотрите на номер в Уют хаус. Мы не сдаём квартиры, но у нас есть всё, что обычно нужно от квартиры: кухня, стиральная машина, Wi-Fi и горячая вода - а платите вы только за номер.",
    sections: [
      {
        heading: "Чем номер удобнее квартиры",
        text: [
          "Не нужно искать хозяина, договариваться о ключах и залоге. Номер всегда убран, бельё чистое, а если что-то нужно - мы рядом и отвечаем в WhatsApp.",
          "Для двоих номер стоит 1600 сом в сутки, для семьи из четырёх - 3200 сом. Если вы один, можно снять место в номере за 800 сом.",
        ],
      },
      {
        heading: "Как у квартиры, только проще",
        text: [
          "Общая кухня с посудой - можно готовить самим. Стиральная машина - удобно, если вы надолго. Чай и кофе для гостей бесплатно.",
        ],
      },
      {
        heading: "Где мы находимся",
        text: ["Ош, ул. Алиева 49 - центр города, тихая улица. Рядом магазины, кафе и транспорт."],
      },
    ],
    pricesHeading: "Цены вместо квартиры посуточно",
    faqs: [
      {
        question: "Вы сдаёте квартиры посуточно?",
        answer: "Нет, у нас гостевой дом с отдельными номерами. Но в нём есть кухня, стиральная машина и Wi-Fi, поэтому многие выбирают нас вместо квартиры.",
      },
      {
        question: "Сколько стоит снять номер на сутки в Оше?",
        answer: "От 1600 сом за двухместный номер или 800 сом за место. Номер на четверых - 3200 сом.",
      },
      {
        question: "Можно жить долго?",
        answer: "Да, можно остаться на неделю и дольше. Напишите нам в WhatsApp даты - подскажем условия.",
      },
      {
        question: "Можно ли готовить?",
        answer: "Да, есть общая кухня с посудой.",
      },
    ],
    cta: "Узнать свободные даты",
  },
  "komnaty-posutochno-osh": {
    navLabel: "Комнаты посуточно",
    title: "Комнаты посуточно в Оше от 800 сом - Уют хаус",
    description:
      "Комнаты посуточно в Оше: на 2, 3 и 4 человека, от 1600 сом за комнату или 800 сом за место. Чисто, тихо, центр. Ош, ул. Алиева 49. Бронь в WhatsApp.",
    eyebrow: "Комнаты в Оше",
    h1: "Комнаты посуточно в Оше от 800 сом",
    lead: "В Уют хаус можно снять комнату на одну ночь или на несколько дней: отдельную комнату на двоих, троих или четверых - или одно место в комнате, если вы путешествуете один.",
    sections: [
      {
        heading: "Какие есть комнаты",
        text: [
          "Двухместная комната - 1600 сом в сутки, трёхместная - 2400 сом, четырёхместная - 3200 сом. Есть и комфортная комната для двоих с большой кроватью.",
          "Место в комнате стоит 800 сом с человека - это самый недорогой вариант ночлега в центре Оша.",
        ],
      },
      {
        heading: "Что есть для гостей",
        text: ["Wi-Fi, кухня с посудой, стиральная машина, душ с горячей водой, бесплатный чай и кофе."],
      },
      {
        heading: "Как снять комнату",
        text: ["Напишите в WhatsApp или позвоните +996 553 00 29 92: даты и сколько человек. Ответим быстро и забронируем."],
      },
    ],
    pricesHeading: "Цены на комнаты посуточно",
    faqs: [
      {
        question: "Сколько стоит комната посуточно в Оше?",
        answer: "От 1600 сом за двухместную комнату. Место в комнате - 800 сом с человека.",
      },
      {
        question: "Можно снять комнату на одну ночь?",
        answer: "Да, от одной ночи. Заезд с 12:00, выезд до 12:00.",
      },
      {
        question: "Есть комнаты для семьи?",
        answer: "Да, трёхместная (2400 сом) и четырёхместная (3200 сом) комнаты.",
      },
      {
        question: "Где вы находитесь?",
        answer: "Ош, ул. Алиева 49, центр города.",
      },
    ],
    cta: "Забронировать комнату",
  },
};

const ky: Record<LandingSlug, Landing> = {
  "gostinica-osh": {
    navLabel: "Оштогу мейманкана",
    title: "Оштогу арзан мейманкана - Уют хаус, бөлмө 1600 сомдон",
    description:
      "Оштун борборундагы арзан мейманкана: Уют хаус, Алиев көч. 49. 2, 3 жана 4 кишилик бөлмөлөр 1600 сомдон, орун 800 сомдон. WhatsApp аркылуу брондоо.",
    eyebrow: "Оштогу мейманкана",
    h1: "Оштун борборундагы арзан мейманкана",
    lead: "Уют хаус - Алиев көчөсү 49дагы тынч, чакан үй-бүлөлүк мейманкана. Таза бөлмөлөр, тынч маанай жана түшүнүктүү баалар: эки кишилик бөлмө суткасына 1600 сом, бир орун 800 сом.",
    sections: [
      {
        heading: "Эмне үчүн Уют хаусту тандашат",
        text: [
          "Биз лоббиси бар чоң отель эмеспиз, үйдөгүдөй жайлуу конок үйүбүз: тынч, таза. Конокторго Wi-Fi, ашкана, акысыз чай-кофе, кир жуугуч жана ысык суулуу душ бар.",
          "Мейманкана Оштун борборунда, тынч жерде - туристтерге да, иш сапары менен келгендерге да ыңгайлуу.",
        ],
      },
      {
        heading: "Бөлмөлөр жана баалар",
        text: [
          "Эки, үч жана төрт кишилик бөлмөлөр жана экөө үчүн комфорт бөлмө бар. Бөлмөнү толугу менен же бир гана орунду алсаңыз болот.",
        ],
      },
      {
        heading: "Кантип брондоо керек",
        text: ["WhatsAppка жазыңыз же чалыңыз: +996 553 00 29 92. Күндөрдү жана канча киши экениңизди айтсаңыз, бош бөлмөнү дароо айтабыз."],
      },
    ],
    pricesHeading: "Мейманканадагы бөлмөлөрдүн баасы",
    faqs: [
      { question: "Оштогу мейманканада бөлмө канча турат?", answer: "Уют хауста эки кишилик бөлмө суткасына 1600 сом, үч кишилик - 2400 сом, төрт кишилик - 3200 сом. Бир орун - 800 сомдон." },
      { question: "Мейманкана кайда жайгашкан?", answer: "Ош ш., Алиев көч. 49 - шаардын борбору, тынч көчө." },
      { question: "Кирүү жана чыгуу убактысы?", answer: "Кирүү 12:00дөн, чыгуу 12:00гө чейин." },
      { question: "Кантип брондосо болот?", answer: "WhatsApp же +996 553 00 29 92 телефону аркылуу." },
    ],
    cta: "Бош бөлмөлөрдү билүү",
  },
  "kvartira-posutochno-osh": {
    navLabel: "Суткалык батирдин ордуна",
    title: "Ош суткалык батир керекпи? Уют хаустагы бөлмө арзаныраак, 800 сомдон",
    description:
      "Оштон суткалык батир издеп жатасызбы? Уют хаустан таза бөлмө алыңыз: бөлмө 1600 сомдон, орун 800 сом. Ашкана, Wi-Fi, кир жуугуч. Ош, Алиев көч. 49.",
    eyebrow: "Ошто суткалык",
    h1: "Оштон суткалык батир - же арзаныраак жайлуу бөлмө",
    lead: "Оштон суткалык батир издеп жатсаңыз, Уют хаустагы бөлмөнү караңыз. Биз батир бербейбиз, бирок батирден керектүүнүн баары бар: ашкана, кир жуугуч, Wi-Fi жана ысык суу - а сиз бөлмө үчүн гана төлөйсүз.",
    sections: [
      {
        heading: "Бөлмө батирден эмнеси менен ыңгайлуу",
        text: [
          "Ээсин издеп, ачкыч жана күрөө жөнүндө сүйлөшүүнүн кереги жок. Бөлмө ар дайым тазаланган, шейшеп таза, бир нерсе керек болсо - жаныңыздабыз.",
          "Экөөгө бөлмө суткасына 1600 сом, төрт кишилик үй-бүлөгө - 3200 сом. Жалгыз болсоңуз - бир орун 800 сом.",
        ],
      },
      {
        heading: "Батирдегидей, бирок жөнөкөйүрөөк",
        text: ["Идиш-аягы бар жалпы ашкана, кир жуугуч, конокторго акысыз чай-кофе."],
      },
    ],
    pricesHeading: "Суткалык батирдин ордуна баалар",
    faqs: [
      { question: "Суткалык батир бересизби?", answer: "Жок, бизде өзүнчө бөлмөлөрү бар конок үй. Бирок ашкана, кир жуугуч жана Wi-Fi бар, ошондуктан көптөр бизди батирдин ордуна тандашат." },
      { question: "Ошто бир суткага бөлмө канча турат?", answer: "Эки кишилик бөлмө 1600 сомдон же бир орун 800 сом." },
      { question: "Узак жашаса болобу?", answer: "Ооба, бир жума жана андан көп. Күндөрдү WhatsAppка жазыңыз." },
      { question: "Тамак жасаса болобу?", answer: "Ооба, идиш-аягы бар жалпы ашкана бар." },
    ],
    cta: "Бош күндөрдү билүү",
  },
  "komnaty-posutochno-osh": {
    navLabel: "Суткалык бөлмөлөр",
    title: "Оштон суткалык бөлмөлөр 800 сомдон - Уют хаус",
    description:
      "Оштон суткалык бөлмөлөр: 2, 3 жана 4 кишилик, бөлмө 1600 сомдон же орун 800 сом. Таза, тынч, борбор. Ош, Алиев көч. 49. WhatsApp аркылуу брондоо.",
    eyebrow: "Оштогу бөлмөлөр",
    h1: "Оштон суткалык бөлмөлөр 800 сомдон",
    lead: "Уют хаустан бир түнгө же бир нече күнгө бөлмө алсаңыз болот: эки, үч же төрт кишиге өзүнчө бөлмө - же жалгыз болсоңуз бир орун.",
    sections: [
      {
        heading: "Кандай бөлмөлөр бар",
        text: [
          "Эки кишилик бөлмө суткасына 1600 сом, үч кишилик - 2400 сом, төрт кишилик - 3200 сом. Экөө үчүн чоң керебети бар комфорт бөлмө да бар.",
          "Бөлмөдөгү бир орун - 800 сом. Бул Оштун борборундагы эң арзан түнөк.",
        ],
      },
      {
        heading: "Конокторго эмне бар",
        text: ["Wi-Fi, ашкана, кир жуугуч, ысык суулуу душ, акысыз чай-кофе."],
      },
    ],
    pricesHeading: "Суткалык бөлмөлөрдүн баасы",
    faqs: [
      { question: "Ошто суткалык бөлмө канча турат?", answer: "Эки кишилик бөлмө 1600 сомдон. Бир орун - 800 сом." },
      { question: "Бир түнгө алса болобу?", answer: "Ооба, бир түндөн баштап. Кирүү 12:00дөн, чыгуу 12:00гө чейин." },
      { question: "Үй-бүлөгө бөлмө барбы?", answer: "Ооба, үч кишилик (2400 сом) жана төрт кишилик (3200 сом)." },
      { question: "Кайда жайгашкансыздар?", answer: "Ош ш., Алиев көч. 49, шаардын борбору." },
    ],
    cta: "Бөлмө брондоо",
  },
};

const en: Record<LandingSlug, Landing> = {
  "gostinica-osh": {
    navLabel: "Hotel in Osh",
    title: "Budget hotel in Osh - Uyut House, rooms from 1600 KGS",
    description:
      "Budget hotel in central Osh: Uyut House, Aliev St. 49. Rooms for 2, 3 and 4 guests from 1600 KGS, a bed from 800 KGS. Check-in from 12:00, book on WhatsApp.",
    eyebrow: "Hotel in Osh",
    h1: "Budget hotel in central Osh",
    lead: "Uyut House is a small family-run hotel on quiet Aliev Street 49. Clean rooms, a calm atmosphere and clear prices: a double room is 1600 KGS per night, a bed is 800 KGS.",
    sections: [
      {
        heading: "Why guests choose Uyut House",
        text: [
          "We are not a big hotel with a lobby, but a cosy guest house: quiet, clean and homely. Guests get Wi-Fi, a kitchen, free tea and coffee, a washing machine and hot showers.",
          "The hotel is in central Osh, on a quiet street - good for tourists and business travellers.",
        ],
      },
      {
        heading: "How to book",
        text: ["Message us on WhatsApp or call +996 553 00 29 92 with your dates and number of guests. Check-in from 12:00, check-out until 12:00."],
      },
    ],
    pricesHeading: "Hotel room prices",
    faqs: [
      { question: "How much is a hotel room in Osh?", answer: "At Uyut House a double room is 1600 KGS per night, a triple 2400 KGS and a quadruple 3200 KGS. A bed is from 800 KGS per person." },
      { question: "Where is the hotel?", answer: "Osh, Aliev St. 49 - city centre, quiet street." },
      { question: "Check-in and check-out times?", answer: "Check-in from 12:00, check-out until 12:00." },
      { question: "How can I book?", answer: "On WhatsApp or by phone +996 553 00 29 92. We are also on Booking and Ostrovok." },
    ],
    cta: "Check free rooms",
  },
  "kvartira-posutochno-osh": {
    navLabel: "Instead of an apartment",
    title: "Apartment for rent in Osh? A room at Uyut House is cheaper, from 800 KGS",
    description:
      "Looking for a daily apartment rental in Osh? Stay in a clean room at Uyut House: from 1600 KGS per room, 800 KGS per bed. Kitchen, Wi-Fi, washing machine. Aliev St. 49.",
    eyebrow: "Short stay in Osh",
    h1: "Apartment rental in Osh - or a cosy room for less",
    lead: "If you are looking for a daily apartment rental in Osh, consider a room at Uyut House. We don't rent apartments, but we have what you usually want from one: a kitchen, a washing machine, Wi-Fi and hot water - and you only pay for a room.",
    sections: [
      {
        heading: "Why a room beats an apartment",
        text: [
          "No landlord to find, no keys or deposit to arrange. The room is always cleaned, linen is fresh, and we are around and reply on WhatsApp.",
          "A room for two is 1600 KGS per night, for a family of four 3200 KGS. Travelling alone? A bed is 800 KGS.",
        ],
      },
    ],
    pricesHeading: "Prices instead of an apartment",
    faqs: [
      { question: "Do you rent apartments?", answer: "No, we are a guest house with private rooms. But we have a kitchen, washing machine and Wi-Fi, so many guests choose us instead of an apartment." },
      { question: "How much is a room per night in Osh?", answer: "From 1600 KGS for a double room or 800 KGS per bed." },
      { question: "Can I stay long-term?", answer: "Yes, for a week or longer. Send us your dates on WhatsApp." },
      { question: "Can I cook?", answer: "Yes, there is a shared kitchen with dishes." },
    ],
    cta: "Check free dates",
  },
  "komnaty-posutochno-osh": {
    navLabel: "Rooms by the night",
    title: "Rooms by the night in Osh from 800 KGS - Uyut House",
    description:
      "Rooms by the night in Osh: for 2, 3 and 4 guests, from 1600 KGS per room or 800 KGS per bed. Clean, quiet, central. Osh, Aliev St. 49. Book on WhatsApp.",
    eyebrow: "Rooms in Osh",
    h1: "Rooms by the night in Osh from 800 KGS",
    lead: "At Uyut House you can rent a room for one night or several days: a private room for two, three or four - or a single bed if you travel alone.",
    sections: [
      {
        heading: "Our rooms",
        text: [
          "Double room 1600 KGS per night, triple 2400 KGS, quadruple 3200 KGS. There is also a comfort room for two with a large bed.",
          "A bed in a room is 800 KGS per person - the most affordable place to sleep in central Osh.",
        ],
      },
    ],
    pricesHeading: "Room prices per night",
    faqs: [
      { question: "How much is a room per night in Osh?", answer: "From 1600 KGS for a double room. A bed is 800 KGS per person." },
      { question: "Can I book one night?", answer: "Yes, from one night. Check-in from 12:00, check-out until 12:00." },
      { question: "Do you have family rooms?", answer: "Yes, triple (2400 KGS) and quadruple (3200 KGS) rooms." },
      { question: "Where are you?", answer: "Osh, Aliev St. 49, city centre." },
    ],
    cta: "Book a room",
  },
};

const all: Record<RouteLocale, Record<LandingSlug, Landing>> = { ru, ky, en };

export function getLanding(locale: string | undefined, slug: string): Landing | undefined {
  return (all[normalizeLocale(locale)] as Record<string, Landing>)[slug];
}

export function getLandings(locale?: string): Array<{ slug: LandingSlug; landing: Landing }> {
  const items = all[normalizeLocale(locale)];
  return landingSlugs.map((slug) => ({ slug, landing: items[slug] }));
}
