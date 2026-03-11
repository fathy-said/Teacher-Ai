"use client"

import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

export function ThemeToggle() {
  const { setTheme, theme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  // Avoid hydration mismatch by rendering nothing until mounted
  React.useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <button className="bg-light-purple dark:bg-slate-800 text-white p-4 rounded-2xl shadow-lg focus:outline-none">
        <Sun className="size-6 opacity-0" />
      </button>
    )
  }

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark")
  }

  return (
    <button
      onClick={toggleTheme}
      className="bg-light-purple dark:bg-slate-800 text-white p-4 rounded-2xl hover:bg-light-textSecondary dark:hover:bg-slate-700 hover:-translate-y-1 transition-all shadow-lg active:scale-95 focus:outline-none focus:ring-2 focus:ring-light-purple/50"
      aria-label="Toggle theme"
    >
      {theme === "dark" ? (
        <Sun className="size-6 fill-current" />
      ) : (
        <Moon className="size-6 fill-current" />
      )}
    </button>
  )
}
