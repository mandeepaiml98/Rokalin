import Link from "next/link";
import { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
};

export default function Button({
  children,
  href,
  onClick,
  variant = "primary",
  type = "button",
  disabled = false,
  className = "",
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-full px-8 py-4 text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3E6B63] focus-visible:ring-offset-2";

  const styles =
    variant === "primary"
      ? "bg-slate-900 text-white hover:-translate-y-1 hover:bg-[#3E6B63] hover:shadow-xl"
      : "border border-slate-300 bg-white text-slate-700 hover:-translate-y-1 hover:border-slate-400 hover:bg-slate-50 hover:shadow-lg";

  if (href) {
    return (
      <Link
        href={href}
        onClick={onClick}
        className={`${base} ${styles} ${className}`}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${styles} ${
        disabled ? "cursor-not-allowed opacity-50" : ""
      } ${className}`}
    >
      {children}
    </button>
  );
}