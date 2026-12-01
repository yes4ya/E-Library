import { motion } from "framer-motion";
import { BookOpen, WifiOff, NotebookPen, BellRing, BarChart3, Type } from "lucide-react";
import { Reveal } from "../ui";
import { LazyLottie } from "../LazyLottie";

const loadAnim = () => import("../../assets/BukuLandingHero.json");

const FEATURES = [
  { icon: BookOpen, title: "Koleksi E-Book", desc: "Akses ribuan e-book kapan saja, di mana saja.", tone: "bg-primary-50 text-primary-600" },
  { icon: WifiOff, title: "Baca Offline", desc: "Unduh e-book favorit untuk dibaca tanpa koneksi internet.", tone: "bg-accent-50 text-accent-600" },
  { icon: NotebookPen, title: "Bookmark & Catatan", desc: "Simpan halaman penting dan tambahkan catatan pribadi.", tone: "bg-emerald-50 text-emerald-600" },
  { icon: BellRing, title: "Pengingat Bacaan", desc: "Notifikasi otomatis untuk melanjutkan bacaan atau jadwal belajar.", tone: "bg-rose-50 text-rose-600" },
  { icon: BarChart3, title: "Statistik Membaca", desc: "Pantau progres membaca dan kebiasaan literasi.", tone: "bg-sky-50 text-sky-600" },
  { icon: Type, title: "Kustomisasi Tampilan", desc: "Sesuaikan tema, font, dan layout sesuai preferensi.", tone: "bg-violet-50 text-violet-600" },
];

export function Features() {
  return (
    <section id="fitur" className="section relative bg-gradient-to-b from-white from-10% to-cream">
      <div className="container grid items-center gap-16 lg:grid-cols-2">
        {/* Kiri: daftar fitur */}
        <div>
          <Reveal>
            <span className="eyebrow bg-white">Fitur E-Library</span>
            <h2 className="mt-4 text-h2 font-extrabold text-ink">Membaca jadi lebih interaktif</h2>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {FEATURES.map(({ icon: Icon, title, desc, tone }, i) => (
              <Reveal key={title} delay={i * 0.08}>
                <motion.div
                  whileHover={{ scale: 1.04, x: 3 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="group h-full rounded-2xl bg-white p-6 shadow-card transition-shadow duration-300 hover:shadow-card-hover"
                >
                  <motion.span
                    whileHover={{ rotate: 12, scale: 1.15 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className={`grid h-12 w-12 place-items-center rounded-xl ${tone}`}
                  >
                    <Icon className="h-6 w-6" />
                  </motion.span>
                  <h3 className="mt-4 text-lg font-bold text-ink transition-colors group-hover:text-primary-700">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{desc}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Kanan: animasi Lottie melayang */}
        <Reveal className="flex justify-center">
          <motion.div
            animate={{ y: [0, -12, 0], scale: [1, 1.02, 1] }}
            transition={{ duration: 3.5, repeat: Infinity }}
            whileHover={{ scale: 1.03 }}
            className="w-full max-w-xs sm:max-w-sm lg:max-w-lg"
          >
            <LazyLottie load={loadAnim} />
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
