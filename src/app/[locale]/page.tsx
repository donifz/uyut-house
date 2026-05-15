import Cooperation from "@/components/Cooperation";
import Rooms from "@/components/Rooms";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Уют хаус хостел",
  description: "Остановитесь у нас и почувствуйте себя как дома",
  icons: {
    shortcut: '/static/favicons/favicon.ico'
  },
  openGraph: {
    title: "Уют хаус хостел",
    description: "Остановитесь у нас и почувствуйте себя как дома",
    siteName: "Uyut house hostel",
    type: "website",
  },
  keywords:["hostel", "хостел", "house", "osh", "Osh", "Ош", "uyut house osh hostel", "Гостиница", "квартира", "hotel", "guest house", "бронирование номеров", "дружелюбный персонал", "уютные номера"],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    }
  }
};

export default function Home() {
  return (
    <main>
      <Rooms/>
      <section className="bg-[#17352f] px-5 py-16 text-white md:px-8">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
          {[
            ["Чистота", "Свежие комнаты и аккуратные общие зоны для спокойного отдыха."],
            ["Тишина", "Домашняя атмосфера без перегруженного сервиса и лишнего шума."],
            ["Удобство", "Центральная локация в Оше и простое бронирование по телефону."],
          ].map(([title, text]) => (
            <div key={title} className="border-t border-white/20 pt-5">
              <h3 className="text-[22px] font-semibold">{title}</h3>
              <p className="mt-3 text-[15px] leading-7 text-white/70">{text}</p>
            </div>
          ))}
        </div>
      </section>
      <Cooperation/>
    </main>
  );
}
