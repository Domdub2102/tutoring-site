// /workspace/components/ui/Avatar.tsx
import Image from "next/image";
import { classNames } from "@/lib/utils";

interface AvatarProps {
  src?: string;
  alt?: string;
  size?: number; // px
  className?: string;
  fallbackText?: string;
}

export function Avatar({
  src,
  alt = "Avatar",
  size = 96,
  className,
  fallbackText,
}: AvatarProps) {
  const dimension = { width: size, height: size };
  return (
    <div
      className={classNames(
        "relative overflow-hidden rounded-full bg-slate-100 ring-1 ring-slate-200",
        className || ""
      )}
      style={{ width: size, height: size }}
      aria-label={alt}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          {...dimension}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-slate-500">
          {fallbackText || "?"}
        </div>
      )}
    </div>
  );
}