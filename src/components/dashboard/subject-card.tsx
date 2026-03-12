"use client";

import { LucideIcon } from "lucide-react";

export type SubjectCardProps = {
  title: string;
  icon: LucideIcon;
  colorVariant: "red" | "blue" | "green" | "teal" | "orange" | "yellow";
};

const colorStyles = {
  red: "bg-[#fef2f2] text-red-500 group-hover:bg-red-500 group-hover:text-white transition-colors duration-300",
  blue: "bg-[#eff6ff] text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-colors duration-300",
  green: "bg-[#ecfdf5] text-green-500 group-hover:bg-green-500 group-hover:text-white transition-colors duration-300",
  teal: "bg-[#f0fdfa] text-teal-500 group-hover:bg-teal-500 group-hover:text-white transition-colors duration-300",
  orange: "bg-[#fff7ed] text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300",
  yellow: "bg-[#fefce8] text-yellow-500 group-hover:bg-yellow-500 group-hover:text-white transition-colors duration-300",
};

// Dark mode overrides: Using more muted backgrounds but keeping the soft feel.
const darkColorStyles = {
  red: "dark:bg-red-950/30 dark:text-red-400 dark:group-hover:bg-red-500 dark:group-hover:text-white",
  blue: "dark:bg-blue-950/30 dark:text-blue-400 dark:group-hover:bg-blue-500 dark:group-hover:text-white",
  green: "dark:bg-green-950/30 dark:text-green-400 dark:group-hover:bg-green-500 dark:group-hover:text-white",
  teal: "dark:bg-teal-950/30 dark:text-teal-400 dark:group-hover:bg-teal-500 dark:group-hover:text-white",
  orange: "dark:bg-orange-950/30 dark:text-orange-400 dark:group-hover:bg-orange-500 dark:group-hover:text-white",
  yellow: "dark:bg-yellow-950/30 dark:text-yellow-400 dark:group-hover:bg-yellow-500 dark:group-hover:text-white",
};

const cardBorderStyles = {
  red: "hover:border-red-500 dark:hover:border-red-500",
  blue: "hover:border-blue-500 dark:hover:border-blue-500",
  green: "hover:border-green-500 dark:hover:border-green-500",
  teal: "hover:border-teal-500 dark:hover:border-teal-500",
  orange: "hover:border-orange-500 dark:hover:border-orange-500",
  yellow: "hover:border-yellow-500 dark:hover:border-yellow-500",
};

export function SubjectCard({ title, icon: Icon, colorVariant }: SubjectCardProps) {
  const iconBgClass = `${colorStyles[colorVariant]} ${darkColorStyles[colorVariant]}`;
  const borderClass = cardBorderStyles[colorVariant];

  return (
    <button className={`flex flex-col items-center justify-center p-6 gap-5 bg-white dark:bg-dark-card border-[3px] border-transparent ${borderClass} rounded-[42px] hover:shadow-lg transition-all duration-300 group hover:-translate-y-1 w-full h-[180px]`}>
      <div className={`flex items-center justify-center w-[72px] h-[72px] min-h-[72px] rounded-3xl shadow-md ${iconBgClass}`}>
        <Icon className="w-9 h-9" strokeWidth={2} />
      </div>
      <p className="font-readex-pro font-bold text-[22px] text-light-textPrimary dark:text-dark-textPrimary text-center" dir="auto">
        {title}
      </p>
    </button>
  );
}
