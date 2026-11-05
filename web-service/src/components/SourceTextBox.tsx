"use client";

import { ChevronDown } from "lucide-react";
import { useId, useState } from "react";

type SourceTextBoxProps = {
  text: string;
  wordCount: number;
  // "sm" dipakai di halaman Riwayat, "lg" di halaman error /ringkas.
  size?: "sm" | "lg";
};

const sizeClasses = {
  sm: {
    section: "gap-[12.8px]",
    header: "gap-[4.8px]",
    titleRow: "gap-[11.2px]",
    title: "text-[19.2px] leading-[19.2px]",
    badge: "px-[12.8px] py-[3.2px] text-[12.8px] leading-[19.2px]",
    subtitle: "text-[12.8px]",
    box: "gap-[12.8px] rounded-panel border-[0.8px] px-5 py-6 md:px-[28.8px] md:py-[25.6px]",
    text: "text-[15px] leading-7 md:text-base md:leading-[28.8px]",
    button: "gap-[3.2px] rounded-tiny text-[12.8px] leading-4",
    chevron: 14.4,
  },
  lg: {
    section: "gap-4",
    header: "gap-1.5",
    titleRow: "gap-3.5",
    title: "text-xl leading-6 md:text-2xl",
    badge: "px-4 py-1 text-sm leading-6 md:text-base",
    subtitle: "text-base",
    box: "gap-4 rounded-input border px-5 py-6 md:px-9 md:py-8",
    text: "text-base leading-7 md:text-xl md:leading-9",
    button: "gap-1 rounded-sm text-sm leading-5 md:text-base",
    chevron: 18,
  },
};

export default function SourceTextBox({
  text,
  wordCount,
  size = "sm",
}: SourceTextBoxProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const textId = useId();
  const classes = sizeClasses[size];

  return (
    <section className={`flex flex-col ${classes.section}`}>
      <div className={`flex flex-col ${classes.header}`}>
        <div className={`flex items-center ${classes.titleRow}`}>
          <h2 className={`font-semibold text-black ${classes.title}`}>
            Teks Sumber
          </h2>
          <span
            className={`rounded-full bg-primary font-medium text-background ${classes.badge}`}
          >
            {wordCount.toLocaleString("id-ID")} Kata
          </span>
        </div>
        <p className={`font-body text-text ${classes.subtitle}`}>
          Naskah utuh Bahasa Bali sebelum diringkas
        </p>
      </div>

      <div
        className={`flex flex-col items-center border-black bg-background ${classes.box}`}
      >
        <p
          id={textId}
          className={`text-justify text-text ${classes.text} ${
            isExpanded ? "" : "line-clamp-2"
          }`}
        >
          {text}
        </p>
        <button
          type="button"
          aria-expanded={isExpanded}
          aria-controls={textId}
          onClick={() => setIsExpanded((open) => !open)}
          className={`flex items-center justify-center tracking-[0.0041em] text-muted transition-colors hover:text-primary ${classes.button}`}
        >
          {isExpanded ? "Sembunyikan teks" : "Lihat teks lengkap"}
          <ChevronDown
            size={classes.chevron}
            aria-hidden="true"
            className={`transition-transform ${isExpanded ? "rotate-180" : ""}`}
          />
        </button>
      </div>
    </section>
  );
}
