
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  CalendarDays,
  Clock3,
  MapPin,
  Stethoscope,
  UserRound,
  Search,
  Plus,
  X,
  ClipboardList,
  CheckCircle2,
  CircleAlert,
  Ban,
  ChevronRight,
} from "lucide-react";

type AppointmentStatus = "Terdaftar" | "Selesai" | "Dibatalkan";

type Appointment = {
  id: number;
  queue: string;
  doctor: string;
  specialty: string;
  clinic: string;
  date: string;
  time: string;
  status: AppointmentStatus;
  complaint: string;
};

const initialAppointments: Appointment[] = [
  {
    id: 1,
    queue: "A001",
    doctor: "dr. Budi Santoso",
    specialty: "Dokter Umum",
    clinic: "Poli Umum",
    date: "2026-12-17",
    time: "08.00 - 10.00",
    status: "Terdaftar",
    complaint: "Demam dan sakit kepala sejak kemarin.",
  },
  {
    id: 2,
    queue: "G004",
    doctor: "drg. Andini Putri",
    specialty: "Dokter Gigi",
    clinic: "Poli Gigi",
    date: "2026-12-20",
    time: "13.00 - 15.00",
    status: "Terdaftar",
    complaint: "Pemeriksaan gigi rutin.",
  },
  {
    id: 3,
    queue: "A003",
    doctor: "dr. Siti Rahma",
    specialty: "Dokter Umum",
    clinic: "Poli Umum",
    date: "2026-12-10",
    time: "09.00 - 11.00",
    status: "Selesai",
    complaint: "Batuk dan pilek.",
  },
  {
    id: 4,
    queue: "M002",
    doctor: "dr. Farhan Akbar",
    specialty: "Dokter Mata",
    clinic: "Poli Mata",
    date: "2026-12-08",
    time: "13.00 - 15.00",
    status: "Dibatalkan",
    complaint: "Pemeriksaan mata.",
  },
];

const filters = ["Semua", "Terdaftar", "Selesai", "Dibatalkan"] as const;
type Filter = (typeof filters)[number];

function formatDate(value: string) {
  return new Date(value + "T00:00:00").toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function StatusBadge({ status }: { status: AppointmentStatus }) {
  const styles = {
    Terdaftar: "bg-blue-50 text-blue-700 border-blue-100",
    Selesai: "bg-green-50 text-green-700 border-green-100",
    Dibatalkan: "bg-red-50 text-red-700 border-red-100",
  };

  const icons = {
    Terdaftar: <Clock3 size={13} />,
    Selesai: <CheckCircle2 size={13} />,
    Dibatalkan: <Ban size={13} />,
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${styles[status]}`}
    >
      {icons[status]}
      {status}
    </span>
  );
}

export default function MyAppointmentsPage() {
  const [appointments, setAppointments] = useState(initialAppointments);
  const [activeFilter, setActiveFilter] = useState<Filter>("Semua");
  const [search, setSearch] = useState("");
  const [selectedAppointment, setSelectedAppointment] =
    useState<Appointment | null>(null);
  const [cancelTarget, setCancelTarget] = useState<number | null>(null);

  const filteredAppointments = useMemo(() => {
    return appointments.filter((appointment) => {
      const matchesFilter =
        activeFilter === "Semua" || appointment.status === activeFilter;

      const keyword = search.toLowerCase();
      const matchesSearch =
        appointment.doctor.toLowerCase().includes(keyword) ||
        appointment.clinic.toLowerCase().includes(keyword) ||
        appointment.queue.toLowerCase().includes(keyword);

      return matchesFilter && matchesSearch;
    });
  }, [appointments, activeFilter, search]);

  const counts = {
    total: appointments.length,
    registered: appointments.filter((a) => a.status === "Terdaftar").length,
    completed: appointments.filter((a) => a.status === "Selesai").length,
    cancelled: appointments.filter((a) => a.status === "Dibatalkan").length,
  };

  function cancelAppointment(id: number) {
    setAppointments((current) =>
      current.map((appointment) =>
        appointment.id === id
          ? { ...appointment, status: "Dibatalkan" }
          : appointment
      )
    );

    setCancelTarget(null);
    setSelectedAppointment(null);
  }

  return (
    <div className="mx-auto max-w-6xl space-y-7">
      <div>
        <p className="text-sm font-semibold text-[#287b55]">
          INFORMASI PENDAFTARAN
        </p>
        <div className="mt-2 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-2xl font-bold text-[#263b30] sm:text-3xl">
              Janji Temu Saya
            </h1>
            <p className="mt-2 text-sm text-[#718477]">
              Pantau jadwal pemeriksaan dan status pendaftaranmu.
            </p>
          </div>

          <Link
            href="/pasien/janji-temu"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#287b55] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1d6041]"
          >
            <Plus size={17} />
            Buat Janji Temu
          </Link>
        </div>
      </div>

      {/* SUMMARY */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          {
            label: "Total Pendaftaran",
            value: counts.total,
            icon: <ClipboardList size={20} />,
            color: "bg-[#e8f5ec] text-[#287b55]",
          },
          {
            label: "Terdaftar",
            value: counts.registered,
            icon: <Clock3 size={20} />,
            color: "bg-blue-50 text-blue-600",
          },
          {
            label: "Selesai",
            value: counts.completed,
            icon: <CheckCircle2 size={20} />,
            color: "bg-green-50 text-green-600",
          },
          {
            label: "Dibatalkan",
            value: counts.cancelled,
            icon: <Ban size={20} />,
            color: "bg-red-50 text-red-600",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-[#e5eee7] bg-white p-4 shadow-sm sm:p-5"
          >
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-xl ${item.color}`}
            >
              {item.icon}
            </div>
            <p className="mt-4 text-2xl font-bold text-[#263b30]">
              {item.value}
            </p>
            <p className="mt-1 text-xs text-[#718477]">{item.label}</p>
          </div>
        ))}
      </div>

      {/* FILTER AND SEARCH */}
      <section className="rounded-2xl border border-[#e5eee7] bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`shrink-0 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                  activeFilter === filter
                    ? "bg-[#287b55] text-white"
                    : "bg-[#f7faf7] text-[#718477] hover:bg-[#e8f5ec] hover:text-[#287b55]"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:max-w-xs">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9aaa9e]"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Cari dokter atau poli..."
              className="w-full rounded-xl border border-[#e5eee7] py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[#287b55]"
            />
          </div>
        </div>
      </section>

      {/* APPOINTMENT LIST */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-[#263b30]">
            Daftar Pendaftaran
          </h2>
          <span className="text-xs text-[#718477]">
            {filteredAppointments.length} data ditemukan
          </span>
        </div>

        {filteredAppointments.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#d7e5da] bg-white px-5 py-14 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#e8f5ec] text-[#287b55]">
              <ClipboardList size={25} />
            </div>
            <h3 className="mt-4 font-bold text-[#263b30]">
              Belum ada pendaftaran
            </h3>
            <p className="mt-2 text-sm text-[#718477]">
              Data janji temu yang sesuai belum ditemukan.
            </p>
            <Link
              href="/pasien/janji-temu"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#287b55]"
            >
              Buat janji temu sekarang
              <ChevronRight size={16} />
            </Link>
          </div>
        ) : (
          filteredAppointments.map((appointment) => (
            <article
              key={appointment.id}
              className="overflow-hidden rounded-2xl border border-[#e5eee7] bg-white shadow-sm transition hover:border-[#c8dfce]"
            >
              <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#e8f5ec] text-[#287b55]">
                    <Stethoscope size={23} />
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-bold text-[#263b30]">
                        {appointment.doctor}
                      </h3>
                      <StatusBadge status={appointment.status} />
                    </div>

                    <p className="mt-1 text-sm text-[#718477]">
                      {appointment.specialty} · {appointment.clinic}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#718477]">
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays size={14} />
                        {formatDate(appointment.date)}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock3 size={14} />
                        {appointment.time}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 border-t border-[#edf2ee] pt-4 sm:min-w-40 sm:flex-col sm:items-end sm:border-0 sm:pt-0">
                  <div className="text-left sm:text-right">
                    <p className="text-xs text-[#718477]">Nomor Antrean</p>
                    <p className="mt-1 text-xl font-bold tracking-wide text-[#287b55]">
                      {appointment.queue}
                    </p>
                  </div>

                  <button
                    onClick={() => setSelectedAppointment(appointment)}
                    className="text-sm font-semibold text-[#287b55] hover:underline"
                  >
                    Detail
                    <ChevronRight size={15} className="ml-1 inline" />
                  </button>
                </div>
              </div>
            </article>
          ))
        )}
      </div>

      <div className="flex gap-3 rounded-2xl border border-[#f0dfb6] bg-[#fffaf0] p-4">
        <CircleAlert size={19} className="mt-0.5 shrink-0 text-[#b58a35]" />
        <p className="text-xs leading-5 text-[#806328]">
          Data pada halaman ini masih berupa simulasi. Perubahan status dan
          pembatalan belum disimpan ke database klinik.
        </p>
      </div>

      {/* DETAIL MODAL */}
      {selectedAppointment && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#17251d]/40 p-4"
          onClick={() => setSelectedAppointment(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold text-[#287b55]">
                  DETAIL PENDAFTARAN
                </p>
                <h2 className="mt-1 text-xl font-bold text-[#263b30]">
                  Informasi Janji Temu
                </h2>
              </div>
              <button
                onClick={() => setSelectedAppointment(null)}
                className="rounded-lg p-2 text-[#718477] hover:bg-[#f7faf7]"
              >
                <X size={19} />
              </button>
            </div>

            <div className="mt-5 rounded-xl bg-[#f7faf7] p-4">
              <p className="text-xs text-[#718477]">Nomor Antrean</p>
              <p className="mt-1 text-3xl font-bold text-[#287b55]">
                {selectedAppointment.queue}
              </p>
              <div className="mt-3">
                <StatusBadge status={selectedAppointment.status} />
              </div>
            </div>

            <div className="mt-5 space-y-4 text-sm">
              <div className="flex gap-3">
                <UserRound size={17} className="text-[#287b55]" />
                <div>
                  <p className="text-xs text-[#718477]">Dokter</p>
                  <p className="font-semibold text-[#263b30]">
                    {selectedAppointment.doctor}
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <MapPin size={17} className="text-[#287b55]" />
                <div>
                  <p className="text-xs text-[#718477]">Poliklinik</p>
                  <p className="font-semibold text-[#263b30]">
                    {selectedAppointment.clinic}
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <CalendarDays size={17} className="text-[#287b55]" />
                <div>
                  <p className="text-xs text-[#718477]">Tanggal</p>
                  <p className="font-semibold text-[#263b30]">
                    {formatDate(selectedAppointment.date)}
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <Clock3 size={17} className="text-[#287b55]" />
                <div>
                  <p className="text-xs text-[#718477]">Jam Praktik</p>
                  <p className="font-semibold text-[#263b30]">
                    {selectedAppointment.time}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-[#e5eee7] p-4">
              <p className="text-xs text-[#718477]">Keluhan Awal</p>
              <p className="mt-1 text-sm leading-6 text-[#263b30]">
                {selectedAppointment.complaint}
              </p>
            </div>

            {selectedAppointment.status === "Terdaftar" && (
              <button
                onClick={() => setCancelTarget(selectedAppointment.id)}
                className="mt-5 w-full rounded-xl border border-red-200 px-4 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50"
              >
                Batalkan Janji Temu
              </button>
            )}
          </div>
        </div>
      )}

      {/* CANCEL CONFIRMATION */}
      {cancelTarget !== null && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#17251d]/50 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
              <Ban size={23} />
            </div>
            <h3 className="mt-4 text-center font-bold text-[#263b30]">
              Batalkan janji temu?
            </h3>
            <p className="mt-2 text-center text-sm leading-6 text-[#718477]">
              Apakah kamu yakin ingin membatalkan pendaftaran ini?
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                onClick={() => setCancelTarget(null)}
                className="rounded-xl border border-[#e5eee7] px-4 py-3 text-sm font-semibold text-[#718477]"
              >
                Kembali
              </button>
              <button
                onClick={() => cancelAppointment(cancelTarget)}
                className="rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white hover:bg-red-700"
              >
                Ya, Batalkan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
