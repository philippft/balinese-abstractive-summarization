"use client";

import { useState } from "react";
import SummarizerInput, {
  type SummarizeModel,
} from "@/components/SummarizerInput";
import SummaryDetail from "@/components/SummaryDetail";
import SummaryError from "@/components/SummaryError";
import { countWords, sampleOriginalText } from "@/lib/sample";
import type { RiwayatItem } from "@/lib/sample-history";

type RingkasViewProps = {
  initialView?: "input" | "error";
};

export default function RingkasView({ initialView = "input" }: RingkasViewProps) {
  const [view, setView] = useState<"input" | "result" | "error">(initialView);
  const [text, setText] = useState(
    initialView === "error" ? sampleOriginalText : "",
  );
  const [model, setModel] = useState<SummarizeModel>("best");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | undefined>(
    undefined,
  );
  const [summaryItem, setSummaryItem] = useState<RiwayatItem | null>(null);

  async function handleSummarize(inputText: string) {
    setIsLoading(true);
    setErrorMessage(undefined);
    try {
      const response = await fetch("/api/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: inputText, model }),
      });

      const data = (await response.json().catch(() => null)) as
        | { summary?: string; error?: string }
        | null;

      if (!response.ok || !data?.summary) {
        setErrorMessage(data?.error);
        setView("error");
        return;
      }

      const trimmedSource = inputText.trim();
      const firstLine = trimmedSource.split(/\r?\n/)[0]?.trim() ?? "";
      const judul =
        firstLine.length > 60
          ? `${firstLine.slice(0, 60).trim()}...`
          : firstLine || "Ringkasan Teks Bahasa Bali";

      setSummaryItem({
        id: `ringkas-${Date.now()}`,
        judul,
        waktu: "Baru saja",
        teksSumber: trimmedSource,
        hasilRingkasan: data.summary,
        jumlahKataSumber: countWords(trimmedSource),
        jumlahKataRingkasan: countWords(data.summary),
      });
      setView("result");
    } catch {
      setView("error");
    } finally {
      setIsLoading(false);
    }
  }

  if (view === "error") {
    return (
      <SummaryError
        text={text}
        errorMessage={errorMessage}
        onRetry={() => setView("input")}
      />
    );
  }

  if (view === "result" && summaryItem) {
    return (
      <section className="px-4 py-8 md:px-12 md:py-12 lg:px-[120px]">
        <SummaryDetail item={summaryItem} />
      </section>
    );
  }

  return (
    <SummarizerInput
      text={text}
      onTextChange={setText}
      onSubmit={handleSummarize}
      isLoading={isLoading}
      model={model}
      onModelChange={setModel}
    />
  );
}
