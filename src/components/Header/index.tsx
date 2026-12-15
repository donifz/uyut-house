import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/images/uyut_logo.jpg";
import heroImage from "@/assets/images/home.jpg";
import {
    getPageContent,
    hotelInfo,
    localeLabels,
    localizedPath,
    normalizeLocale,
    visibleLocales,
} from "@/lib/seo";
import { InstagramIcon, WhatsAppIcon } from "@/components/SocialIcons";
import { getSiteText } from "@/lib/site-text";
import { getDesignText, ratings } from "@/lib/design-text";
import BookingWidget from "@/components/BookingWidget";

const phones = hotelInfo.phones;
const instagramUrl = hotelInfo.instagramUrl;
const whatsappUrl = hotelInfo.whatsappUrl;

const Header = ({ locale, path = "" }: { locale: string; path?: string }) => {
    const currentLocale = normalizeLocale(locale);
    const content = getPageContent(currentLocale);
    const reviewHref = `/${currentLocale}/write-review`;
    const reviewLabel = getSiteText(currentLocale).ui.review;
    const home = localizedPath(currentLocale) || "/";
    const homeAnchor = (id: string) => `${localizedPath(currentLocale)}/#${id}`;

    const navBar = (
        <header className="mt-4 flex h-16 items-center justify-between gap-4 rounded-2xl border border-white/15 bg-[#102d27]/55 px-3 shadow-2xl shadow-black/10 backdrop-blur-md md:mt-6 md:h-[76px] md:px-5">
            <Link href={home} className="flex items-center gap-3" aria-label={hotelInfo.name}>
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
            </Link>

            <nav className="hidden items-center gap-6 text-[13px] font-medium text-white/75 lg:flex">
                <a className="transition hover:text-white" href={homeAnchor("rooms")}>
                    {content.header.navRooms}
                </a>
                <a className="transition hover:text-white" href={homeAnchor("booking")}>
                    {content.header.navBooking}
                </a>
                <a className="transition hover:text-white" href={homeAnchor("map")}>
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
                        const href = `${item === "ru" ? "/ru" : `/${item}`}${path}`;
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
    );

    if (path) {
        return (
            <div className="bg-[#17352f] px-5 pb-4 text-white md:px-8 lg:px-10">
                <div className="mx-auto max-w-7xl">{navBar}</div>
            </div>
        );
    }

    return (
        <div className="bg-[#f7f4ee]">
            <section className="relative min-h-[100svh] overflow-hidden bg-[#17352f] text-white">
                <div className="hero-zoom absolute inset-0">
                    <Image
                        src={heroImage}
                        alt={content.header.heroAlt}
                        fill
                        priority
                        sizes="100vw"
                        className="object-cover object-center"
                    />
                </div>
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(9,24,20,0.92)_0%,rgba(9,24,20,0.66)_50%,rgba(9,24,20,0.2)_100%)]" />
                <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(9,24,20,0.85)_0%,transparent_50%)]" />

                <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col px-5 md:px-8 lg:px-10">
                    {navBar}

                    <div className="flex flex-1 items-center py-14 md:py-20">
                        <div className="w-full">
                            <div className="hero-in flex flex-wrap items-center gap-3">
                                <span className="inline-flex items-center rounded-full border border-[#f4c27d]/35 bg-[#f4c27d]/10 px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#f4c27d] backdrop-blur-sm">
                                    {content.header.eyebrow}
                                </span>
                                {[ratings.google, ratings.twoGis].map((r) => (
                                    <span
                                        key={r.label}
                                        className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-[12px] font-semibold text-white backdrop-blur-sm"
                                    >
                                        <span className="text-[#f4c27d]">★</span> {r.value} <span className="font-medium text-white/60">{r.label}</span>
                                    </span>
                                ))}
                            </div>
                            <h1 className="hero-in mt-7 max-w-4xl text-[54px] text-white md:text-[88px] lg:text-[108px]">
                                {content.header.title}
                            </h1>
                            <p className="hero-in-delay mt-6 max-w-2xl text-[16px] leading-8 text-white/75 md:text-[19px]">
                                {content.header.description}
                            </p>
                            <BookingWidget texts={getDesignText(currentLocale).booking} whatsappUrl={hotelInfo.whatsappUrl} />
                            <a
                                href={homeAnchor("rooms")}
                                className="hero-in-delay mt-6 inline-flex items-center gap-2 text-[15px] font-semibold text-white/85 underline-offset-8 transition hover:text-[#f4c27d] hover:underline"
                            >
                                {content.header.roomsCta} ↓
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <section className="relative bg-[#f7f4ee] px-5 pb-8 md:px-8">
                <div className="mx-auto -mt-10 grid max-w-7xl overflow-hidden rounded-[22px] border border-white/70 bg-white shadow-[0_24px_70px_rgba(23,53,47,0.14)] md:grid-cols-4">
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
