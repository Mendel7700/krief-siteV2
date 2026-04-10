"use client";

import { useEffect, useState } from "react";

export default function StickyCall() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const shouldShow = window.innerWidth < 768 && window.scrollY > 400;
      setVisible(shouldShow);
    };

    onScroll();
    window.addEventListener("scroll", onScroll);
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <a
      href="tel:0652424378"
      aria-label="Appeler le cabinet au 06.52.42.43.78"
      className={`fixed bottom-0 left-0 right-0 z-50 flex h-14 items-center justify-center bg-[color:var(--gold)] text-[12px] font-semibold uppercase tracking-[0.1em] text-[color:var(--navy)] transition-transform duration-300 ease-in-out md:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      Appeler · 06.52.42.43.78
    </a>
  );
}
