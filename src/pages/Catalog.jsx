import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X, SlidersHorizontal, SearchX } from "lucide-react";
import { BOOKS, CATEGORIES, LEVELS } from "../data/books";
import { BookCard } from "../components/BookCard";
import { BookModal } from "../components/BookModal";

const SORTS = {
  populer: { label: "Terpopuler", fn: (a, b) => b.reads - a.reads },
  rating: { label: "Rating tertinggi", fn: (a, b) => b.rating - a.rating },
  terbaru: { label: "Terbaru", fn: (a, b) => b.year - a.year || b.reads - a.reads },
  judul: { label: "Judul A–Z", fn: (a, b) => a.title.localeCompare(b.title, "id") },
};

const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

function Chip({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex h-11 items-center whitespace-nowrap rounded-full px-4 text-sm font-medium transition-all ${
        active ? "bg-ink text-white shadow-sm" : "bg-white text-ink-soft ring-1 ring-slate-200 hover:ring-slate-300"
      }`}
    >
      {children}
    </button>
  );
}

export default function Catalog() {
  const [params, setParams] = useSearchParams();
  const q = params.get("q") ?? "";
  const category = params.get("kategori") ?? "";
  const level = params.get("jenjang") ?? "";
  const sort = SORTS[params.get("urut")] ? params.get("urut") : "populer";

  const [query, setQuery] = useState(q);
  const [selected, setSelected] = useState(null);

  // Sinkronkan input dengan URL (mis. saat datang dari pencarian di beranda)
  useEffect(() => setQuery(q), [q]);

  const update = useCallback(
    (key, value) => {
      const next = new URLSearchParams(params);
      value ? next.set(key, value) : next.delete(key);
      setParams(next, { replace: true });
    },
    [params, setParams]
  );

  // Debounce pencarian ke URL
  useEffect(() => {
    const t = setTimeout(() => query !== q && update("q", query.trim()), 250);
    return () => clearTimeout(t);
  }, [query, q, update]);

  const results = useMemo(() => {
    const nq = norm(q.trim());
    return BOOKS.filter(
      (b) =>
        (!category || b.category === category) &&
        (!level || b.level === level) &&
        (!nq || norm(b.title).includes(nq) || norm(b.desc).includes(nq))
    ).sort(SORTS[sort].fn);
  }, [q, category, level, sort]);

  const hasFilter = q || category || level;
  const reset = () => {
    setQuery("");
    setParams({}, { replace: true });
  };

  return (
    <div className="min-h-screen bg-slate-50/60 pb-24 pt-28 lg:pt-32">
      <div className="container">
        <header className="max-w-2xl">
          <h1 className="text-h2 font-extrabold text-ink">Temukan buku berikutnya</h1>
          <p className="mt-3 text-lead text-ink-muted">
            {BOOKS.length} buku pilihan untuk SD, SMP, dan SMA. Cari berdasarkan judul atau saring sesuai kategori dan jenjang.
          </p>
        </header>

        {/* Toolbar */}
        <div className="sticky top-16 z-30 -mx-5 mt-8 border-b border-slate-200/70 bg-slate-50/90 px-5 py-4 backdrop-blur-lg lg:top-[72px]">
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <div className="relative flex-1">
              <label htmlFor="catalog-search" className="sr-only">Cari buku</label>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-muted" />
              <input
                id="catalog-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari judul atau topik…"
                className="input pl-12 pr-10"
              />
              {query && (
                <button onClick={() => setQuery("")} aria-label="Hapus pencarian" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-ink-muted hover:bg-slate-100 hover:text-ink">
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-ink-muted" />
              <label htmlFor="sort" className="sr-only">Urutkan</label>
              <select id="sort" value={sort} onChange={(e) => update("urut", e.target.value === "populer" ? "" : e.target.value)} className="input w-auto cursor-pointer py-2.5 pr-9">
                {Object.entries(SORTS).map(([k, v]) => (
                  <option key={k} value={k}>{v.label}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
            <Chip active={!category} onClick={() => update("kategori", "")}>Semua</Chip>
            {CATEGORIES.map((c) => (
              <Chip key={c} active={category === c} onClick={() => update("kategori", category === c ? "" : c)}>{c}</Chip>
            ))}
            <span className="mx-1 w-px shrink-0 self-stretch bg-slate-200" aria-hidden />
            {LEVELS.map((l) => (
              <Chip key={l} active={level === l} onClick={() => update("jenjang", level === l ? "" : l)}>{l}</Chip>
            ))}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between text-sm text-ink-muted" aria-live="polite">
          <p>
            Menampilkan <span className="font-semibold text-ink">{results.length}</span> buku
            {q && <> untuk “<span className="font-semibold text-ink">{q}</span>”</>}
          </p>
          {hasFilter && (
            <button onClick={reset} className="font-semibold text-primary-700 hover:underline">Reset filter</button>
          )}
        </div>

        {results.length ? (
          <motion.div layout className="mt-6 grid grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            <AnimatePresence mode="popLayout">
              {results.map((b, i) => (
                <motion.div
                  key={b.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                >
                  <BookCard book={b} onOpen={setSelected} priority={i < 6} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="mx-auto mt-16 max-w-sm text-center">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-white text-ink-muted shadow-card">
              <SearchX className="h-7 w-7" />
            </span>
            <h2 className="mt-5 text-lg font-bold text-ink">Buku tidak ditemukan</h2>
            <p className="mt-2 text-ink-muted">Coba kata kunci lain atau hapus beberapa filter.</p>
            <button onClick={reset} className="btn-primary mt-6">Reset pencarian</button>
          </div>
        )}
      </div>

      <BookModal book={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
