import { hotelInfo } from "@/lib/seo";
import { getSiteText } from "@/lib/site-text";
import { WhatsAppIcon } from "@/components/SocialIcons";

/** Always-visible call / WhatsApp buttons on phones. */
const MobileBar = ({ locale, whatsappHref }: { locale: string; whatsappHref?: string }) => {
    const text = getSiteText(locale).ui;

    return (
        <>
            <div className="h-20 md:hidden" aria-hidden />
            <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[#17352f]/10 bg-white/90 p-3 backdrop-blur-md md:hidden">
                <div className="grid grid-cols-2 gap-2">
                    <a
                        href={hotelInfo.primaryPhoneHref}
                        className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#17352f]/15 text-[15px] font-semibold text-[#17352f]"
                    >
                        {text.call}
                    </a>
                    <a
                        href={whatsappHref || hotelInfo.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#25d366] text-[15px] font-semibold text-white"
                    >
                        <WhatsAppIcon />
                        {text.whatsapp}
                    </a>
                </div>
            </div>
        </>
    );
};

export default MobileBar;
