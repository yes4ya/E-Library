import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Logo, goToSection } from "./ui";

const LINKS = [
  { label: "Beranda", to: "/", section: "beranda" },
  { label: "Katalog", to: "/katalog" },
  { label: "Fitur", to: "/#fitur", section: "fitur" },
  { label: "Tentang", to: "/#tentang", section: "tentang" },
  { label: "Testimoni", to: "/#testimoni", section: "testimoni" },
  { label: "FAQ", to: "/#faq", section: "faq" },
];

/** Section mana yang sedang terlihat di beranda. */
function useActiveSection(enabled) {
  const [active, setActive] = useState("beranda");
  useEffect(() => {
    if (!enabled) return;
    const ids = LINKS.filter((l) => l.section).map((l) => l.section);
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [enabled]);
  return active;
}

export function Navbar() {
  const { pathname } = useLocation();
  const onHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeSection = useActiveSection(onHome);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Tutup menu saat pindah halaman / tekan Esc, dan kunci scroll saat terbuka
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (l) => (l.section ? onHome && activeSection === l.section : pathname.startsWith(l.to));

  const linkCls = (active) =>
    `relative inline-flex h-11 items-center rounded-lg px-3.5 text-[15px] font-medium transition-colors hover:bg-primary-50/70 ${
      active ? "text-primary-700" : "text-ink-soft hover:text-ink"
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? "bg-white/85 shadow-[0_1px_0_rgba(15,23,42,0.06)] backdrop-blur-lg" : "bg-white/60 backdrop-blur-md"
      }`}
    >
      <nav className="container flex h-16 items-center justify-between lg:h-[72px]" aria-label="Navigasi utama">
        <Logo />

        <ul className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => {
            const active = isActive(l);
            return (
              <li key={l.label}>
                <NavLink
                  to={l.to}
                  onClick={(e) => goToSection(e, l.to, pathname)}
                  className={linkCls(active)}
                  aria-current={active ? "page" : undefined}
                >
                  {l.label}
                  {active && (
                    <motion.span layoutId="nav-underline" className="absolute inset-x-3.5 bottom-1 h-0.5 rounded-full bg-primary-600" />
                  )}
                </NavLink>
              </li>
            );
          })}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          <Link to="/masuk" className="btn h-11 px-4 text-ink-soft hover:bg-slate-100 hover:text-ink">
            Masuk
          </Link>
          <Link to="/daftar" className="btn-primary h-11 px-5 py-0">
            Daftar Gratis
          </Link>
        </div>

        <button
          className="-mr-2 grid h-11 w-11 place-items-center rounded-lg text-ink lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          aria-controls="menu-mobile"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 top-16 bg-ink/20 backdrop-blur-[2px] lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              id="menu-mobile"
              className="absolute inset-x-0 top-16 border-t border-slate-100 bg-white px-5 pb-6 pt-3 shadow-card-hover lg:hidden"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <ul className="flex flex-col">
                {LINKS.map((l) => (
                  <li key={l.label}>
                    <Link
                      to={l.to}
                      onClick={(e) => goToSection(e, l.to, pathname, () => setOpen(false))}
                      className={`block rounded-xl px-3 py-3 text-base font-medium ${
                        isActive(l) ? "bg-primary-50 text-primary-700" : "text-ink-soft"
                      }`}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <Link to="/masuk" className="btn-ghost">
                  Masuk
                </Link>
                <Link to="/daftar" className="btn-primary">
                  Daftar Gratis
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
