"use client";

import { useState } from "react";
import SummarizerInput from "@/components/SummarizerInput";
import SummaryError from "@/components/SummaryError";
import { sampleOriginalText } from "@/lib/sample";

type RingkasViewProps = {
  initialView?: "input" | "error";
};

export default function RingkasView({ initialView = "input" }: RingkasViewProps) {
  const [view, setView] = useState<"input" | "error">(initialView);
  // TODO: pemicu sementara. ?preview=error mengisi teks contoh dan langsung
  // menampilkan kondisi error. Nanti diganti hasil nyata dari /api/summarize.
  const [text, setText] = useState(
    initialView === "error" ? sampleOriginalText : "",
  );

  if (view === "error") {
    return <SummaryError text={text} onRetry={() => setView("input")} />;
  }

  return <SummarizerInput text={text} onTextChange={setText} />;
}
