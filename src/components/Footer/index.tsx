import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/images/uyut_logo.jpg";
import { getPageContent, hotelInfo, localizedPath, normalizeLocale } from "@/lib/seo";
import { getSiteText } from "@/lib/site-text";
import { getLandings } from "@/lib/landings";

const Footer = ({ locale }: { locale: string }) => {
  const currentLocale = normalizeLocale(locale);
  const content = getPageContent(currentLocale);
  const ui = getSiteText(currentLocale).ui;
  const base = localizedPath(currentLocale);

  return (
    <footer className="bg-[#102b25] px-5 py-10 text-white md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between">
        <Link
          href={base || "/"}
          className="inline-flex items-center gap-3 self-start rounded-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#f4c27d]/50"
        >
          <Image
            src={logo}
            width={48}
            height={48}
            alt={content.header.logoAlt}
            className="h-12 w-12 rounded-full border border-white/40 object-cover"
          />
          <span>
            <span className="block text-[17px] font-semibold">
              {hotelInfo.shortName}
            </span>
            <span className="mt-1 block text-[12px] text-white/50">
              {content.address}
            </span>
          </span>
        </Link>

        <div className="flex flex-wrap gap-x-6 gap-y-3 text-[13px] font-medium text-white/65">
          <a className="transition hover:text-white" href={`${base}/#rooms`}>
            {content.header.navRooms}
          </a>
          <a className="transition hover:text-white" href={`${base}/#booking`}>
            {content.header.navBooking}
          </a>
          <Link
            className="transition hover:text-[#f4c27d]"
            href={`/${currentLocale}/write-review`}
          >
            {ui.review}
          </Link>
          {getLandings(currentLocale).map((item) => (
            <Link key={item.slug} className="transition hover:text-white" href={`${base}/${item.slug}`}>
              {item.landing.navLabel}
            </Link>
          ))}
          <a
            className="transition hover:text-white"
            href={hotelInfo.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Maps
          </a>
        </div>

        <p className="text-[12px] text-white/40">
          © {new Date().getFullYear()} Uyut House · Osh
        </p>
      </div>
    </footer>
  );
};

export default Footer;
