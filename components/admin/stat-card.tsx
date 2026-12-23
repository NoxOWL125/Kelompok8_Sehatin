
import { LucideIcon, ArrowUpRight } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  description: string;
  icon: LucideIcon;
  iconColor: string;
  iconBackground: string;
}

export default function StatCard({
  title,
  value,
  description,
  icon: Icon,
  iconColor,
  iconBackground,
}: StatCardProps) {
  return (
    <div className="rounded-2xl border border-[#e5eee7] bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-[#718477]">{title}</p>
          <h3 className="mt-3 text-3xl font-bold tracking-tight text-[#263b30]">
            {value}
          </h3>
        </div>

        <div
          className="flex h-11 w-11 items-center justify-center rounded-xl"
          style={{ backgroundColor: iconBackground, color: iconColor }}
        >
          <Icon size={21} />
        </div>
      </div>

      <div className="mt-5 flex items-center gap-1.5 text-xs text-[#718477]">
        <ArrowUpRight size={14} className="text-[#287b55]" />
        <span>{description}</span>
      </div>
    </div>
  );
}
