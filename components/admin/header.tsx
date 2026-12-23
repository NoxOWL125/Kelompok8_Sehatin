
import { Bell, ChevronDown } from "lucide-react";

interface AdminHeaderProps {
  title: string;
  description: string;
}

export default function AdminHeader({
  title,
  description,
}: AdminHeaderProps) {
  return (
    <header className="flex min-h-[82px] items-center justify-between gap-4 border-b border-[#e5eee7] bg-white px-5 sm:px-8">
      <div>
        <h2 className="text-lg font-bold text-[#263b30] sm:text-xl">
          {title}
        </h2>
        <p className="mt-1 text-xs text-[#718477] sm:text-sm">
          {description}
        </p>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Notifikasi"
          className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[#e5eee7] text-[#718477] transition hover:bg-[#f7faf7]"
        >
          <Bell size={19} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#e7a84b]" />
        </button>

        <div className="hidden h-9 w-px bg-[#e5eee7] sm:block" />

        <div className="hidden items-center gap-2 sm:flex">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e8f5ec] text-sm font-bold text-[#287b55]">
            A
          </div>
          <div>
            <p className="text-xs font-semibold text-[#263b30]">
              Administrator
            </p>
            <p className="text-[11px] text-[#718477]">Admin Klinik</p>
          </div>
          <ChevronDown size={15} className="ml-1 text-[#718477]" />
        </div>
      </div>
    </header>
  );
}
