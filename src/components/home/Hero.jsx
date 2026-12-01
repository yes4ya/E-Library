import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ALL_COVERS } from "../../data/books";
import { goToSection } from "../ui";
import logoMark from "../../assets/logo-mark.svg";

/** Satu baris sampul yang berjalan terus (gambar diulang 4x agar mulus). */
function MarqueeRow({ covers, className }) {
  const loop = [...covers, ...covers, ...covers, ...covers];
  return (
    <div className={`flex w-max gap-2 ${className}`}>
      {loop.map((src, i) => (
        <img
          key={i}
          src={src}
          alt=""
          loading={i < 10 ? "eager" : "lazy"}
          fetchpriority={i < 4 ? "high" : "auto"}
          width={144}
          height={216}
          decoding="async"
          className="aspect-[2/3] w-[clamp(6rem,8vw,9rem)] flex-shrink-0 rounded-xl object-cover shadow-sm"
        />
      ))}
    </div>
  );
}

/** Logo bulat yang berputar pelan di batas marquee. */
function FloatingLogo() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-[var(--marquee-h)] z-40 -translate-y-1/2">
      <div className="container flex justify-end">
        <div
          className="pointer-events-auto hidden h-[clamp(7rem,10vw,10rem)] w-[clamp(7rem,10vw,10rem)] animate-spin-slow items-center justify-center rounded-full bg-primary-600 shadow-glow ring-8 ring-white hover:animate-spin-reverse lg:flex"
          aria-hidden
        >
          <img src={logoMark} alt="" className="w-[60%]" />
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="beranda"
      className="relative w-full bg-white [--marquee-h:22rem] lg:flex lg:min-h-[100svh] lg:flex-col lg:[--marquee-h:58svh]"
    >
      {/* Marquee sampul buku */}
      <div className="relative h-[var(--marquee-h)] overflow-hidden" aria-hidden>
        <div className="flex h-full flex-col justify-center gap-3 bg-gradient-to-b from-primary-900 via-primary-700 to-transparent pt-16 lg:gap-4 lg:pt-[72px]">
          <MarqueeRow covers={ALL_COVERS.slice(0, 7)} className="animate-marquee-fast" />
          <MarqueeRow covers={ALL_COVERS.slice(7, 14)} className="animate-marquee-reverse-slow" />
          <MarqueeRow covers={ALL_COVERS.slice(14, 21)} className="animate-marquee-medium" />
        </div>
        {/* Fade putih ke konten */}
        <div className="pointer-events-none absolute bottom-0 left-0 z-30 h-40 w-full bg-gradient-to-t from-white via-white/10 to-transparent" />
      </div>

      <FloatingLogo />

      {/* Teks hero */}
      <div className="container relative z-10 flex flex-1 items-center py-10 lg:py-12">
        <div className="max-w-2xl">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-display font-extrabold text-ink"
          >
            Platform E-Book <span className="text-primary-600">Modern</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-5 text-lead text-ink-muted"
          >
            Nikmati ribuan koleksi e-book, akses instan di berbagai perangkat, dan pengalaman membaca yang interaktif.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} transition={{ type: "spring", stiffness: 300, damping: 15 }}>
              <Link to="/katalog" className="btn-primary btn-lg group">
                Baca Sekarang <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1.5" />
              </Link>
            </motion.div>
            <Link to="/#fitur" onClick={(e) => goToSection(e, "/#fitur", "/")} className="btn-ghost btn-lg">
              Lihat Fitur
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
