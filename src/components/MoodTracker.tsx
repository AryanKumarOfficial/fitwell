"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useDashboardStore, MoodEntry } from "@/lib/useDashboardStore";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";

const moods = [
    { emoji: "😁", label: "Great", color: "#4ade80" }, // green-400
    { emoji: "🙂", label: "Good", color: "#a3e635" },  // lime-400
    { emoji: "😐", label: "Okay", color: "#facc15" },  // yellow-400
    { emoji: "😔", label: "Low", color: "#fb923c" },   // orange-400
    { emoji: "😣", label: "Bad", color: "#f87171" }    // red-400
];

export default function MoodTracker() {
    const { moodEntries, currentMood, setMood } = useDashboardStore();
    const [showHistory, setShowHistory] = useState(false);
    const [animateSuccess, setAnimateSuccess] = useState(false);
    const [moodNote, setMoodNote] = useState("");
    const [showNoteInput, setShowNoteInput] = useState(false);
    
    const handleMoodSelect = (index: number) => {
        if (index === currentMood) {
            setShowNoteInput(true);
        } else {
            setMood(index);
            setAnimateSuccess(true);
            setTimeout(() => setAnimateSuccess(false), 2000);
        }
    };

    const handleSaveNote = () => {
        if (currentMood !== null) {
            setMood(currentMood, moodNote);
            setShowNoteInput(false);
            setMoodNote("");
        }
    };

    // Get recent mood entries, most recent first
    const recentEntries = [...moodEntries].sort((a, b) => 
        new Date(b.date).getTime() - new Date(a.date).getTime()
    ).slice(0, 7);

    // Format date for display
    const formatDate = (dateStr: string) => {
        const date = new Date(dateStr);
        const today = new Date();
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);
        
        if (date.toDateString() === today.toDateString()) {
            return "Today";
        } else if (date.toDateString() === yesterday.toDateString()) {
            return "Yesterday";
        } else {
            return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
        }
    };

    return (
        <div className="w-full mx-auto my-2 sm:my-3">
            <div className="p-4 sm:p-6 rounded-xl sm:rounded-2xl shadow-sm sm:shadow-lg" 
                 style={{
                    backgroundColor: "var(--card)", 
                    color: "var(--card-foreground)",
                    borderColor: "var(--border)",
                    borderWidth: "1px"
                 }}>
                <div className="flex justify-between items-center mb-4 sm:mb-6">
                    <h3 className="text-base sm:text-xl font-semibold">How are you feeling today?</h3>
                    {animateSuccess && (
                        <motion.div 
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="text-xs sm:text-sm py-1 px-2 sm:px-3 rounded-full"
                            style={{ backgroundColor: "var(--primary)", color: "var(--primary-foreground)" }}
                        >
                            Mood saved!
                        </motion.div>
                    )}
                </div>
                
                <div className="grid grid-cols-5 gap-1 sm:gap-2 mb-3 sm:mb-4">
                    {moods.map((mood, i) => (
                        <motion.button
                            key={i}
                            whileHover={{ y: -3 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => handleMoodSelect(i)}
                            className={cn(
                                "flex flex-col items-center justify-center py-2 sm:py-3 px-1 sm:px-2 rounded-lg sm:rounded-xl transition-all",
                                "hover:shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2",
                            )}
                            style={{
                                backgroundColor: currentMood === i ? `${mood.color}20` : "transparent",
                                borderColor: currentMood === i ? mood.color : "var(--border)",
                                borderWidth: "2px",
                                boxShadow: currentMood === i ? `0 0 10px ${mood.color}40` : "none",
                                color: "var(--foreground)"
                            }}
                        >
                            <span className="text-2xl sm:text-3xl mb-1">{mood.emoji}</span>
                            <span className="text-[10px] sm:text-xs font-medium mt-1">{mood.label}</span>
                        </motion.button>
                    ))}
                </div>                <AnimatePresence>
                    {showNoteInput && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mb-3 sm:mb-4"
                        >
                            <div className="flex flex-col space-y-2">
                                <Input
                                    value={moodNote}
                                    onChange={(e) => setMoodNote(e.target.value)}
                                    placeholder="Add a note about how you're feeling..."
                                    className="text-xs sm:text-sm py-1 sm:py-2"
                                    style={{
                                        borderColor: "var(--border)",
                                        backgroundColor: "var(--background)",
                                        color: "var(--foreground)"
                                    }}
                                />
                                <div className="flex space-x-2">
                                    <button
                                        onClick={handleSaveNote}
                                        className="px-2 sm:px-3 py-1 text-xs rounded-md"
                                        style={{
                                            backgroundColor: "var(--primary)",
                                            color: "var(--primary-foreground)"
                                        }}
                                    >
                                        Save Note
                                    </button>
                                    <button
                                        onClick={() => setShowNoteInput(false)}
                                        className="px-2 sm:px-3 py-1 text-xs rounded-md"
                                        style={{
                                            backgroundColor: "var(--muted)",
                                            color: "var(--muted-foreground)"
                                        }}
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
                
                <div className="border-t pt-3 sm:pt-4 mt-2" style={{ borderColor: "var(--border)" }}>
                    <button 
                        onClick={() => setShowHistory(!showHistory)}
                        className="text-xs sm:text-sm flex items-center"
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
                    
                    <AnimatePresence>
                        {showHistory && (
                            <motion.div 
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                className="mt-3 space-y-2"
                            >
                                {recentEntries.length > 0 ? (
                                    recentEntries.map((entry, index) => (
                                        <div 
                                            key={entry.date}
                                            className="flex items-center p-2 rounded-lg"
                                            style={{
                                                backgroundColor: `${moods[entry.index].color}10`,
                                                borderLeft: `3px solid ${moods[entry.index].color}`
                                            }}
                                        >
                                            <div className="text-2xl mr-3">{moods[entry.index].emoji}</div>
                                            <div className="flex-grow">
                                                <div className="text-sm font-medium">{formatDate(entry.date)}</div>
                                                {entry.note && (
                                                    <div className="text-xs" style={{ color: "var(--muted-foreground)" }}>
                                                        "{entry.note}"
                                                    </div>
                                                )}
                                            </div>
                                            <div 
                                                className="text-xs px-2 py-0.5 rounded-full"
                                                style={{
                                                    backgroundColor: `${moods[entry.index].color}20`,
                                                    color: moods[entry.index].color
                                                }}
                                            >
                                                {moods[entry.index].label}
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-sm italic" style={{ color: "var(--muted-foreground)" }}>
                                        Your mood history will appear here once you've tracked your mood for several days.
                                    </p>
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}