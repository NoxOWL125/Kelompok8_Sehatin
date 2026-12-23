
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  UserRound,
  Mail,
  Phone,
  MapPin,
  CalendarDays,
  ShieldCheck,
  LockKeyhole,
  Pencil,
  Save,
  X,
  Camera,
  CheckCircle2,
  HeartPulse,
  ArrowLeft,
  Eye,
  EyeOff,
  VenusAndMars,
  ClipboardList,
} from "lucide-react";

type PatientProfile = {
  name: string;
  email: string;
  phone: string;
  birthDate: string;
  gender: string;
  address: string;
};

const initialProfile: PatientProfile = {
  name: "Andi Pratama",
  email: "andi@email.com",
  phone: "081234567890",
  birthDate: "2002-05-14",
  gender: "Laki-laki",
  address: "Jl. Melati No. 12, Bandung, Jawa Barat",
};

const inputStyle =
  "w-full rounded-xl border border-[#e5eee7] bg-white px-4 py-3 text-sm text-[#263b30] outline-none transition focus:border-[#287b55] focus:ring-2 focus:ring-[#287b55]/10 disabled:bg-[#f7faf7] disabled:text-[#718477]";

const labelStyle =
  "mb-2 block text-sm font-semibold text-[#263b30]";

export default function PatientProfilePage() {
  const [profile, setProfile] = useState(initialProfile);
  const [draft, setDraft] = useState(initialProfile);
  const [editing, setEditing] = useState(false);
  const [success, setSuccess] = useState("");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [passwordMessage, setPasswordMessage] = useState("");

  function updateField(
    field: keyof PatientProfile,
    value: string
  ) {
    setDraft((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function handleEdit() {
    setDraft(profile);
    setEditing(true);
    setSuccess("");
  }

  function handleCancel() {
    setDraft(profile);
    setEditing(false);
    setSuccess("");
  }

  function handleSave() {
    if (
      !draft.name.trim() ||
      !draft.email.trim() ||
      !draft.phone.trim() ||
      !draft.birthDate ||
      !draft.gender ||
      !draft.address.trim()
    ) {
      setSuccess("Mohon lengkapi seluruh informasi profil.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(draft.email)) {
      setSuccess("Format email tidak valid.");
      return;
    }

    setProfile(draft);
    setEditing(false);
    setSuccess("Informasi profil berhasil diperbarui!");
  }

  function handlePasswordChange() {
    setPasswordMessage("");

    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordMessage("Lengkapi semua kolom kata sandi.");
      return;
    }

    if (newPassword.length < 8) {
      setPasswordMessage("Kata sandi baru minimal 8 karakter.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordMessage("Konfirmasi kata sandi tidak cocok.");
      return;
    }

    setPasswordMessage(
      "Validasi berhasil. Fitur perubahan kata sandi akan aktif setelah autentikasi terhubung."
    );

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  }

  const initials = profile.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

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
          PENGATURAN AKUN
        </p>

        <h1 className="mt-2 text-2xl font-bold text-[#263b30] sm:text-3xl">
          Profil Saya
        </h1>

        <p className="mt-2 text-sm text-[#718477]">
          Kelola informasi pribadi dan keamanan akunmu.
        </p>
      </div>

      {/* SUCCESS / VALIDATION MESSAGE */}
      {success && (
        <div
          className={`flex items-center gap-3 rounded-xl border p-4 text-sm ${
            success.includes("berhasil")
              ? "border-green-200 bg-green-50 text-green-700"
              : "border-amber-200 bg-amber-50 text-amber-700"
          }`}
        >
          <CheckCircle2 size={18} />
          {success}
          <button
            onClick={() => setSuccess("")}
            className="ml-auto"
          >
            <X size={17} />
          </button>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
        {/* PROFILE SIDEBAR */}
        <aside className="space-y-4">
          <section className="overflow-hidden rounded-2xl border border-[#e5eee7] bg-white shadow-sm">
            <div className="h-24 bg-gradient-to-r from-[#287b55] to-[#83bd98]" />

            <div className="px-5 pb-6">
              <div className="-mt-12 flex items-end justify-between">
                <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-white bg-[#e8f5ec] text-3xl font-bold text-[#287b55] shadow-sm">
                  {initials || <UserRound size={35} />}
                </div>

                <span className="mb-1 inline-flex items-center gap-1 rounded-full bg-[#e8f5ec] px-3 py-1.5 text-xs font-semibold text-[#287b55]">
                  <ShieldCheck size={13} />
                  Pasien
                </span>
              </div>

              <h2 className="mt-4 text-xl font-bold text-[#263b30]">
                {profile.name}
              </h2>

              <p className="mt-1 break-all text-sm text-[#718477]">
                {profile.email}
              </p>

              <div className="mt-5 border-t border-[#e5eee7] pt-5">
                <p className="text-xs font-semibold text-[#718477]">
                  STATUS AKUN
                </p>
                <div className="mt-3 flex items-center gap-2 text-sm font-semibold text-green-700">
                  <span className="h-2 w-2 rounded-full bg-green-500" />
                  Akun Pasien
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-[#e5eee7] bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e8f5ec] text-[#287b55]">
                <HeartPulse size={20} />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#263b30]">
                  Sehatin
                </h3>
                <p className="text-xs text-[#718477]">
                  Healthcare Platform
                </p>
              </div>
            </div>

            <p className="mt-4 text-xs leading-5 text-[#718477]">
              Pastikan informasi kontakmu selalu benar agar klinik dapat
              menghubungimu terkait jadwal pemeriksaan.
            </p>
          </section>
        </aside>

        {/* MAIN CONTENT */}
        <div className="space-y-6">
          {/* PERSONAL INFORMATION */}
          <section className="rounded-2xl border border-[#e5eee7] bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-lg font-bold text-[#263b30]">
                  Informasi Pribadi
                </h2>
                <p className="mt-1 text-xs text-[#718477]">
                  Informasi identitas dan kontak pasien.
                </p>
              </div>

              {!editing ? (
                <button
                  onClick={handleEdit}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#287b55] px-4 py-2.5 text-sm font-semibold text-[#287b55] transition hover:bg-[#e8f5ec]"
                >
                  <Pencil size={16} />
                  Edit Profil
                </button>
              ) : (
                <div className="flex gap-2">
                  <button
                    onClick={handleCancel}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#e5eee7] px-4 py-2.5 text-sm font-semibold text-[#718477]"
                  >
                    <X size={16} />
                    Batal
                  </button>

                  <button
                    onClick={handleSave}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#287b55] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1d6041]"
                  >
                    <Save size={16} />
                    Simpan
                  </button>
                </div>
              )}
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label className={labelStyle}>Nama Lengkap</label>
                <div className="relative">
                  <UserRound
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9aaa9e]"
                  />
                  <input
                    value={editing ? draft.name : profile.name}
                    disabled={!editing}
                    onChange={(event) =>
                      updateField("name", event.target.value)
                    }
                    className={`${inputStyle} pl-10`}
                    placeholder="Nama lengkap"
                  />
                </div>
              </div>

              <div>
                <label className={labelStyle}>Email</label>
                <div className="relative">
                  <Mail
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9aaa9e]"
                  />
                  <input
                    type="email"
                    value={editing ? draft.email : profile.email}
                    disabled={!editing}
                    onChange={(event) =>
                      updateField("email", event.target.value)
                    }
                    className={`${inputStyle} pl-10`}
                    placeholder="Alamat email"
                  />
                </div>
              </div>

              <div>
                <label className={labelStyle}>Nomor Telepon</label>
                <div className="relative">
                  <Phone
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9aaa9e]"
                  />
                  <input
                    type="tel"
                    value={editing ? draft.phone : profile.phone}
                    disabled={!editing}
                    onChange={(event) =>
                      updateField("phone", event.target.value)
                    }
                    className={`${inputStyle} pl-10`}
                    placeholder="Nomor telepon"
                  />
                </div>
              </div>

              <div>
                <label className={labelStyle}>Tanggal Lahir</label>
                <div className="relative">
                  <CalendarDays
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9aaa9e]"
                  />
                  <input
                    type="date"
                    value={editing ? draft.birthDate : profile.birthDate}
                    disabled={!editing}
                    onChange={(event) =>
                      updateField("birthDate", event.target.value)
                    }
                    className={`${inputStyle} pl-10`}
                  />
                </div>
              </div>

              <div>
                <label className={labelStyle}>Jenis Kelamin</label>
                <div className="relative">
                  <VenusAndMars
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9aaa9e]"
                  />
                  <select
                    value={editing ? draft.gender : profile.gender}
                    disabled={!editing}
                    onChange={(event) =>
                      updateField("gender", event.target.value)
                    }
                    className={`${inputStyle} appearance-none pl-10`}
                  >
                    <option value="">Pilih jenis kelamin</option>
                    <option value="Laki-laki">Laki-laki</option>
                    <option value="Perempuan">Perempuan</option>
                  </select>
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className={labelStyle}>Alamat Lengkap</label>
                <div className="relative">
                  <MapPin
                    size={17}
                    className="absolute left-3 top-4 text-[#9aaa9e]"
                  />
                  <textarea
                    rows={3}
                    value={editing ? draft.address : profile.address}
                    disabled={!editing}
                    onChange={(event) =>
                      updateField("address", event.target.value)
                    }
                    className={`${inputStyle} resize-none pl-10`}
                    placeholder="Masukkan alamat lengkap"
                  />
                </div>
              </div>
            </div>

            {editing && (
              <div className="mt-5 rounded-xl bg-[#f7faf7] p-3 text-xs leading-5 text-[#718477]">
                Pastikan informasi yang dimasukkan sesuai dengan identitas
                sebenarnya.
              </div>
            )}
          </section>

          {/* SECURITY */}
          <section className="rounded-2xl border border-[#e5eee7] bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e8f5ec] text-[#287b55]">
                <LockKeyhole size={21} />
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#263b30]">
                  Keamanan Akun
                </h2>
                <p className="mt-1 text-xs text-[#718477]">
                  Pengaturan kata sandi akun pasien.
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <div>
                <label className={labelStyle}>Kata Sandi Saat Ini</label>
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(event) =>
                    setCurrentPassword(event.target.value)
                  }
                  className={inputStyle}
                  placeholder="Masukkan kata sandi saat ini"
                />
              </div>

              <div>
                <label className={labelStyle}>Kata Sandi Baru</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={newPassword}
                    onChange={(event) =>
                      setNewPassword(event.target.value)
                    }
                    className={`${inputStyle} pr-12`}
                    placeholder="Minimal 8 karakter"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#718477]"
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label className={labelStyle}>
                  Konfirmasi Kata Sandi Baru
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(event) =>
                    setConfirmPassword(event.target.value)
                  }
                  className={inputStyle}
                  placeholder="Ulangi kata sandi baru"
                />
              </div>

              {passwordMessage && (
                <p
                  className={`rounded-xl p-3 text-xs leading-5 ${
                    passwordMessage.includes("Validasi berhasil")
                      ? "bg-blue-50 text-blue-700"
                      : "bg-amber-50 text-amber-700"
                  }`}
                >
                  {passwordMessage}
                </p>
              )}

              <button
                onClick={handlePasswordChange}
                className="w-full rounded-xl bg-[#287b55] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1d6041] sm:w-auto"
              >
                Perbarui Kata Sandi
              </button>
            </div>
          </section>

          {/* ACCOUNT INFORMATION */}
          <section className="rounded-2xl border border-[#e5eee7] bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-center gap-3">
              <ShieldCheck size={21} className="text-[#287b55]" />
              <h2 className="font-bold text-[#263b30]">
                Informasi Akun
              </h2>
            </div>

            <div className="mt-5 divide-y divide-[#edf2ee]">
              <div className="flex items-center justify-between gap-3 py-3">
                <div>
                  <p className="text-sm font-medium text-[#263b30]">
                    Jenis Akun
                  </p>
                  <p className="mt-1 text-xs text-[#718477]">
                    Hak akses pengguna
                  </p>
                </div>
                <span className="rounded-full bg-[#e8f5ec] px-3 py-1.5 text-xs font-semibold text-[#287b55]">
                  Pasien
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 py-3">
                <div>
                  <p className="text-sm font-medium text-[#263b30]">
                    Status Akun
                  </p>
                  <p className="mt-1 text-xs text-[#718477]">
                    Status akun pengguna
                  </p>
                </div>
                <span className="text-sm font-semibold text-green-700">
                  Aktif
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 py-3">
                <div>
                  <p className="text-sm font-medium text-[#263b30]">
                    Riwayat Kunjungan
                  </p>
                  <p className="mt-1 text-xs text-[#718477]">
                    Lihat catatan pemeriksaan
                  </p>
                </div>
                <Link
                  href="/pasien/riwayat"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#287b55]"
                >
                  Lihat
                  <ClipboardList size={15} />
                </Link>
              </div>
            </div>
          </section>

          <div className="flex items-start gap-3 rounded-2xl border border-[#f0dfb6] bg-[#fffaf0] p-4">
            <ShieldCheck
              size={19}
              className="mt-0.5 shrink-0 text-[#b58a35]"
            />
            <p className="text-xs leading-5 text-[#806328]">
              Halaman profil ini masih menggunakan data simulasi. Perubahan
              profil dan kata sandi belum disimpan secara permanen.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
