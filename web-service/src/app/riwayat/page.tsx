"use client";

import { useState } from "react";
import Footer from "@/components/Footer";
import HistorySidebar from "@/components/HistorySidebar";
import Navbar from "@/components/Navbar";
import SummaryDetail from "@/components/SummaryDetail";
import { sampleHistory } from "@/lib/sample-history";

export default function RiwayatPage() {
  const [activeId, setActiveId] = useState(sampleHistory[0].id);
  const activeItem =
    sampleHistory.find((item) => item.id === activeId) ?? sampleHistory[0];

  return (
    <>
      <Navbar variant="app" />
      <main className="flex flex-1 justify-center px-4 py-8 md:py-16 lg:px-0">
        <div className="flex w-full max-w-[1272.4px] flex-col gap-6 lg:flex-row lg:gap-0">
          <HistorySidebar
            items={sampleHistory}
            activeId={activeItem.id}
            onSelect={setActiveId}
          />
          <div className="flex min-w-0 flex-1 justify-center">
            <SummaryDetail key={activeItem.id} item={activeItem} />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
