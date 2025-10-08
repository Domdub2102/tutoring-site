// /workspace/components/ui/Button.tsx
import * as React from "react";
import { classNames } from "../../lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

export function Button({
  className,
  variant = "primary",
  size = "md",
  ...props
}: ButtonProps) {
  const variantClasses =
    variant === "primary"
      ? "bg-indigo-600 text-white hover:bg-indigo-700"
      : variant === "secondary"
      ? "bg-white text-indigo-700 ring-1 ring-inset ring-indigo-200 hover:bg-indigo-50"
      : "text-indigo-700 hover:bg-indigo-50";
  const sizeClasses =
    size === "sm"
      ? "px-3 py-1.5 text-sm"
      : size === "lg"
      ? "px-5 py-3 text-base"
      : "px-4 py-2.5 text-sm";
  return (
    <button
      className={classNames(
        "inline-flex items-center justify-center rounded-md font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2",
        variantClasses,
        sizeClasses,
        className || ""
      )}
      {...props}
    />
  );
}