"use client";

import { useEffect, useRef } from "react";
import type { ElementType, ReactNode } from "react";

type RevealProps = {
  as?: ElementType;
  // Jeda dalam milidetik, untuk efek bertahap pada kartu atau daftar.
  delay?: number;
  className?: string;
  children: ReactNode;
};

// Konten sudah terlihat di HTML awal. Elemen baru disembunyikan lewat atribut
// data-reveal setelah hidrasi, jadi tanpa JavaScript atau dengan
// prefers-reduced-motion konten tetap tampil tanpa animasi.
export default function Reveal({
  as: Tag = "div",
  delay = 0,
  className = "",
  children,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;
    // Sudah di dalam atau di atas layar saat dimuat: biarkan tampil apa adanya.
    if (element.getBoundingClientRect().top < window.innerHeight * 0.9) return;

    element.dataset.reveal = "hidden";
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          element.dataset.reveal = "shown";
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`data-[reveal=hidden]:translate-y-5 data-[reveal=hidden]:opacity-0 data-[reveal=shown]:transition-[opacity,translate] data-[reveal=shown]:duration-600 data-[reveal=shown]:ease-[cubic-bezier(0.22,1,0.36,1)] ${className}`}
    >
      {children}
    </Tag>
  );
}
