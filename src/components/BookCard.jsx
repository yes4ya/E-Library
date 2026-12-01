import { motion } from "framer-motion";
import { Star, BookOpen } from "lucide-react";

export function BookCard({ book, onOpen, priority = false }) {
  return (
    <motion.button
      type="button"
      layout
      onClick={() => onOpen(book)}
      className="group flex w-full flex-col text-left"
      aria-label={`Lihat detail ${book.title}`}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
    >
      <div className="relative aspect-[2/3] w-full overflow-hidden rounded-2xl bg-slate-100 shadow-card transition-shadow duration-300 group-hover:shadow-card-hover">
        <img
          src={book.cover}
          alt=""
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          width={300}
          height={450}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <span className="absolute left-2.5 top-2.5 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-ink">
          {book.level}
        </span>
        <div className="absolute inset-x-2.5 bottom-2.5 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <span className="flex items-center justify-center gap-1.5 rounded-xl bg-white/95 py-2 text-xs font-semibold text-primary-700">
            <BookOpen className="h-3.5 w-3.5" /> Lihat detail
          </span>
        </div>
      </div>
      <p className="mt-3 text-xs font-medium text-primary-600">{book.category}</p>
      <h3 className="mt-1 line-clamp-2 text-[15px] font-semibold leading-snug text-ink group-hover:text-primary-700">
        {book.title}
      </h3>
      <p className="mt-1.5 flex items-center gap-1 text-xs text-ink-muted">
        <Star className="h-3.5 w-3.5 fill-accent-400 text-accent-400" />
        <span className="font-semibold text-ink-soft">{book.rating.toFixed(1)}</span>
        <span aria-hidden>·</span> {book.pages} hlm
      </p>
    </motion.button>
  );
}
