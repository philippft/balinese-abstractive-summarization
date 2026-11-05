import type { Metadata } from "next";
import { Playfair_Display_SC, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfairDisplaySC = Playfair_Display_SC({
  variable: "--font-playfair-display-sc",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BARING - Bali Ringkas",
  description:
    "BARING (Bali Ringkas) adalah sistem peringkasan teks berbahasa Bali berbasis kecerdasan buatan yang menghasilkan ringkasan abstraktif dalam hitungan detik.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${playfairDisplaySC.variable} ${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
