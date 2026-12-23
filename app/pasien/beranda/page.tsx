
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Clock3,
  MapPin,
  Stethoscope,
  ClipboardList,
  HeartPulse,
  Plus,
  CheckCircle2,
  Bell,
} from "lucide-react";

const quickActions = [
  {
    title: "Buat Janji Temu",
    description: "Cari dokter dan pilih jadwal",
    href: "/pasien/janji-temu",
    icon: CalendarDays,
    color: "bg-[#e7f4eb] text-[#287b55]",
  },
  {
    title: "Cari Dokter",
    description: "Temukan dokter pilihanmu",
    href: "/pasien/dokter",
    icon: Stethoscope,
    color: "bg-[#eaf1fa] text-[#5484bd]",
  },
  {
    title: "Riwayat Kunjungan",
    description: "Lihat konsultasi sebelumnya",
    href: "/pasien/riwayat",
    icon: ClipboardList,
    color: "bg-[#fff3df] text-[#c28b35]",
  },
];

export default function PatientDashboard() {
  return (
    <div className="space-y-8">

      {/* WELCOME */}
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-[#829086]">
            Senin, 14 Desember 2026
          </p>

          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-[#294e39] sm:text-3xl">
            Halo, Pasien! 👋
          </h1>

          <p className="mt-2 text-sm text-[#829086]">
            Semoga harimu menyenangkan dan selalu sehat.
          </p>
        </div>

        <Link
          href="/pasien/janji-temu"
          className="flex items-center justify-center gap-2 rounded-xl bg-[#287b55] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-green-900/10 transition hover:bg-[#1d6041]"
        >
          <Plus size={18} />
          Buat Janji Temu
        </Link>
      </section>

      {/* APPOINTMENT CARD */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-[#345442]">
              Janji Temu Mendatang
            </h2>
            <p className="mt-1 text-xs text-[#89958c]">
              Jadwal konsultasi terdekatmu.
            </p>
          </div>

          <Link
            href="/pasien/janji-temu-saya"
            className="text-xs font-bold text-[#287b55] hover:underline"
          >
            Lihat Semua
          </Link>
        </div>

        <div className="relative overflow-hidden rounded-3xl bg-[#287b55] p-6 text-white shadow-xl shadow-green-900/10 sm:p-8">
          <div className="absolute -right-12 -top-20 h-64 w-64 rounded-full bg-white/10" />
          <div className="absolute -bottom-24 right-32 h-52 w-52 rounded-full bg-white/10" />

          <div className="relative">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-bold">
                <CheckCircle2 className="mr-1 inline" size={13} />
                Terdaftar
              </span>

              <span className="text-xs text-green-100">
                No. Pendaftaran: #REG-2026121501
              </span>
            </div>

            <div className="mt-7 grid gap-6 sm:grid-cols-[1fr_auto] sm:items-center">
              <div>
                <p className="text-xs text-green-100">
                  Dokter yang akan memeriksamu
                </p>

                <h3 className="mt-2 text-2xl font-extrabold">
                  dr. Budi Santoso
                </h3>

                <p className="mt-1 text-sm text-green-100">
                  Spesialis Penyakit Dalam
                </p>

                <div className="mt-6 flex flex-wrap gap-4 text-xs text-green-50">
                  <span className="flex items-center gap-2">
                    <CalendarDays size={15} />
                    15 Desember 2026
                  </span>

                  <span className="flex items-center gap-2">
                    <Clock3 size={15} />
                    08.00 - 09.00
                  </span>
                </div>
              </div>

              <div className="rounded-2xl border border-white/20 bg-white/10 p-5 text-center backdrop-blur-sm">
                <p className="text-xs text-green-100">
                  Nomor Antrean
                </p>

                <p className="mt-1 text-4xl font-extrabold tracking-wider">
                  A001
                </p>

                <p className="mt-2 text-[10px] text-green-100">
                  Harap datang tepat waktu
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/20 pt-5">
              <span className="flex items-center gap-2 text-xs text-green-100">
                <MapPin size={14} />
                Klinik Sehatin
              </span>

              <Link
                href="/pasien/janji-temu-saya"
                className="flex items-center gap-2 text-xs font-bold hover:underline"
              >
                Detail Janji Temu
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK ACTIONS */}
      <section>
        <div className="mb-5">
          <h2 className="font-bold text-[#345442]">
            Akses Cepat
          </h2>
          <p className="mt-1 text-xs text-[#89958c]">
            Apa yang ingin kamu lakukan hari ini?
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {quickActions.map((action) => {
            const Icon = action.icon;

            return (
              <Link
                key={action.title}
                href={action.href}
                className="group rounded-2xl border border-[#e8efe9] bg-white p-5 transition hover:-translate-y-1 hover:border-[#b7dac2] hover:shadow-lg"
              >
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${action.color}`}>
                  <Icon size={23} />
                </div>

                <h3 className="mt-5 font-bold text-[#345442]">
                  {action.title}
                </h3>

                <p className="mt-2 text-xs text-[#89958c]">
                  {action.description}
                </p>

                <div className="mt-5 flex justify-end text-[#72b98b] transition group-hover:translate-x-1">
                  <ArrowRight size={19} />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* HEALTH REMINDER */}
      <section className="rounded-2xl border border-[#e5eee7] bg-white p-6">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#fff3df] text-[#c28b35]">
            <HeartPulse size={24} />
          </div>

          <div>
            <h3 className="font-bold text-[#345442]">
              Jangan lupa jaga kesehatan!
            </h3>

            <p className="mt-2 text-xs leading-6 text-[#829086]">
              Periksa kesehatan secara rutin dan jangan menunda
              konsultasi ketika kamu membutuhkan bantuan medis.
            </p>
          </div>

          <Bell className="ml-auto hidden shrink-0 text-[#a8b5aa] sm:block" size={19} />
        </div>
      </section>

    </div>
  );
}
