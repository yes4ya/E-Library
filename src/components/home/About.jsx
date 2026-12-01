import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, GraduationCap, School, Users } from "lucide-react";
import { Reveal } from "../ui";
import { LazyLottie } from "../LazyLottie";

const loadAnim = () => import("../../assets/BukuAbout.json");

const AUDIENCE = [
  { icon: GraduationCap, title: "Untuk siswa", desc: "Bacaan sesuai jenjang, bisa dibawa ke mana saja." },
  { icon: Users, title: "Untuk guru", desc: "Bagikan bacaan ke kelas dan pantau progres literasi." },
  { icon: School, title: "Untuk sekolah", desc: "Perpustakaan digital tanpa biaya cetak dan rak buku." },
];

const BENEFITS = [
  "Hemat biaya cetak dan ramah lingkungan",
  "Sinkron otomatis di HP, tablet, dan laptop",
  "Konten dikurasi sesuai kurikulum",
];

export function About() {
  return (
    <section id="tentang" className="section relative overflow-hidden bg-gradient-to-b from-cream from-60% to-white">
      <div className="container grid items-center gap-14 lg:grid-cols-2">
        <Reveal className="relative order-2 mx-auto w-full max-w-md lg:order-1">
          <motion.div animate={{ y: [0, -10, 0], scale: [1, 1.01, 1] }} transition={{ duration: 3, repeat: Infinity }} className="relative">
            <LazyLottie load={loadAnim} />
          </motion.div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <span className="eyebrow bg-white">Tentang E-Library</span>
            <h2 className="mt-4 text-h2 font-extrabold text-ink">Satu perpustakaan, untuk seluruh sekolah</h2>
            <p className="mt-4 text-lead text-ink-muted">
              E-Library membawa perpustakaan sekolah ke layar. Siswa membaca lebih banyak, guru lebih mudah membimbing, dan sekolah tidak perlu khawatir soal stok buku.
            </p>
          </Reveal>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {AUDIENCE.map(({ icon: Icon, title, desc }, i) => (
              <Reveal key={title} delay={i * 0.08} className="rounded-2xl bg-white p-5 shadow-card">
                <Icon className="h-6 w-6 text-primary-600" />
                <h3 className="mt-3 font-bold text-ink">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-muted">{desc}</p>
              </Reveal>
            ))}
          </div>

          <Reveal as="ul" delay={0.1} className="mt-8 space-y-3">
            {BENEFITS.map((b) => (
              <li key={b} className="flex items-center gap-3 text-ink-soft">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-100 text-emerald-600">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
                {b}
              </li>
            ))}
          </Reveal>

          <Reveal delay={0.15} className="mt-9">
            <Link to="/katalog" className="btn-primary btn-lg group">
              Jelajahi katalog
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
