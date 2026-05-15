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
        <section id="booking" className="bg-white px-5 py-20 md:px-8 md:py-24">
            <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
                <div>
                    <p className="mb-3 text-[15px] font-semibold text-[#9b5e43]">{content.cooperation.eyebrow}</p>
                    <h2 className="text-[34px] font-semibold leading-tight text-[#17231f] md:text-[48px]">
                        {content.cooperation.title}
                    </h2>
                    <p className="mt-5 max-w-xl text-[16px] leading-8 text-[#5f6b65]">
                        {content.cooperation.description}
                    </p>
                    <div className="mt-8 flex flex-col gap-3 text-[18px] font-semibold text-[#17352f]">
                        <a href={hotelInfo.primaryPhoneHref} className="transition hover:text-[#9b5e43]">
                            {hotelInfo.phones[0]}
                        </a>
                        <a href="tel:+996772100506" className="transition hover:text-[#9b5e43]">
                            {hotelInfo.phones[1]}
                        </a>
                        <a
                            href={instagramUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 transition hover:text-[#9b5e43]"
                        >
                            <InstagramIcon className="h-5 w-5" />
                            Instagram @uyuthouse.osh
                        </a>
                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 transition hover:text-[#9b5e43]"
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
                            className="group flex items-center gap-4 rounded-[8px] border border-[#e3ddd1] bg-[#f7f4ee] p-4 transition hover:-translate-y-1 hover:border-[#cdbfa9] hover:bg-white hover:shadow-[0_18px_48px_rgba(45,56,50,0.08)]"
                        >
                            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[8px] bg-white">
                                <Image width={42} height={42} src={item.icon} alt={item.name} className="h-10 w-10 object-contain" />
                            </span>
                            <span>
                                <span className="block text-[18px] font-semibold text-[#17231f]">{item.name}</span>
                                <span className="mt-1 block text-[13px] text-[#647069] transition group-hover:text-[#9b5e43]">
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
