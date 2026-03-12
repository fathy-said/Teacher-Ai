"use client";

import { History, Menu } from "lucide-react";
import { Baloo_2 } from "next/font/google";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { useSidebarStore } from "@/store/useSidebarStore";
import IconLogo from "@/assets/icons/icon-Logo"; // Placeholder, I'll check if this exists or just use an image/svg

const baloo2 = Baloo_2({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-baloo-2",
});

export function Header() {
  const toggle = useSidebarStore((state) => state.toggle);

  return (
    <header className="sticky top-0 z-[40] flex h-20 items-center justify-between px-4 md:px-8 bg-white/80 dark:bg-dark-card/90 backdrop-blur-sm border-b border-[#6948B81A] dark:border-dark-divider/30 w-full transition-colors duration-500">
    
  <div className="flex items-center gap-4">
        {/* Right Menu Button */}
        <button 
          onClick={toggle}
          className="flex items-center justify-center w-10 h-10 rounded-xl bg-white dark:bg-dark-bg shadow-sm hover:shadow-md transition-shadow dark:text-dark-textPrimary text-light-textPrimary cursor-pointer"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>
      <div className="flex items-center justify-center absolute left-1/2 -translate-x-1/2">
        {/* Logo */}
        <div className="flex items-center gap-1 sm:gap-3">
             <span className={`${baloo2.className} text-[16px] sm:text-[26px] font-bold text-light-textPrimary dark:text-dark-textPrimary tracking-wide`}>
            Teacher Ai
          </span>
          <div className=" w-[42px] h-[39px] ">
            <IconLogo />
          </div>
       
        </div>
      </div>

    
        <div className="flex items-center gap-4">
                  <ThemeToggle className="p-2 rounded-md" size="size-5" />

        {/* Left Action Button (e.g., History) */}
        <button className="flex items-center justify-center w-10 h-10 rounded-xl bg-white dark:bg-dark-bg shadow-sm hover:shadow-md transition-shadow dark:text-dark-textPrimary text-light-textPrimary cursor-pointer">
          <History className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
}
