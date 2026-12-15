import Amenities from "@/components/Amenities";
import Cooperation from "@/components/Cooperation";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Layout from "@/components/Layout";
import LocalSeo from "@/components/LocalSeo";
import Location from "@/components/Location";
import Rooms from "@/components/Rooms";
import Story from "@/components/Story";
import Testimonials from "@/components/Testimonials";
import { routeLocales } from "@/lib/seo";

export function generateStaticParams() {
  return routeLocales.map((locale) => ({ locale }));
}

export default function Home({ params }: { params: { locale: string } }) {
  return (
    <Layout locale={params.locale}>
      <main>
        <Story locale={params.locale} />
        <Rooms locale={params.locale} />
        <Gallery locale={params.locale} />
        <Testimonials locale={params.locale} />
        <Amenities locale={params.locale} />
        <LocalSeo locale={params.locale} />
        <Location locale={params.locale} />
        <Cooperation locale={params.locale} />
      </main>
      <Footer locale={params.locale} />
    </Layout>
  );
}
