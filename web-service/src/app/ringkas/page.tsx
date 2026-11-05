import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import SummarizerInput from "@/components/SummarizerInput";

export const metadata: Metadata = {
  title: "Ringkas Teks - BARING",
  description:
    "Tempel teks berbahasa Bali dan dapatkan ringkasan abstraktif dalam hitungan detik.",
};

export default function RingkasPage() {
  return (
    <>
      <Navbar variant="app" />
      <main className="flex-1">
        <SummarizerInput />
      </main>
      <Footer />
    </>
  );
}
