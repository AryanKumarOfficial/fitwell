"use client";
import { CoachCard } from "@/components/CoachCard";
import { GoalCard } from "@/components/GoalCard";
import MoodTracker from "@/components/MoodTracker";
import { ProgressGrid } from "@/components/ProgressGrid";
import ThemeToggle from "@/components/ThemeToggle";
import { ThemeCustomizer } from "@/components/ThemeCustomizer";
import { ChecklistPlanner } from "@/components/ChecklistPlanner";
import { WorkoutSchedule } from "@/components/WorkoutSchedule";
import { ProfileCard } from "@/components/ProfileCard";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { motion } from "motion/react";

export default function Home() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="min-h-screen px-4 py-8 md:px-8" style={{ backgroundColor: "var(--background)" }}>
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>
      
      <ThemeCustomizer />
      
      <motion.header 
        className="max-w-4xl mx-auto mb-8 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 
          className="text-3xl md:text-4xl font-bold mb-2 tracking-tight"
          style={{ color: "var(--primary)" }}
        >
          FitWell Dashboard
        </h1>
        <p className="text-lg" style={{ color: "var(--muted-foreground)" }}>
          Track your health progress and achieve your wellness goals
        </p>
      </motion.header>
      
      <main className="max-w-6xl mx-auto">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-12">
          {/* Main content area - 8/12 cols on large screens */}          <motion.div 
            className="lg:col-span-8 space-y-6"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <ProgressGrid />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ChecklistPlanner />
              <WorkoutSchedule />
            </div>
          </motion.div>
          
          {/* Sidebar area - 4/12 cols on large screens */}          <motion.div 
            className="lg:col-span-4 space-y-6"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <ProfileCard />
            <MoodTracker />
            <GoalCard />
            <CoachCard />
          </motion.div>
        </div>
      </main>
    </div>
  );
}
