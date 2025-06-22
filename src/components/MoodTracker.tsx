"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { useDashboardStore } from "@/lib/useDashboardStore";
import { cn } from "@/lib/utils";

const moods = [
    { emoji: "😁", label: "Great", color: "#4ade80" }, // green-400
    { emoji: "🙂", label: "Good", color: "#a3e635" },  // lime-400
    { emoji: "😐", label: "Okay", color: "#facc15" },  // yellow-400
    { emoji: "😔", label: "Low", color: "#fb923c" },   // orange-400
    { emoji: "😣", label: "Bad", color: "#f87171" }    // red-400
];

export default function MoodTracker() {
    const { moodIndex, setMood } = useDashboardStore();
    const [showHistory, setShowHistory] = useState(false);
    const [animateSuccess, setAnimateSuccess] = useState(false);
    
    const handleMoodSelect = (index: number) => {
        setMood(index);
        setAnimateSuccess(true);
        setTimeout(() => setAnimateSuccess(false), 2000);
    };

    return (
        <div className="max-w-md w-full mx-auto my-6">
            <div className="p-6 rounded-2xl shadow-lg" 
                 style={{
                    backgroundColor: "var(--card)", 
                    color: "var(--card-foreground)",
                    borderColor: "var(--border)",
                    borderWidth: "1px"
                 }}>
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-semibold">How are you feeling today?</h3>
                    {animateSuccess && (
                        <motion.div 
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="text-sm py-1 px-3 rounded-full"
                            style={{ backgroundColor: "var(--primary)", color: "var(--primary-foreground)" }}
                        >
                            Mood saved!
                        </motion.div>
                    )}
                </div>
                
                <div className="grid grid-cols-5 gap-2 mb-6">
                    {moods.map((mood, i) => (
                        <motion.button
                            key={i}
                            whileHover={{ y: -5 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => handleMoodSelect(i)}
                            className={cn(
                                "flex flex-col items-center justify-center py-3 px-2 rounded-xl transition-all",
                                "hover:shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2",
                            )}
                            style={{
                                backgroundColor: moodIndex === i ? `${mood.color}20` : "transparent",
                                borderColor: moodIndex === i ? mood.color : "var(--border)",
                                borderWidth: "2px",
                                boxShadow: moodIndex === i ? `0 0 10px ${mood.color}40` : "none",
                                color: "var(--foreground)"
                            }}
                        >
                            <span className="text-3xl mb-1">{mood.emoji}</span>
                            <span className="text-xs font-medium mt-1">{mood.label}</span>
                        </motion.button>
                    ))}
                </div>
                
                <div className="border-t pt-4 mt-2" style={{ borderColor: "var(--border)" }}>
                    <button 
                        onClick={() => setShowHistory(!showHistory)}
                        className="text-sm flex items-center"
                        style={{ color: "var(--primary)" }}
                    >
                        <span>{showHistory ? "Hide mood history" : "Show mood history"}</span>
                        <svg 
                            xmlns="http://www.w3.org/2000/svg" 
                            className={`h-4 w-4 ml-1 transition-transform ${showHistory ? "rotate-180" : ""}`}
                            fill="none" 
                            viewBox="0 0 24 24" 
                            stroke="currentColor"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </button>
                    
                    {showHistory && (
                        <motion.div 
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            className="mt-3"
                        >
                            <p className="text-sm italic" style={{ color: "var(--muted-foreground)" }}>
                                Your mood history will appear here once you've tracked your mood for several days.
                            </p>
                        </motion.div>
                    )}
                </div>
            </div>
        </div>
    );
}