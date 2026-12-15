import { hotelInfo } from "@/lib/seo";
import { getSiteText } from "@/lib/site-text";

const Location = ({ locale }: { locale: string }) => {
    const text = getSiteText(locale);

    return (
        <section id="map" className="scroll-mt-6 bg-[#f7f4ee] px-5 pb-4 pt-20 md:px-8 md:pt-28">
            <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.9fr_1.1fr]">
                <div className="flex flex-col justify-between gap-6">
                    <div className="rounded-[28px] bg-white p-7 shadow-[0_18px_48px_rgba(23,53,47,0.07)] md:p-10">
                        <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#9b5e43]">{text.location.eyebrow}</p>
                        <h2 className="text-[32px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#17231f] md:text-[44px]">{text.location.title}</h2>
                        <p className="mt-5 text-[16px] leading-8 text-[#5f6b65]">{text.location.text}</p>
                        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                            <a
                                href={hotelInfo.googleMapsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#17352f] px-5 text-[14px] font-semibold text-white transition hover:bg-[#9b5e43]"
                            >
                                {text.location.googleMaps}
                            </a>
                            <a
                                href={hotelInfo.twoGisUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#17352f]/15 px-5 text-[14px] font-semibold text-[#17352f] transition hover:border-[#9b5e43] hover:text-[#9b5e43]"
                            >
                                {text.location.twoGis}
                            </a>
                        </div>
                    </div>

                    <div className="rounded-[28px] bg-[#f4c27d] p-7 text-[#17352f] md:p-10">
                        <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#17352f]/70">{text.reviews.eyebrow}</p>
                        <p className="text-[26px] font-semibold leading-tight tracking-[-0.02em] md:text-[30px]">
                            <span aria-hidden className="mr-2">★★★★★</span>
                            {text.reviews.title}
                        </p>
                        <p className="mt-4 text-[15px] leading-7 text-[#17352f]/80">{text.reviews.text}</p>
                        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                            <a
                                href={hotelInfo.googleReviewUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#17352f] px-5 text-[14px] font-semibold text-white transition hover:bg-white hover:text-[#17352f]"
                            >
                                {text.reviews.google}
                            </a>
                            <a
                                href={hotelInfo.twoGisReviewsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#17352f]/25 px-5 text-[14px] font-semibold transition hover:bg-white"
                            >
                                {text.reviews.twoGis}
                            </a>
                        </div>
                    </div>
                </div>

                <div className="min-h-[360px] overflow-hidden rounded-[28px] border border-[#17352f]/10 bg-[#e9e1d5] shadow-[0_18px_48px_rgba(23,53,47,0.07)]">
                    <iframe
                        title={text.location.mapTitle}
                        src={hotelInfo.mapEmbedUrl}
                        className="h-full min-h-[360px] w-full border-0"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    />
                </div>
            </div>
        </section>
    );
};

export default Location;
