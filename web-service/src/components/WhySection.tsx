import Image from "next/image";
import { Clock, Landmark, Sparkles, WandSparkles } from "lucide-react";
import Reveal from "@/components/Reveal";

const features = [
  {
    Icon: Clock,
    title: "Hemat Waktu Membaca",
    description:
      "Pahami inti dari teks bahasa bali secara cepat dengan membaca ringkasan yang dihasilkan sistem.",
  },
  {
    Icon: Sparkles,
    title: "Teknologi Kecerdasan Buatan",
    description:
      "BARING menggunakan LLM yang telah dilatih secara spesifik menggunakan Balinese Summarization Dataset.",
  },
  {
    Icon: WandSparkles,
    title: "Hasil Natural & Akurat",
    description:
      "BARING menggunakan pendekatan abstraktif dalam merangkai kalimat baru yang mudah dipahami.",
  },
  {
    Icon: Landmark,
    title: "Pelestarian Budaya Bali",
    description:
      "BARING sebagai inovasi teknologi yang mendukung digitalisasi literatur agar mudah diakses, dan relevan di era digital.",
  },
];

export default function WhySection() {
  return (
    <section
      id="tentang"
      aria-labelledby="judul-tentang"
      className="px-4 py-12 md:px-8 lg:py-[99px]"
    >
      <div className="mx-auto flex max-w-[1319px] flex-col items-center gap-8 lg:flex-row lg:gap-16">
        <Reveal className="w-full max-w-90 shrink-0">
          <Image
            src="/images/foto-pura.png"
            alt="Pura Bali dengan meru bertingkat di tepi danau"
            width={1833}
            height={2399}
            sizes="(min-width: 1024px) 360px, 100vw"
            className="aspect-360/484 h-auto w-full rounded-tl-photo rounded-br-photo object-cover"
          />
        </Reveal>

        <div className="flex w-full flex-col gap-6 md:gap-[35.2px] lg:max-w-[895.4px]">
          <Reveal className="border-b-[1.65px] border-text/50 pb-[17.6px]">
            <h2
              id="judul-tentang"
              className="font-heading text-xl font-bold leading-[normal] text-text sm:text-3xl md:text-[39.6px]"
            >
              <span className="block">Mengapa Memilih dan</span>
              <span className="flex flex-wrap items-center gap-x-6 gap-y-1 md:-mt-[6.8px]">
                Menggunakan
                <span className="rounded-full bg-secondary px-4 py-1 text-background md:px-[26.4px] md:py-[8.8px]">
                  BARING?
                </span>
              </span>
            </h2>
          </Reveal>

          <Reveal
            as="p"
            delay={100}
            className="text-justify text-[15.4px] leading-[26.4px] text-black"
          >
            Hadir dengan teknologi cerdas yang mampu memproses bahasa Bali
            secara akurat, memberikan Anda pengalaman merangkum teks yang cepat,
            modern, dan praktis.
          </Reveal>

          <ul className="grid gap-6 md:grid-cols-2 md:gap-x-10 md:gap-y-[39.6px] lg:grid-cols-1 xl:grid-cols-2 min-[1440px]:gap-x-[110px]">
            {features.map(({ Icon, title, description }, index) => (
              <Reveal
                as="li"
                key={title}
                delay={index * 100}
                className="flex min-h-[92.4px] gap-[17.6px] border-l-[3.3px] border-secondary px-[11px]"
              >
                <div className="shrink-0 py-[13.2px] text-secondary">
                  <Icon size={60} strokeWidth={1.5} />
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-[11px]">
                  <h3 className="text-[17.6px] font-bold leading-[normal] text-text">
                    {title}
                  </h3>
                  <p className="text-justify font-body text-[15.4px] leading-[normal] text-text/65">
                    {description}
                  </p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
