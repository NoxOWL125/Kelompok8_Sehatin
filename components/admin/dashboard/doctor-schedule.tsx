
import { Clock3, Stethoscope } from "lucide-react";

const schedules = [
  {
    doctor: "dr. Budi Santoso",
    poli: "Poli Umum",
    time: "08.00 - 12.00",
    status: "Berlangsung",
  },
  {
    doctor: "dr. Maya Putri",
    poli: "Poli Anak",
    time: "09.00 - 13.00",
    status: "Berlangsung",
  },
  {
    doctor: "dr. Andi Wijaya",
    poli: "Poli Gigi",
    time: "13.00 - 16.00",
    status: "Akan Datang",
  },
];

export default function DoctorSchedule() {
  return (
    <div className="rounded-2xl border border-[#e5eee7] bg-white p-6 shadow-sm">
      <div>
        <h2 className="font-bold text-[#263b30]">
          Jadwal Dokter
        </h2>
        <p className="mt-1 text-xs text-[#91a096]">
          Jadwal praktik dokter hari ini
        </p>
      </div>

      <div className="mt-5 space-y-4">
        {schedules.map((item) => (
          <div
            key={item.doctor}
            className="flex gap-3 rounded-xl border border-[#edf2ee] p-4"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e8f5ec] text-[#287b55]">
              <Stethoscope size={20} />
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="text-sm font-semibold text-[#263b30]">
                {item.doctor}
              </h3>

              <p className="mt-1 text-xs text-[#718477]">
                {item.poli}
              </p>

              <div className="mt-2 flex flex-wrap items-center gap-2">
                <Clock3 size={13} className="text-[#91a096]" />
                <span className="text-xs text-[#718477]">
                  {item.time}
                </span>
              </div>
            </div>

            <span
              className={`h-fit rounded-full px-2 py-1 text-[10px] font-semibold ${
                item.status === "Berlangsung"
                  ? "bg-green-50 text-green-700"
                  : "bg-amber-50 text-amber-700"
              }`}
            >
              {item.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
