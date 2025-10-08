// /workspace/components/ui/StarRating.tsx
import { classNames } from "../../lib/utils";

interface StarRatingProps {
  rating: number; // 0-5
  countLabel?: string;
  size?: "sm" | "md";
  className?: string;
}

export function StarRating({
  rating,
  countLabel,
  size = "md",
  className,
}: StarRatingProps) {
  const percent = Math.max(0, Math.min(5, rating)) / 5 * 100;
  const starSize = size === "sm" ? "h-4 w-4" : "h-5 w-5";
  return (
    <div className={classNames("flex items-center gap-2", className || "")}>
      <div className="relative flex">
        <div className="absolute inset-0 overflow-hidden" style={{ width: `${percent}%` }}>
          <Stars filled className={starSize} />
        </div>
        <Stars filled={false} className={starSize} />
      </div>
      <span className="text-sm text-slate-600">
        {rating.toFixed(1)} {countLabel ? `(${countLabel})` : null}
      </span>
    </div>
  );
}

function Stars({ filled, className }: { filled: boolean; className?: string }) {
  const base = filled ? "text-amber-500" : "text-slate-300";
  return (
    <div className="flex">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={classNames(className || "h-5 w-5", base)}
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.802 2.036a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.802-2.036a1 1 0 00-1.176 0l-2.802 2.036c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.88 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}