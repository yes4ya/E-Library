import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import logo from "../assets/logo.svg";

export function Logo({ light = false, className = "" }) {
  return (
    <Link to="/" className={`group inline-flex h-11 items-center gap-2.5 ${className}`} aria-label="E-Library, ke beranda">
      <img src={logo} alt="" className="h-9 w-9 transition-transform duration-300 group-hover:-rotate-6" />
      <span className={`text-lg font-extrabold tracking-tight ${light ? "text-white" : "text-ink"}`}>
        E<span className="text-accent-500">-</span>Library
      </span>
    </Link>
  );
}

/** Muncul halus saat masuk viewport (sekali saja). */
export function Reveal({ as = "div", delay = 0, y = 24, className = "", children, ...rest }) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </Comp>
  );
}

export function SectionHeading({ eyebrow, title, desc, align = "center", className = "" }) {
  const center = align === "center";
  return (
    <Reveal className={`${center ? "mx-auto text-center" : ""} max-w-2xl ${className}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="mt-4 text-h2 font-extrabold text-ink">{title}</h2>
      {desc && <p className={`mt-4 text-lead text-ink-muted ${center ? "mx-auto" : ""}`}>{desc}</p>}
    </Reveal>
  );
}

/**
 * Pindah ke section di beranda. Kalau sudah di beranda, scroll langsung
 * (supaya klik ulang menu yang sama tetap bekerja).
 */
// eslint-disable-next-line react-refresh/only-export-components
export function goToSection(e, to, pathname, after) {
  const [path, hash] = to.split("#");
  if ((path || "/") !== "/" || pathname !== "/") return; // biarkan router yang menangani
  e.preventDefault();
  after?.();
  // tunggu menu mobile tertutup (scroll lock dilepas) sebelum scroll
  setTimeout(() => {
    const el = hash && document.getElementById(hash);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    else window.scrollTo({ top: 0, behavior: "smooth" });
    window.history.replaceState(window.history.state, "", hash ? `/#${hash}` : "/");
  }, 20);
}
