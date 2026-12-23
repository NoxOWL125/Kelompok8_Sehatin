
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Building2,
  Stethoscope,
  CalendarDays,
  ClipboardList,
  FileChartColumn,
  UserRound,
  HeartPulse,
  LogOut,
} from "lucide-react";

const navigation = [
  {
    label: "MENU UTAMA",
    items: [
      { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
      { name: "Data Poliklinik", href: "/admin/poli", icon: Building2 },
      { name: "Data Dokter", href: "/admin/dokter", icon: Stethoscope },
      { name: "Jadwal Praktik", href: "/admin/jadwal", icon: CalendarDays },
      { name: "Pendaftaran", href: "/admin/pendaftaran", icon: ClipboardList },
      { name: "Laporan Kunjungan", href: "/admin/laporan", icon: FileChartColumn },
    ],
  },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-screen w-[260px] shrink-0 flex-col border-r border-[#e5eee7] bg-white">
      <div className="flex h-[82px] items-center gap-3 border-b border-[#e5eee7] px-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#287b55] text-white">
          <HeartPulse size={22} />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-[#1d6041]">
            sehatin<span className="text-[#a8d8b9]">.</span>
          </h1>
          <p className="text-[11px] font-medium text-[#718477]">
            ADMINISTRATION
          </p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-6">
        {navigation.map((group) => (
          <div key={group.label} className="mb-7">
            <p className="mb-3 px-3 text-[10px] font-bold tracking-[0.15em] text-[#9aaa9e]">
              {group.label}
            </p>

            <div className="space-y-1.5">
              {group.items.map((item) => {
                const active = pathname === item.href;
                const Icon = item.icon;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                      active
                        ? "bg-[#e8f5ec] text-[#1d6041]"
                        : "text-[#718477] hover:bg-[#f4f8f4] hover:text-[#287b55]"
                    }`}
                  >
                    <Icon size={19} strokeWidth={active ? 2.4 : 1.8} />
                    <span>{item.name}</span>
                    {active && (
                      <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#287b55]" />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}

        <div>
          <p className="mb-3 px-3 text-[10px] font-bold tracking-[0.15em] text-[#9aaa9e]">
            AKUN
          </p>
          <Link
            href="/admin/profil"
            className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
              pathname === "/admin/profil"
                ? "bg-[#e8f5ec] text-[#1d6041]"
                : "text-[#718477] hover:bg-[#f4f8f4] hover:text-[#287b55]"
            }`}
          >
            <UserRound size={19} />
            Profil Admin
          </Link>
        </div>
      </div>

      <div className="border-t border-[#e5eee7] p-4">
        <div className="flex items-center gap-3 rounded-xl bg-[#f7faf7] p-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#dcefe2] text-[#287b55]">
            <UserRound size={20} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-[#263b30]">
              Administrator
            </p>
            <p className="text-xs text-[#718477]">Admin Klinik</p>
          </div>
          <LogOut size={17} className="text-[#9aaa9e]" />
        </div>
      </div>
    </aside>
  );
}
