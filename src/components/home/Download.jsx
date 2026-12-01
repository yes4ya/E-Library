import { Link } from "react-router-dom";
import { Reveal } from "../ui";
import { useToast } from "../../context/ToastContext";
import playBadge from "../../assets/playstore.svg";
import appStoreBadge from "../../assets/appstore.svg";
import logoMark from "../../assets/logo-mark.svg";

export function Download() {
  const toast = useToast();
  const soon = (store) => toast(`Aplikasi E-Library di ${store} segera hadir.`);

  return (
    <section id="unduh" className="section bg-white">
      <div className="container">
        <Reveal className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 px-6 py-14 text-center text-white sm:px-12 lg:py-20">
          <img src={logoMark} alt="" aria-hidden className="pointer-events-none absolute -bottom-6 right-6 hidden w-40 rotate-12 opacity-10 md:block" />

          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-h2 font-extrabold">Mulai membaca hari ini</h2>
            <p className="mx-auto mt-4 max-w-xl text-lead text-primary-100">
              Daftar gratis dalam satu menit, atau unduh aplikasinya untuk membaca offline di HP.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link to="/daftar" className="btn-accent btn-lg group w-full sm:w-auto">
                Daftar gratis
              </Link>
              <Link to="/katalog" className="btn btn-lg w-full bg-white/10 text-white ring-1 ring-white/25 hover:bg-white/20 sm:w-auto">
                Lihat katalog
              </Link>
            </div>

            <div className="mt-10 flex items-center justify-center gap-3">
              <button onClick={() => soon("Google Play")} className="rounded-xl transition hover:-translate-y-0.5 hover:opacity-90" aria-label="Unduh di Google Play (segera hadir)">
                <img src={playBadge} alt="" className="h-11 w-auto" />
              </button>
              <button onClick={() => soon("App Store")} className="rounded-xl transition hover:-translate-y-0.5 hover:opacity-90" aria-label="Unduh di App Store (segera hadir)">
                <img src={appStoreBadge} alt="" className="h-11 w-auto" />
              </button>
            </div>
            <p className="mt-3 text-sm text-primary-200">Aplikasi mobile segera hadir</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
