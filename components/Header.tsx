"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useLang } from "./LangProvider";

const SECTION_IDS = ["work", "about", "services", "experience", "contact"];

/** Same-page anchors scroll natively; from other pages we route back home. */
function SectionLink({
  id,
  onHome,
  className,
  onClick,
  children,
}: {
  id: string;
  onHome: boolean;
  className?: string;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  if (onHome) {
    return (
      <a href={`#${id}`} className={className} onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <Link href={`/#${id}`} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}

/** The KAMI wordmark: full color on light pages, white on dark ones or on purple. */
export function Wordmark({
  onPurple = false,
  className = "",
  priority = false,
  sizes = "520px",
}: {
  onPurple?: boolean;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <span className={`relative block aspect-[2256/535] ${className}`}>
      {!onPurple && (
        <Image
          src="/brand/kami-wordmark.png"
          alt=""
          fill
          sizes={sizes}
          priority={priority}
          className="object-contain dark:hidden"
        />
      )}
      <Image
        src="/brand/kami-wordmark-white.png"
        alt=""
        fill
        sizes={sizes}
        priority={priority}
        className={onPurple ? "object-contain" : "hidden object-contain dark:block"}
      />
    </span>
  );
}

function Brand({ onHome }: { onHome: boolean }) {
  const inner = <Wordmark priority className="h-[25px] min-[360px]:h-[36px] md:h-[48px] lg:h-[60px] transition-transform duration-500 ease-out-soft group-hover:-rotate-2" />;
  const className = "group flex items-center";
  return onHome ? (
    <a href="#top" className={className} aria-label="Camila Brito">
      {inner}
    </a>
  ) : (
    <Link href="/" className={className} aria-label="Camila Brito">
      {inner}
    </Link>
  );
}

/** `localContact`: the page has its own contact section to scroll to. */
export default function Header({ localContact = true }: { localContact?: boolean }) {
  const { lang, t, toggle } = useLang();
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 12));
  const activeSection = useActiveSection(onHome ? SECTION_IDS : []);

  // Lock page scroll while the mobile menu covers the screen.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const langButton = (
    <button
      type="button"
      onClick={toggle}
      aria-label={t.langToggle}
      className="flex h-[38px] items-center gap-[6px] rounded-full border border-line px-[13px] text-[12px] font-medium tracking-[0.06em] cursor-pointer transition-colors duration-300 hover:border-ink"
    >
      <span className={lang === "pt" ? "text-ink" : "text-muted"}>PT</span>
      <span className="text-line" aria-hidden>
        /
      </span>
      <span className={lang === "en" ? "text-ink" : "text-muted"}>EN</span>
    </button>
  );

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300 ${
        scrolled ? "border-line bg-bg/85 backdrop-blur-md" : "border-transparent"
      }`}
    >
      <div className="mx-auto flex h-[var(--header)] max-w-[1360px] items-center justify-between px-5 md:px-10">
        <Brand onHome={onHome} />

        <nav className="hidden items-center gap-[clamp(20px,2.6vw,36px)] lg:flex" aria-label="Principal">
          {t.nav.map((item) => {
            // Services has no entry of its own: it reads as part of About.
            const isActive = (activeSection === "services" ? "about" : activeSection) === item.id;
            return (
              <SectionLink
                key={item.id}
                id={item.id}
                onHome={onHome}
                className={`relative py-[6px] font-nav text-[16.5px] font-bold transition-colors duration-300 after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-left after:rounded-full after:bg-accent after:transition-transform after:duration-300 ${
                  isActive
                    ? "text-ink after:scale-x-100"
                    : "text-muted after:scale-x-0 hover:text-ink"
                }`}
              >
                {item.label}
              </SectionLink>
            );
          })}
        </nav>

        <div className="flex items-center gap-[8px] md:gap-[10px]">
          {langButton}
          <ThemeToggle />
          <SectionLink
            id="contact"
            onHome={onHome || localContact}
            className="hidden h-[38px] items-center rounded-full bg-ink px-[18px] text-[14px] font-medium text-bg transition-[background-color,color,transform] duration-300 hover:bg-accent hover:text-on-accent active:scale-[0.97] lg:inline-flex"
          >
            {t.contactNav}
          </SectionLink>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={t.menuOpen}
            aria-expanded={open}
            className="flex h-[38px] w-[38px] items-center justify-center rounded-full border border-line cursor-pointer transition-colors duration-300 hover:border-ink lg:hidden"
          >
            <Menu size={18} strokeWidth={1.75} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-50 flex h-[100dvh] flex-col bg-brand text-on-brand lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex h-[var(--header)] shrink-0 items-center justify-between px-5 md:px-10">
              <Wordmark onPurple className="h-[36px] md:h-[48px]" />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t.menuClose}
                className="flex h-[38px] w-[38px] items-center justify-center rounded-full border border-on-brand/40 cursor-pointer transition-colors duration-300 hover:border-on-brand"
              >
                <X size={18} strokeWidth={1.75} />
              </button>
            </div>
            <nav className="flex flex-1 flex-col justify-center gap-[6px] px-5 md:px-10" aria-label="Menu">
              {[...t.nav, { id: "contact", label: t.contactNav }].map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 + i * 0.05, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                >
                  <SectionLink
                    id={item.id}
                    onHome={onHome || (localContact && item.id === "contact")}
                    onClick={() => setOpen(false)}
                    className="block py-[6px] font-nav text-[clamp(36px,10.5vw,54px)] font-bold leading-[1.12] transition-colors hover:text-accent"
                  >
                    {item.label}
                  </SectionLink>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
