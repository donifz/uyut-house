import { getSiteText, type AmenityIcon } from "@/lib/site-text";

const paths: Record<AmenityIcon, JSX.Element> = {
    wifi: (
        <>
            <path d="M5 12.55a11 11 0 0 1 14 0" />
            <path d="M1.42 9a16 16 0 0 1 21.16 0" />
            <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
            <circle cx="12" cy="20" r="1" />
        </>
    ),
    kitchen: (
        <>
            <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
            <path d="M7 2v20" />
            <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
        </>
    ),
    tea: (
        <>
            <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
            <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
            <path d="M6 2v2M10 2v2M14 2v2" />
        </>
    ),
    laundry: (
        <>
            <rect x="3" y="2" width="18" height="20" rx="2" />
            <circle cx="12" cy="13" r="5" />
            <path d="M7 6h.01M11 6h.01" />
        </>
    ),
    shower: (
        <>
            <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
        </>
    ),
    quiet: (
        <>
            <path d="M3 10.5 12 3l9 7.5" />
            <path d="M5 9.5V21h14V9.5" />
            <path d="M10 21v-6h4v6" />
        </>
    ),
};

const Amenities = ({ locale }: { locale: string }) => {
    const text = getSiteText(locale).amenities;

    return (
        <section className="relative overflow-hidden bg-[#17352f] px-5 py-20 text-white md:px-8 md:py-28">
            <div className="absolute -right-24 -top-32 h-80 w-80 rounded-full border border-white/10" />
            <div className="absolute -right-8 -top-16 h-56 w-56 rounded-full border border-[#f4c27d]/20" />
            <div className="relative mx-auto max-w-7xl">
                <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#f4c27d]">{text.eyebrow}</p>
                <h2 className="max-w-2xl text-[36px] font-semibold leading-[1.08] tracking-[-0.03em] md:text-[52px]">{text.title}</h2>
                <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {text.items.map((item) => (
                        <div
                            key={item.title}
                            className="flex gap-5 rounded-[22px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition hover:bg-white/[0.08]"
                        >
                            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#f4c27d]/15 text-[#f4c27d]">
                                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                                    {paths[item.icon]}
                                </svg>
                            </span>
                            <span>
                                <span className="block text-[18px] font-semibold">{item.title}</span>
                                <span className="mt-1.5 block text-[14px] leading-6 text-white/65">{item.text}</span>
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Amenities;
