import Image from "next/image";
import Link from "next/link";
import hall from "@/assets/images/holl.jpg";
import { getPageContent, localizedPath } from "@/lib/seo";
import { getRooms, roomPath } from "@/lib/rooms";
import { getSiteText } from "@/lib/site-text";

const Gallery = ({ locale }: { locale: string }) => {
    const text = getSiteText(locale).gallery;
    const suffix = getPageContent(locale).rooms.imageAltSuffix;
    const rooms = getRooms(locale);

    return (
        <section className="bg-white px-5 py-20 md:px-8 md:py-28">
            <div className="mx-auto max-w-7xl">
                <div className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
                    <div>
                        <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#9b5e43]">{text.eyebrow}</p>
                        <h2 className="text-[36px] font-semibold leading-[1.08] tracking-[-0.03em] text-[#17231f] md:text-[52px]">{text.title}</h2>
                    </div>
                    <p className="max-w-md text-[16px] leading-8 text-[#5f6b65]">{text.description}</p>
                </div>

                <div className="grid auto-rows-[180px] grid-cols-2 gap-3 md:auto-rows-[220px] md:grid-cols-4 md:gap-4">
                    <figure className="group relative col-span-2 row-span-2 overflow-hidden rounded-[24px] bg-[#e9e1d5]">
                        <Image
                            src={hall}
                            alt={text.hall}
                            fill
                            placeholder="blur"
                            sizes="(min-width: 768px) 50vw, 100vw"
                            className="object-cover transition duration-700 group-hover:scale-[1.04]"
                        />
                        <figcaption className="absolute bottom-4 left-4 rounded-full bg-white/90 px-4 py-2 text-[13px] font-semibold text-[#17352f] backdrop-blur">
                            {text.hall}
                        </figcaption>
                    </figure>
                    {rooms.map((room) => (
                        <Link
                            key={room.slug}
                            href={`${localizedPath(locale)}${roomPath(room.slug)}`}
                            className="group relative overflow-hidden rounded-[24px] bg-[#e9e1d5]"
                        >
                            <Image
                                src={room.image}
                                alt={`${room.title} ${suffix}`}
                                fill
                                placeholder="blur"
                                sizes="(min-width: 768px) 25vw, 50vw"
                                className="object-cover transition duration-700 group-hover:scale-[1.06]"
                            />
                            <span className="absolute inset-0 bg-gradient-to-t from-[#0f2a24]/70 via-transparent to-transparent" />
                            <span className="absolute bottom-3 left-4 right-4 text-[14px] font-semibold text-white">{room.title}</span>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Gallery;
