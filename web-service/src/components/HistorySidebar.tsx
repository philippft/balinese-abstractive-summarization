"use client";

import Link from "next/link";
import { ChevronDown, History, Plus } from "lucide-react";
import { useState } from "react";
import type { RiwayatItem } from "@/lib/sample-history";

type HistorySidebarProps = {
  items: RiwayatItem[];
  activeId: string;
  onSelect: (id: string) => void;
};

export default function HistorySidebar({
  items,
  activeId,
  onSelect,
}: HistorySidebarProps) {
  // Hanya berpengaruh di mobile; di layar lg daftar selalu terlihat.
  const [isOpen, setIsOpen] = useState(false);

  function handleSelect(id: string) {
    onSelect(id);
    setIsOpen(false);
  }

  return (
    <aside
      aria-label="Daftar riwayat ringkasan"
      className="flex flex-col gap-3 rounded-xl border border-primary/60 px-3 pb-3 pt-3.5 lg:w-[298px] lg:shrink-0"
    >
      <div className="flex items-center gap-1 border-b border-text/60 pb-3 pt-1">
        <History size={15} aria-hidden="true" className="shrink-0" />
        <h2 className="flex-1 text-base font-bold leading-5 text-text">
          Daftar Riwayat Ringkasan
        </h2>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls="daftar-riwayat"
          aria-label={isOpen ? "Tutup daftar riwayat" : "Buka daftar riwayat"}
          onClick={() => setIsOpen((open) => !open)}
          className="rounded-lg p-1 text-text transition-colors hover:text-secondary lg:hidden"
        >
          <ChevronDown
            size={20}
            aria-hidden="true"
            className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
          />
        </button>
      </div>

      <div
        id="daftar-riwayat"
        className={`flex-col gap-3 ${isOpen ? "flex" : "hidden lg:flex"}`}
      >
        <Link
          href="/ringkas"
          className="btn-lift flex items-center justify-center gap-[8.64px] rounded-lg bg-primary px-8 py-3 text-base font-medium text-background hover:shadow-md hover:brightness-125"
        >
          <Plus size={20} aria-hidden="true" />
          Buat Ringkasan Baru
        </Link>

        <ul className="flex max-h-96 flex-col gap-[11px] overflow-y-auto lg:max-h-none lg:overflow-visible">
          {items.map((item) => {
            const isActive = item.id === activeId;

            return (
              <li key={item.id}>
                <button
                  type="button"
                  aria-current={isActive ? "true" : undefined}
                  onClick={() => handleSelect(item.id)}
                  className={`flex w-full flex-col rounded-lg border bg-background p-3 text-left transition duration-200 motion-safe:hover:-translate-y-0.5 ${
                    isActive
                      ? "border-secondary bg-highlight/40 ring-1 ring-secondary"
                      : "border-primary/20 hover:border-primary/50"
                  }`}
                >
                  <span className="flex flex-col gap-2">
                    <span className="text-sm font-semibold text-text">
                      {item.judul}
                    </span>
                    <span className="line-clamp-3 pb-1 text-justify font-body text-xs leading-5 text-text/55">
                      {item.teksSumber}
                    </span>
                  </span>

                  <span className="mt-2.5 flex items-center justify-between border-t border-outline/15 pt-2">
                    <span className="rounded-sm bg-sky px-1.5 py-0.5 text-[10px] font-medium leading-4 text-muted">
                      {item.jumlahKataSumber.toLocaleString("id-ID")} kata
                    </span>
                    <span className="text-xs font-medium leading-4 text-muted/80">
                      {item.waktu}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}
