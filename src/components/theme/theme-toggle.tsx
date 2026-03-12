"use client"

import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { cn } from "@/lib/utils"

export function ThemeToggle({ className, size }: { className?: string, size?: string }) {
  const { setTheme, theme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  // Avoid hydration mismatch by rendering nothing until mounted
  React.useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <button className={cn("bg-light-purple dark:bg-slate-800 text-white p-4 rounded-2xl shadow-lg focus:outline-none", className)}>
        <Sun className={cn("size-6 fill-current", size)} />
      </button>
    )
  }

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark")
  }

  return (
    <button
      onClick={toggleTheme}
      className={cn("bg-light-purple dark:bg-slate-800 text-white p-4 rounded-2xl hover:bg-light-textSecondary dark:hover:bg-slate-700 hover:-translate-y-1 transition-all shadow-lg active:scale-95 focus:outline-none focus:ring-2 focus:ring-light-purple/50", className)}
      aria-label="Toggle theme"
    >
      {theme === "dark" ? (
        <Sun className={cn("size-6 fill-current", size)} />
      ) : (
        <Moon className={cn("size-6 fill-current", size)} />
      )}
    </button>
  )
}
