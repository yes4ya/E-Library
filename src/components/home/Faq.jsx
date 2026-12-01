import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { Reveal, SectionHeading } from "../ui";

const FAQS = [
  { q: "Apakah E-Library gratis?", a: "Ya. Siswa dan guru bisa mendaftar dan membaca koleksi umum secara gratis. Sekolah dapat berlangganan untuk membuka koleksi buku pelajaran lengkap dan dasbor statistik." },
  { q: "Bisakah membaca tanpa internet?", a: "Bisa. Unduh buku saat terhubung internet, lalu buku tersimpan di perangkat dan bisa dibaca kapan saja tanpa kuota." },
  { q: "Perangkat apa saja yang didukung?", a: "E-Library berjalan di browser laptop atau komputer, serta aplikasi Android dan iOS. Progres baca tersinkron di semua perangkat." },
  { q: "Bagaimana sekolah bisa bergabung?", a: "Sekolah cukup mendaftar sebagai mitra. Tim kami akan membantu mengimpor data siswa dan menyiapkan koleksi sesuai kurikulum." },
  { q: "Apakah buku bisa diunduh sebagai PDF?", a: "Tidak. Untuk melindungi hak cipta penulis dan penerbit, buku hanya bisa dibaca melalui aplikasi E-Library." },
];

function Item({ q, a, open, onToggle, id }) {
  return (
    <div className="border-b border-slate-200 last:border-0">
      <h3>
        <button
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={`faq-${id}`}
          className="flex w-full items-center justify-between gap-6 py-5 text-left text-base font-semibold text-ink transition-colors hover:text-primary-700 sm:text-lg"
        >
          {q}
          <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-colors ${open ? "bg-primary-600 text-white" : "bg-slate-100 text-ink-soft"}`}>
            <motion.span animate={{ rotate: open ? 45 : 0 }} className="grid place-items-center">
              <Plus className="h-4 w-4" />
            </motion.span>
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`faq-${id}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <p className="pb-5 pr-12 leading-relaxed text-ink-muted">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="section bg-slate-50/70">
      <div className="container grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <SectionHeading
          align="left"
          title="Pertanyaan yang sering diajukan"
          desc="Belum menemukan jawabannya? Hubungi kami lewat halaman bantuan di aplikasi."
        />
        <Reveal className="rounded-3xl bg-white px-6 shadow-card sm:px-8">
          {FAQS.map((f, i) => (
            <Item key={f.q} id={i} {...f} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
