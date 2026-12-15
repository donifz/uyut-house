import Image from "next/image";
import hall from "@/assets/images/holl.jpg";
import { getDesignText } from "@/lib/design-text";
import { getSiteText } from "@/lib/site-text";

const Story = ({ locale }: { locale: string }) => {
    const text = getDesignText(locale).story;
    const alt = getSiteText(locale).gallery.hall;

    return (
        <section className="overflow-hidden bg-[#f7f4ee] px-5 py-20 md:px-8 md:py-32">
            <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
                <div className="reveal relative">
                    <div className="relative aspect-[4/5] overflow-hidden rounded-[200px_200px_28px_28px] shadow-[0_40px_90px_rgba(23,53,47,0.18)]">
                        <Image src={hall} alt={alt} fill placeholder="blur" sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
                    </div>
                    <div className="absolute -bottom-6 -right-2 rounded-[22px] bg-[#17352f] px-6 py-5 text-white shadow-2xl md:-right-8">
                        <p className="font-display text-[40px] leading-none text-[#f4c27d]">{text.stats[2].value}</p>
                        <p className="mt-1 text-[13px] text-white/70">{text.stats[2].label}</p>
                    </div>
                </div>
                <div className="reveal">
                    <p className="mb-5 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#9b5e43]">{text.eyebrow}</p>
                    <h2 className="text-[44px] text-[#17231f] md:text-[64px]">{text.title}</h2>
                    <div className="mt-7 space-y-5 text-[17px] leading-8 text-[#4b5852]">
                        {text.text.map((p) => (
                            <p key={p}>{p}</p>
                        ))}
                    </div>
                    <div className="mt-10 grid grid-cols-3 gap-3 border-t border-[#17352f]/10 pt-8">
                        {text.stats.map((s) => (
                            <div key={s.label}>
                                <p className="font-display text-[30px] font-semibold leading-none text-[#17352f] md:text-[38px]">{s.value}</p>
                                <p className="mt-2 text-[13px] leading-5 text-[#6d7974]">{s.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Story;
