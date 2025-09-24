import clsx from "clsx";
import type { ReactNode } from "react";

interface ButtonProps {
  variant?: "fill" | "outline" | "link";
  size?: "md" | "lg" | "xl";
  onClick?: () => void;
  className?: string;
  children: ReactNode;
}

function Button({
  onClick,
  variant = "fill",
  size = "md",
  className,
  children,
}: ButtonProps) {
  return (
    <button
      className={clsx(
        "flex items-center justify-center gap-4.5 rounded-full transition-colors",
        variant === "fill" &&
          "bg-primary hover:text-primary text-[#FBFBFB] hover:bg-[#FBFBFB]",
        variant === "outline" &&
          "border-1 border-[#FBFBFB66] text-[#FBFBFB] hover:bg-[rgba(0,0,0,0.05)]",
        size === "md" && "h-12",
        size === "lg" && "h-13",
        size === "xl" && "h-15",
        className,
      )}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default Button;
