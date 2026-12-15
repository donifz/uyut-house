import Image from "next/image";
import Link from "next/link";
import { getPageContent, hotelInfo, localizedPath } from "@/lib/seo";
import { roomPath, type RoomView } from "@/lib/rooms";
import { getSiteText } from "@/lib/site-text";

export function roomWhatsappUrl(locale: string, room: RoomView) {
    const content = getPageContent(locale);
    return `${hotelInfo.whatsappUrl}?text=${encodeURIComponent(`${content.rooms.bookingMessage}${room.number}`)}`;
}

const Room = ({ room, locale }: { room: RoomView; locale: string }) => {
    const content = getPageContent(locale).rooms;
    const text = getSiteText(locale);
    const href = `${localizedPath(locale)}${roomPath(room.slug)}`;

    return (
        <article className="reveal group flex flex-col overflow-hidden rounded-[22px] border border-[#17352f]/10 bg-white shadow-[0_18px_48px_rgba(45,56,50,0.07)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_64px_rgba(45,56,50,0.13)]">
            <Link href={href} className="relative block aspect-[4/3] overflow-hidden bg-[#e9e1d5]" aria-label={room.title}>
                <Image
                    fill
                    sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"
                    src={room.image}
                    alt={`${room.title} ${content.imageAltSuffix}`}
                    placeholder="blur"
                    className="object-cover transition duration-700 group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#17352f]/35 via-transparent to-transparent" />
                <div className="absolute left-3 top-3 rounded-full border border-white/60 bg-white/90 px-3 py-2 text-[12px] font-semibold text-[#17352f] backdrop-blur">
                    {room.placesText}
                </div>
            </Link>

            <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <p className="text-[13px] text-[#7a857e]">{content.roomLabel} {room.number}</p>
                        <h3 className="mt-1 text-[19px] font-semibold leading-6 text-[#17231f]">
                            <Link href={href} className="transition hover:text-[#9b5e43]">{room.title}</Link>
                        </h3>
                    </div>
                    <p className="shrink-0 text-right text-[19px] font-semibold text-[#9b5e43]">
                        {room.price}
                        <span className="block text-[12px] font-medium text-[#7a857e]">{content.currencyLabel}</span>
                    </p>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-2 border-t border-[#eee8dd] pt-4 text-[13px] text-[#647069]">
                    <div>
                        <p>{content.placesLabel}</p>
                        <p className="mt-1 text-[16px] font-semibold text-[#17231f]">{room.places}</p>
                    </div>
                    <div>
                        <p>{content.perPersonLabel}</p>
                        <p className="mt-1 text-[16px] font-semibold text-[#17231f]">{room.person} {content.currencyLabel}</p>
                    </div>
                </div>

                <div className="mt-auto grid gap-2 pt-5">
                    <a
                        href={roomWhatsappUrl(locale, room)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#17352f] px-4 text-[14px] font-semibold text-white transition hover:bg-[#9b5e43]"
                    >
                        {content.bookingButton}
                    </a>
                    <Link
                        href={href}
                        className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#17352f]/15 px-4 text-[14px] font-semibold text-[#17352f] transition hover:border-[#9b5e43] hover:text-[#9b5e43]"
                    >
                        {text.ui.more}
                    </Link>
                </div>
            </div>
        </article>
    );
};

export default Room;
