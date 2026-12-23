
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock3,
  HeartPulse,
  Info,
  MapPin,
  Stethoscope,
  UserRound,
  Users,
} from "lucide-react";

const clinics = [
  { id: "umum", name: "Poli Umum", icon: "🏥" },
  { id: "gigi", name: "Poli Gigi", icon: "🦷" },
  { id: "anak", name: "Poli Anak", icon: "🧸" },
  { id: "mata", name: "Poli Mata", icon: "👁️" },
];

const doctors = [
  {
    id: 1,
    name: "dr. Budi Santoso",
    specialty: "Dokter Umum",
    clinic: "umum",
    experience: "8 tahun pengalaman",
    initials: "BS",
  },
  {
    id: 2,
    name: "dr. Siti Rahma",
    specialty: "Dokter Umum",
    clinic: "umum",
    experience: "6 tahun pengalaman",
    initials: "SR",
  },
  {
    id: 3,
    name: "drg. Andini Putri",
    specialty: "Dokter Gigi",
    clinic: "gigi",
    experience: "5 tahun pengalaman",
    initials: "AP",
  },
  {
    id: 4,
    name: "dr. Rina Amelia",
    specialty: "Dokter Anak",
    clinic: "anak",
    experience: "7 tahun pengalaman",
    initials: "RA",
  },
  {
    id: 5,
    name: "dr. Farhan Akbar",
    specialty: "Dokter Mata",
    clinic: "mata",
    experience: "9 tahun pengalaman",
    initials: "FA",
  },
];

const schedules = [
  {
    id: 1,
    doctorId: 1,
    day: "Senin",
    time: "08.00 - 10.00",
    quota: 15,
    booked: 8,
  },
  {
    id: 2,
    doctorId: 1,
    day: "Senin",
    time: "10.00 - 12.00",
    quota: 15,
    booked: 12,
  },
  {
    id: 3,
    doctorId: 1,
    day: "Rabu",
    time: "08.00 - 10.00",
    quota: 15,
    booked: 5,
  },
  {
    id: 4,
    doctorId: 2,
    day: "Selasa",
    time: "09.00 - 11.00",
    quota: 12,
    booked: 4,
  },
  {
    id: 5,
    doctorId: 3,
    day: "Senin",
    time: "13.00 - 15.00",
    quota: 10,
    booked: 6,
  },
  {
    id: 6,
    doctorId: 4,
    day: "Rabu",
    time: "09.00 - 11.00",
    quota: 12,
    booked: 3,
  },
  {
    id: 7,
    doctorId: 5,
    day: "Kamis",
    time: "13.00 - 15.00",
    quota: 10,
    booked: 2,
  },
];

const inputStyle =
  "w-full rounded-xl border border-[#e5eee7] bg-white px-4 py-3 text-sm text-[#263b30] outline-none transition focus:border-[#287b55] focus:ring-2 focus:ring-[#287b55]/10";

const labelStyle = "mb-2 block text-sm font-semibold text-[#263b30]";

function getToday() {
  const date = new Date();
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60000)
    .toISOString()
    .split("T")[0];
}

export default function AppointmentPage() {
  const [clinic, setClinic] = useState("");
  const [doctorId, setDoctorId] = useState("");
  const [date, setDate] = useState("");
  const [scheduleId, setScheduleId] = useState<number | null>(null);
  const [complaint, setComplaint] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [error, setError] = useState("");

  const filteredDoctors = doctors.filter(
    (doctor) => doctor.clinic === clinic
  );

  const selectedDoctor = doctors.find(
    (doctor) => doctor.id.toString() === doctorId
  );

  const selectedSchedule = schedules.find(
    (schedule) => schedule.id === scheduleId
  );

  const availableSchedules = schedules.filter(
    (schedule) =>
      schedule.doctorId.toString() === doctorId &&
      schedule.quota > schedule.booked
  );

  const remainingQuota = selectedSchedule
    ? selectedSchedule.quota - selectedSchedule.booked
    : 0;

  const formattedDate = useMemo(() => {
    if (!date) return "-";

    return new Date(date + "T00:00:00").toLocaleDateString("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }, [date]);

  function handleClinicChange(value: string) {
    setClinic(value);
    setDoctorId("");
    setScheduleId(null);
    setError("");
  }

  function handleDoctorChange(value: string) {
    setDoctorId(value);
    setScheduleId(null);
    setError("");
  }

  function handleConfirm() {
    if (!clinic || !doctorId || !date || !scheduleId) {
      setError("Lengkapi semua pilihan jadwal terlebih dahulu.");
      return;
    }

    if (date < getToday()) {
      setError("Tanggal kunjungan tidak boleh berada di masa lalu.");
      return;
    }

    if (!complaint.trim()) {
      setError("Silakan isi keluhan awal sebelum melanjutkan.");
      return;
    }

    if (!selectedSchedule || remainingQuota <= 0) {
      setError("Maaf, kuota jadwal ini sudah penuh.");
      return;
    }

    setError("");
    setConfirmed(true);
  }

  function resetBooking() {
    setClinic("");
    setDoctorId("");
    setDate("");
    setScheduleId(null);
    setComplaint("");
    setConfirmed(false);
    setError("");
  }

  if (confirmed) {
    return (
      <div className="mx-auto max-w-2xl py-10">
        <div className="rounded-3xl border border-[#e5eee7] bg-white p-7 text-center shadow-sm sm:p-10">
          <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#e8f5ec]">
            <CheckCircle2 size={42} className="text-[#287b55]" />
          </div>

          <p className="text-sm font-semibold text-[#287b55]">
            SIMULASI PENDAFTARAN
          </p>

          <h1 className="mt-2 text-2xl font-bold text-[#263b30]">
            Pilihan jadwal berhasil!
          </h1>

          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#718477]">
            Data pendaftaran ini masih berupa simulasi. Pendaftaran belum
            tersimpan ke database dan belum menghasilkan nomor antrean resmi.
          </p>

          <div className="mt-8 rounded-2xl bg-[#f7faf7] p-5 text-left">
            <h2 className="mb-4 font-bold text-[#263b30]">
              Ringkasan Pendaftaran
            </h2>

            <div className="space-y-4 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-[#718477]">Poliklinik</span>
                <span className="font-semibold text-right">
                  {clinics.find((item) => item.id === clinic)?.name}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-[#718477]">Dokter</span>
                <span className="font-semibold text-right">
                  {selectedDoctor?.name}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-[#718477]">Tanggal</span>
                <span className="font-semibold text-right">{formattedDate}</span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-[#718477]">Jam praktik</span>
                <span className="font-semibold text-right">
                  {selectedSchedule?.time}
                </span>
              </div>

              <div className="border-t border-[#e5eee7] pt-4">
                <p className="text-[#718477]">Keluhan awal</p>
                <p className="mt-1 font-medium text-[#263b30]">
                  {complaint}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={resetBooking}
              className="flex-1 rounded-xl border border-[#e5eee7] px-5 py-3 text-sm font-semibold text-[#287b55] transition hover:bg-[#f7faf7]"
            >
              Buat Janji Baru
            </button>

            <Link
              href="/pasien/beranda"
              className="flex-1 rounded-xl bg-[#287b55] px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#1d6041]"
            >
              Kembali ke Beranda
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-7">
      <div>
        <Link
          href="/pasien/beranda"
          className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-[#718477] transition hover:text-[#287b55]"
        >
          <ArrowLeft size={16} />
          Kembali ke Beranda
        </Link>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold text-[#287b55]">
              PENDAFTARAN PASIEN
            </p>
            <h1 className="mt-2 text-2xl font-bold text-[#263b30] sm:text-3xl">
              Buat Janji Temu
            </h1>
            <p className="mt-2 text-sm text-[#718477]">
              Pilih dokter dan jadwal kunjungan sesuai kebutuhanmu.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl bg-[#e8f5ec] px-4 py-3 text-sm font-medium text-[#287b55]">
            <HeartPulse size={18} />
            Layanan Kesehatan Sehatin
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_330px]">
        <div className="space-y-6">
          {/* STEP 1 */}
          <section className="rounded-2xl border border-[#e5eee7] bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e8f5ec] text-[#287b55]">
                <Stethoscope size={20} />
              </div>
              <div>
                <h2 className="font-bold text-[#263b30]">
                  01. Pilih Poliklinik
                </h2>
                <p className="text-xs text-[#718477]">
                  Tentukan layanan kesehatan yang dibutuhkan.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {clinics.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleClinicChange(item.id)}
                  className={`rounded-xl border p-4 text-left transition ${
                    clinic === item.id
                      ? "border-[#287b55] bg-[#e8f5ec] ring-1 ring-[#287b55]"
                      : "border-[#e5eee7] hover:border-[#a8d8b9] hover:bg-[#f7faf7]"
                  }`}
                >
                  <span className="text-2xl">{item.icon}</span>
                  <p className="mt-3 text-sm font-semibold text-[#263b30]">
                    {item.name}
                  </p>
                  {clinic === item.id && (
                    <Check size={16} className="mt-2 text-[#287b55]" />
                  )}
                </button>
              ))}
            </div>
          </section>

          {/* STEP 2 */}
          <section className="rounded-2xl border border-[#e5eee7] bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e8f5ec] text-[#287b55]">
                <UserRound size={20} />
              </div>
              <div>
                <h2 className="font-bold text-[#263b30]">
                  02. Pilih Dokter
                </h2>
                <p className="text-xs text-[#718477]">
                  Pilih dokter yang tersedia di poliklinik.
                </p>
              </div>
            </div>

            {!clinic ? (
              <div className="rounded-xl bg-[#f7faf7] p-5 text-center text-sm text-[#718477]">
                Pilih poliklinik terlebih dahulu.
              </div>
            ) : (
              <div className="space-y-3">
                {filteredDoctors.map((doctor) => (
                  <button
                    key={doctor.id}
                    type="button"
                    onClick={() => handleDoctorChange(doctor.id.toString())}
                    className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition ${
                      doctorId === doctor.id.toString()
                        ? "border-[#287b55] bg-[#e8f5ec]"
                        : "border-[#e5eee7] hover:border-[#a8d8b9]"
                    }`}
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#dcefe2] font-bold text-[#287b55]">
                      {doctor.initials}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-[#263b30]">
                        {doctor.name}
                      </p>
                      <p className="mt-1 text-xs text-[#718477]">
                        {doctor.specialty}
                      </p>
                      <p className="mt-1 text-xs text-[#718477]">
                        {doctor.experience}
                      </p>
                    </div>

                    <div
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                        doctorId === doctor.id.toString()
                          ? "border-[#287b55] bg-[#287b55] text-white"
                          : "border-[#cbd8ce]"
                      }`}
                    >
                      {doctorId === doctor.id.toString() && (
                        <Check size={13} />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </section>

          {/* STEP 3 */}
          <section className="rounded-2xl border border-[#e5eee7] bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e8f5ec] text-[#287b55]">
                <CalendarDays size={20} />
              </div>
              <div>
                <h2 className="font-bold text-[#263b30]">
                  03. Pilih Tanggal dan Jadwal
                </h2>
                <p className="text-xs text-[#718477]">
                  Tentukan tanggal serta jam kunjungan.
                </p>
              </div>
            </div>

            <label className={labelStyle}>Tanggal Kunjungan</label>
            <input
              type="date"
              min={getToday()}
              value={date}
              onChange={(event) => {
                setDate(event.target.value);
                setScheduleId(null);
              }}
              className={inputStyle}
            />

            <div className="mt-6">
              <label className={labelStyle}>Jadwal Praktik Tersedia</label>

              {!doctorId ? (
                <div className="rounded-xl bg-[#f7faf7] p-5 text-center text-sm text-[#718477]">
                  Pilih dokter terlebih dahulu.
                </div>
              ) : availableSchedules.length === 0 ? (
                <div className="rounded-xl bg-[#f7faf7] p-5 text-center text-sm text-[#718477]">
                  Belum ada jadwal praktik untuk dokter ini.
                </div>
              ) : (
                <div className="grid gap-3 sm:grid-cols-2">
                  {availableSchedules.map((item) => {
                    const remaining = item.quota - item.booked;
                    const selected = scheduleId === item.id;

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setScheduleId(item.id)}
                        className={`rounded-xl border p-4 text-left transition ${
                          selected
                            ? "border-[#287b55] bg-[#e8f5ec]"
                            : "border-[#e5eee7] hover:border-[#a8d8b9]"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold text-[#263b30]">
                            {item.day}
                          </span>
                          {selected && (
                            <CheckCircle2
                              size={18}
                              className="text-[#287b55]"
                            />
                          )}
                        </div>

                        <div className="mt-3 flex items-center gap-2 text-sm text-[#718477]">
                          <Clock3 size={16} />
                          {item.time}
                        </div>

                        <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-[#287b55]">
                          <Users size={15} />
                          Sisa kuota: {remaining} dari {item.quota}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </section>

          {/* STEP 4 */}
          <section className="rounded-2xl border border-[#e5eee7] bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e8f5ec] text-[#287b55]">
                <HeartPulse size={20} />
              </div>
              <div>
                <h2 className="font-bold text-[#263b30]">
                  04. Keluhan Awal
                </h2>
                <p className="text-xs text-[#718477]">
                  Ceritakan keluhan yang sedang kamu rasakan.
                </p>
              </div>
            </div>

            <label className={labelStyle}>Keluhan Pasien</label>
            <textarea
              rows={4}
              value={complaint}
              onChange={(event) => setComplaint(event.target.value)}
              placeholder="Contoh: Saya mengalami demam dan sakit kepala sejak kemarin..."
              className={`${inputStyle} resize-none`}
            />
            <p className="mt-2 text-xs text-[#718477]">
              Informasi ini akan membantu petugas memahami kebutuhan awalmu.
            </p>
          </section>

          {error && (
            <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              <Info size={18} className="mt-0.5 shrink-0" />
              {error}
            </div>
          )}

          <button
            type="button"
            onClick={handleConfirm}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#287b55] px-6 py-4 text-sm font-bold text-white shadow-sm transition hover:bg-[#1d6041]"
          >
            Konfirmasi Pilihan Jadwal
            <ArrowRight size={18} />
          </button>
        </div>

        {/* SUMMARY */}
        <aside className="h-fit space-y-4 lg:sticky lg:top-6">
          <div className="rounded-2xl border border-[#e5eee7] bg-white p-5 shadow-sm">
            <h2 className="font-bold text-[#263b30]">
              Ringkasan Janji Temu
            </h2>
            <p className="mt-1 text-xs text-[#718477]">
              Periksa kembali pilihanmu.
            </p>

            <div className="my-5 space-y-4">
              <div className="flex gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#e8f5ec] text-[#287b55]">
                  <MapPin size={17} />
                </div>
                <div>
                  <p className="text-xs text-[#718477]">Poliklinik</p>
                  <p className="mt-1 text-sm font-semibold text-[#263b30]">
                    {clinics.find((item) => item.id === clinic)?.name || "-"}
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#e8f5ec] text-[#287b55]">
                  <UserRound size={17} />
                </div>
                <div>
                  <p className="text-xs text-[#718477]">Dokter</p>
                  <p className="mt-1 text-sm font-semibold text-[#263b30]">
                    {selectedDoctor?.name || "-"}
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#e8f5ec] text-[#287b55]">
                  <CalendarDays size={17} />
                </div>
                <div>
                  <p className="text-xs text-[#718477]">Tanggal</p>
                  <p className="mt-1 text-sm font-semibold text-[#263b30]">
                    {formattedDate}
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#e8f5ec] text-[#287b55]">
                  <Clock3 size={17} />
                </div>
                <div>
                  <p className="text-xs text-[#718477]">Jam Praktik</p>
                  <p className="mt-1 text-sm font-semibold text-[#263b30]">
                    {selectedSchedule?.time || "-"}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-[#f7faf7] p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#718477]">Sisa kuota</span>
                <span className="font-bold text-[#287b55]">
                  {selectedSchedule ? remainingQuota : "-"}
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#f0dfb6] bg-[#fffaf0] p-4">
            <div className="flex items-start gap-3">
              <Info size={18} className="mt-0.5 shrink-0 text-[#b58a35]" />
              <div>
                <p className="text-sm font-bold text-[#806328]">
                  Informasi Penting
                </p>
                <p className="mt-1 text-xs leading-5 text-[#8b7448]">
                  Datang 15 menit sebelum jadwal praktik. Bawa kartu identitas
                  dan dokumen pendukung jika diperlukan.
                </p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
