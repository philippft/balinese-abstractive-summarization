"use client";

import Image from "next/image";
import { Send } from "lucide-react";
import { countWords } from "@/lib/sample";

const MAX_WORDS = 5000;

export type SummarizeModel = "best" | "goto";

type SummarizerInputProps = {
  text: string;
  onTextChange: (text: string) => void;
  onSubmit?: (text: string) => void;
  isLoading?: boolean;
  model?: SummarizeModel;
  onModelChange?: (model: SummarizeModel) => void;
};

export default function SummarizerInput({
  text,
  onTextChange,
  onSubmit,
  isLoading = false,
  model = "best",
  onModelChange,
}: SummarizerInputProps) {
  const wordCount = countWords(text);
  const isEmpty = wordCount === 0;
  const isOverLimit = wordCount > MAX_WORDS;

  function handleSubmit() {
    if (isLoading || isEmpty || isOverLimit) return;
    onSubmit?.(text);
  }

  return (
    <section className="px-4 py-8 md:px-12 md:py-16 lg:px-[120px]">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-8 md:gap-12">
        <div className="flex w-full max-w-[971px] flex-col items-center gap-3">
          <Image
            src="/images/icon-buku-emas.svg"
            alt=""
            width={107}
            height={73}
            className="h-auto w-20 md:w-[106.67px]"
          />
          <div className="flex w-full flex-col gap-1 text-center">
            <h1 className="font-heading text-2xl font-bold leading-8 text-ink md:text-[32px] md:leading-10">
              Ringkas teks panjang jadi jelas dalam hitungan detik
            </h1>
            <p className="text-sm leading-6 text-muted">
              Baring (Bali Ringkas) — Memproses naskah bahasa Bali secara cerdas
              untuk menghasilkan <br className="hidden md:block" />
              paragraf intisari bahasa Bali yang lebih ringkas.
            </p>
          </div>
        </div>

        <div className="flex w-full flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="teks-asli"
              className="text-xl font-semibold text-black md:text-2xl"
            >
              Teks Asli (Bahasa Bali)
            </label>
            <p id="teks-asli-bantuan" className="font-body text-base text-text">
              Ketik atau tempel naskah bahasa bali yang ingin diringkas!
            </p>
          </div>

          <textarea
            id="teks-asli"
            aria-describedby="teks-asli-bantuan"
            value={text}
            onChange={(event) => onTextChange(event.target.value)}
            placeholder="Tempel atau ketik teks berbahasa Bali seperti cerita rakyat (satua), artikel berita, atau naskah pidato di sini untuk diringkas..."
            className="h-80 w-full resize-none rounded-input border border-black bg-background px-5 pb-5 pt-6 text-base text-text placeholder:text-text/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary md:h-[455px] md:px-9 md:pb-8 md:pt-[42px] md:text-xl"
          />

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
              <p aria-live="polite" className="text-base text-black md:text-xl">
                <span className={isOverLimit ? "text-red-600" : undefined}>
                  {wordCount.toLocaleString("id-ID")}
                </span>{" "}
                / {MAX_WORDS.toLocaleString("id-ID")} Kata
              </p>

              <div
                role="group"
                aria-label="Pilih model ringkasan"
                className="inline-flex w-fit rounded-full border border-black bg-background p-1"
              >
                <button
                  type="button"
                  disabled={isLoading}
                  onClick={() => onModelChange?.("best")}
                  className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                    model === "best"
                      ? "bg-primary text-white"
                      : "text-text hover:bg-black/5"
                  }`}
                >
                  Best Model
                </button>
                <button
                  type="button"
                  disabled={isLoading}
                  onClick={() => onModelChange?.("goto")}
                  className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                    model === "goto"
                      ? "bg-primary text-white"
                      : "text-text hover:bg-black/5"
                  }`}
                >
                  GoTo
                </button>
              </div>
            </div>

            <button
              type="button"
              disabled={isEmpty || isOverLimit || isLoading}
              onClick={handleSubmit}
              className="btn-lift flex w-full items-center justify-center gap-[8.64px] rounded-full bg-primary px-[30.24px] py-[17.28px] text-lg font-medium text-white enabled:hover:shadow-md hover:brightness-125 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:brightness-100 sm:w-[293.92px] md:text-[23.04px]"
            >
              {isLoading ? "Meringkas..." : "Ringkas Sekarang"}
              <Send aria-hidden="true" className="size-6 md:size-[28.8px]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
