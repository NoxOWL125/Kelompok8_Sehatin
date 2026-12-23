
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  HeartPulse,
  Mail,
  LockKeyhole,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";

import Logo from "@/components/shared/logo";

export default function LoginPage() {
  return (
    <main className="grid min-h-screen bg-[#f7faf7] lg:grid-cols-2">

      {/* LEFT SIDE */}
      <section className="relative hidden overflow-hidden bg-[#287b55] p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-white/10" />
        <div className="absolute -bottom-40 -left-32 h-[450px] w-[450px] rounded-full bg-white/10" />

        <div className="relative">
          <Logo light size="lg" />

          <div className="mt-28 max-w-md">
            <p className="text-sm font-semibold text-green-100">
              WELCOME BACK TO SEHATIN
            </p>

            <h1 className="mt-5 text-5xl leading-tight font-extrabold">
              Your health,
              <br />
              our priority.
            </h1>

            <p className="mt-6 leading-8 text-green-100">
              Akses layanan kesehatan dengan lebih mudah.
              Temukan dokter, atur jadwal, dan pantau
              kunjunganmu dalam satu tempat.
            </p>
          </div>
        </div>

        <div className="relative flex items-center gap-3 rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-sm">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#287b55]">
            <HeartPulse size={27} />
          </div>
          <div>
            <p className="font-bold">Kesehatan lebih dekat</p>
            <p className="text-xs text-green-100">
              Mulai perjalanan sehatmu bersama Sehatin.
            </p>
          </div>
        </div>
      </section>

      {/* RIGHT SIDE */}
      <section className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">

          <Link
            href="/"
            className="mb-12 inline-flex items-center gap-2 text-sm font-medium text-[#829086] hover:text-[#287b55]"
          >
            <ArrowLeft size={17} />
            Kembali ke Beranda
          </Link>

          <div className="mb-9 lg:hidden">
            <Logo size="lg" />
          </div>

          <div>
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e5f4e9] text-[#287b55]">
              <Stethoscope size={27} />
            </div>

            <h2 className="text-3xl font-extrabold text-[#294e39]">
              Selamat Datang!
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#829086]">
              Masuk ke akun Sehatin untuk melanjutkan
              perjalanan kesehatanmu.
            </p>
          </div>

          <form className="mt-9 space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#345442]">
                Email
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-[#e1eae3] bg-white px-4 focus-within:border-[#62ae7d]">
                <Mail size={18} className="text-[#91a397]" />
                <input
                  type="email"
                  placeholder="nama@email.com"
                  className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-[#b2beb5]"
                  required
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#345442]">
                Password
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-[#e1eae3] bg-white px-4 focus-within:border-[#62ae7d]">
                <LockKeyhole size={18} className="text-[#91a397]" />
                <input
                  type="password"
                  placeholder="Masukkan password"
                  className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-[#b2beb5]"
                  required
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-[#718477]">
                <input type="checkbox" className="accent-[#287b55]" />
                Ingat saya
              </label>

              <Link href="#" className="font-semibold text-[#287b55]">
                Lupa password?
              </Link>
            </div>

            <button
              type="submit"
              className="flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-[#287b55] text-sm font-bold text-white shadow-lg shadow-green-900/10 transition hover:bg-[#1d6041]"
            >
              Masuk ke Akun
              <ArrowRight size={17} />
            </button>
          </form>

          <div className="my-7 flex items-center gap-3">
            <div className="h-px flex-1 bg-[#e5eee7]" />
            <span className="text-xs text-[#a0ada4]">
              BELUM PUNYA AKUN?
            </span>
            <div className="h-px flex-1 bg-[#e5eee7]" />
          </div>

          <Link
            href="/register"
            className="flex h-12 w-full items-center justify-center rounded-xl border border-[#cfe2d4] text-sm font-bold text-[#287b55] transition hover:bg-[#eff7f1]"
          >
            Buat Akun Baru
          </Link>

          <div className="mt-10 flex items-center justify-center gap-2 text-xs text-[#9aa69d]">
            <ShieldCheck size={15} />
            Secure Healthcare Access
          </div>
        </div>
      </section>
    </main>
  );
}
