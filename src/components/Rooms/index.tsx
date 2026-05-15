import Room from "./Room";
import room2 from "@/assets/images/room-2.jpg";
import room1 from "@/assets/images/room1.jpg";
import room3 from "@/assets/images/room3.jpg";
import room4 from "@/assets/images/room4.jpg";
import { StaticImageData } from "next/image";

export interface IRoom {
    room: number;
    price: number;
    place: number;
    person: number;
    image: StaticImageData;
    title: string;
}

const roomsData = [
    {
        room: 1,
        price: 3200,
        person: 800,
        place: 4,
        image: room1,
        title: "Четырехместный номер",
    },
    {
        room: 2,
        price: 1600,
        person: 800,
        place: 2,
        image: room2,
        title: "Двухместный номер",
    },
    {
        room: 3,
        price: 2400,
        person: 800,
        place: 3,
        image: room3,
        title: "Трехместный номер",
    },
    {
        room: 4,
        price: 1600,
        person: 1500,
        place: 2,
        image: room4,
        title: "Комфортный номер",
    },
] as IRoom[];

const Rooms = () => {
    return (
        <section id="rooms" className="bg-[#f7f4ee] px-5 py-20 md:px-8 md:py-24">
            <div className="mx-auto max-w-7xl">
                <div className="mb-10 grid gap-5 md:mb-14 md:grid-cols-[0.8fr_1.2fr] md:items-end">
                    <div>
                        <p className="mb-3 text-[15px] font-semibold text-[#9b5e43]">Номера</p>
                        <h2 className="max-w-xl text-[34px] font-semibold leading-tight text-[#17231f] md:text-[48px]">
                            Чистые комнаты с понятной ценой
                        </h2>
                    </div>
                    <p className="max-w-2xl text-[16px] leading-8 text-[#5f6b65] md:justify-self-end">
                        Выберите номер под свою поездку: от отдельного места до комнаты для семьи или небольшой компании.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
                    {roomsData.map((item) => (
                        <Room key={item.room} room={item} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Rooms;
