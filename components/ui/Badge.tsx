// /workspace/components/ui/Badge.tsx
import { classNames } from "../../lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  color?: "neutral" | "success" | "warning";
  className?: string;
}

export function Badge({ children, color = "neutral", className }: BadgeProps) {
  const colorClasses =
    color === "success"
      ? "bg-green-50 text-green-700 ring-green-200"
      : color === "warning"
      ? "bg-amber-50 text-amber-800 ring-amber-200"
      : "bg-slate-50 text-slate-700 ring-slate-200";
  return (
    <span
      className={classNames(
        "inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset",
        colorClasses,
        className || ""
      )}
    >
      {children}
    </span>
  );
}