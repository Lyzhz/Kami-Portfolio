import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist } from "next/font/google";
import { BEHANCE_URL, LINKEDIN_URL } from "@/lib/content";
import { LangProvider } from "@/components/LangProvider";
import "./globals.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://camila-brito.vercel.app";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f4f3" },
    { media: "(prefers-color-scheme: dark)", color: "#131112" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Camila Brito · Designer Gráfica",
    template: "%s · Camila Brito",
  },
  description:
    "Portfólio de Camila Brito, designer gráfica em São Paulo. Identidade visual, social media e design editorial para marcas que querem ser lembradas.",
  keywords: [
    "Camila Brito",
    "designer gráfica",
    "identidade visual",
    "social media",
    "design gráfico",
    "branding",
    "portfólio",
    "São Paulo",
  ],
  authors: [{ name: "Camila Brito" }],
  openGraph: {
    title: "Camila Brito · Designer Gráfica",
    description:
      "Identidade visual, social media e design editorial para marcas que querem ser lembradas.",
    type: "website",
    locale: "pt_BR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Camila Brito · Designer Gráfica",
    description:
      "Identidade visual, social media e design editorial para marcas que querem ser lembradas.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Camila Brito",
  jobTitle: "Designer Gráfica",
  url: SITE_URL,
  sameAs: [LINKEDIN_URL, BEHANCE_URL],
  address: {
    "@type": "PostalAddress",
    addressLocality: "São Paulo",
    addressRegion: "SP",
    addressCountry: "BR",
  },
  knowsAbout: ["Identidade Visual", "Social Media", "Design Gráfico", "Branding", "Publicidade"],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth">
      <body className={`${geist.variable} ${bricolage.variable} font-sans overflow-x-clip`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
