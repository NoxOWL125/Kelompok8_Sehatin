
import Link from "next/link";
import { ArrowRight, HeartPulse } from "lucide-react";

export default function AdminPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7faf7] p-6">
      <div className="w-full max-w-md rounded-2xl border border-[#e5eee7] bg-white p-8 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e8f5ec] text-[#287b55]">
          <HeartPulse size={28} />
        </div>

        <h1 className="mt-5 text-2xl font-bold text-[#263b30]">
          Sehatin Admin
        </h1>

        <p className="mt-2 text-sm text-[#718477]">
          Selamat datang di halaman administrasi klinik Sehatin.
        </p>

        <Link
          href="/admin/dashboard"
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#287b55] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1d6041]"
        >
          Buka Dashboard
          <ArrowRight size={17} />
        </Link>
      </div>
    </main>
  );
}
