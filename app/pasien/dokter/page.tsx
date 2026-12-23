
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search,
  Stethoscope,
  Clock3,
  CalendarDays,
  Star,
  ArrowRight,
  SlidersHorizontal,
} from "lucide-react";

const doctors = [
  {
    name: "dr. Budi Santoso",
    specialty: "Spesialis Penyakit Dalam",
    poly: "Poli Umum",
    schedule: "Senin - Jumat",
    time: "08.00 - 12.00",
    rating: "4.9",
    initials: "BS",
    color: "bg-[#dff0e4]",
  },
  {
    name: "dr. Rina Amelia",
    specialty: "Spesialis Anak",
    poly: "Poli Anak",
    schedule: "Senin - Jumat",
    time: "09.00 - 13.00",
    rating: "4.8",
    initials: "RA",
    color: "bg-[#f9e9e4]",
  },
  {
    name: "dr. Andi Pratama",
    specialty: "Spesialis Gigi",
    poly: "Poli Gigi",
    schedule: "Senin - Sabtu",
    time: "08.00 - 11.00",
    rating: "4.7",
    initials: "AP",
    color: "bg-[#e5edf8]",
  },
  {
    name: "dr. Maya Putri",
    specialty: "Spesialis Kandungan",
    poly: "Poli Kandungan",
    schedule: "Selasa - Sabtu",
    time: "10.00 - 14.00",
    rating: "4.9",
    initials: "MP",
    color: "bg-[#f5e5f1]",
  },
];

export default function DoctorPage() {
  const [search, setSearch] = useState("");
  const [selectedPoly, setSelectedPoly] = useState("Semua Poli");

  const filteredDoctors = doctors.filter((doctor) => {
    const matchesSearch =
      doctor.name.toLowerCase().includes(search.toLowerCase()) ||
      doctor.specialty.toLowerCase().includes(search.toLowerCase());

    const matchesPoly =
      selectedPoly === "Semua Poli" || doctor.poly === selectedPoly;

    return matchesSearch && matchesPoly;
  });

  return (
    <div className="space-y-8">

      <section>
        <p className="text-sm font-semibold text-[#59a978]">
          TEMUKAN TENAGA MEDIS
        </p>

        <h1 className="mt-2 text-3xl font-extrabold text-[#294e39]">
          Daftar Dokter
        </h1>

        <p className="mt-2 text-sm text-[#829086]">
          Pilih dokter sesuai kebutuhan konsultasimu.
        </p>
      </section>

      {/* SEARCH */}
      <section className="rounded-2xl border border-[#e5eee7] bg-white p-5">
        <div className="flex flex-col gap-4 sm:flex-row">
          <div className="flex flex-1 items-center gap-3 rounded-xl border border-[#e1eae3] px-4">
            <Search size={19} className="text-[#91a397]" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama dokter atau spesialisasi..."
              className="h-12 w-full text-sm outline-none"
            />
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-[#e1eae3] px-4">
            <SlidersHorizontal size={17} className="text-[#287b55]" />

            <select
              value={selectedPoly}
              onChange={(e) => setSelectedPoly(e.target.value)}
              className="h-12 bg-transparent text-sm font-medium text-[#526b5b] outline-none"
            >
              <option>Semua Poli</option>
              <option>Poli Umum</option>
              <option>Poli Gigi</option>
              <option>Poli Anak</option>
              <option>Poli Kandungan</option>
            </select>
          </div>
        </div>
      </section>

      {/* RESULTS */}
      <section>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-bold text-[#345442]">
            Dokter Tersedia
          </h2>
          <span className="text-xs text-[#89958c]">
            {filteredDoctors.length} dokter ditemukan
          </span>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {filteredDoctors.map((doctor) => (
            <article
              key={doctor.name}
              className="rounded-2xl border border-[#e8efe9] bg-white p-5 transition hover:border-[#b7dac2] hover:shadow-lg"
            >
              <div className="flex gap-4">
                <div className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl ${doctor.color}`}>
                  <span className="text-xl font-extrabold text-[#47775b]">
                    {doctor.initials}
                  </span>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#eaf5ed] px-2.5 py-1 text-[10px] font-bold text-[#39845a]">
                      {doctor.poly}
                    </span>

                    <span className="flex items-center gap-1 text-xs font-bold text-[#718477]">
                      <Star size={13} className="fill-amber-400 text-amber-400" />
                      {doctor.rating}
                    </span>
                  </div>

                  <h3 className="mt-3 font-bold text-[#345442]">
                    {doctor.name}
                  </h3>

                  <p className="mt-1 text-xs text-[#89958c]">
                    {doctor.specialty}
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-3 border-t border-[#edf2ee] pt-4">
                <div className="flex items-center gap-2 text-xs text-[#718477]">
                  <CalendarDays size={15} className="text-[#59a978]" />
                  {doctor.schedule}
                </div>

                <div className="flex items-center gap-2 text-xs text-[#718477]">
                  <Clock3 size={15} className="text-[#59a978]" />
                  {doctor.time}
                </div>
              </div>

              <Link
                href="/pasien/janji-temu"
                className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-[#287b55] py-3 text-sm font-bold text-white transition hover:bg-[#1d6041]"
              >
                Pilih Dokter
                <ArrowRight size={16} />
              </Link>
            </article>
          ))}
        </div>

        {filteredDoctors.length === 0 && (
          <div className="rounded-2xl border border-dashed border-[#cbded0] bg-white p-12 text-center">
            <Stethoscope className="mx-auto text-[#80b994]" size={35} />
            <h3 className="mt-4 font-bold text-[#345442]">
              Dokter tidak ditemukan
            </h3>
            <p className="mt-2 text-sm text-[#89958c]">
              Coba gunakan kata kunci atau poli lainnya.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
