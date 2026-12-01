import { Link, useLocation } from "react-router-dom";
import { Logo, goToSection } from "./ui";

const COLUMNS = [
  {
    title: "Jelajahi",
    links: [
      { label: "Beranda", to: "/" },
      { label: "Katalog Buku", to: "/katalog" },
      { label: "Fitur", to: "/#fitur" },
      { label: "Tentang", to: "/#tentang" },
    ],
  },
  {
    title: "Kategori",
    links: [
      { label: "Cerita Anak", to: "/katalog?kategori=Cerita%20Anak" },
      { label: "Pelajaran", to: "/katalog?kategori=Pelajaran" },
      { label: "Pengetahuan", to: "/katalog?kategori=Pengetahuan" },
    ],
  },
  {
    title: "Bantuan",
    links: [
      { label: "FAQ", to: "/#faq" },
      { label: "Testimoni", to: "/#testimoni" },
      { label: "Unduh Aplikasi", to: "/#unduh" },
      { label: "Masuk", to: "/masuk" },
    ],
  },
];

export function Footer() {
  const { pathname } = useLocation();
  return (
    <footer className="bg-primary-950 text-white">
      <div className="container grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-5">
        <div className="space-y-5 lg:col-span-2">
          <Logo light />
          <p className="max-w-xs text-sm leading-relaxed text-primary-200">
            Perpustakaan digital untuk pelajar Indonesia. Baca buku cerita dan pelajaran kapan saja, di perangkat apa saja.
          </p>
        </div>

        {COLUMNS.map((col) => (
          <div key={col.title}>
            <p className="text-sm font-semibold uppercase tracking-wider text-primary-300">{col.title}</p>
            <ul className="mt-5 space-y-3">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} onClick={(e) => goToSection(e, l.to, pathname)} className="inline-block py-1 text-[15px] text-primary-100 transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="container flex flex-col items-center justify-between gap-2 py-6 text-[13px] text-primary-300 sm:flex-row">
          <p>© {new Date().getFullYear()} E-Library. Proyek portofolio frontend.</p>
          <p>Dibuat dengan React, Tailwind CSS &amp; Framer Motion</p>
        </div>
      </div>
    </footer>
  );
}
