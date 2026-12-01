import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CircleAlert, RotateCw } from "lucide-react";
import SourceTextBox from "@/components/SourceTextBox";
import { countWords } from "@/lib/sample";

type SummaryErrorProps = {
  text: string;
  onRetry: () => void;
  errorMessage?: string;
};

export default function SummaryError({
  text,
  onRetry,
  errorMessage,
}: SummaryErrorProps) {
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
              Gagal Meringkas Teks
            </h1>
            <p className="text-sm leading-6 text-muted md:text-[15px]">
              Sistem memuat kendala teknis saat memproses dokumen Anda. Pastikan
              panjang naskah sudah sesuai batas karakter,{" "}
              <br className="hidden md:block" />
              lalu tekan tombol coba lagi.
            </p>
          </div>
        </div>

        <div className="flex w-full max-w-[1058px] flex-col gap-6">
          <SourceTextBox text={text} wordCount={countWords(text)} size="lg" />

          <div
            role="alert"
            className="flex flex-col items-center justify-center gap-6 rounded-input border border-black bg-background px-5 py-8 md:min-h-[528px] md:px-9"
          >
            <CircleAlert
              aria-hidden="true"
              className="size-14 text-danger md:size-[72px]"
            />
            <h2 className="text-center text-2xl font-bold leading-8 text-text md:text-[32px] md:leading-9">
              Teks Tidak Dapat Diringkas
            </h2>
            <p className="text-center font-body text-base leading-7 text-text md:text-xl md:leading-9">
              {errorMessage ||
                "Sistem BARING mengalami kendala teknis. Silakan periksa kembali panjang teks Anda atau periksa koneksi internet, lalu coba kembali."}
            </p>

            <div className="flex w-full flex-col items-center justify-center gap-6">
              <button
                type="button"
                onClick={onRetry}
                className="btn-lift flex w-full items-center justify-center gap-3 rounded-full bg-primary px-[42px] py-[17.28px] text-lg font-medium text-background enabled:hover:shadow-md hover:brightness-125 sm:w-auto md:text-[23.04px]"
              >
                <RotateCw size={24} aria-hidden="true" />
                Coba Lagi
              </button>

              <Link
                href="/"
                className="flex items-center justify-center gap-[8.64px] rounded-full px-3 py-[17.28px] text-lg font-medium text-primary transition-colors hover:text-secondary md:text-[23.04px]"
              >
                <ArrowLeft size={24} aria-hidden="true" />
                Kembali ke Beranda
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
