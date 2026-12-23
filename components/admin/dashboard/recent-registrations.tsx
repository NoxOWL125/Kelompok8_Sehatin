
const registrations = [
  {
    name: "Andi Saputra",
    doctor: "dr. Budi Santoso",
    poli: "Poli Umum",
    queue: "A-001",
    status: "Menunggu",
  },
  {
    name: "Siti Rahma",
    doctor: "dr. Maya Putri",
    poli: "Poli Anak",
    queue: "B-003",
    status: "Dikonfirmasi",
  },
  {
    name: "Rizky Firmansyah",
    doctor: "dr. Andi Wijaya",
    poli: "Poli Gigi",
    queue: "C-002",
    status: "Selesai",
  },
  {
    name: "Dewi Anggraini",
    doctor: "dr. Budi Santoso",
    poli: "Poli Umum",
    queue: "A-004",
    status: "Menunggu",
  },
];

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Menunggu: "bg-amber-50 text-amber-700",
    Dikonfirmasi: "bg-blue-50 text-blue-700",
    Selesai: "bg-green-50 text-green-700",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${
        styles[status] ?? "bg-gray-100 text-gray-600"
      }`}
    >
      {status}
    </span>
  );
}

export default function RecentRegistrations() {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#e5eee7] bg-white shadow-sm">
      <div className="flex items-center justify-between p-6">
        <div>
          <h2 className="font-bold text-[#263b30]">
            Pendaftaran Terbaru
          </h2>
          <p className="mt-1 text-xs text-[#91a096]">
            Daftar janji temu pasien terbaru
          </p>
        </div>

        <span className="text-xs font-semibold text-[#287b55]">
          Hari ini
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[650px] text-left text-sm">
          <thead className="bg-[#f7faf7] text-xs text-[#718477]">
            <tr>
              <th className="px-6 py-4 font-semibold">Pasien</th>
              <th className="px-6 py-4 font-semibold">Dokter</th>
              <th className="px-6 py-4 font-semibold">Poliklinik</th>
              <th className="px-6 py-4 font-semibold">No. Antrean</th>
              <th className="px-6 py-4 font-semibold">Status</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#edf2ee]">
            {registrations.map((item, index) => (
              <tr key={index} className="hover:bg-[#fafcfa]">
                <td className="px-6 py-4 font-semibold text-[#263b30]">
                  {item.name}
                </td>
                <td className="px-6 py-4 text-[#718477]">
                  {item.doctor}
                </td>
                <td className="px-6 py-4 text-[#718477]">
                  {item.poli}
                </td>
                <td className="px-6 py-4 font-medium text-[#263b30]">
                  {item.queue}
                </td>
                <td className="px-6 py-4">
                  <StatusBadge status={item.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
