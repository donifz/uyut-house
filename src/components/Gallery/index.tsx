import hall from "@/assets/images/holl.jpg";
import { getPageContent } from "@/lib/seo";
import { getRooms } from "@/lib/rooms";
import { getSiteText } from "@/lib/site-text";
import { getDesignText } from "@/lib/design-text";
import Lightbox, { type GalleryItem } from "./Lightbox";

const Gallery = ({ locale }: { locale: string }) => {
    const text = getSiteText(locale).gallery;
    const suffix = getPageContent(locale).rooms.imageAltSuffix;
    const items: GalleryItem[] = [
        { src: hall, alt: text.hall, caption: text.hall },
        ...getRooms(locale).map((room) => ({ src: room.image, alt: `${room.title} ${suffix}`, caption: room.title })),
    ];

    return (
        <section className="bg-white px-5 py-20 md:px-8 md:py-28">
            <div className="mx-auto max-w-7xl">
                <div className="reveal mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
                    <div>
                        <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#9b5e43]">{text.eyebrow}</p>
                        <h2 className="text-[44px] text-[#17231f] md:text-[64px]">{text.title}</h2>
                    </div>
                    <p className="max-w-md text-[16px] leading-8 text-[#5f6b65]">{text.description}</p>
                </div>
                <Lightbox items={items} closeLabel={getDesignText(locale).galleryClose} />
            </div>
        </section>
    );
};

export default Gallery;
