
const visits = [
  { day: "Sen", total: 45 },
  { day: "Sel", total: 68 },
  { day: "Rab", total: 52 },
  { day: "Kam", total: 85 },
  { day: "Jum", total: 62 },
  { day: "Sab", total: 95 },
  { day: "Min", total: 38 },
];

export default function VisitChart() {
  return (
    <div className="rounded-2xl border border-[#e5eee7] bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-bold text-[#263b30]">
            Kunjungan Pasien
          </h2>
          <p className="mt-1 text-xs text-[#91a096]">
            Statistik kunjungan selama satu minggu
          </p>
        </div>

        <span className="rounded-lg bg-[#e8f5ec] px-3 py-2 text-xs font-semibold text-[#287b55]">
          Minggu ini
        </span>
      </div>

      <div className="mt-8 flex h-52 items-end justify-between gap-3">
        {visits.map((item) => (
          <div
            key={item.day}
            className="flex h-full flex-1 flex-col items-center justify-end gap-2"
          >
            <span className="text-xs font-semibold text-[#718477]">
              {item.total}
            </span>

            <div
              className="w-full max-w-10 rounded-t-lg bg-[#a8d8b9] transition hover:bg-[#287b55]"
              style={{ height: `${(item.total / 100) * 100}%` }}
            />

            <span className="text-xs text-[#91a096]">
              {item.day}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
