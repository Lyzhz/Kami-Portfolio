"use client";

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import About from "@/components/About";
import Services from "@/components/Services";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { useLang } from "@/components/LangProvider";

export default function Home() {
  const { t } = useLang();

  return (
    <div id="top" className="min-h-[100dvh]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-[12px] focus:top-[12px] focus:z-[70] focus:rounded-full focus:bg-ink focus:px-[16px] focus:py-[9px] focus:text-[14px] focus:text-bg"
      >
        {t.skip}
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Work />
        <About />
        <Services />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
