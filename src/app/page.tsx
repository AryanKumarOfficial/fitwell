"use client";
import { GoalCard } from "@/components/GoalCard";
import MoodTracker from "@/components/MoodTracker";
import ThemeToggle from "@/components/ThemeToggle";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function Home() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="p-8">
      <div className="fixed top-4 right-4">
        <ThemeToggle />
      </div>
      <h1
        style={{
          color: resolvedTheme === "dark" ? "#ffc107" : "#22c55e"
        }}
      >
        Hello, this text should be green in light mode and amber in dark mode
      </h1>
      <MoodTracker />
      <GoalCard />
    </div>
  );
}
