"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { History, Menu, X } from "lucide-react";

const landingLinks = [
  { label: "Beranda", href: "#beranda" },
  { label: "Cara Kerja", href: "#cara-kerja" },
  { label: "Tentang Proyek", href: "#tentang" },
];

const appLinks = [
  { label: "Beranda", href: "/" },
  { label: "Cara Kerja", href: "/#cara-kerja" },
  { label: "Tentang Proyek", href: "/#tentang" },
];

const linkClassName =
  "text-base font-medium text-text transition-colors hover:text-secondary";

type NavbarProps = {
  variant?: "landing" | "app";
};

export default function Navbar({ variant = "landing" }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const isApp = variant === "app";
  const navLinks = isApp ? appLinks : landingLinks;

  return (
    <header className="sticky top-0 z-50 bg-white">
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
            <span className="font-heading text-[13.2px] font-bold">BARING</span>
            <span className="font-tagline text-[4.2px] font-semibold uppercase">
              Bali Ringkas
            </span>
          </span>
        </Link>

        <ul className="hidden items-center gap-[16.8px] p-1 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`${linkClassName} block rounded-lg px-4 py-1.5`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className={isApp ? "flex items-center gap-4" : "md:hidden"}>
          {isApp && (
            <Link
              href="/riwayat"
              className="flex items-center justify-center gap-1.5 rounded-full bg-primary px-4 py-2 text-base font-medium text-background transition-[filter] hover:brightness-125"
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

      {isOpen && (
        <ul
          id="mobile-menu"
          className="flex flex-col gap-4 bg-white px-4 pb-4 md:hidden"
        >
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={linkClassName}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
