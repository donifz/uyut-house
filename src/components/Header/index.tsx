import Image from "next/image";
import logo from "@/assets/images/uyut_logo.jpg";
import heroImage from "@/assets/images/home.jpg";

const bookingFacts = [
    { label: "Заезд", value: "12:00" },
    { label: "Отъезд", value: "12:00" },
    { label: "Стоимость", value: "от 800 сом" },
    { label: "Адрес", value: "Ош, ул. Алиева 49" },
];

const phones = ["+996 553 00 29 92", "+996 772 10 05 06"];
const instagramUrl = "https://www.instagram.com/uyuthouse.osh/";

const Header = () => {
    return (
        <div className="bg-[#f7f4ee]">
            <section className="relative min-h-[560px] overflow-hidden bg-[#17352f] text-white md:min-h-[640px]">
                <Image
                    src={heroImage}
                    alt="Гостиная хостела Уют хаус"
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(13,31,28,0.88)_0%,rgba(13,31,28,0.62)_44%,rgba(13,31,28,0.18)_100%)]" />

                <div className="relative mx-auto flex min-h-[560px] max-w-7xl flex-col px-5 md:min-h-[640px] md:px-8 lg:px-10">
                    <header className="flex h-20 items-center justify-between gap-5 md:h-24">
                        <a href="#" className="flex items-center gap-3" aria-label="Уют хаус">
                            <Image
                                src={logo}
                                width={52}
                                height={52}
                                alt="Логотип Уют хаус"
                                className="rounded-full border border-white/30"
                            />
                            <span className="text-[18px] font-semibold leading-none md:text-[20px]">
                                Уют хаус
                            </span>
                        </a>

                        <nav className="hidden items-center gap-7 text-[14px] text-white/80 md:flex">
                            <a className="transition hover:text-white" href="#rooms">
                                Номера
                            </a>
                            <a className="transition hover:text-white" href="#booking">
                                Бронирование
                            </a>
                            <a
                                className="transition hover:text-white"
                                href="https://g.co/kgs/9HQ7HGA"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Карта
                            </a>
                            <a
                                className="transition hover:text-white"
                                href={instagramUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Instagram
                            </a>
                        </nav>

                        <a
                            href="tel:+996553002992"
                            className="hidden rounded-[6px] border border-white/40 px-5 py-3 text-[14px] font-semibold text-white transition hover:border-white hover:bg-white hover:text-[#17352f] sm:inline-flex"
                        >
                            Позвонить
                        </a>
                    </header>

                    <div className="flex flex-1 items-center py-12 md:py-16">
                        <div className="max-w-3xl">
                            <p className="mb-5 text-[15px] font-medium text-[#f4c27d]">
                                Хостел в Оше
                            </p>
                            <h1 className="max-w-3xl text-[42px] font-semibold leading-[1.02] text-white md:text-[66px] lg:text-[76px]">
                                Уютный хостел для спокойной остановки
                            </h1>
                            <p className="mt-6 max-w-2xl text-[17px] leading-8 text-white/80 md:text-[19px]">
                                Чистые комнаты, мягкий свет и понятные условия для гостей, которым нужен комфортный ночлег без лишней суеты.
                            </p>
                            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                                <a
                                    href="tel:+996553002992"
                                    className="inline-flex justify-center rounded-[6px] bg-[#f4c27d] px-6 py-4 text-[15px] font-semibold text-[#17352f] transition hover:bg-white"
                                >
                                    Позвонить
                                </a>
                                <a
                                    href="#rooms"
                                    className="inline-flex justify-center rounded-[6px] border border-white/40 px-6 py-4 text-[15px] font-semibold text-white transition hover:border-white hover:bg-white/10"
                                >
                                    Смотреть номера
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-[#17352f] px-5 py-4 md:px-8">
                <div className="mx-auto grid max-w-7xl gap-px overflow-hidden rounded-[8px] border border-white/10 bg-white/10 md:grid-cols-4">
                    {bookingFacts.map((item) => (
                        <div key={item.label} className="bg-[#17352f] px-5 py-5 text-white">
                            <p className="text-[13px] text-white/60">{item.label}</p>
                            <p className="mt-1 text-[18px] font-semibold leading-7">{item.value}</p>
                        </div>
                    ))}
                </div>
                <div className="mx-auto mt-4 flex max-w-7xl flex-col gap-2 text-[15px] text-white/70 sm:flex-row sm:items-center sm:justify-between">
                    <p>Быстрое бронирование по телефону</p>
                    <div className="flex flex-col gap-1 font-semibold text-white sm:flex-row sm:gap-5">
                        {phones.map((phone) => (
                            <a key={phone} href={`tel:${phone.replace(/\s/g, "")}`} className="transition hover:text-[#f4c27d]">
                                {phone}
                            </a>
                        ))}
                        <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="transition hover:text-[#f4c27d]">
                            Instagram
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Header;
