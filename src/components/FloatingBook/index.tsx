import { hotelInfo } from "@/lib/seo";
import { getDesignText } from "@/lib/design-text";
import { WhatsAppIcon } from "@/components/SocialIcons";

/** Desktop: a booking button that stays in the corner while scrolling. */
const FloatingBook = ({ locale, href }: { locale: string; href?: string }) => (
    <a
        href={href || hotelInfo.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 hidden items-center gap-2 rounded-full bg-[#17352f] px-6 py-4 text-[15px] font-semibold text-white shadow-[0_18px_40px_rgba(23,53,47,0.35)] ring-1 ring-white/10 transition hover:-translate-y-1 hover:bg-[#9b5e43] md:inline-flex"
    >
        <WhatsAppIcon className="h-5 w-5" />
        {getDesignText(locale).floating}
    </a>
);

export default FloatingBook;
