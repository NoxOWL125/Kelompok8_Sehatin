
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  HeartPulse,
  Stethoscope,
  Smile,
  Baby,
  Activity,
  CalendarCheck,
  Clock3,
  ShieldCheck,
  Search,
  Menu,
  CheckCircle2,
  Star,
} from "lucide-react";

import Logo from "@/components/shared/logo";

const specialties = [
  {
    name: "Poli Umum",
    description: "Pemeriksaan kesehatan umum",
    icon: Stethoscope,
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    name: "Poli Gigi",
    description: "Perawatan kesehatan gigi",
    icon: Smile,
    color: "bg-blue-50 text-blue-600",
  },
  {
    name: "Poli Anak",
    description: "Kesehatan ibu dan anak",
    icon: Baby,
    color: "bg-amber-50 text-amber-600",
  },
  {
    name: "Poli Kandungan",
    description: "Kesehatan ibu dan kandungan",
    icon: HeartPulse,
    color: "bg-rose-50 text-rose-600",
  },
];

const doctors = [
  {
    name: "dr. Budi Santoso",
    specialty: "Spesialis Penyakit Dalam",
    schedule: "Senin - Jumat",
    rating: "4.9",
    initials: "BS",
    color: "bg-[#dff0e4]",
  },
  {
    name: "dr. Rina Amelia",
    specialty: "Spesialis Anak",
    schedule: "Senin - Jumat",
    rating: "4.8",
    initials: "RA",
    color: "bg-[#f9e9e4]",
  },
  {
    name: "dr. Andi Pratama",
    specialty: "Spesialis Gigi",
    schedule: "Senin - Sabtu",
    rating: "4.7",
    initials: "AP",
    color: "bg-[#e5edf8]",
  },
];

const features = [
  {
    icon: CalendarCheck,
    title: "Booking Mudah",
    description:
      "Pilih dokter dan jadwal konsultasi hanya dalam beberapa langkah.",
  },
  {
    icon: Clock3,
    title: "Hemat Waktu",
    description:
      "Atur waktu kunjungan tanpa perlu mengantre untuk mendaftar.",
  },
  {
    icon: ShieldCheck,
    title: "Informasi Teratur",
    description:
      "Pantau jadwal, nomor antrean, dan riwayat kunjunganmu.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-[#e5eee7] bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-6 lg:px-10">
          <Logo size="md" />

          <nav className="hidden items-center gap-9 md:flex">
            <Link href="/" className="text-sm font-semibold text-[#287b55]">
              Beranda
            </Link>
            <Link href="#poli" className="text-sm text-gray-500 transition hover:text-[#287b55]">
              Poli
            </Link>
            <Link href="#dokter" className="text-sm text-gray-500 transition hover:text-[#287b55]">
              Dokter
            </Link>
            <Link href="#tentang" className="text-sm text-gray-500 transition hover:text-[#287b55]">
              Tentang
            </Link>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <Link
              href="/login"
              className="rounded-xl px-5 py-3 text-sm font-semibold text-[#287b55] transition hover:bg-[#eff7f1]"
            >
              Masuk
            </Link>

            <Link
              href="/register"
              className="flex items-center gap-2 rounded-xl bg-[#287b55] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-green-900/10 transition hover:bg-[#1d6041]"
            >
              Daftar Sekarang
              <ArrowRight size={16} />
            </Link>
          </div>

          <button
            aria-label="Menu navigasi"
            className="rounded-xl bg-[#eff7f1] p-3 text-[#287b55] md:hidden"
          >
            <Menu size={21} />
          </button>
        </div>
      </header>

      {/* HERO */}
      <section className="relative bg-[#eff8f1]">
        <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#d9efdf] blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:px-10 lg:py-24">
          <div className="relative z-10">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#cde8d5] bg-white/80 px-4 py-2 text-xs font-semibold text-[#287b55]">
              <span className="h-2 w-2 rounded-full bg-[#59b77b]" />
              Layanan kesehatan lebih mudah
            </div>

            <h1 className="max-w-xl text-5xl leading-[1.12] font-extrabold tracking-tight text-[#244d38] sm:text-6xl lg:text-[68px]">
              Your health,
              <br />
              <span className="text-[#65b888]">our priority.</span>
            </h1>

            <p className="mt-7 max-w-lg text-base leading-8 text-[#718477] sm:text-lg">
              Temukan dokter terbaik dan atur jadwal konsultasi
              dengan lebih mudah. Kesehatanmu adalah prioritas kami.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/register"
                className="flex items-center gap-3 rounded-xl bg-[#287b55] px-6 py-4 text-sm font-bold text-white shadow-xl shadow-green-900/15 transition hover:-translate-y-1 hover:bg-[#1d6041]"
              >
                Buat Janji Temu
                <ArrowRight size={18} />
              </Link>

              <Link
                href="#dokter"
                className="rounded-xl border border-[#b9d8c2] bg-white px-6 py-4 text-sm font-bold text-[#287b55] transition hover:bg-[#f7fcf8]"
              >
                Lihat Dokter
              </Link>
            </div>

            <div className="mt-10 flex items-center gap-4">
              <div className="flex -space-x-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-[#f7d9cc] text-xs font-bold text-[#805b4c]">A</div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-[#d8e8f7] text-xs font-bold text-[#456888]">R</div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-[#e6dff7] text-xs font-bold text-[#715b91]">S</div>
              </div>

              <div>
                <div className="flex items-center gap-1 text-sm font-bold text-[#344b3c]">
                  <Star size={14} className="fill-amber-400 text-amber-400" />
                  Pelayanan ramah
                </div>
                <p className="text-xs text-[#819186]">
                  Kesehatan lebih dekat denganmu
                </p>
              </div>
            </div>
          </div>

          {/* HERO VISUAL */}
          <div className="relative mx-auto w-full max-w-[530px]">
            <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-[45%] bg-[#d9efdf]">
              <div className="absolute h-[75%] w-[75%] rounded-full bg-[#b9dfc5]" />
              <div className="absolute bottom-0 h-[42%] w-full rounded-t-[50%] bg-[#9bcfad]" />

              <div className="absolute right-[12%] top-[15%] flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-[#287b55] shadow-xl">
                <HeartPulse size={34} />
              </div>

              <div className="absolute left-[9%] top-[40%] flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#287b55] shadow-xl">
                <ShieldCheck size={29} />
              </div>

              <div className="relative z-10 flex h-[75%] w-[62%] flex-col items-center justify-center rounded-t-[48%] bg-white shadow-2xl shadow-green-900/10">
                <div className="mt-4 flex h-28 w-28 items-center justify-center rounded-full bg-[#f6d9c6] text-6xl">
                  👨🏻‍⚕️
                </div>
                <div className="mt-3 h-5 w-28 rounded-full bg-[#e5f2e8]" />
                <div className="mt-2 h-3 w-20 rounded-full bg-[#f0f4f0]" />
                <div className="mt-5 flex h-24 w-full items-center justify-center rounded-t-[35px] bg-white">
                  <div className="flex h-full w-32 items-center justify-center rounded-t-[30px] bg-[#ffffff]">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#e5f4e9] text-[#287b55]">
                      <Stethoscope size={30} />
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-[10%] left-[4%] h-16 w-16 rounded-full bg-[#83c99c]/40 blur-sm" />
              <div className="absolute bottom-[15%] right-[8%] h-20 w-20 rounded-full bg-[#83c99c]/40 blur-sm" />
            </div>

            <div className="absolute -bottom-5 -left-4 rounded-2xl border border-[#edf3ee] bg-white p-4 shadow-xl sm:left-0">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e8f5ec] text-[#287b55]">
                  <CalendarCheck size={23} />
                </div>
                <div>
                  <p className="text-xs text-gray-400">Booking mudah</p>
                  <p className="text-sm font-bold text-[#315540]">Atur jadwalmu</p>
                </div>
                <CheckCircle2 className="ml-2 text-[#53b779]" size={19} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK STATS */}
      <section className="relative z-10 mx-auto -mt-1 grid max-w-7xl grid-cols-1 gap-4 px-6 py-10 sm:grid-cols-3 lg:px-10">
        {[
          { icon: Stethoscope, value: "12+", label: "Dokter Profesional" },
          { icon: Activity, value: "4", label: "Poli Kesehatan" },
          { icon: CalendarCheck, value: "Easy", label: "Online Booking" },
        ].map((item) => (
          <div
            key={item.label}
            className="flex items-center gap-4 rounded-2xl border border-[#eaf0eb] bg-white p-6 shadow-sm"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#eaf5ed] text-[#287b55]">
              <item.icon size={24} />
            </div>
            <div>
              <h3 className="text-2xl font-extrabold text-[#285c40]">
                {item.value}
              </h3>
              <p className="text-sm text-[#829086]">{item.label}</p>
            </div>
          </div>
        ))}
      </section>

      {/* POLI */}
      <section id="poli" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-16 lg:px-10">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-bold text-[#59a978]">LAYANAN KAMI</p>
            <h2 className="text-3xl font-extrabold text-[#294e39] sm:text-4xl">
              Pilih Poli Kesehatan
            </h2>
            <p className="mt-3 text-sm text-[#849187]">
              Temukan layanan kesehatan sesuai kebutuhanmu.
            </p>
          </div>
          <Link href="/register" className="hidden items-center gap-2 text-sm font-bold text-[#287b55] sm:flex">
            Lihat Semua <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {specialties.map((item) => (
            <div
              key={item.name}
              className="group rounded-2xl border border-[#eaf0eb] bg-white p-5 transition hover:-translate-y-1 hover:border-[#b7dac2] hover:shadow-xl hover:shadow-green-900/5 sm:p-7"
            >
              <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${item.color}`}>
                <item.icon size={27} />
              </div>
              <h3 className="mt-5 font-bold text-[#345442]">
                {item.name}
              </h3>
              <p className="mt-2 text-xs leading-6 text-[#89958c]">
                {item.description}
              </p>
              <ArrowUpRight className="mt-4 text-[#72b98b] transition group-hover:translate-x-1 group-hover:-translate-y-1" size={19} />
            </div>
          ))}
        </div>
      </section>

      {/* DOCTORS */}
      <section id="dokter" className="scroll-mt-24 bg-[#eff7f0] py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-sm font-bold text-[#59a978]">TENAGA MEDIS</p>
              <h2 className="text-3xl font-extrabold text-[#294e39] sm:text-4xl">
                Dokter Pilihan Kami
              </h2>
              <p className="mt-3 text-sm text-[#849187]">
                Dapatkan pelayanan dari tenaga medis profesional.
              </p>
            </div>
            <Link href="/register" className="flex items-center gap-2 text-sm font-bold text-[#287b55]">
              Lihat Semua Dokter <ArrowRight size={17} />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {doctors.map((doctor) => (
              <div
                key={doctor.name}
                className="overflow-hidden rounded-3xl border border-[#e8efe9] bg-white p-5 transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className={`flex h-44 items-center justify-center rounded-2xl ${doctor.color}`}>
                  <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-white bg-white/70 text-3xl font-extrabold text-[#47775b] shadow-sm">
                    {doctor.initials}
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between">
                  <span className="rounded-full bg-[#eaf5ed] px-3 py-1 text-[11px] font-bold text-[#39845a]">
                    Dokter
                  </span>
                  <span className="flex items-center gap-1 text-xs font-bold text-[#6d7e71]">
                    <Star size={14} className="fill-amber-400 text-amber-400" />
                    {doctor.rating}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold text-[#315540]">
                  {doctor.name}
                </h3>
                <p className="mt-1 text-sm text-[#87948a]">
                  {doctor.specialty}
                </p>

                <div className="mt-5 flex items-center gap-2 border-t border-[#edf2ee] pt-4 text-xs text-[#728277]">
                  <Clock3 size={15} className="text-[#5aa979]" />
                  {doctor.schedule}
                </div>

                <Link
                  href="/register"
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#287b55] py-3.5 text-sm font-bold text-white transition hover:bg-[#1d6041]"
                >
                  Lihat Jadwal <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="tentang" className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="mx-auto mb-12 max-w-xl text-center">
          <p className="text-sm font-bold text-[#59a978]">KENAPA SEHATIN?</p>
          <h2 className="mt-3 text-3xl font-extrabold text-[#294e39] sm:text-4xl">
            Kesehatan jadi lebih praktis.
          </h2>
          <p className="mt-4 text-sm leading-7 text-[#849187]">
            Kami membantu mengatur pengalaman konsultasi kesehatan
            agar lebih mudah, teratur, dan nyaman.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="rounded-2xl border border-[#eaf0eb] bg-white p-7">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#eaf5ed] text-[#287b55]">
                <feature.icon size={27} />
              </div>
              <h3 className="mt-6 text-lg font-bold text-[#315540]">
                {feature.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#849187]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-20 lg:px-10">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-[#287b55] px-8 py-14 text-center sm:px-14">
          <div className="absolute -right-20 -top-32 h-72 w-72 rounded-full bg-white/10" />
          <div className="absolute -bottom-40 -left-20 h-72 w-72 rounded-full bg-white/10" />

          <div className="relative">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              Saatnya lebih peduli pada kesehatanmu.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-green-50/80">
              Buat janji temu sekarang dan nikmati pengalaman
              konsultasi yang lebih mudah bersama Sehatin.
            </p>
            <Link
              href="/register"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-4 text-sm font-bold text-[#287b55] transition hover:-translate-y-1 hover:bg-green-50"
            >
              Mulai Sekarang <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#e5eee7] bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-10 sm:flex-row sm:items-center sm:justify-between lg:px-10">
          <div>
            <Logo />
            <p className="mt-3 text-xs text-[#849187]">
              Your health, our priority.
            </p>
          </div>

          <div className="flex flex-wrap gap-6 text-xs font-medium text-[#718477]">
            <Link href="#poli" className="hover:text-[#287b55]">Layanan</Link>
            <Link href="#dokter" className="hover:text-[#287b55]">Dokter</Link>
            <Link href="/login" className="hover:text-[#287b55]">Masuk</Link>
            <Link href="/register" className="hover:text-[#287b55]">Daftar</Link>
          </div>

          <p className="text-xs text-[#9aa69d]">
            © 2026 Sehatin. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
