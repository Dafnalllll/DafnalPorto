import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  KeyRound,
  LockKeyhole,
  Mail,
  ShieldCheck,
} from "lucide-react";
import ThemeSwitcher from "../components/themeswitcher";
import { useToast } from "../components/toastContext";

export default function AdminLogin() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const showToast = useToast();

  function handleSubmit(event) {
    event.preventDefault();
    showToast(
      "Layanan autentikasi belum dikonfigurasi. Form belum dapat memverifikasi login.",
      "error"
    );
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10 text-[var(--text-main)]">
      <div className="pointer-events-none absolute inset-0 opacity-60" aria-hidden="true">
        <div className="absolute -left-32 top-1/4 h-80 w-80 rounded-full bg-[var(--primary-bg)] blur-3xl" />
        <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[var(--primary-bg)] blur-3xl" />
      </div>

      <div className="absolute right-4 top-4 z-10 sm:right-6 sm:top-6">
        <ThemeSwitcher language="id" />
      </div>

      <div className="relative z-10 w-full max-w-md">
        <Link
          to="/home"
          className="mb-7 inline-flex items-center gap-2 font-mono text-xs text-[var(--text-muted)] transition hover:text-[var(--primary)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Kembali ke portfolio
        </Link>

        <section className="overflow-hidden rounded-2xl border border-[var(--primary-border)] bg-[var(--surface-main)] shadow-[0_0_40px_var(--primary-bg)]">
          <div className="border-b border-[var(--primary-border)] bg-[var(--primary-bg)] px-6 py-6 sm:px-8">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-xl border border-[var(--primary-border)] bg-[var(--surface-main)] text-[var(--primary)] shadow-[0_0_18px_var(--primary-bg)]">
                <ShieldCheck className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[10px] font-semibold tracking-[0.22em] text-[var(--primary)]">
                  DAFNAL // ADMIN
                </p>
                <h1 className="mt-1 text-xl font-semibold text-[var(--text-main)]">
                  Masuk ke dashboard
                </h1>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 px-6 py-7 sm:px-8 sm:py-8">
            <p className="text-sm leading-6 text-[var(--text-muted)]">
              Masukkan akun administrator untuk melanjutkan ke panel pengelolaan.
            </p>

            <label className="block space-y-2">
              <span className="text-xs font-medium text-[var(--text-muted)]">Alamat email</span>
              <span className="relative block">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-subtle)]" aria-hidden="true" />
                <input
                  type="email"
                  name="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="username"
                  required
                  placeholder="admin@example.com"
                  className="w-full rounded-lg border border-[var(--border-neutral)] bg-[var(--bg-main)] py-3 pl-10 pr-3 text-sm text-[var(--text-main)] outline-none transition placeholder:text-[var(--text-subtle)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-bg)]"
                />
              </span>
            </label>

            <label className="block space-y-2">
              <span className="text-xs font-medium text-[var(--text-muted)]">Kata sandi</span>
              <span className="relative block">
                <KeyRound className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-subtle)]" aria-hidden="true" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete="current-password"
                  required
                  placeholder="Masukkan kata sandi"
                  className="w-full rounded-lg border border-[var(--border-neutral)] bg-[var(--bg-main)] py-3 pl-10 pr-11 text-sm text-[var(--text-main)] outline-none transition placeholder:text-[var(--text-subtle)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-bg)]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-2 text-[var(--text-subtle)] transition hover:text-[var(--primary)]"
                  aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </span>
            </label>

            <div className="flex items-center justify-between gap-3 text-xs">
              <label className="inline-flex items-center gap-2 text-[var(--text-muted)]">
                <input type="checkbox" className="accent-[var(--primary)]" />
                Ingat saya
              </label>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-wide text-[var(--text-subtle)]">
                <LockKeyhole className="h-3.5 w-3.5" aria-hidden="true" />
                AKSES ADMIN
              </span>
            </div>

            <button
              type="submit"
              className="group flex w-full items-center justify-center gap-2 rounded-lg border border-[var(--primary-border)] bg-[var(--primary-bg)] px-4 py-3 text-sm font-semibold text-[var(--primary)] transition hover:brightness-110"
            >
              Masuk
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </button>

            <p className="border-t border-[var(--border-neutral)] pt-4 text-center text-[11px] leading-5 text-[var(--text-subtle)]">
              Layanan autentikasi belum terhubung. Form ini belum memverifikasi akun atau membuka akses admin.
            </p>
          </form>
        </section>
      </div>
    </div>
  );
}
