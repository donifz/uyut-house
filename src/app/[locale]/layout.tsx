import '@/styles/globals.css'
import Layout from "../../components/Layout";
import {
  getLocaleSeo,
  getSeoMetadata,
  getStructuredData,
  stringifyJsonLd,
} from "@/lib/seo";
import { SpeedInsights } from '@vercel/speed-insights/next';

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}) {
  return getSeoMetadata(params.locale);
}

export default function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: { locale: string };
}>) {
  const seo = getLocaleSeo(params.locale);
  const structuredData = getStructuredData(params.locale);

  return (
    <html lang={seo.htmlLang}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: stringifyJsonLd(structuredData),
          }}
        />
        <Layout locale={params.locale}>
          {children}
        </Layout>
        <SpeedInsights />
      </body>
    </html>
  );
}
