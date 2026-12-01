import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Eye, EyeOff, ArrowLeft, Loader2, Check } from "lucide-react";
import { Logo } from "../components/ui";
import { useToast } from "../context/ToastContext";
import { ALL_COVERS } from "../data/books";

const ROLES = ["Siswa", "Guru", "Pustakawan"];

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-ink">{label}</label>
      {children}
      {error && <p id={`${id}-error`} className="mt-1.5 text-sm text-rose-600">{error}</p>}
    </div>
  );
}

export default function Auth({ mode }) {
  const isLogin = mode === "login";
  const navigate = useNavigate();
  const toast = useToast();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "Siswa" });
  const [errors, setErrors] = useState({});
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const validate = () => {
    const er = {};
    if (!isLogin && form.name.trim().length < 3) er.name = "Nama minimal 3 huruf.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) er.email = "Masukkan alamat email yang valid.";
    if (form.password.length < 8) er.password = "Kata sandi minimal 8 karakter.";
    return er;
  };

  const submit = (e) => {
    e.preventDefault();
    const er = validate();
    setErrors(er);
    if (Object.keys(er).length) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast(isLogin ? "Berhasil masuk (mode demo)." : `Akun ${form.role.toLowerCase()} berhasil dibuat (mode demo).`, { type: "success" });
      navigate("/katalog");
    }, 900);
  };

  const strength = Math.min(4, [/.{8,}/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/].filter((r) => r.test(form.password)).length);

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Panel kiri: form */}
      <div className="flex flex-col px-5 py-6 sm:px-10">
        <div className="flex items-center justify-between">
          <Logo />
          <Link to="/" className="inline-flex h-11 items-center gap-1.5 px-2 text-sm font-medium text-ink-muted hover:text-ink">
            <ArrowLeft className="h-4 w-4" /> Beranda
          </Link>
        </div>

        <motion.div
          key={mode}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mx-auto my-auto w-full max-w-sm py-12"
        >
          <h1 className="text-3xl font-extrabold tracking-tight text-ink">{isLogin ? "Selamat datang kembali" : "Buat akun gratis"}</h1>
          <p className="mt-2 text-ink-muted">
            {isLogin ? "Masuk untuk melanjutkan bacaanmu." : "Mulai membaca ribuan buku dalam satu menit."}
          </p>

          <form onSubmit={submit} noValidate className="mt-8 space-y-5">
            {!isLogin && (
              <>
                <fieldset>
                  <legend className="mb-1.5 block text-sm font-semibold text-ink">Saya adalah</legend>
                  <div className="grid grid-cols-3 gap-2 rounded-xl bg-slate-100 p-1">
                    {ROLES.map((r) => (
                      <label key={r} className={`cursor-pointer rounded-lg py-2 text-center text-sm font-medium transition ${form.role === r ? "bg-white text-ink shadow-sm" : "text-ink-muted hover:text-ink"}`}>
                        <input type="radio" name="role" value={r} checked={form.role === r} onChange={set("role")} className="sr-only" />
                        {r}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <Field id="name" label="Nama lengkap" error={errors.name}>
                  <input id="name" autoComplete="name" value={form.name} onChange={set("name")} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} className={`input ${errors.name ? "ring-rose-400" : ""}`} placeholder="Nama kamu" />
                </Field>
              </>
            )}

            <Field id="email" label="Email" error={errors.email}>
              <input id="email" type="email" autoComplete="email" value={form.email} onChange={set("email")} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} className={`input ${errors.email ? "ring-rose-400" : ""}`} placeholder="nama@sekolah.sch.id" />
            </Field>

            <Field id="password" label="Kata sandi" error={errors.password}>
              <div className="relative">
                <input
                  id="password"
                  type={show ? "text" : "password"}
                  autoComplete={isLogin ? "current-password" : "new-password"}
                  value={form.password}
                  onChange={set("password")}
                  aria-invalid={!!errors.password}
                  aria-describedby={errors.password ? "password-error" : undefined}
                  className={`input pr-12 ${errors.password ? "ring-rose-400" : ""}`}
                  placeholder="Minimal 8 karakter"
                />
                <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"} className="absolute right-1 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-md text-ink-muted hover:text-ink">
                  {show ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              {!isLogin && form.password && (
                <div className="mt-2 flex gap-1" aria-hidden>
                  {[0, 1, 2, 3].map((i) => (
                    <span key={i} className={`h-1 flex-1 rounded-full transition-colors ${i < strength ? ["bg-rose-400", "bg-accent-400", "bg-lime-500", "bg-emerald-500"][strength - 1] : "bg-slate-200"}`} />
                  ))}
                </div>
              )}
            </Field>

            {isLogin && (
              <div className="flex items-center justify-between text-sm">
                <label className="flex h-11 cursor-pointer items-center gap-2 text-ink-soft">
                  <input type="checkbox" className="h-4 w-4 rounded border-slate-300 accent-primary-600" /> Ingat saya
                </label>
                <button type="button" onClick={() => toast("Fitur lupa kata sandi belum tersedia di demo ini.")} className="inline-flex h-11 items-center font-semibold text-primary-700 hover:underline">
                  Lupa kata sandi?
                </button>
              </div>
            )}

            <button type="submit" disabled={loading} className="btn-primary btn-lg w-full">
              {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : isLogin ? "Masuk" : "Daftar sekarang"}
            </button>
          </form>

          <p className="mt-4 rounded-xl bg-slate-50 px-4 py-3 text-center text-xs text-ink-muted">
            Halaman demo: data yang diisi tidak dikirim atau disimpan ke mana pun.
          </p>

          <p className="mt-8 text-center text-sm text-ink-muted">
            {isLogin ? "Belum punya akun? " : "Sudah punya akun? "}
            <Link to={isLogin ? "/daftar" : "/masuk"} className="inline-flex h-11 items-center px-1 font-semibold text-primary-700 hover:underline">
              {isLogin ? "Daftar gratis" : "Masuk"}
            </Link>
          </p>
        </motion.div>
      </div>

      {/* Panel kanan: visual */}
      <div className="relative hidden overflow-hidden bg-primary-700 lg:block" aria-hidden>
        <div className="absolute inset-0 grid -rotate-6 scale-125 grid-cols-4 gap-4 p-4 opacity-40">
          {ALL_COVERS.slice(0, 16).map((src, i) => (
            <img key={i} src={src} alt="" className="aspect-[2/3] w-full rounded-2xl object-cover" loading="lazy" />
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-primary-950 via-primary-900/70 to-primary-700/30" />
        <div className="absolute inset-x-12 bottom-14 text-white">
          <p className="text-3xl font-extrabold leading-tight">“Membaca adalah jendela dunia.”</p>
          <ul className="mt-6 space-y-2 text-primary-100">
            {["Gratis untuk siswa dan guru", "Baca offline di HP", "Sinkron di semua perangkat"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Check className="h-4 w-4 text-accent-400" /> {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
