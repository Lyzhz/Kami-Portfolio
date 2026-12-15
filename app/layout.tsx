import type { Metadata, Viewport } from "next";
import { Balsamiq_Sans, Bricolage_Grotesque, Geist } from "next/font/google";
import { BEHANCE_URL, LINKEDIN_URL } from "@/lib/content";
import { LangProvider } from "@/components/LangProvider";
import "./globals.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://camila-brito.vercel.app";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const balsamiq = Balsamiq_Sans({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-balsamiq",
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f5f9" },
    { media: "(prefers-color-scheme: dark)", color: "#110f17" },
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

const THEME_SCRIPT = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* Applies a saved theme before first paint, so there is no flash. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className={`${geist.variable} ${bricolage.variable} ${balsamiq.variable} font-sans overflow-x-clip`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
