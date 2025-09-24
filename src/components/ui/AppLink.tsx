import clsx from "clsx";
import type { ReactNode } from "react";
import { Link } from "react-router";

interface ButtonProps {
  variant?: "fill" | "outline" | "link";
  size?: "md" | "lg" | "xl";
  to: string;
  className?: string;
  children: ReactNode;
}

function AppLink({
  to,
  variant = "link",
  size = "md",
  className,
  children,
}: ButtonProps) {
  return (
    <Link
      to={to}
      className={clsx(
        "flex items-center justify-center gap-4.5 rounded-full text-[#FBFBFB] transition-colors",
        variant === "fill" &&
          "bg-primary hover:text-primary hover:bg-[#FBFBFB]",
        variant === "outline" &&
          "border border-[#FBFBFB66] hover:bg-[rgba(0,0,0,0.05)]",
        variant === "link" &&
          "border border-transparent hover:border-[#FBFBFB66]",
        size === "md" && "h-12",
        size === "lg" && "h-13",
        size === "xl" && "h-15",
        className,
      )}
    >
      {children}
    </Link>
  );
}

export default AppLink;
