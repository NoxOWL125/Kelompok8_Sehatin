
import {
  Users,
  Stethoscope,
  Building2,
  CalendarCheck,
} from "lucide-react";

const stats = [
  {
    title: "Total Pasien",
    value: "1.284",
    note: "+12 pasien bulan ini",
    icon: Users,
  },
  {
    title: "Total Dokter",
    value: "24",
    note: "Dokter terdaftar",
    icon: Stethoscope,
  },
  {
    title: "Poliklinik",
    value: "8",
    note: "Poli tersedia",
    icon: Building2,
  },
  {
    title: "Pendaftaran Hari Ini",
    value: "36",
    note: "8 menunggu konfirmasi",
    icon: CalendarCheck,
  },
];

export default function StatCards() {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="rounded-2xl border border-[#e5eee7] bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-[#718477]">
                {item.title}
              </p>
              <div className="rounded-xl bg-[#e8f5ec] p-3 text-[#287b55]">
                <Icon size={21} />
              </div>
            </div>

            <h2 className="mt-4 text-3xl font-bold text-[#263b30]">
              {item.value}
            </h2>

            <p className="mt-2 text-xs text-[#91a096]">
              {item.note}
            </p>
          </div>
        );
      })}
    </div>
  );
}
