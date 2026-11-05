"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Beranda", href: "#beranda" },
  { label: "Cara Kerja", href: "#cara-kerja" },
  { label: "Tentang Proyek", href: "#tentang" },
];

const linkClassName =
  "text-base font-medium text-text transition-colors hover:text-secondary";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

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
              <a
                href={link.href}
                className={`${linkClassName} block rounded-lg px-4 py-1.5`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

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
      </nav>

      {isOpen && (
        <ul
          id="mobile-menu"
          className="flex flex-col gap-4 bg-white px-4 pb-4 md:hidden"
        >
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={linkClassName}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
