import {
  Users,
  CalendarCheck,
  Stethoscope,
  Building2,
  Clock3,
  ArrowRight,
  MoreHorizontal,
} from "lucide-react";

import StatCard from "@/components/admin/stat-card";

const schedules = [
  {
    time: "08:00 - 10:00",
    doctor: "dr. Budi Santoso",
    specialty: "Poli Umum",
    patients: "12 / 15",
    status: "Berlangsung",
  },
  {
    time: "09:00 - 12:00",
    doctor: "dr. Siti Rahmawati",
    specialty: "Poli Gigi",
    patients: "8 / 10",
    status: "Berlangsung",
  },
  {
    time: "13:00 - 15:00",
    doctor: "dr. Andi Wijaya",
    specialty: "Poli Anak",
    patients: "5 / 15",
    status: "Akan Datang",
  },
];

const registrations = [
  {
    queue: "A001",
    patient: "Andi Pratama",
    doctor: "dr. Budi Santoso",
    clinic: "Poli Umum",
    time: "08:00",
    status: "Terdaftar",
  },
  {
    queue: "B002",
    patient: "Siti Amelia",
    doctor: "dr. Siti Rahmawati",
    clinic: "Poli Gigi",
    time: "09:00",
    status: "Selesai Diperiksa",
  },
  {
    queue: "C003",
    patient: "Rizky Maulana",
    doctor: "dr. Andi Wijaya",
    clinic: "Poli Anak",
    time: "13:00",
    status: "Terdaftar",
  },
  {
    queue: "A004",
    patient: "Dewi Anggraini",
    doctor: "dr. Budi Santoso",
    clinic: "Poli Umum",
    time: "14:00",
    status: "Batal",
  },
];

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Terdaftar: "bg-blue-50 text-blue-700",
    "Selesai Diperiksa": "bg-green-50 text-green-700",
    Batal: "bg-red-50 text-red-700",
    Berlangsung: "bg-green-50 text-green-700",
    "Akan Datang": "bg-amber-50 text-amber-700",
  };

  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-semibold ${
        styles[status] ?? "bg-gray-100 text-gray-600"
      }`}
    >
      {status}
    </span>
  );
}

export default function AdminDashboardPage() {
  return (
    <div className="mx-auto max-w-[1500px] space-y-7">
      {/* Welcome */}
      <section className="relative overflow-hidden rounded-2xl bg-[#287b55] p-6 text-white sm:p-8">
        <div className="relative z-10 max-w-xl">
          <span className="inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white/90">
            Admin Overview
          </span>

          <h1 className="mt-4 text-2xl font-bold sm:text-3xl">
            Selamat datang, Administrator!
          </h1>

          <p className="mt-2 text-sm leading-6 text-white/80">
            Pantau aktivitas klinik, kelola jadwal dokter, dan pastikan
            pelayanan pasien berjalan dengan baik.
          </p>
        </div>

        <div className="pointer-events-none absolute -right-10 -top-16 h-64 w-64 rounded-full border-[35px] border-white/10" />
        <div className="pointer-events-none absolute -bottom-24 right-28 h-52 w-52 rounded-full bg-white/10" />
      </section>

      {/* Statistics */}
      <section>
        <div className="mb-4">
          <h2 className="text-base font-bold text-[#263b30]">
            Ringkasan Klinik
          </h2>
          <p className="mt-1 text-sm text-[#718477]">
            Gambaran umum aktivitas klinik.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Pasien"
            value="248"
            description="Data pasien terdaftar"
            icon={Users}
            iconColor="#287b55"
            iconBackground="#e8f5ec"
          />

          <StatCard
            title="Janji Temu Hari Ini"
            value="32"
            description="Pendaftaran hari ini"
            icon={CalendarCheck}
            iconColor="#3978bd"
            iconBackground="#eaf2fc"
          />

          <StatCard
            title="Dokter Aktif"
            value="12"
            description="Dokter terdaftar"
            icon={Stethoscope}
            iconColor="#9a70c4"
            iconBackground="#f3edfa"
          />

          <StatCard
            title="Poliklinik"
            value="6"
            description="Layanan tersedia"
            icon={Building2}
            iconColor="#c18a35"
            iconBackground="#fbf3e5"
          />
        </div>
      </section>

      {/* Schedule */}
      <section className="overflow-hidden rounded-2xl border border-[#e5eee7] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e5eee7] p-5">
          <div>
            <h2 className="font-bold text-[#263b30]">
              Jadwal Praktik Hari Ini
            </h2>
            <p className="mt-1 text-xs text-[#718477]">
              Ringkasan jadwal dokter dan kuota pasien.
            </p>
          </div>

          <a
            href="/admin/jadwal"
            className="flex items-center gap-1 text-xs font-semibold text-[#287b55] hover:underline"
          >
            Lihat semua <ArrowRight size={14} />
          </a>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left text-sm">
            <thead className="bg-[#f7faf7] text-xs text-[#718477]">
              <tr>
                <th className="px-5 py-3 font-semibold">Waktu</th>
                <th className="px-5 py-3 font-semibold">Dokter</th>
                <th className="px-5 py-3 font-semibold">Poliklinik</th>
                <th className="px-5 py-3 font-semibold">Kuota</th>
                <th className="px-5 py-3 font-semibold">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#edf2ee]">
              {schedules.map((schedule) => (
                <tr key={schedule.doctor} className="hover:bg-[#fafcfa]">
                  <td className="whitespace-nowrap px-5 py-4 text-[#718477]">
                    <span className="flex items-center gap-2">
                      <Clock3 size={15} />
                      {schedule.time}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 font-semibold text-[#263b30]">
                    {schedule.doctor}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 text-[#718477]">
                    {schedule.specialty}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 font-medium text-[#263b30]">
                    {schedule.patients}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4">
                    <StatusBadge status={schedule.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Recent registrations */}
      <section className="overflow-hidden rounded-2xl border border-[#e5eee7] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e5eee7] p-5">
          <div>
            <h2 className="font-bold text-[#263b30]">
              Pendaftaran Terbaru
            </h2>
            <p className="mt-1 text-xs text-[#718477]">
              Daftar janji temu pasien terbaru.
            </p>
          </div>

          <a
            href="/admin/pendaftaran"
            className="flex items-center gap-1 text-xs font-semibold text-[#287b55] hover:underline"
          >
            Lihat semua <ArrowRight size={14} />
          </a>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left text-sm">
            <thead className="bg-[#f7faf7] text-xs text-[#718477]">
              <tr>
                <th className="px-5 py-3 font-semibold">No. Antrean</th>
                <th className="px-5 py-3 font-semibold">Nama Pasien</th>
                <th className="px-5 py-3 font-semibold">Dokter</th>
                <th className="px-5 py-3 font-semibold">Poliklinik</th>
                <th className="px-5 py-3 font-semibold">Waktu</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 font-semibold">Aksi</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#edf2ee]">
              {registrations.map((registration) => (
                <tr
                  key={registration.queue}
                  className="transition hover:bg-[#fafcfa]"
                >
                  <td className="px-5 py-4 font-bold text-[#287b55]">
                    {registration.queue}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 font-semibold text-[#263b30]">
                    {registration.patient}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 text-[#718477]">
                    {registration.doctor}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 text-[#718477]">
                    {registration.clinic}
                  </td>
                  <td className="px-5 py-4 text-[#718477]">
                    {registration.time}
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge status={registration.status} />
                  </td>
                  <td className="px-5 py-4">
                    <button
                      type="button"
                      aria-label={`Detail ${registration.patient}`}
                      className="rounded-lg p-2 text-[#718477] transition hover:bg-[#e8f5ec] hover:text-[#287b55]"
                    >
                      <MoreHorizontal size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Footer note */}
      <p className="text-center text-xs text-[#9aaa9e]">
        Sehatin Admin Panel · Sistem Informasi Klinik
      </p>
    </div>
  );
}
