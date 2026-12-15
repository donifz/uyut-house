import Room from "./Room";
import { getPageContent } from "@/lib/seo";
import { getRooms } from "@/lib/rooms";

const Rooms = ({ locale }: { locale: string }) => {
    const content = getPageContent(locale);
    const rooms = getRooms(locale);

    return (
        <section id="rooms" className="scroll-mt-6 bg-[#f7f4ee] px-5 py-20 md:px-8 md:py-28">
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
                    {rooms.map((item) => (
                        <Room key={item.slug} room={item} locale={locale} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Rooms;
