
import StatCards from "@/components/admin/dashboard/stat-cards";
import VisitChart from "@/components/admin/dashboard/visit-chart";
import RecentRegistrations from "@/components/admin/dashboard/recent-registrations";
import DoctorSchedule from "@/components/admin/dashboard/doctor-schedule";

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-bold text-[#263b30]">
          Dashboard
        </h1>
        <p className="mt-1 text-sm text-[#718477]">
          Selamat datang kembali, Admin! Berikut ringkasan
          aktivitas Klinik Sehatin.
        </p>
      </div>

      {/* Statistics */}
      <StatCards />

      {/* Chart and Schedule */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <VisitChart />
        </div>

        <div>
          <DoctorSchedule />
        </div>
      </div>

      {/* Recent Registrations */}
      <RecentRegistrations />
    </div>
  );
}
