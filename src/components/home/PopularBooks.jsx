import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { BOOKS } from "../../data/books";
import { BookCard } from "../BookCard";
import { BookModal } from "../BookModal";
import { Reveal } from "../ui";

export function PopularBooks() {
  const [selected, setSelected] = useState(null);
  const popular = useMemo(() => [...BOOKS].sort((a, b) => b.reads - a.reads).slice(0, 6), []);

  return (
    <section id="populer" className="section bg-white">
      <div className="container">
        <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="eyebrow">Paling banyak dibaca</span>
            <h2 className="mt-4 text-h2 font-extrabold text-ink">Buku populer minggu ini</h2>
          </div>
          <Link to="/katalog" className="group inline-flex h-11 items-center gap-1.5 font-semibold text-primary-700">
            Lihat semua <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
          {popular.map((b, i) => (
            <Reveal key={b.id} delay={i * 0.05}>
              <BookCard book={b} onOpen={setSelected} />
            </Reveal>
          ))}
        </div>
      </div>
      <BookModal book={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
