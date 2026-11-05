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
          className="hero-gated h-auto w-20 animate-hero-in-1 motion-reduce:animate-none md:w-29"
        />

        <h1 className="hero-gated animate-hero-in-2 font-heading text-3xl font-bold leading-tight text-black motion-reduce:animate-none md:text-[38.4px]">
          Om Swastyastu
        </h1>

        <p className="hero-gated mt-4 max-w-254 animate-hero-in-3 text-base font-light leading-6 text-black motion-reduce:animate-none md:text-xl">
          BARING merupakan sistem peringkasan otomatis berbasis kecerdasan buatan
          yang membantu Anda menghasilkan ringkasan teks berbahasa Bali dari
          berbagai teks dalam hitungan detik.
        </p>

        <Link
          href="/ringkas"
          className="btn-lift hero-gated mt-6 animate-hero-in-4 rounded-full bg-secondary-dark px-6 py-3 text-base font-semibold text-white hover:shadow-md hover:brightness-90 motion-reduce:animate-none md:mt-7 md:py-4 md:text-xl md:leading-5"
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
        className="mt-8 h-auto w-full animate-hero-image-in object-cover motion-reduce:animate-none md:-mt-[7.5vw]"
        priority
      />
    </section>
  );
}
