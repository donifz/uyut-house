import Link from "next/link";
import { getPageContent, localizedPath } from "@/lib/seo";
import { getLandings } from "@/lib/landings";

const LocalSeo = ({ locale }: { locale: string }) => {
  const content = getPageContent(locale);

  return (
    <section className="bg-white px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <div>
          <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#9b5e43]">
            {content.localSeo.eyebrow}
          </p>
          <h2 className="max-w-2xl text-[36px] font-semibold leading-[1.08] tracking-[-0.03em] text-[#17231f] md:text-[52px]">
            {content.localSeo.title}
          </h2>
          <div className="mt-6 space-y-5 text-[16px] leading-8 text-[#5f6b65]">
            {content.localSeo.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            {getLandings(locale).map((item) => (
              <Link
                key={item.slug}
                href={`${localizedPath(locale)}/${item.slug}`}
                className="inline-flex min-h-[44px] items-center rounded-full border border-[#17352f]/15 bg-[#f7f4ee] px-5 text-[14px] font-semibold text-[#17352f] transition hover:border-[#9b5e43] hover:text-[#9b5e43]"
              >
                {item.landing.navLabel}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <div className="grid gap-3 md:grid-cols-3">
            {content.localSeo.highlights.map((item) => (
              <article
                key={item.title}
                className="rounded-[18px] border border-[#17352f]/10 bg-[#f7f4ee] p-5 transition hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(23,53,47,0.08)]"
              >
                <h3 className="text-[18px] font-semibold text-[#17231f]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[14px] leading-7 text-[#647069]">
                  {item.text}
                </p>
              </article>
            ))}
          </div>

          <div id="faq" className="mt-6 overflow-hidden rounded-[20px] border border-[#17352f]/10 bg-white shadow-[0_18px_48px_rgba(23,53,47,0.06)]">
            {content.localSeo.faqs.map((item, index) => (
              <details
                key={item.question}
                className="group border-b border-[#17352f]/10 p-5 transition open:bg-[#f7f4ee] last:border-b-0"
                open={index === 0}
              >
                <summary className="cursor-pointer list-none text-[17px] font-semibold leading-7 text-[#17231f] marker:hidden">
                  <span className="flex items-center justify-between gap-4">
                    {item.question}
                    <span className="text-[22px] font-normal text-[#9b5e43] transition group-open:rotate-45">
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-3 max-w-3xl text-[15px] leading-7 text-[#647069]">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocalSeo;
