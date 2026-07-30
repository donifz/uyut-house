import Cooperation from "@/components/Cooperation";
import Footer from "@/components/Footer";
import Layout from "@/components/Layout";
import LocalSeo from "@/components/LocalSeo";
import Rooms from "@/components/Rooms";
import { getPageContent } from "@/lib/seo";

export default function Home({ params }: { params: { locale: string } }) {
  const content = getPageContent(params.locale);

  return (
    <Layout locale={params.locale}>
      <main>
        <Rooms locale={params.locale}/>
        <section className="relative overflow-hidden bg-[#17352f] px-5 py-20 text-white md:px-8 md:py-24">
          <div className="absolute -right-24 -top-32 h-80 w-80 rounded-full border border-white/10" />
          <div className="absolute -right-8 -top-16 h-56 w-56 rounded-full border border-[#f4c27d]/20" />
          <div className="relative mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
            {content.features.map(({ title, text }, index) => (
              <div key={title} className="rounded-[22px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm md:p-7">
                <span className="text-[12px] font-semibold text-[#f4c27d]">0{index + 1}</span>
                <h3 className="mt-7 text-[24px] font-semibold">{title}</h3>
                <p className="mt-3 text-[15px] leading-7 text-white/65">{text}</p>
              </div>
            ))}
          </div>
        </section>
        <LocalSeo locale={params.locale}/>
        <Cooperation locale={params.locale}/>
        <Footer locale={params.locale}/>
      </main>
    </Layout>
  );
}
