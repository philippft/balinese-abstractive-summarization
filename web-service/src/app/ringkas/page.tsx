import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import RingkasView from "@/components/RingkasView";

export const metadata: Metadata = {
  title: "Ringkas Teks - BARING",
  description:
    "Tempel teks berbahasa Bali dan dapatkan ringkasan abstraktif dalam hitungan detik.",
};

type RingkasPageProps = {
  searchParams: Promise<{ preview?: string | string[] }>;
};

export default async function RingkasPage({ searchParams }: RingkasPageProps) {
  const { preview } = await searchParams;

  return (
    <>
      <Navbar variant="app" />
      <main className="flex-1">
        <RingkasView initialView={preview === "error" ? "error" : "input"} />
      </main>
      <Footer />
    </>
  );
}
