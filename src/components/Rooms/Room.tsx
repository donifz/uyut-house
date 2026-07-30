import Image from "next/image";
import { IRoom } from ".";
import { getPageContent, hotelInfo } from "@/lib/seo";

const Room = ({
    room,
    content,
}: {
    room: IRoom;
    content: ReturnType<typeof getPageContent>["rooms"];
}) => {
    const whatsappUrl = `${hotelInfo.whatsappUrl}?text=${encodeURIComponent(
        `${content.bookingMessage}${room.room}`,
    )}`;

    return (
        <article className="group overflow-hidden rounded-[22px] border border-[#17352f]/10 bg-white shadow-[0_18px_48px_rgba(45,56,50,0.07)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_64px_rgba(45,56,50,0.13)]">
            <div className="relative aspect-[4/3] overflow-hidden bg-[#e9e1d5]">
                <Image
                    fill
                    sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"
                    src={room.image}
                    alt={`${room.title} ${content.imageAltSuffix}`}
                    className="object-cover transition duration-700 group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#17352f]/35 via-transparent to-transparent" />
                <div className="absolute left-3 top-3 rounded-full border border-white/60 bg-white/90 px-3 py-2 text-[12px] font-semibold text-[#17352f] backdrop-blur">
                    {room.placesText}
                </div>
            </div>

            <div className="p-5">
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <p className="text-[13px] text-[#7a857e]">{content.roomLabel} {room.room}</p>
                        <h3 className="mt-1 text-[19px] font-semibold leading-6 text-[#17231f]">
                            {room.title}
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
                        <p className="mt-1 text-[16px] font-semibold text-[#17231f]">{room.place}</p>
                    </div>
                    <div>
                        <p>{content.perPersonLabel}</p>
                        <p className="mt-1 text-[16px] font-semibold text-[#17231f]">{room.person} {content.currencyLabel}</p>
                    </div>
                </div>

                <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#17352f] px-4 py-3.5 text-[14px] font-semibold text-white transition hover:bg-[#9b5e43]"
                >
                    {content.bookingButton}
                </a>
            </div>
        </article>
    );
};

export default Room;
