import Image from "next/image";
import Reveal from "@/components/Reveal";
import {
  countCharacters,
  countWords,
  sampleOriginalText,
  sampleSummaryText,
} from "@/lib/sample";

const cards = [
  {
    title: "Teks Asli (Masukan)",
    icon: { src: "/images/icon-teks-asli.svg", width: 18, height: 23 },
    text: sampleOriginalText,
    textClassName: "text-[13.4px] leading-[21.78px]",
  },
  {
    title: "Hasil Ringkasan",
    icon: { src: "/images/icon-hasil-ringkasan.svg", width: 18, height: 18 },
    text: sampleSummaryText,
    textClassName: "text-[16.08px] leading-[26.13px] tracking-[-0.005em]",
  },
];

export default function DemoSection() {
  return (
    <section
      aria-labelledby="judul-demo"
      className="relative -mt-5 rounded-t-3xl bg-background px-4 py-12 md:px-8 md:py-[72px] xl:px-24"
    >
      <div className="mx-auto flex max-w-312 flex-col items-center gap-8 md:gap-12">
        <Reveal className="flex flex-col items-center gap-4 text-center">
          <span className="rounded-full bg-primary px-4 py-2 text-sm font-medium leading-4 text-background">
            KECERDASAN BUATAN BAHASA BALI
          </span>

          <div className="flex flex-col items-center gap-4">
            <h2
              id="judul-demo"
              className="font-heading text-2xl font-bold uppercase text-black md:text-[36px] md:leading-[normal]"
            >
              Peringkasan Teks Bahasa Bali dengan AI
            </h2>
            <p className="max-w-300 text-base leading-6 text-black">
              Dapatkan intisari dari dokumen panjang seperti cerita rakyat,
              artikel berita, atau pidato dalam hitungan detik. BARING
              menggunakan pendekatan abstraktif untuk menghasilkan ringkasan
              yang natural, akurat, dan mudah dipahami tanpa menghilangkan
              informasi pokok.
            </p>
          </div>
        </Reveal>

        <div className="flex w-full flex-col items-center gap-6 lg:flex-row lg:items-stretch lg:justify-center lg:gap-[28.59px]">
          {cards.map((card, index) => (
            <Reveal
              key={card.title}
              delay={index * 100}
              className="w-full lg:max-w-[551.28px] lg:flex-1"
            >
            <article className="h-full rounded-card bg-secondary/50 px-4 py-[21.44px] transition duration-200 motion-safe:hover:-translate-y-1 md:px-[32.17px]">
              <div className="flex flex-col gap-[17.87px]">
                <div className="flex flex-col gap-[14.3px]">
                  <div className="flex items-center gap-[7.15px]">
                    <Image
                      src={card.icon.src}
                      alt=""
                      width={card.icon.width}
                      height={card.icon.height}
                    />
                    <h3 className="text-[17.87px] font-bold leading-[normal] text-text">
                      {card.title}
                    </h3>
                  </div>

                  <div className="min-h-48 overflow-y-auto rounded-card-inner bg-white px-[21.44px] pb-[42.89px] pt-[21.44px] lg:h-[374.37px]">
                    <p className={`text-text ${card.textClassName}`}>
                      {card.text}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-[10.72px] text-[10.72px] font-medium leading-[14.3px] tracking-[0.0367em] text-text">
                  <span className="flex items-center gap-[7.15px]">
                    <span
                      aria-hidden="true"
                      className="size-[5.36px] rounded-full bg-text"
                    />
                    {countWords(card.text).toLocaleString("id-ID")} Kata
                  </span>
                  <span aria-hidden="true" className="text-[9.83px]">
                    •
                  </span>
                  <span>
                    {countCharacters(card.text).toLocaleString("id-ID")}{" "}
                    Karakter
                  </span>
                </div>
              </div>
            </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
