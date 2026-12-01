import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Star, BookOpen, Bookmark, BookmarkCheck, FileText, Users, CalendarDays } from "lucide-react";
import { useToast } from "../context/ToastContext";
import { formatReads } from "../data/books";

export function BookModal({ book, onClose }) {
  const toast = useToast();
  const closeRef = useRef(null);
  const [saved, setSaved] = useState(false);

  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!book) return;
    setSaved(false);
    const onKey = (e) => e.key === "Escape" && onCloseRef.current();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [book]);

  return (
    <AnimatePresence>
      {book && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-end justify-center bg-ink/50 backdrop-blur-sm sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="book-title"
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl sm:rounded-3xl sm:p-8"
            initial={{ y: 40, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
          >
            <button
              ref={closeRef}
              onClick={onClose}
              aria-label="Tutup"
              className="absolute right-4 top-4 rounded-full p-2 text-ink-muted transition hover:bg-slate-100 hover:text-ink"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid gap-6 sm:grid-cols-[200px_1fr] sm:gap-8">
              <img
                src={book.cover}
                alt={`Sampul ${book.title}`}
                className="mx-auto aspect-[2/3] w-40 rounded-2xl object-cover shadow-card-hover sm:w-full"
              />
              <div>
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700">{book.category}</span>
                  <span className="rounded-full bg-accent-50 px-3 py-1 text-xs font-semibold text-accent-700">Jenjang {book.level}</span>
                </div>
                <h2 id="book-title" className="mt-3 pr-8 text-2xl font-extrabold leading-tight text-ink">
                  {book.title}
                </h2>
                <p className="mt-2 flex items-center gap-1.5 text-sm text-ink-muted">
                  <Star className="h-4 w-4 fill-accent-400 text-accent-400" />
                  <span className="font-semibold text-ink">{book.rating.toFixed(1)}</span> dari 5
                </p>
                <p className="mt-4 leading-relaxed text-ink-soft">{book.desc}</p>

                <dl className="mt-5 grid grid-cols-3 gap-3 rounded-2xl bg-slate-50 p-4 text-center">
                  {[
                    { icon: FileText, label: "Halaman", value: book.pages },
                    { icon: Users, label: "Pembaca", value: formatReads(book.reads) },
                    { icon: CalendarDays, label: "Terbit", value: book.year },
                  ].map(({ icon: Icon, label, value }) => (
                    <div key={label}>
                      <Icon className="mx-auto h-4 w-4 text-primary-500" />
                      <dd className="mt-1 text-base font-bold text-ink">{value}</dd>
                      <dt className="text-xs text-ink-muted">{label}</dt>
                    </div>
                  ))}
                </dl>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <button
                    className="btn-primary flex-1"
                    onClick={() => toast("Mode baca belum tersedia di versi demo ini.")}
                  >
                    <BookOpen className="h-4 w-4" /> Mulai Baca
                  </button>
                  <button
                    className={`btn-ghost flex-1 ${saved ? "text-primary-700 ring-primary-200" : ""}`}
                    aria-pressed={saved}
                    onClick={() => {
                      setSaved((s) => !s);
                      toast(saved ? "Dihapus dari rak bacaan." : "Disimpan ke rak bacaan.", { type: "success" });
                    }}
                  >
                    {saved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
                    {saved ? "Tersimpan" : "Simpan"}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
