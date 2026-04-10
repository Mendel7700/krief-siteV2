"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { href: "#cabinet", label: "Le cabinet" },
  { href: "#defense", label: "Défense pénale" },
  { href: "#methode", label: "Méthode" },
  { href: "#media", label: "Interventions médiatiques" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b transition-all duration-300 ease-in-out ${
          scrolled
            ? "border-[color:rgba(171,140,89,0.45)] bg-[rgba(6,11,28,0.96)] shadow-[0_16px_40px_rgba(4,7,15,0.22)] backdrop-blur-md"
            : "border-[color:rgba(171,140,89,0.18)] bg-[rgba(6,11,28,0.88)]"
        }`}
      >
        <div className="section-shell flex h-[80px] items-center justify-between gap-6">
          <Link href="/" className="font-[family:var(--font-display)] text-[28px] text-[color:var(--ivory)]">
            Cabinet Krief
          </Link>

          <nav className="hidden items-center gap-8 xl:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[11px] uppercase tracking-[0.14em] text-[color:var(--text-soft)] transition-colors duration-300 ease-in-out hover:text-[color:var(--gold-bright)]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-5 md:flex">
            <a
              href="tel:0652424378"
              aria-label="Appeler le cabinet au 06.52.42.43.78"
              className="border-l border-[color:var(--gold)]/35 pl-5 text-[14px] font-medium tracking-[0.08em] text-[color:var(--gold-bright)]"
            >
              06.52.42.43.78
            </a>
            <a href="tel:0652424378" className="legal-button-outline" aria-label="Urgence 24h sur 24">
              Urgence 24h/24
            </a>
          </div>

          <button
            type="button"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-11 w-11 items-center justify-center border border-[color:var(--gold)]/70 text-[color:var(--ivory)] xl:hidden"
          >
            <span className="text-xl leading-none">{open ? "×" : "≡"}</span>
          </button>
        </div>
      </header>

      {open ? (
        <div className="fixed inset-0 z-50 bg-[color:var(--navy)] xl:hidden">
          <div className="section-shell flex h-[80px] items-center justify-between border-b border-[color:rgba(171,140,89,0.45)]">
            <span className="font-[family:var(--font-display)] text-[28px] text-[color:var(--ivory)]">
              Cabinet Krief
            </span>
            <button
              type="button"
              aria-label="Fermer le menu"
              onClick={() => setOpen(false)}
              className="inline-flex h-11 w-11 items-center justify-center border border-[color:var(--gold)]/70 text-[color:var(--ivory)]"
            >
              <span className="text-xl leading-none">×</span>
            </button>
          </div>

          <div className="section-shell flex h-[calc(100vh-80px)] flex-col justify-between py-10">
            <nav className="flex flex-col gap-6">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-[13px] uppercase tracking-[0.14em] text-[color:var(--ivory)]"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex flex-col gap-4">
              <a href="tel:0652424378" className="legal-button-primary" aria-label="Parler à un avocat maintenant">
                Parler à un avocat maintenant
              </a>
              <a
                href="tel:0652424378"
                aria-label="Appeler le cabinet au 06.52.42.43.78"
                className="text-[14px] tracking-[0.08em] text-[color:var(--gold-bright)]"
              >
                06.52.42.43.78
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
