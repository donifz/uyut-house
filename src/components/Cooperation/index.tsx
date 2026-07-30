import twogis from "@/assets/images/2gis.png";
import booking from "@/assets/images/booking.png";
import google from "@/assets/images/google-maps.png";
import ostrovok from "@/assets/images/ostrovok_logo_png.png";
import Image from "next/image";
import { getPageContent, hotelInfo } from "@/lib/seo";
import { InstagramIcon, WhatsAppIcon } from "@/components/SocialIcons";

const cooperData = [
    {
        name: "2GIS",
        href: hotelInfo.twoGisUrl,
        icon: twogis,
    },
    {
        name: "Booking",
        href: hotelInfo.bookingUrl,
        icon: booking,
    },
    {
        name: "Google maps",
        href: hotelInfo.googleMapsUrl,
        icon: google,
    },
    {
        name: "Ostrovok",
        href: hotelInfo.ostrovokUrl,
        icon: ostrovok,
    },
];

const instagramUrl = hotelInfo.instagramUrl;
const whatsappUrl = hotelInfo.whatsappUrl;

const Cooperation = ({ locale }: { locale: string }) => {
    const content = getPageContent(locale);

    return (
        <section id="booking" className="bg-[#f7f4ee] px-5 py-20 md:px-8 md:py-28">
            <div className="mx-auto grid max-w-7xl gap-10 overflow-hidden rounded-[28px] bg-[#17352f] p-6 text-white shadow-[0_30px_80px_rgba(23,53,47,0.16)] md:p-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:p-14">
                <div>
                    <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#f4c27d]">{content.cooperation.eyebrow}</p>
                    <h2 className="text-[36px] font-semibold leading-[1.08] tracking-[-0.03em] text-white md:text-[52px]">
                        {content.cooperation.title}
                    </h2>
                    <p className="mt-5 max-w-xl text-[16px] leading-8 text-white/65">
                        {content.cooperation.description}
                    </p>
                    <div className="mt-8 flex flex-col gap-3 text-[17px] font-semibold text-white">
                        <a href={hotelInfo.primaryPhoneHref} className="transition hover:text-[#f4c27d]">
                            {hotelInfo.phones[0]}
                        </a>
                        <a href="tel:+996772100506" className="transition hover:text-[#f4c27d]">
                            {hotelInfo.phones[1]}
                        </a>
                        <a
                            href={instagramUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 transition hover:text-[#f4c27d]"
                        >
                            <InstagramIcon className="h-5 w-5" />
                            Instagram @uyuthouse.osh
                        </a>
                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 transition hover:text-[#f4c27d]"
                        >
                            <WhatsAppIcon className="h-5 w-5" />
                            WhatsApp {hotelInfo.phones[0]}
                        </a>
                    </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                    {cooperData.map((item) => (
                        <a
                            key={item.name}
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-center gap-4 rounded-[18px] border border-white/10 bg-white/[0.06] p-4 transition hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.1]"
                        >
                            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[14px] bg-white">
                                <Image width={42} height={42} src={item.icon} alt={item.name} className="h-10 w-10 object-contain" />
                            </span>
                            <span>
                                <span className="block text-[18px] font-semibold text-white">{item.name}</span>
                                <span className="mt-1 block text-[13px] text-white/50 transition group-hover:text-[#f4c27d]">
                                    {content.cooperation.openLabel}
                                </span>
                            </span>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Cooperation;
