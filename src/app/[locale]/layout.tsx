import '@/styles/globals.css'
import { Cormorant_Garamond, Manrope } from "next/font/google";

const display = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});
const sans = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-sans",
  display: "swap",
});
import {
  getLocaleSeo,
  getSeoMetadata,
  getStructuredData,
  stringifyJsonLd,
} from "@/lib/seo";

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
    <html lang={seo.htmlLang} className={`${display.variable} ${sans.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: stringifyJsonLd(structuredData),
          }}
        />
        {children}
      </body>
    </html>
  );
}
