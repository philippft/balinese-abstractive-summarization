import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";

export default function CtaBanner() {
  return (
    <section className="px-4 py-12 md:px-8 md:py-16">
      <Reveal className="mx-auto flex w-full max-w-[1358.4px] flex-col gap-8 rounded-banner bg-highlight p-8 shadow-[0_9.6px_12px_-7.2px_rgb(0_0_0/0.1),0_24px_30px_-6px_rgb(0_0_0/0.1)] md:p-12 lg:flex-row lg:items-center lg:gap-[43.2px] lg:p-[67.2px]">
        <div className="flex flex-1 flex-col gap-[14.4px]">
          <h2 className="font-accent text-3xl font-bold leading-tight tracking-[-0.025em] text-text md:text-[43.2px] md:leading-[54px]">
            Siap Meringkas Teks Bahasa Bali Anda?
          </h2>
          <p className="text-lg leading-7 tracking-[-0.005em] text-text md:text-[21.6px] md:leading-[35.1px]">
            Dapatkan intisari dari dokumen panjang secara instan. Coba BARING
            sekarang untuk hasil ringkasan yang akurat, natural, dan mudah
            dipahami.
          </p>
        </div>

        <Link
          href="/ringkas"
          className="btn-lift group flex shrink-0 items-center justify-center gap-[19.2px] self-start rounded-full bg-secondary px-8 py-5 text-xl font-bold text-background shadow-[0_4.8px_7.2px_-4.8px_rgb(0_0_0/0.1),0_12px_18px_-3.6px_rgb(0_0_0/0.1)] hover:brightness-90 md:px-[38.4px] md:py-[28.8px] md:text-2xl md:leading-[31.2px] lg:self-auto"
        >
          Coba Ringkas
          <Image
            src="/images/icon-panah-cta.svg"
            alt=""
            width={16}
            height={16}
            className="transition-[translate] duration-200 motion-safe:group-hover:translate-x-1"
          />
        </Link>
      </Reveal>
    </section>
  );
}
