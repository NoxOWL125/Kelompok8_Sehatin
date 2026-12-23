
import { HeartPulse } from "lucide-react";

interface LogoProps {
  light?: boolean;
  size?: "sm" | "md" | "lg";
}

export default function Logo({
  light = false,
  size = "md",
}: LogoProps) {
  const sizes = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl",
  };

  return (
    <div className="flex items-center gap-2">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#e5f4e9]">
        <HeartPulse
          size={21}
          strokeWidth={2.5}
          className="text-[#287b55]"
        />
      </div>

      <span
        className={`${sizes[size]} font-extrabold tracking-tight ${
          light ? "text-white" : "text-[#245c40]"
        }`}
      >
        sehatin<span className="text-[#72bd91]">.</span>
      </span>
    </div>
  );
}
