"use client";

import Image from "next/image";
import Link from "next/link";
import { Check, ChevronDown, Copy, CirclePlus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { RiwayatItem } from "@/lib/sample-history";

type SummaryDetailProps = {
  item: RiwayatItem;
};

const textBoxClassName =
  "rounded-panel border-[0.8px] border-black bg-background px-5 py-6 md:px-[28.8px] md:py-[25.6px]";
const textClassName =
  "text-justify text-[15px] leading-7 text-text md:text-base md:leading-[28.8px]";
const badgeClassName =
  "rounded-full bg-primary px-[12.8px] py-[3.2px] text-[12.8px] font-medium leading-[19.2px] text-background";

export default function SummaryDetail({ item }: SummaryDetailProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimer.current) clearTimeout(resetTimer.current);
    };
  }, []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(item.hasilRingkasan);
    } catch {
      // Clipboard ditolak atau tidak tersedia: biarkan tombol seperti semula.
      return;
    }

    setIsCopied(true);
    if (resetTimer.current) clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setIsCopied(false), 2000);
  }

  return (
    <article className="flex w-full flex-col items-center gap-[38.4px] py-2 lg:px-16 lg:py-6">
      <header className="flex w-full max-w-[846.4px] flex-col gap-[9.6px]">
        <Image
          src="/images/icon-buku-emas.svg"
          alt=""
          width={107}
          height={73}
          className="h-auto w-[85.34px]"
        />
        <div className="flex flex-col gap-[3.2px]">
          <h1 className="font-heading text-2xl font-bold leading-8 text-ink md:text-[25.6px]">
            {item.judul}
          </h1>
          <p className="text-xs leading-[19.2px] text-muted">
            Berikut hasil dari teks sumber (asli) dengan hasil ringkasan yang
            dihasilkan BARING untuk naskah {item.judul}
          </p>
        </div>
      </header>

      <div className="flex w-full max-w-[846.4px] flex-col gap-[19.2px]">
        <section className="flex flex-col gap-[12.8px]">
          <div className="flex flex-col gap-[4.8px]">
            <div className="flex items-center gap-[11.2px]">
              <h2 className="text-[19.2px] font-semibold leading-[19.2px] text-black">
                Teks Sumber
              </h2>
              <span className={badgeClassName}>
                {item.jumlahKataSumber.toLocaleString("id-ID")} Kata
              </span>
            </div>
            <p className="font-body text-[12.8px] text-text">
              Naskah utuh Bahasa Bali sebelum diringkas
            </p>
          </div>

          <div className={`flex flex-col items-center gap-[12.8px] ${textBoxClassName}`}>
            <p
              id="teks-sumber"
              className={`${textClassName} ${isExpanded ? "" : "line-clamp-2"}`}
            >
              {item.teksSumber}
            </p>
            <button
              type="button"
              aria-expanded={isExpanded}
              aria-controls="teks-sumber"
              onClick={() => setIsExpanded((open) => !open)}
              className="flex items-center justify-center gap-[3.2px] rounded-tiny text-[12.8px] leading-4 tracking-[0.0041em] text-muted transition-colors hover:text-primary"
            >
              {isExpanded ? "Sembunyikan teks" : "Lihat teks lengkap"}
              <ChevronDown
                size={14.4}
                aria-hidden="true"
                className={`transition-transform ${isExpanded ? "rotate-180" : ""}`}
              />
            </button>
          </div>
        </section>

        <section className="flex flex-col gap-[12.8px]">
          <div className="flex flex-col gap-[4.8px]">
            <div className="flex items-center gap-[11.2px]">
              <h2 className="text-[19.2px] font-semibold leading-[19.2px] text-black">
                Hasil Ringkasan
              </h2>
              <span className={badgeClassName}>
                {item.jumlahKataRingkasan.toLocaleString("id-ID")} Kata
              </span>
            </div>
            <p className="font-body text-[12.8px] text-text">
              Hasil ringkasan padat dan akurat dari BARING
            </p>
          </div>

          <div className="flex flex-col gap-[11.2px]">
            <div className={textBoxClassName}>
              <p className={textClassName}>{item.hasilRingkasan}</p>
            </div>

            <div className="flex flex-wrap items-center gap-[12.8px]">
              <button
                type="button"
                onClick={handleCopy}
                className="flex items-center justify-center gap-[6.91px] rounded-button bg-primary px-[24.19px] py-[13.82px] text-[18.43px] font-medium text-background transition-[filter] hover:brightness-125"
              >
                {isCopied ? (
                  <Check size={25.6} aria-hidden="true" />
                ) : (
                  <Copy size={25.6} aria-hidden="true" />
                )}
                <span aria-live="polite">
                  {isCopied ? "Tersalin!" : "Salin Ringkasan"}
                </span>
              </button>

              <Link
                href="/ringkas"
                className="flex items-center justify-center gap-[6.91px] rounded-full px-[9.6px] py-[13.82px] text-[18.43px] font-medium text-primary transition-colors hover:text-secondary"
              >
                <CirclePlus size={22.4} aria-hidden="true" />
                Buat Ringkasan Baru
              </Link>
            </div>
          </div>
        </section>
      </div>
    </article>
  );
}
