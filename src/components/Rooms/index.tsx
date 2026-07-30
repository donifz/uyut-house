import Room from "./Room";
import room2 from "@/assets/images/room-2.jpg";
import room1 from "@/assets/images/room1.jpg";
import room3 from "@/assets/images/room3.jpg";
import room4 from "@/assets/images/room4.jpg";
import { StaticImageData } from "next/image";
import { getPageContent, roomOffers } from "@/lib/seo";

export interface IRoom {
    room: number;
    price: number;
    place: number;
    person: number;
    image: StaticImageData;
    title: string;
    placesText: string;
}

const roomImages = [
    {
        room: 1,
        image: room1,
    },
    {
        room: 2,
        image: room2,
    },
    {
        room: 3,
        image: room3,
    },
    {
        room: 4,
        image: room4,
    },
] as const;

const Rooms = ({ locale }: { locale: string }) => {
    const content = getPageContent(locale);
    const roomsData = roomImages.map((item, index) => ({
        room: item.room,
        image: item.image,
        title: content.rooms.items[index].title,
        placesText: content.rooms.items[index].placesText,
        price: roomOffers[index].roomPrice,
        person: roomOffers[index].personPrice,
        place: roomOffers[index].places,
    }));

    return (
        <section id="rooms" className="bg-[#f7f4ee] px-5 py-20 md:px-8 md:py-28">
            <div className="mx-auto max-w-7xl">
                <div className="mb-10 grid gap-5 md:mb-14 md:grid-cols-[0.8fr_1.2fr] md:items-end">
                    <div>
                        <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#9b5e43]">{content.rooms.eyebrow}</p>
                        <h2 className="max-w-xl text-[36px] font-semibold leading-[1.08] tracking-[-0.03em] text-[#17231f] md:text-[52px]">
                            {content.rooms.title}
                        </h2>
                    </div>
                    <p className="max-w-2xl text-[16px] leading-8 text-[#5f6b65] md:justify-self-end">
                        {content.rooms.description}
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
                    {roomsData.map((item) => (
                        <Room key={item.room} room={item} content={content.rooms} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Rooms;
