"use client";
import { useEffect, useState } from 'react';
import { useTheme } from "next-themes"
import { MdDarkMode, MdLightMode } from "react-icons/md"

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null;

  return (
    <button className='p-2 bg-gray-200 dark:bg-gray-700 text-sm rounded-lg' onClick={() => {
      setTheme(theme === "dark" ? "light" : "dark")
    }}>
      {theme === "dark" ? <MdLightMode size={25} /> : <MdDarkMode size={25} />}
    </button>
  );
}
