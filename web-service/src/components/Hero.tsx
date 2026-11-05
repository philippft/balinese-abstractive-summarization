import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section id="beranda">
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-4 pt-6 text-center md:px-6 md:pt-8">
        <Image
          src="/images/aksara-bali.png"
          alt="Aksara Bali: Om Swastyastu"
          width={139}
          height={69}
          className="h-auto w-20 md:w-29"
        />

        <h1 className="font-heading text-3xl font-bold leading-tight text-black md:text-[38.4px]">
          Om Swastyastu
        </h1>

        <p className="mt-4 max-w-254 text-base font-light leading-6 text-black md:text-xl">
          BARING merupakan sistem peringkasan otomatis berbasis kecerdasan buatan
          yang membantu Anda menghasilkan ringkasan teks berbahasa Bali dari
          berbagai teks dalam hitungan detik.
        </p>

        <Link
          href="/ringkas"
          className="mt-6 rounded-full bg-secondary-dark px-6 py-3 text-base font-semibold text-white transition-colors hover:brightness-90 md:mt-7 md:py-4 md:text-xl md:leading-5"
        >
          Jelajahi Sekarang
        </Link>
      </div>

      <Image
        src="/images/hero-bali.png"
        alt="Ilustrasi pemandangan Bali dengan gunung, pura, dan bunga kamboja"
        width={1440}
        height={483}
        sizes="100vw"
        className="mt-8 h-auto w-full object-cover md:-mt-[7.5vw]"
        priority
      />
    </section>
  );
}
