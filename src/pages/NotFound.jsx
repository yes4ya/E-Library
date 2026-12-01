import { Link } from "react-router-dom";
import { LazyLottie } from "../components/LazyLottie";

const loadAnim = () => import("../assets/BukuLandingHero.json");

export default function NotFound() {
  return (
    <section className="container flex min-h-[80vh] flex-col items-center justify-center pb-16 pt-28 text-center">
      <LazyLottie load={loadAnim} className="w-56" />
      <p className="mt-4 text-sm font-bold uppercase tracking-widest text-primary-600">404</p>
      <h1 className="mt-2 text-h2 font-extrabold text-ink">Halaman ini tidak ada di rak</h1>
      <p className="mt-3 max-w-md text-ink-muted">Mungkin sudah dipindah atau alamatnya salah ketik. Yuk kembali dan cari buku lain.</p>
      <div className="mt-8 flex gap-3">
        <Link to="/" className="btn-ghost">Ke beranda</Link>
        <Link to="/katalog" className="btn-primary">Buka katalog</Link>
      </div>
    </section>
  );
}
