
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  FileText,
  HeartPulse,
  MapPin,
  Search,
  Stethoscope,
  UserRound,
  X,
} from "lucide-react";

type Visit = {
  id: number;
  doctor: string;
  specialty: string;
  clinic: string;
  date: string;
  queue: string;
  diagnosis: string;
  complaint: string;
  notes: string;
  treatment: string;
  status: "Selesai";
};

const visits: Visit[] = [
  {
    id: 1,
    doctor: "dr. Budi Santoso",
    specialty: "Dokter Umum",
    clinic: "Poli Umum",
    date: "2026-12-10",
    queue: "A003",
    diagnosis: "Infeksi Saluran Pernapasan Atas",
    complaint: "Batuk, pilek, dan sakit tenggorokan.",
    notes:
      "Pasien datang dengan keluhan batuk dan pilek. Kondisi umum baik. Disarankan istirahat cukup dan menjaga asupan cairan.",
    treatment: "Pemeriksaan umum dan pemberian obat sesuai resep dokter.",
    status: "Selesai",
  },
  {
    id: 2,
    doctor: "drg. Andini Putri",
    specialty: "Dokter Gigi",
    clinic: "Poli Gigi",
    date: "2026-11-22",
    queue: "G002",
    diagnosis: "Karies Gigi Ringan",
    complaint: "Gigi terasa ngilu saat mengonsumsi makanan dingin.",
    notes:
      "Dilakukan pemeriksaan kondisi gigi. Ditemukan indikasi karies ringan pada salah satu gigi.",
    treatment: "Pemeriksaan gigi dan edukasi kebersihan mulut.",
    status: "Selesai",
  },
  {
    id: 3,
    doctor: "dr. Siti Rahma",
    specialty: "Dokter Umum",
    clinic: "Poli Umum",
    date: "2026-10-15",
    queue: "A005",
    diagnosis: "Gastritis",
    complaint: "Nyeri pada bagian ulu hati dan mual.",
    notes:
      "Pasien mengeluhkan nyeri ulu hati. Disarankan memperhatikan pola makan dan menghindari makanan pemicu.",
    treatment: "Konsultasi dan pemberian terapi sesuai hasil pemeriksaan.",
    status: "Selesai",
  },
  {
    id: 4,
    doctor: "dr. Rina Amelia",
    specialty: "Dokter Anak",
    clinic: "Poli Anak",
    date: "2026-09-08",
    queue: "K001",
    diagnosis: "Pemeriksaan Kesehatan Rutin",
    complaint: "Pemeriksaan kesehatan berkala.",
    notes:
      "Pemeriksaan kesehatan rutin telah dilakukan. Kondisi pasien dalam keadaan baik.",
    treatment: "Pemeriksaan fisik dan edukasi kesehatan.",
    status: "Selesai",
  },
];

const clinicOptions = [
  "Semua Poli",
  "Poli Umum",
  "Poli Gigi",
  "Poli Anak",
  "Poli Mata",
];

function formatDate(value: string) {
  return new Date(value + "T00:00:00").toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function formatMonth(value: string) {
  return new Date(value + "T00:00:00").toLocaleDateString("id-ID", {
    month: "long",
    year: "numeric",
  });
}

export default function VisitHistoryPage() {
  const [search, setSearch] = useState("");
  const [clinicFilter, setClinicFilter] = useState("Semua Poli");
  const [selectedVisit, setSelectedVisit] = useState<Visit | null>(null);

  const filteredVisits = useMemo(() => {
    return visits.filter((visit) => {
      const keyword = search.toLowerCase();

      const matchesSearch =
        visit.doctor.toLowerCase().includes(keyword) ||
        visit.clinic.toLowerCase().includes(keyword) ||
        visit.diagnosis.toLowerCase().includes(keyword);

      const matchesClinic =
        clinicFilter === "Semua Poli" || visit.clinic === clinicFilter;

      return matchesSearch && matchesClinic;
    });
  }, [search, clinicFilter]);

  const latestVisit = [...visits].sort(
    (a, b) => b.date.localeCompare(a.date)
  )[0];

  const clinicCount = new Set(visits.map((visit) => visit.clinic)).size;

  return (
    <div className="mx-auto max-w-6xl space-y-7">
      {/* HEADER */}
      <div>
        <Link
          href="/pasien/beranda"
          className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-[#718477] transition hover:text-[#287b55]"
        >
          <ArrowLeft size={16} />
          Kembali ke Beranda
        </Link>

        <p className="text-sm font-semibold text-[#287b55]">
          ARSIP KESEHATAN
        </p>

        <h1 className="mt-2 text-2xl font-bold text-[#263b30] sm:text-3xl">
          Riwayat Kunjungan
        </h1>

        <p className="mt-2 text-sm text-[#718477]">
          Lihat kembali riwayat pemeriksaan dan catatan kunjunganmu.
        </p>
      </div>

      {/* SUMMARY */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#e5eee7] bg-white p-5 shadow-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e8f5ec] text-[#287b55]">
            <ClipboardList size={21} />
          </div>
          <p className="mt-4 text-3xl font-bold text-[#263b30]">
            {visits.length}
          </p>
          <p className="mt-1 text-sm text-[#718477]">
            Total Kunjungan
          </p>
        </div>

        <div className="rounded-2xl border border-[#e5eee7] bg-white p-5 shadow-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Stethoscope size={21} />
          </div>
          <p className="mt-4 text-3xl font-bold text-[#263b30]">
            {clinicCount}
          </p>
          <p className="mt-1 text-sm text-[#718477]">
            Poliklinik Dikunjungi
          </p>
        </div>

        <div className="rounded-2xl border border-[#e5eee7] bg-white p-5 shadow-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#fff7e7] text-[#b58a35]">
            <CalendarDays size={21} />
          </div>
          <p className="mt-4 text-lg font-bold text-[#263b30]">
            {latestVisit ? formatMonth(latestVisit.date) : "-"}
          </p>
          <p className="mt-1 text-sm text-[#718477]">
            Kunjungan Terakhir
          </p>
        </div>
      </div>

      {/* HEALTH INFORMATION */}
      <div className="flex gap-3 rounded-2xl border border-[#dcefe2] bg-[#e8f5ec] p-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#287b55]">
          <HeartPulse size={21} />
        </div>
        <div>
          <h3 className="text-sm font-bold text-[#1d6041]">
            Riwayat Kesehatanmu
          </h3>
          <p className="mt-1 text-xs leading-5 text-[#52745e]">
            Simpan dan periksa kembali catatan kunjunganmu untuk membantu
            mengingat informasi pemeriksaan sebelumnya.
          </p>
        </div>
      </div>

      {/* SEARCH & FILTER */}
      <section className="rounded-2xl border border-[#e5eee7] bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-4 sm:flex-row">
          <div className="relative flex-1">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9aaa9e]"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Cari dokter, poli, atau diagnosis..."
              className="w-full rounded-xl border border-[#e5eee7] py-3 pl-10 pr-4 text-sm outline-none transition focus:border-[#287b55]"
            />
          </div>

          <select
            value={clinicFilter}
            onChange={(event) => setClinicFilter(event.target.value)}
            className="rounded-xl border border-[#e5eee7] bg-white px-4 py-3 text-sm text-[#263b30] outline-none focus:border-[#287b55] sm:w-52"
          >
            {clinicOptions.map((clinic) => (
              <option key={clinic} value={clinic}>
                {clinic}
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* VISIT LIST */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-[#263b30]">
            Daftar Riwayat Pemeriksaan
          </h2>
          <span className="text-xs text-[#718477]">
            {filteredVisits.length} kunjungan
          </span>
        </div>

        {filteredVisits.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#d7e5da] bg-white px-5 py-14 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#e8f5ec] text-[#287b55]">
              <FileText size={25} />
            </div>
            <h3 className="mt-4 font-bold text-[#263b30]">
              Riwayat tidak ditemukan
            </h3>
            <p className="mt-2 text-sm text-[#718477]">
              Coba gunakan kata kunci atau filter yang berbeda.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setClinicFilter("Semua Poli");
              }}
              className="mt-4 text-sm font-semibold text-[#287b55]"
            >
              Reset pencarian
            </button>
          </div>
        ) : (
          filteredVisits.map((visit) => (
            <article
              key={visit.id}
              className="rounded-2xl border border-[#e5eee7] bg-white p-5 shadow-sm transition hover:border-[#c8dfce] sm:p-6"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#e8f5ec] text-[#287b55]">
                    <Stethoscope size={23} />
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-bold text-[#263b30]">
                        {visit.doctor}
                      </h3>
                      <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2.5 py-1 text-[11px] font-semibold text-green-700">
                        <CheckCircle2 size={12} />
                        Selesai
                      </span>
                    </div>

                    <p className="mt-1 text-sm text-[#718477]">
                      {visit.specialty} · {visit.clinic}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#718477]">
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays size={14} />
                        {formatDate(visit.date)}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin size={14} />
                        Antrean {visit.queue}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-[#edf2ee] pt-4 sm:min-w-52 sm:flex-col sm:items-end sm:justify-center sm:border-0 sm:pt-0">
                  <div className="text-left sm:text-right">
                    <p className="text-xs text-[#718477]">
                      Diagnosis
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#263b30]">
                      {visit.diagnosis}
                    </p>
                  </div>

                  <button
                    onClick={() => setSelectedVisit(visit)}
                    className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-[#287b55] hover:underline"
                  >
                    Detail
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </article>
          ))
        )}
      </section>

      <div className="flex items-start gap-3 rounded-2xl border border-[#f0dfb6] bg-[#fffaf0] p-4">
        <Activity size={19} className="mt-0.5 shrink-0 text-[#b58a35]" />
        <p className="text-xs leading-5 text-[#806328]">
          Informasi diagnosis dan catatan pemeriksaan di halaman ini merupakan
          data contoh untuk prototipe. Catatan medis sebenarnya nantinya hanya
          dapat ditampilkan berdasarkan data pemeriksaan yang sah dari klinik.
        </p>
      </div>

      {/* VISIT DETAIL MODAL */}
      {selectedVisit && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#17251d]/50 p-4"
          onClick={() => setSelectedVisit(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold text-[#287b55]">
                  DETAIL KUNJUNGAN
                </p>
                <h2 className="mt-1 text-xl font-bold text-[#263b30]">
                  Catatan Pemeriksaan
                </h2>
              </div>

              <button
                onClick={() => setSelectedVisit(null)}
                className="rounded-lg p-2 text-[#718477] hover:bg-[#f7faf7]"
              >
                <X size={19} />
              </button>
            </div>

            <div className="mt-5 rounded-xl bg-[#e8f5ec] p-4">
              <p className="text-xs font-medium text-[#52745e]">
                Diagnosis
              </p>
              <h3 className="mt-1 text-lg font-bold text-[#1d6041]">
                {selectedVisit.diagnosis}
              </h3>
              <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-green-700">
                <CheckCircle2 size={13} />
                Pemeriksaan Selesai
              </span>
            </div>

            <div className="mt-5 space-y-4">
              <div className="flex gap-3">
                <UserRound size={18} className="mt-0.5 text-[#287b55]" />
                <div>
                  <p className="text-xs text-[#718477]">Dokter Pemeriksa</p>
                  <p className="mt-1 text-sm font-semibold text-[#263b30]">
                    {selectedVisit.doctor}
                  </p>
                  <p className="mt-0.5 text-xs text-[#718477]">
                    {selectedVisit.specialty}
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <MapPin size={18} className="mt-0.5 text-[#287b55]" />
                <div>
                  <p className="text-xs text-[#718477]">Poliklinik</p>
                  <p className="mt-1 text-sm font-semibold text-[#263b30]">
                    {selectedVisit.clinic}
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <CalendarDays size={18} className="mt-0.5 text-[#287b55]" />
                <div>
                  <p className="text-xs text-[#718477]">Tanggal Kunjungan</p>
                  <p className="mt-1 text-sm font-semibold text-[#263b30]">
                    {formatDate(selectedVisit.date)}
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <ClipboardList size={18} className="mt-0.5 text-[#287b55]" />
                <div>
                  <p className="text-xs text-[#718477]">Nomor Antrean</p>
                  <p className="mt-1 text-sm font-semibold text-[#263b30]">
                    {selectedVisit.queue}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <div className="rounded-xl border border-[#e5eee7] p-4">
                <p className="text-xs font-bold text-[#287b55]">
                  Keluhan Pasien
                </p>
                <p className="mt-2 text-sm leading-6 text-[#263b30]">
                  {selectedVisit.complaint}
                </p>
              </div>

              <div className="rounded-xl border border-[#e5eee7] p-4">
                <p className="text-xs font-bold text-[#287b55]">
                  Catatan Pemeriksaan
                </p>
                <p className="mt-2 text-sm leading-6 text-[#263b30]">
                  {selectedVisit.notes}
                </p>
              </div>

              <div className="rounded-xl border border-[#e5eee7] p-4">
                <p className="text-xs font-bold text-[#287b55]">
                  Tindakan / Penanganan
                </p>
                <p className="mt-2 text-sm leading-6 text-[#263b30]">
                  {selectedVisit.treatment}
                </p>
              </div>
            </div>

            <button
              onClick={() => setSelectedVisit(null)}
              className="mt-6 w-full rounded-xl bg-[#287b55] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1d6041]"
            >
              Tutup Detail
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
