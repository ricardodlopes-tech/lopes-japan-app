import { clsx } from "clsx";
import React from "react";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "secondary" | "ghost";
  size?: "sm" | "md";
  className?: string;
};

export const Button: React.FC<Props> = ({
  variant = "default",
  size = "md",
  className,
  ...props
}) => {
  const base = "inline-flex items-center justify-center rounded-2xl shadow-sm transition focus:outline-none";
  const variants = {
    default: "bg-sky-600 text-white hover:bg-sky-700 dark:bg-sky-500 dark:hover:bg-sky-600",
    secondary: "bg-slate-100 text-slate-900 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700",
    ghost: "bg-transparent text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
  } as const;
  const sizes = {
    sm: "text-sm px-3 py-1.5",
    md: "text-sm px-4 py-2"
  } as const;
  return <button className={clsx(base, variants[variant], sizes[size], className)} {...props} />;
};

export default Button;
