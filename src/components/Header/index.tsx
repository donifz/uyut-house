import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/images/uyut_logo.jpg";
import heroImage from "@/assets/images/home.jpg";
import {
    getPageContent,
    hotelInfo,
    localeLabels,
    normalizeLocale,
    visibleLocales,
} from "@/lib/seo";
import { InstagramIcon, WhatsAppIcon } from "@/components/SocialIcons";

const phones = hotelInfo.phones;
const instagramUrl = hotelInfo.instagramUrl;
const whatsappUrl = hotelInfo.whatsappUrl;

const Header = ({ locale }: { locale: string }) => {
    const currentLocale = normalizeLocale(locale);
    const content = getPageContent(currentLocale);
    const reviewHref = `/${currentLocale}/write-review`;
    const reviewLabel = currentLocale === "en" ? "Write a review" : "Оставить отзыв";

    return (
        <div className="bg-[#f7f4ee]">
            <section className="relative min-h-[680px] overflow-hidden bg-[#17352f] text-white md:min-h-[760px]">
                <Image
                    src={heroImage}
                    alt={content.header.heroAlt}
                    fill
                    priority
                    sizes="100vw"
                    className="scale-[1.02] object-cover object-center"
                />
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,29,25,0.94)_0%,rgba(11,29,25,0.72)_46%,rgba(11,29,25,0.24)_100%)]" />
                <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(11,29,25,0.78)_0%,transparent_45%)]" />

                <div className="relative mx-auto flex min-h-[680px] max-w-7xl flex-col px-5 md:min-h-[760px] md:px-8 lg:px-10">
                    <header className="mt-4 flex h-16 items-center justify-between gap-4 rounded-2xl border border-white/15 bg-[#102d27]/55 px-3 shadow-2xl shadow-black/10 backdrop-blur-md md:mt-6 md:h-[76px] md:px-5">
                        <a href="#" className="flex items-center gap-3" aria-label={hotelInfo.name}>
                            <Image
                                src={logo}
                                width={48}
                                height={48}
                                alt={content.header.logoAlt}
                                className="h-11 w-11 rounded-full border-2 border-white/70 object-cover"
                            />
                            <span>
                                <span className="block text-[16px] font-semibold leading-none md:text-[18px]">
                                    {hotelInfo.shortName}
                                </span>
                                <span className="mt-1 hidden text-[10px] uppercase tracking-[0.16em] text-white/55 sm:block">
                                    Osh · Kyrgyzstan
                                </span>
                            </span>
                        </a>

                        <nav className="hidden items-center gap-6 text-[13px] font-medium text-white/75 lg:flex">
                            <a className="transition hover:text-white" href="#rooms">
                                {content.header.navRooms}
                            </a>
                            <a className="transition hover:text-white" href="#booking">
                                {content.header.navBooking}
                            </a>
                            <a
                                className="transition hover:text-white"
                                href={hotelInfo.googleMapsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {content.header.navMap}
                            </a>
                            <Link className="transition hover:text-[#f4c27d]" href={reviewHref}>
                                {reviewLabel}
                            </Link>
                            <a
                                className="inline-flex items-center gap-1.5 transition hover:text-white"
                                href={instagramUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <InstagramIcon />
                                Instagram
                            </a>
                            <a
                                className="inline-flex items-center gap-1.5 transition hover:text-white"
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <WhatsAppIcon />
                                WhatsApp
                            </a>
                        </nav>

                        <div className="flex items-center gap-2">
                            <div className="flex rounded-xl border border-white/20 bg-white/5 p-1">
                                {visibleLocales.map((item) => {
                                    const href = item === "ru" ? "/ru" : `/${item}`;
                                    const isActive = item === currentLocale;

                                    return (
                                        <Link
                                            key={item}
                                            href={href}
                                            className={`rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition ${
                                                isActive
                                                    ? "bg-white text-[#17352f]"
                                                    : "text-white/70 hover:text-white"
                                            }`}
                                        >
                                            {localeLabels[item]}
                                        </Link>
                                    );
                                })}
                            </div>

                            <a
                                href={hotelInfo.primaryPhoneHref}
                                className="hidden rounded-xl bg-[#f4c27d] px-5 py-3 text-[13px] font-semibold text-[#17352f] shadow-lg shadow-black/10 transition hover:bg-white sm:inline-flex"
                            >
                                {content.header.call}
                            </a>
                        </div>
                    </header>

                    <div className="flex flex-1 items-center py-16 md:py-20">
                        <div className="max-w-3xl">
                            <p className="mb-5 inline-flex items-center rounded-full border border-[#f4c27d]/30 bg-[#f4c27d]/10 px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#f4c27d] backdrop-blur-sm">
                                {content.header.eyebrow}
                            </p>
                            <h1 className="max-w-3xl text-[44px] font-semibold leading-[0.98] tracking-[-0.04em] text-white md:text-[68px] lg:text-[80px]">
                                {content.header.title}
                            </h1>
                            <p className="mt-7 max-w-2xl text-[16px] leading-8 text-white/72 md:text-[19px]">
                                {content.header.description}
                            </p>
                            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                                <a
                                    href={hotelInfo.primaryPhoneHref}
                                    className="inline-flex justify-center rounded-xl bg-[#f4c27d] px-7 py-4 text-[15px] font-semibold text-[#17352f] shadow-xl shadow-black/10 transition hover:-translate-y-0.5 hover:bg-white"
                                >
                                    {content.header.call}
                                </a>
                                <a
                                    href="#rooms"
                                    className="inline-flex justify-center rounded-xl border border-white/30 bg-white/5 px-7 py-4 text-[15px] font-semibold text-white backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/10"
                                >
                                    {content.header.roomsCta}
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="relative bg-[#f7f4ee] px-5 pb-8 md:px-8">
                <div className="mx-auto -mt-12 grid max-w-7xl overflow-hidden rounded-[22px] border border-white/70 bg-white shadow-[0_24px_70px_rgba(23,53,47,0.14)] md:grid-cols-4">
                    {content.header.facts.map((item) => (
                        <div key={item.label} className="border-b border-[#17352f]/10 px-5 py-5 text-[#17352f] last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0 md:px-6 md:py-6">
                            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9b5e43]">{item.label}</p>
                            <p className="mt-2 text-[17px] font-semibold leading-6">{item.value}</p>
                        </div>
                    ))}
                </div>
                <div className="mx-auto mt-5 flex max-w-7xl flex-col gap-3 text-[14px] text-[#6d7974] sm:flex-row sm:items-center sm:justify-between">
                    <p>{content.header.phoneLead}</p>
                    <div className="flex flex-col gap-2 font-semibold text-[#17352f] sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
                        {phones.map((phone) => (
                            <a key={phone} href={`tel:${phone.replace(/\s/g, "")}`} className="transition hover:text-[#f4c27d]">
                                {phone}
                            </a>
                        ))}
                        <a
                            href={instagramUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 transition hover:text-[#f4c27d]"
                        >
                            <InstagramIcon />
                            Instagram
                        </a>
                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 transition hover:text-[#f4c27d]"
                        >
                            <WhatsAppIcon />
                            WhatsApp
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Header;
