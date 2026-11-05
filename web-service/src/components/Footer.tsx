import Image from "next/image";
import Link from "next/link";

const developers = [
  "Philip Filadelphia Tomasui",
  "Anak Agung Mas Mayuri",
  "I Putu Ardyana Darma Nugraha",
  "Aurell Evangeline Taolin",
];

const legalLinks = [
  { label: "Kebijakan Privasi", href: "#" },
  { label: "Ketentuan Layanan", href: "#" },
];

export default function Footer() {
  return (
    <footer className="flex flex-col gap-3 bg-highlight/30 px-6 py-9">
      <div className="flex flex-col items-center gap-8 p-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col items-center gap-5 sm:flex-row lg:flex-1">
          <div className="flex w-24 shrink-0 flex-col items-center text-black">
            <Image
              src="/Logo%20Baring.svg"
              alt=""
              width={96}
              height={65}
              className="h-auto w-24"
            />
            <span className="-mt-px font-heading text-[22.15px] font-bold leading-[30px]">
              BARING
            </span>
            <span className="-mt-[5.64px] font-tagline text-[7.09px] font-semibold uppercase leading-[9px]">
              Bali Ringkas
            </span>
          </div>
          <p className="max-w-[451px] text-justify font-body text-[15px] leading-6 text-text">
            <strong className="font-bold">BARING</strong> merupakan sistem
            peringkasan otomatis berbasis kecerdasan buatan yang membantu Anda
            menghasilkan ringkasan teks berbahasa Bali. Buat ringkasan dari
            berbagai teks, mulai dari cerita rakyat, artikel berita, hingga
            naskah pidato dalam hitungan detik.
          </p>
        </div>

        <div className="flex flex-col items-center gap-2">
          <h2 className="text-sm font-bold leading-3 text-black">
            Afiliasi Riset:
          </h2>
          <div className="flex items-center">
            <Image
              src="/images/logo-unud.png"
              alt="Logo Universitas Udayana"
              width={64}
              height={64}
              className="size-16 object-contain"
            />
            <Image
              src="/images/logo-fmipa-udayana.png"
              alt="Logo FMIPA Universitas Udayana"
              width={64}
              height={65}
              className="h-[64.75px] w-16 object-contain"
            />
          </div>
          <p className="max-w-[330px] text-center text-xs leading-5 text-black">
            <strong className="font-bold">
              Program Studi Informatika, Fakultas Matematika dan Ilmu
              Pengetahuan Alam
            </strong>
            <br />
            Universitas Udayana
          </p>
        </div>

        <div className="flex w-full max-w-[271px] flex-col justify-between gap-2 lg:h-31 lg:w-[271px]">
          <h2 className="text-sm font-bold leading-6 text-black">
            Dikembangkan Oleh:
          </h2>
          <ul className="flex flex-col gap-1">
            {developers.map((name) => (
              <li key={name} className="flex h-5 items-center gap-2">
                <span
                  aria-hidden="true"
                  className="size-1.5 shrink-0 rounded-full bg-primary"
                />
                <span className="text-sm leading-5 text-text">{name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex flex-col items-center gap-3 border-t border-text pt-8 text-xs leading-4 text-text/60 sm:flex-row sm:justify-between">
        <p>© 2026 BARING. All rights reserved.</p>
        <ul className="flex items-center gap-6">
          {legalLinks.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className="transition-colors hover:text-text"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
