"use client";
import { useEffect, useState } from 'react';
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes } from "react";

interface ThemeToggleProps extends ButtonHTMLAttributes<HTMLButtonElement> {}

export default function ThemeToggle({ className, ...props }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={cn(
        "p-2 rounded-md transition-colors",
        "border",
        "focus-visible:outline-none focus-visible:ring-2",
        className
      )}
      style={{
        backgroundColor: `var(--background)`,
        borderColor: `var(--input)`,
        color: `var(--foreground)`,
      }}
      {...props}
    >
      <span className="sr-only">
        {isDark ? "Switch to light mode" : "Switch to dark mode"}
      </span>
      {isDark ? (
        <Sun size={18} style={{ color: `var(--primary)` }} />
      ) : (
        <Moon size={18} style={{ color: `var(--primary)` }} />
      )}
    </button>
  );
}
