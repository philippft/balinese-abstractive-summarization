import Image from "next/image";
import Reveal from "@/components/Reveal";

const steps = [
  "Tempel Teks Basa Bali",
  "Klik Ringkas",
  "Dapatkan Hasil Ringkasan",
];

export default function HowItWorks() {
  return (
    <section
      id="cara-kerja"
      aria-labelledby="judul-cara-kerja"
      className="relative overflow-hidden bg-secondary/45 px-4 pb-12 pt-12 md:px-8 md:pt-16 lg:pb-[154px]"
    >
      <Image
        src="/images/bunga-kamboja-kiri.png"
        alt=""
        width={708}
        height={694}
        className="pointer-events-none absolute left-0 top-0 hidden h-auto w-44 origin-bottom-left animate-float-left motion-reduce:animate-none md:block lg:w-[354px]"
      />
      <Image
        src="/images/bunga-kamboja-kanan.png"
        alt=""
        width={708}
        height={694}
        className="pointer-events-none absolute right-0 top-0 hidden h-auto w-44 origin-bottom-right animate-float-right motion-reduce:animate-none md:block lg:w-[354px]"
      />

      <div className="relative mx-auto flex max-w-251 flex-col items-center gap-8 md:gap-12">
        <Reveal className="flex w-full max-w-[669px] flex-col items-center gap-5 text-center">
          <span className="rounded-full bg-primary px-4 py-2 text-sm font-medium leading-4 text-background">
            ALUR PENGGUNAAN BARING
          </span>

          <div className="flex flex-col gap-4">
            <h2
              id="judul-cara-kerja"
              className="font-heading text-2xl font-bold text-text sm:text-3xl md:text-[40px] md:leading-[normal]"
            >
              Cara kerja yang sederhana
            </h2>
            <p className="text-base leading-6 text-slate-600">
              Hanya 3 langkah ringkas tanpa instalasi aplikasi, tanpa
              pendaftaran, dan tanpa konfigurasi rumit.
            </p>
          </div>
        </Reveal>

        <ol className="flex w-full flex-col gap-6">
          {steps.map((step, index) => (
            <Reveal as="li" key={step} delay={index * 100}>
              <div className="flex items-start gap-[15.6px] rounded-step bg-background p-5 shadow-[0_1.3px_2.6px_0_rgb(0_0_0/0.05)] transition duration-200 motion-safe:hover:-translate-y-1 md:p-[31.2px]">
                <span className="flex size-[31.2px] shrink-0 items-center justify-center rounded-full bg-secondary font-accent text-[15.6px] font-bold leading-[33.8px] tracking-[-0.015em] text-background">
                  {index + 1}
                </span>
                <span className="text-lg font-bold leading-7 text-primary md:text-[23.4px] md:leading-[33.8px]">
                  {step}
                </span>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
