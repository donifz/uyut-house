import { hotelInfo, normalizeLocale } from "@/lib/seo";
import { ratings } from "@/lib/design-text";
import { getSiteText } from "@/lib/site-text";
import { getTestimonialLabels, testimonials } from "@/lib/testimonials";

const Stars = () => (
    <span className="tracking-[2px] text-[#e6a545]" aria-label="5/5">
        ★★★★★
    </span>
);

const Testimonials = ({ locale }: { locale: string }) => {
    const lang = normalizeLocale(locale);
    const text = getSiteText(locale).reviews;
    const label = getTestimonialLabels(locale);

    return (
        <section id="reviews" className="bg-[#f7f4ee] px-5 py-20 md:px-8 md:py-28">
            <div className="mx-auto max-w-7xl">
                <div className="reveal mb-12 grid gap-8 md:mb-16 lg:grid-cols-[1.2fr_1fr] lg:items-end">
                    <div>
                        <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#9b5e43]">{text.eyebrow}</p>
                        <h2 className="text-[44px] text-[#17231f] md:text-[64px]">{text.title}</h2>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        {[
                            { r: ratings.google, count: label.reviewsCount, href: hotelInfo.googleReviewUrl },
                            { r: ratings.twoGis, count: label.ratingsCount, href: hotelInfo.twoGisReviewsUrl },
                        ].map(({ r, count, href }) => (
                            <a
                                key={r.label}
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="rounded-[22px] bg-white p-5 shadow-[0_18px_50px_rgba(23,53,47,0.08)] transition hover:-translate-y-1"
                            >
                                <p className="font-display text-[48px] font-semibold leading-none text-[#17352f]">{r.value}</p>
                                <p className="mt-2 text-[13px] text-[#e6a545]">★★★★★</p>
                                <p className="mt-1 text-[14px] font-semibold text-[#17352f]">
                                    {r.label} <span className="font-normal text-[#6d7974]">· {count}</span>
                                </p>
                            </a>
                        ))}
                    </div>
                </div>

                <div className="columns-1 gap-4 md:columns-2 lg:columns-3">
                    {[...testimonials].sort((a, b) => Number(b.lang === lang) - Number(a.lang === lang)).map((q) => {
                        const translation = q.lang === lang ? undefined : q.translation[lang];
                        return (
                            <figure
                                key={q.name}
                                className="reveal mb-4 break-inside-avoid rounded-[24px] border border-[#17352f]/[0.06] bg-white p-6 shadow-[0_14px_40px_rgba(23,53,47,0.06)] md:p-7"
                            >
                                <Stars />
                                <blockquote className="mt-4 font-display text-[22px] leading-[1.35] text-[#17231f]" lang={q.lang}>
                                    «{q.text}»
                                </blockquote>
                                {translation && (
                                    <p className="mt-3 border-l-2 border-[#f4c27d] pl-3 text-[14px] leading-6 text-[#6d7974]">
                                        <span className="font-semibold">{label.translation}:</span> {translation}
                                    </p>
                                )}
                                <figcaption className="mt-5 flex items-center gap-3 text-[14px]">
                                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#17352f] font-semibold text-[#f4c27d]">
                                        {q.name[0]}
                                    </span>
                                    <span>
                                        <span className="block font-semibold text-[#17352f]">{q.name}</span>
                                        <span className="text-[#6d7974]">
                                            {label.via} · {q.date}
                                        </span>
                                    </span>
                                </figcaption>
                            </figure>
                        );
                    })}
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <a
                        href={hotelInfo.googleReviewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex justify-center rounded-xl bg-[#17352f] px-7 py-4 text-[15px] font-semibold text-white transition hover:bg-[#9b5e43]"
                    >
                        {label.leave}
                    </a>
                    <a
                        href={hotelInfo.twoGisReviewsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex justify-center rounded-xl border border-[#17352f]/20 px-7 py-4 text-[15px] font-semibold text-[#17352f] transition hover:border-[#17352f]"
                    >
                        {text.twoGis}
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
