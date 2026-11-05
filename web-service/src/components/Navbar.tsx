"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { History, Menu, X } from "lucide-react";
import NavLink from "@/components/NavLink";

const landingLinks = [
  { label: "Beranda", href: "#beranda", sectionId: "beranda" },
  { label: "Cara Kerja", href: "#cara-kerja", sectionId: "cara-kerja" },
  { label: "Tentang Proyek", href: "#tentang", sectionId: "tentang" },
];

const appLinks = [
  { label: "Beranda", href: "/", sectionId: "beranda" },
  { label: "Cara Kerja", href: "/#cara-kerja", sectionId: "cara-kerja" },
  { label: "Tentang Proyek", href: "/#tentang", sectionId: "tentang" },
];

type NavbarProps = {
  variant?: "landing" | "app";
};

export default function Navbar({ variant = "landing" }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const topSentinelRef = useRef<HTMLDivElement>(null);
  const isApp = variant === "app";
  const navLinks = isApp ? appLinks : landingLinks;

  // Bayangan navbar: sentinel setinggi 8px di puncak halaman. Begitu keluar
  // dari layar, halaman dianggap sudah digulir.
  useEffect(() => {
    const sentinel = topSentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(([entry]) => {
      setIsScrolled(!entry.isIntersecting);
    });
    observer.observe(sentinel);

    return () => observer.disconnect();
  }, []);

  // Link aktif: section yang menyentuh pita di bawah navbar dianggap terlihat.
  // Di halaman tanpa section tersebut (/ringkas, /riwayat) tidak ada yang aktif.
  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.sectionId))
      .filter((section): section is HTMLElement => section !== null);
    if (sections.length === 0) return;

    const visibleIds = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visibleIds.add(entry.target.id);
          else visibleIds.delete(entry.target.id);
        }
        const lastVisible = [...sections]
          .reverse()
          .find((section) => visibleIds.has(section.id));
        setActiveSection(lastVisible?.id ?? null);
      },
      { rootMargin: "-80px 0px -55% 0px" },
    );
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [navLinks]);

  return (
    <>
      <div
        ref={topSentinelRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-2 w-px"
      />
      <header
        className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${
          isScrolled ? "shadow-sm" : "shadow-none"
        }`}
      >
        <nav className="flex items-center justify-between px-4 pb-2 pt-5 md:px-7">
          <Link
            href="/"
            aria-label="BARING - Bali Ringkas, ke beranda"
            className="flex items-center gap-0.5"
            onClick={() => setIsOpen(false)}
          >
            <Image
              src="/Logo%20Baring.svg"
              alt=""
              width={39}
              height={26}
              className="h-6.5 w-auto"
              priority
            />
            <span className="flex flex-col items-center leading-none text-black">
              <span className="font-heading text-[13.2px] font-bold">
                BARING
              </span>
              <span className="font-tagline text-[4.2px] font-semibold uppercase">
                Bali Ringkas
              </span>
            </span>
          </Link>

          <ul className="hidden items-center gap-[16.8px] p-1 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <NavLink
                  href={link.href}
                  variant="desktop"
                  isActive={activeSection === link.sectionId}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className={isApp ? "flex items-center gap-4" : "md:hidden"}>
            {isApp && (
              <Link
                href="/riwayat"
                className="btn-lift flex items-center justify-center gap-1.5 rounded-full bg-primary px-4 py-2 text-base font-medium text-background hover:shadow-md hover:brightness-125"
              >
                <History size={13.5} aria-hidden="true" />
                Riwayat
              </Link>
            )}

            <button
              type="button"
              className="text-text transition-colors hover:text-secondary md:hidden"
              aria-label={isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              onClick={() => setIsOpen((open) => !open)}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>

        <ul
          id="mobile-menu"
          inert={!isOpen}
          className={`absolute inset-x-0 top-full flex flex-col gap-4 bg-white px-4 pb-4 transition-[opacity,transform,visibility] duration-200 md:hidden ${
            isOpen
              ? "visible translate-y-0 opacity-100 shadow-sm"
              : "invisible -translate-y-2 opacity-0"
          }`}
        >
          {navLinks.map((link) => (
            <li key={link.href}>
              <NavLink
                href={link.href}
                variant="mobile"
                isActive={activeSection === link.sectionId}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </header>
    </>
  );
}
