import Cooperation from "@/components/Cooperation";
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
        <section className="bg-[#17352f] px-5 py-16 text-white md:px-8">
          <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
            {content.features.map(({ title, text }) => (
              <div key={title} className="border-t border-white/20 pt-5">
                <h3 className="text-[22px] font-semibold">{title}</h3>
                <p className="mt-3 text-[15px] leading-7 text-white/70">{text}</p>
              </div>
            ))}
          </div>
        </section>
        <LocalSeo locale={params.locale}/>
        <Cooperation locale={params.locale}/>
      </main>
    </Layout>
  );
}
