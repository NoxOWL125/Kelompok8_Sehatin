
import Link from "next/link";
import {
  CalendarDays,
  ClipboardList,
  LayoutDashboard,
  UserRound,
  HeartPulse,
  LogOut,
} from "lucide-react";

import Logo from "@/components/shared/logo";

const navigation = [
  {
    label: "Beranda",
    href: "/pasien/beranda",
    icon: LayoutDashboard,
  },
  {
    label: "Buat Janji Temu",
    href: "/pasien/janji-temu",
    icon: CalendarDays,
  },
  {
    label: "Janji Temu Saya",
    href: "/pasien/janji-temu-saya",
    icon: ClipboardList,
  },
  {
    label: "Riwayat Kunjungan",
    href: "/pasien/riwayat",
    icon: HeartPulse,
  },
  {
    label: "Profil Saya",
    href: "/pasien/profil",
    icon: UserRound,
  },
];

export default function PatientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#f7faf7]">
      {/* HEADER */}
      <header className="sticky top-0 z-40 border-b border-[#e5eee7] bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 lg:px-10">
          <Logo />

          <div className="hidden items-center gap-2 sm:flex">
            <div className="mr-3 text-right">
              <p className="text-sm font-bold text-[#345442]">
                Selamat Datang
              </p>
              <p className="text-xs text-[#89958c]">
                Portal Pasien Sehatin
              </p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e5f4e9] font-bold text-[#287b55]">
              P
            </div>
          </div>

          <Link
            href="/login"
            className="flex items-center gap-2 rounded-xl border border-[#e5eee7] px-3 py-2 text-xs font-semibold text-[#718477] transition hover:bg-[#eff7f1]"
          >
            <LogOut size={15} />
            Keluar
          </Link>
        </div>
      </header>

      {/* MAIN LAYOUT */}
      <div className="mx-auto flex max-w-7xl gap-8 px-5 py-8 lg:px-10">

        {/* SIDEBAR */}
        <aside className="hidden w-[245px] shrink-0 lg:block">
          <div className="sticky top-24 rounded-2xl border border-[#e8efe9] bg-white p-4 shadow-sm">
            <p className="mb-4 px-3 text-[11px] font-bold tracking-widest text-[#a0ada4] uppercase">
              Menu Pasien
            </p>

            <nav className="space-y-1">
              {navigation.map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-[#718477] transition hover:bg-[#eff7f1] hover:text-[#287b55]"
                  >
                    <Icon size={19} />
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-8 rounded-xl bg-[#eff7f1] p-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#287b55]">
                <HeartPulse size={20} />
              </div>

              <p className="mt-3 text-sm font-bold text-[#315540]">
                Tetap jaga kesehatan!
              </p>

              <p className="mt-1 text-xs leading-5 text-[#829086]">
                Jangan lupa periksa kesehatan secara rutin.
              </p>
            </div>
          </div>
        </aside>

        {/* CONTENT */}
        <main className="min-w-0 flex-1">
          {children}
        </main>
      </div>

      {/* MOBILE NAVIGATION */}
      <nav className="fixed right-0 bottom-0 left-0 z-50 border-t border-[#e5eee7] bg-white px-2 py-2 lg:hidden">
        <div className="mx-auto flex max-w-xl justify-around">
          {navigation.slice(0, 5).map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex flex-col items-center gap-1 px-2 py-2 text-[#829086] transition hover:text-[#287b55]"
              >
                <Icon size={20} />
                <span className="text-[9px] font-medium">
                  {item.label === "Buat Janji Temu"
                    ? "Booking"
                    : item.label === "Riwayat Kunjungan"
                      ? "Riwayat"
                      : item.label === "Janji Temu Saya"
                        ? "Janji"
                        : item.label === "Profil Saya"
                          ? "Profil"
                          : "Beranda"}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>

      <div className="h-20 lg:hidden" />
    </div>
  );
}
