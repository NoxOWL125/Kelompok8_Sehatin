
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  UserRound,
  Mail,
  Phone,
  LockKeyhole,
  HeartPulse,
} from "lucide-react";

import Logo from "@/components/shared/logo";

export default function RegisterPage() {
  return (
    <main className="grid min-h-screen bg-[#f7faf7] lg:grid-cols-2">

      {/* LEFT SIDE */}
      <section className="relative hidden overflow-hidden bg-[#287b55] p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-white/10" />

        <Logo light size="lg" />

        <div className="relative max-w-md">
          <p className="text-sm font-semibold text-green-100">
            JOIN SEHATIN
          </p>

          <h1 className="mt-5 text-5xl leading-tight font-extrabold">
            Start your
            <br />
            healthy journey.
          </h1>

          <p className="mt-6 leading-8 text-green-100">
            Buat akun dan nikmati kemudahan mengatur
            jadwal konsultasi bersama dokter pilihanmu.
          </p>

          <div className="mt-10 flex items-center gap-3 rounded-2xl bg-white/10 p-5">
            <HeartPulse size={30} />
            <div>
              <p className="font-bold">Your health matters.</p>
              <p className="text-xs text-green-100">
                Kami hadir untuk membantu perjalanan sehatmu.
              </p>
            </div>
          </div>
        </div>

        <p className="text-xs text-green-100">
          SEHATIN — Your health, our priority.
        </p>
      </section>

      {/* RIGHT SIDE */}
      <section className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">

          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 text-sm text-[#829086] hover:text-[#287b55]"
          >
            <ArrowLeft size={17} />
            Kembali ke Beranda
          </Link>

          <div className="mb-7 lg:hidden">
            <Logo size="lg" />
          </div>

          <h2 className="text-3xl font-extrabold text-[#294e39]">
            Buat Akun Baru
          </h2>

          <p className="mt-3 text-sm text-[#829086]">
            Lengkapi data berikut untuk mendaftar sebagai pasien.
          </p>

          <form className="mt-8 space-y-4">

            {[
              {
                label: "Nama Lengkap",
                placeholder: "Masukkan nama lengkap",
                type: "text",
                icon: UserRound,
              },
              {
                label: "Email",
                placeholder: "nama@email.com",
                type: "email",
                icon: Mail,
              },
              {
                label: "Nomor Telepon",
                placeholder: "08xxxxxxxxxx",
                type: "tel",
                icon: Phone,
              },
              {
                label: "Password",
                placeholder: "Minimal 8 karakter",
                type: "password",
                icon: LockKeyhole,
              },
            ].map((field) => {
              const Icon = field.icon;

              return (
                <div key={field.label}>
                  <label className="mb-2 block text-sm font-semibold text-[#345442]">
                    {field.label}
                  </label>

                  <div className="flex items-center gap-3 rounded-xl border border-[#e1eae3] bg-white px-4 focus-within:border-[#62ae7d]">
                    <Icon size={18} className="text-[#91a397]" />
                    <input
                      type={field.type}
                      placeholder={field.placeholder}
                      minLength={field.type === "password" ? 8 : undefined}
                      className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-[#b2beb5]"
                      required
                    />
                  </div>
                </div>
              );
            })}

            <label className="flex items-start gap-2 pt-2 text-xs leading-5 text-[#829086]">
              <input type="checkbox" required className="mt-1 accent-[#287b55]" />
              Saya menyetujui syarat dan ketentuan serta kebijakan privasi Sehatin.
            </label>

            <button
              type="submit"
              className="flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-[#287b55] text-sm font-bold text-white shadow-lg shadow-green-900/10 transition hover:bg-[#1d6041]"
            >
              Daftar Sekarang
              <ArrowRight size={17} />
            </button>
          </form>

          <p className="mt-7 text-center text-sm text-[#829086]">
            Sudah punya akun?{" "}
            <Link
              href="/login"
              className="font-bold text-[#287b55] hover:underline"
            >
              Masuk di sini
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
