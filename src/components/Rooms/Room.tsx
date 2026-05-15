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
        <article className="group overflow-hidden rounded-[8px] border border-[#e3ddd1] bg-white shadow-[0_18px_48px_rgba(45,56,50,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(45,56,50,0.12)]">
            <div className="relative aspect-[4/3] overflow-hidden bg-[#e9e1d5]">
                <Image
                    fill
                    sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"
                    src={room.image}
                    alt={`${room.title} ${content.imageAltSuffix}`}
                    className="object-cover transition duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute left-3 top-3 rounded-[6px] bg-white/90 px-3 py-2 text-[13px] font-semibold text-[#17352f] backdrop-blur">
                    {room.placesText}
                </div>
            </div>

            <div className="p-5">
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <p className="text-[13px] text-[#7a857e]">{content.roomLabel} {room.room}</p>
                        <h3 className="mt-1 text-[20px] font-semibold leading-7 text-[#17231f]">
                            {room.title}
                        </h3>
                    </div>
                    <p className="shrink-0 text-right text-[18px] font-semibold text-[#9b5e43]">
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
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-[6px] bg-[#17352f] px-4 py-3 text-[14px] font-semibold text-white transition hover:bg-[#9b5e43]"
                >
                    {content.bookingButton}
                </a>
            </div>
        </article>
    );
};

export default Room;
