import React from "react";
import { clsx } from "clsx";

export const Card: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ className, ...props }) => (
  <div className={clsx("rounded-3xl border bg-white dark:bg-slate-900 border-slate-200/60 dark:border-slate-700", className)} {...props} />
);

export const CardContent: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ className, ...props }) => (
  <div className={clsx("p-6", className)} {...props} />
);
