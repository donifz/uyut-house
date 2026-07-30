import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import twoGisIcon from "@/assets/images/2gis.png";
import googleMapsIcon from "@/assets/images/google-maps.png";
import logo from "@/assets/images/uyut_logo.jpg";
import { normalizeLocale } from "@/lib/seo";

const reviewLinks = {
  twoGis:
    "https://2gis.kg/osh/firm/70000001061053448/tab/reviews?m=72.805603%2C40.508599%2F16",
  google: "https://g.page/r/CWQHgffxtZt0EAI/review",
};

export const metadata: Metadata = {
  title: "Оставить отзыв · Write a review — Уют хаус",
  description:
    "Оставьте отзыв об Уют хаус в Оше на 2GIS или Google Maps. Review Uyut House in Osh.",
  robots: {
    index: false,
    follow: true,
  },
};

type ReviewCardProps = {
  href: string;
  icon: StaticImageData;
  iconAlt: string;
  titleRu: string;
  titleEn: string;
  subtitleRu: string;
  subtitleEn: string;
  accent: string;
};

function ReviewCard({
  href,
  icon,
  iconAlt,
  titleRu,
  titleEn,
  subtitleRu,
  subtitleEn,
  accent,
}: ReviewCardProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex min-h-[132px] items-center gap-4 rounded-[22px] border border-[#17352f]/10 bg-white p-4 pr-4 shadow-[0_12px_35px_rgba(23,53,47,0.08)] transition duration-300 hover:-translate-y-1 hover:border-[#17352f]/20 hover:shadow-[0_18px_45px_rgba(23,53,47,0.13)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#f4c27d]/60 sm:min-h-[144px] sm:gap-5 sm:p-5"
      aria-label={`${titleRu}. ${titleEn}`}
    >
      <span
        className="flex h-[76px] w-[76px] shrink-0 items-center justify-center rounded-[18px] sm:h-[84px] sm:w-[84px]"
        style={{ backgroundColor: accent }}
      >
        <Image
          src={icon}
          alt={iconAlt}
          width={58}
          height={58}
          className="h-[54px] w-[54px] object-contain sm:h-[60px] sm:w-[60px]"
        />
      </span>

      <span className="min-w-0 flex-1">
        <span className="block text-[17px] font-semibold leading-tight text-[#17352f] sm:text-[20px]">
          {titleRu}
        </span>
        <span className="mt-1 block text-[14px] font-medium leading-tight text-[#37544c] sm:text-[15px]">
          {titleEn}
        </span>
        <span className="mt-2.5 block text-[12px] leading-[1.45] text-[#7a8783] sm:text-[13px]">
          {subtitleRu}
          <span className="block">{subtitleEn}</span>
        </span>
      </span>

      <span
        aria-hidden="true"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#17352f] text-xl text-white transition group-hover:bg-[#f4c27d] group-hover:text-[#17352f]"
      >
        ↗
      </span>
    </a>
  );
}

export default function WriteReviewPage({
  params,
}: {
  params: { locale: string };
}) {
  const locale = normalizeLocale(params.locale);

  return (
    <main className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#f7f4ee] px-4 py-10 sm:px-6">
      <div
        className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[#f4c27d]/30 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-36 -left-28 h-96 w-96 rounded-full bg-[#17352f]/10 blur-3xl"
        aria-hidden="true"
      />

      <section className="relative w-full max-w-[520px]">
        <div className="mb-7 text-center">
          <Link
            href={locale === "en" ? "/en" : "/ru"}
            className="inline-flex items-center gap-3 rounded-full py-1 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#f4c27d]/60"
            aria-label="Главная страница Уют хаус · Uyut House homepage"
          >
            <Image
              src={logo}
              width={60}
              height={60}
              priority
              alt="Логотип Уют хаус · Uyut House logo"
              className="h-[60px] w-[60px] rounded-full border-2 border-white object-cover shadow-md"
            />
            <span className="text-left">
              <span className="block text-[21px] font-semibold leading-none text-[#17352f]">
                Уют хаус
              </span>
              <span className="mt-1.5 block text-[12px] uppercase tracking-[0.16em] text-[#7c8985]">
                Ош · Osh · Kyrgyzstan
              </span>
            </span>
          </Link>

          <div className="mx-auto mt-7 h-px w-14 bg-[#f4c27d]" />
          <h1 className="mt-6 text-[34px] font-semibold leading-[1.08] tracking-[-0.025em] text-[#17352f] sm:text-[42px]">
            Поделитесь впечатлениями
            <span className="mt-2 block text-[24px] font-medium tracking-[-0.015em] text-[#37544c] sm:text-[29px]">
              Share your experience
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-[450px] text-[14px] leading-6 text-[#66736f] sm:text-[15px]">
            Ваш отзыв помогает нам становиться лучше, а другим гостям — выбрать
            уютное место для отдыха.
            <span className="mt-1 block text-[#7c8985]">
              Your feedback helps us become better and helps other guests choose
              a cozy place to stay.
            </span>
          </p>
        </div>

        <div className="space-y-4">
          <ReviewCard
            href={reviewLinks.twoGis}
            icon={twoGisIcon}
            iconAlt="2GIS"
            titleRu="Написать отзыв в 2GIS"
            titleEn="Write a review on 2GIS"
            subtitleRu="Откроется страница Уют хаус в 2GIS"
            subtitleEn="Opens the Uyut House page in 2GIS"
            accent="#f4f8e9"
          />
          <ReviewCard
            href={reviewLinks.google}
            icon={googleMapsIcon}
            iconAlt="Google Maps"
            titleRu="Написать отзыв в Google"
            titleEn="Write a review on Google"
            subtitleRu="Откроется форма отзыва в Google Maps"
            subtitleEn="Opens the review form in Google Maps"
            accent="#eef7ff"
          />
        </div>

        <p className="mt-7 text-center text-[13px] leading-5 text-[#8b9692]">
          Спасибо, что выбираете Уют хаус 🤍
          <span className="block">Thank you for choosing Uyut House</span>
        </p>
      </section>
    </main>
  );
}
