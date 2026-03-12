"use client";

import { Home, BookOpen, User, Settings, X, LogOut } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSidebarStore } from "@/store/useSidebarStore";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { logoutAction } from "@/actions/auth";

export function Sidebar() {
  const pathname = usePathname();
  const { isOpen, close } = useSidebarStore();
  const router = useRouter();
  const navItems = [
    { icon: Home, label: "الرئيسية", href: "/dashboard" },
    { icon: BookOpen, label: "المواد الدراسية", href: "/dashboard/subjects" },
    { icon: User, label: "الملف الشخصي", href: "/dashboard/profile" },
    { icon: Settings, label: "الإعدادات", href: "/dashboard/settings" },
  ];

  // Close sidebar on route change on mobile
  useEffect(() => {
    close();
  }, [pathname, close]);

  const logout = async () => {
    await logoutAction();
    router.push("/login");
  };
  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-[45] bg-black/40 backdrop-blur-sm transition-opacity md:hidden"
          onClick={close}
        />
      )}

      {/* Sidebar Overlay/Push */}
      <aside 
        className={`fixed top-0 right-0 z-[50] h-[stretch] flex flex-col bg-white dark:bg-dark-card border-l md:border-r border-light-divider/30 dark:border-dark-divider/30 p-6 md:p-0 transition-all duration-300 ease-in-out shadow-2xl md:shadow-none
        md:relative md:translate-x-0 overflow-hidden
        ${isOpen ? "translate-x-0 w-64 md:p-6" : "translate-x-full w-64 md:w-0 md:translate-x-0 md:p-0 border-none"}
        `}
      >
        <div className="flex items-center justify-between mb-10 mt-2">
          {/* Mobile Close Button */}
          <span className="font-baloo-2 font-bold text-xl text-light-textPrimary dark:text-dark-textPrimary md:hidden">التطبيقات</span>
          <button 
            onClick={close}
            className="md:hidden p-2 rounded-xl text-light-textPrimary hover:bg-light-bg dark:text-dark-textPrimary dark:hover:bg-dark-bg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <nav className="flex-1 space-y-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-4 px-4 py-3 rounded-2xl transition-all duration-300 font-medium ${
                  isActive 
                    ? "bg-light-purple/10 dark:bg-dark-purple/20 text-light-purple dark:text-dark-purple font-bold shadow-sm" 
                    : "text-light-textSecondary dark:text-dark-textSecondary hover:bg-light-bg/50 dark:hover:bg-dark-bg/50 hover:text-light-textPrimary dark:hover:text-dark-textPrimary"
                }`}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
        
        {/* Bottom actions (Logout etc) */}
        <div className="mt-auto">
          <button onClick={logout} className="flex items-center gap-4 px-4 py-3 rounded-2xl transition-all duration-300 font-medium text-light-textSecondary dark:text-dark-textSecondary hover:bg-light-bg/50 dark:hover:bg-dark-bg/50 hover:text-light-textPrimary dark:hover:text-dark-textPrimary">
            <LogOut className="w-5 h-5" />
            <span>تسجيل الخروج</span>
          </button>
        </div>
      </aside>
    </>
  );
}
