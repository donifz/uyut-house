import twogis from "@/assets/images/2gis.png";
import booking from "@/assets/images/booking.png";
import google from "@/assets/images/google-maps.png";
import ostrovok from "@/assets/images/ostrovok_logo_png.png";
import Image from "next/image";

const cooperData = [
    {
        name: "2GIS",
        href: "https://go.2gis.com/m7utj",
        icon: twogis,
    },
    {
        name: "Booking",
        href: "https://www.booking.com/hotel/kg/uiut-khostel-osh.ru.html",
        icon: booking,
    },
    {
        name: "Google maps",
        href: "https://g.co/kgs/9HQ7HGA",
        icon: google,
    },
    {
        name: "Ostrovok",
        href: "https://ostrovok.ru/hotel/kyrgyzstan/osh2/mid10479279/uyut_house_osh_hostel/",
        icon: ostrovok,
    },
];

const instagramUrl = "https://www.instagram.com/uyuthouse.osh/";

const Cooperation = () => {
    return (
        <section id="booking" className="bg-white px-5 py-20 md:px-8 md:py-24">
            <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
                <div>
                    <p className="mb-3 text-[15px] font-semibold text-[#9b5e43]">Бронирование</p>
                    <h2 className="text-[34px] font-semibold leading-tight text-[#17231f] md:text-[48px]">
                        Свяжитесь напрямую или выберите площадку
                    </h2>
                    <p className="mt-5 max-w-xl text-[16px] leading-8 text-[#5f6b65]">
                        Актуальную свободную комнату удобнее всего уточнить по телефону. Также нас можно найти в Instagram, на картах и сервисах бронирования.
                    </p>
                    <div className="mt-8 flex flex-col gap-3 text-[18px] font-semibold text-[#17352f]">
                        <a href="tel:+996553002992" className="transition hover:text-[#9b5e43]">
                            +996 553 00 29 92
                        </a>
                        <a href="tel:+996772100506" className="transition hover:text-[#9b5e43]">
                            +996 772 10 05 06
                        </a>
                        <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="transition hover:text-[#9b5e43]">
                            Instagram @uyuthouse.osh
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
                                    Открыть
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
