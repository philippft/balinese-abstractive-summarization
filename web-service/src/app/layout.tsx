import type { Metadata } from "next";

import {
  Cinzel,
  DM_Sans,
  Manrope,
  Montserrat,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["700"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["600"],
});

// Skrip inline biasa di <head> (bukan next/script beforeInteractive, yang di App
// Router baru dijalankan saat hidrasi). Berjalan sebelum halaman tampil. Menandai kunjungan berulang dalam
// satu sesi tab dengan data-splash="seen" supaya splash tidak sempat terlihat.
// Kunjungan pertama yang bukan di "/" juga dihitung. Kalau sessionStorage tidak
// bisa dipakai, splash dilewati.
const splashGuardScript = `(function(){var d=document.documentElement;try{if(sessionStorage.getItem("baring-splash")){d.setAttribute("data-splash","seen")}else{sessionStorage.setItem("baring-splash","1");if(location.pathname!=="/"){d.setAttribute("data-splash","seen")}}}catch(e){d.setAttribute("data-splash","seen")}})();`;

export const metadata: Metadata = {
  title: "BARING - Bali Ringkas",
  description:
    "BARING (Bali Ringkas) adalah sistem peringkasan teks berbahasa Bali berbasis kecerdasan buatan yang menghasilkan ringkasan abstraktif dalam hitungan detik.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${cinzel.variable} ${plusJakartaSans.variable} ${dmSans.variable} ${manrope.variable} ${montserrat.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: splashGuardScript }} />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
