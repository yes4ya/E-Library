import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { Reveal } from "../ui";

const TESTIMONIALS = [
  { name: "Sri Wahyuni", role: "Guru Bahasa Indonesia", place: "SMP Negeri, Bandung", content: "Siswa jadi lebih semangat membaca. Saya tinggal bagikan judul buku dan mereka bisa langsung baca dari HP masing-masing.", grad: "from-primary-500 to-violet-500" },
  { name: "Budi Santoso", role: "Pengawas Pendidikan", place: "Dinas Pendidikan", content: "Koleksinya rapi per jenjang dan statistiknya membantu kami melihat sekolah mana yang perlu didorong program literasinya.", grad: "from-accent-500 to-rose-500" },
  { name: "Rina Kartika", role: "Siswi SMA", place: "Kelas XII IPA", content: "Paling suka fitur offline. Buku pelajaran bisa saya unduh di rumah lalu dibaca di perjalanan tanpa kuota.", grad: "from-emerald-500 to-teal-500" },
  { name: "Ahmad Budiman", role: "Kepala Sekolah", place: "SD Swasta, Surabaya", content: "Kami tidak lagi pusing soal buku yang rusak atau hilang. Perpustakaan sekolah sekarang buka 24 jam.", grad: "from-rose-500 to-pink-500" },
  { name: "Hendra Wijaya", role: "Pustakawan", place: "SMA Negeri, Yogyakarta", content: "Dasbor statistik membaca memudahkan saya memantau kebiasaan literasi siswa setiap minggu.", grad: "from-sky-500 to-primary-500" },
  { name: "Dewi Lestari", role: "Orang Tua Murid", place: "Jakarta", content: "Anak saya sekarang minta dibacakan cerita dari E-Library tiap malam. Ilustrasinya bagus dan ceritanya mendidik.", grad: "from-violet-500 to-fuchsia-500" },
];

const initials = (name) => name.split(" ").map((w) => w[0]).slice(0, 2).join("");

function Avatar({ name, grad, className = "" }) {
  return (
    <span className={`grid place-items-center rounded-full bg-gradient-to-br ${grad} font-bold text-white ring-4 ring-white ${className}`}>
      {initials(name)}
    </span>
  );
}

export function Testimonials() {
  const [emblaRef, embla] = useEmblaCarousel({ loop: true, align: "center" }, [
    Autoplay({ delay: 3000, stopOnInteraction: false, stopOnMouseEnter: true }),
  ]);
  const [selected, setSelected] = useState(0);

  const onSelect = useCallback(() => embla && setSelected(embla.selectedScrollSnap()), [embla]);

  useEffect(() => {
    if (!embla) return;
    onSelect();
    embla.on("select", onSelect).on("reInit", onSelect);
    return () => embla.off("select", onSelect).off("reInit", onSelect);
  }, [embla, onSelect]);

  return (
    <section id="testimoni" className="section relative overflow-hidden bg-gradient-to-b from-white via-primary-50/60 to-white">
      {/* Dekorasi latar yang bergerak pelan */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-primary-200/50 blur-3xl"
        animate={{ x: [0, 40, 0], y: [0, 20, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-accent-200/50 blur-3xl"
        animate={{ x: [0, -40, 0], y: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-h2 font-extrabold text-ink">
            Kata mereka tentang <span className="text-primary-600">E-Library</span>
          </h2>
          <p className="mt-4 text-lead text-ink-muted">Dengar langsung pengalaman siswa, guru, dan sekolah yang memakai E-Library.</p>

          {/* Ringkasan rating */}
          <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-4 rounded-2xl bg-white px-5 py-3 shadow-card ring-1 ring-slate-100">
            <div className="flex -space-x-3">
              {TESTIMONIALS.slice(0, 4).map((t, i) => (
                <motion.span key={t.name} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.08 }}>
                  <Avatar name={t.name} grad={t.grad} className="h-9 w-9 text-xs" />
                </motion.span>
              ))}
            </div>
            <div className="text-left">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-accent-400 text-accent-400" />
                ))}
                <span className="ml-1 text-sm font-bold text-ink">4,9/5</span>
              </div>
              <p className="text-xs text-ink-muted">Rata-rata ulasan (data contoh)</p>
            </div>
          </div>
        </Reveal>

        {/* Carousel */}
        <div className="mt-12 overflow-hidden py-6" ref={emblaRef}>
          <div className="flex touch-pan-y">
            {TESTIMONIALS.map((t, i) => {
              const active = i === selected;
              return (
                <div key={t.name} className="min-w-0 flex-[0_0_88%] px-3 sm:flex-[0_0_55%] lg:flex-[0_0_36%]">
                  <motion.figure
                    animate={{ scale: active ? 1 : 0.92, opacity: active ? 1 : 0.6 }}
                    whileHover={{ y: -6, boxShadow: "0 20px 40px -12px rgba(79,70,229,0.35)" }}
                    transition={{ type: "spring", stiffness: 380, damping: 26 }}
                    className={`relative flex h-full flex-col overflow-hidden rounded-3xl bg-white p-7 shadow-card ring-1 transition-colors ${
                      active ? "ring-primary-200" : "ring-slate-100"
                    }`}
                  >
                    {/* garis gradien di atas kartu */}
                    <span className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${t.grad}`} />
                    <Quote className="absolute right-6 top-6 h-12 w-12 rotate-180 text-primary-100" />

                    <div className="flex gap-0.5" aria-label="5 dari 5 bintang">
                      {Array.from({ length: 5 }).map((_, s) => (
                        <motion.span
                          key={s}
                          initial={false}
                          animate={active ? { scale: [0.6, 1.2, 1], opacity: 1 } : { scale: 1, opacity: 0.8 }}
                          transition={{ delay: active ? s * 0.04 : 0, duration: 0.25 }}
                        >
                          <Star className="h-4 w-4 fill-accent-400 text-accent-400" />
                        </motion.span>
                      ))}
                    </div>

                    <blockquote className="relative mt-5 flex-1 text-[17px] leading-relaxed text-ink-soft">“{t.content}”</blockquote>

                    <figcaption className="mt-7 flex items-center gap-3 border-t border-slate-100 pt-5">
                      <Avatar name={t.name} grad={t.grad} className="h-12 w-12 text-sm shadow-md ring-2" />
                      <span className="min-w-0">
                        <span className="flex items-center gap-1 font-semibold text-ink">
                          {t.name}
                        </span>
                        <span className="block truncate text-sm text-ink-muted">
                          {t.role} · {t.place}
                        </span>
                      </span>
                    </figcaption>
                  </motion.figure>
                </div>
              );
            })}
          </div>
        </div>

        <p className="mt-2 text-center text-xs text-ink-muted">Testimoni di atas adalah contoh untuk demo portofolio.</p>

        {/* Navigasi */}
        <div className="mt-6 flex items-center justify-center gap-4">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => embla?.scrollPrev()}
            aria-label="Testimoni sebelumnya"
            className="grid h-11 w-11 place-items-center rounded-full bg-white text-ink shadow-card ring-1 ring-slate-200 transition-colors hover:bg-primary-600 hover:text-white"
          >
            <ChevronLeft className="h-5 w-5" />
          </motion.button>
          <div className="flex">
            {TESTIMONIALS.map((t, i) => (
              <button
                key={t.name}
                onClick={() => embla?.scrollTo(i)}
                aria-label={`Ke testimoni ${i + 1}`}
                aria-current={i === selected}
                className="group grid h-11 min-w-[1.75rem] place-items-center"
              >
                <span className={`block h-2.5 rounded-full transition-all duration-300 ${i === selected ? "w-8 bg-primary-600" : "w-2.5 bg-slate-300 group-hover:bg-slate-400"}`} />
              </button>
            ))}
          </div>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => embla?.scrollNext()}
            aria-label="Testimoni berikutnya"
            className="grid h-11 w-11 place-items-center rounded-full bg-white text-ink shadow-card ring-1 ring-slate-200 transition-colors hover:bg-primary-600 hover:text-white"
          >
            <ChevronRight className="h-5 w-5" />
          </motion.button>
        </div>
      </div>
    </section>
  );
}
