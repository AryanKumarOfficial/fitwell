"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";

type ChecklistItem = {
    id: string;
    text: string;
    completed: boolean;
    category: "workout" | "nutrition" | "recovery" | "mindfulness";
};

type WeeklyPlanDay = {
    day: string;
    items: ChecklistItem[];
};

type WeeklyPlan = {
    id: string;
    name: string;
    days: WeeklyPlanDay[];
};

const categoryIcons = {
    workout: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
        </svg>
    ),
    nutrition: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
    ),
    recovery: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
        </svg>
    ),
    mindfulness: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
    ),
};

const categoryColors = {
    workout: "#ef4444", // red-500
    nutrition: "#84cc16", // lime-500
    recovery: "#3b82f6", // blue-500
    mindfulness: "#8b5cf6", // violet-500
};

export function ChecklistPlanner() {
    const [items, setItems] = useState<ChecklistItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [viewMode, setViewMode] = useState<'daily' | 'weekly'>('daily');
    const [weeklyPlan, setWeeklyPlan] = useState<WeeklyPlan | null>(null);
    const [selectedDay, setSelectedDay] = useState<string | null>(null);

    // Default data to use if no saved data is found
    const defaultItems: ChecklistItem[] = [
        { id: "1", text: "Complete 30 min HIIT workout", completed: false, category: "workout" },
        { id: "2", text: "Drink 8 glasses of water", completed: true, category: "nutrition" },
        { id: "3", text: "10 min stretching routine", completed: false, category: "recovery" },
        { id: "4", text: "5 min meditation", completed: false, category: "mindfulness" },
        { id: "5", text: "Meal prep for tomorrow", completed: false, category: "nutrition" },
    ];

    const [newItemText, setNewItemText] = useState("");
    const [activeCategory, setActiveCategory] = useState<string | null>(null);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editText, setEditText] = useState("");

    // Load checklist data and weekly plan data from localStorage or JSON file
    useEffect(() => {
        const loadChecklistData = async () => {
            setIsLoading(true);
            try {
                // Try to get daily data from localStorage first
                const savedData = localStorage.getItem('checklist-data');

                if (savedData) {
                    const parsedData = JSON.parse(savedData);
                    setItems(parsedData.items);
                    console.log('Daily data loaded from localStorage:', parsedData.items);
                } else {
                    // If no localStorage data, try to fetch from JSON file
                    try {
                        const response = await fetch('/src/data/checklistData.json');
                        if (response.ok) {
                            const jsonData = await response.json();
                            setItems(jsonData.checklistItems);

                            // Save to localStorage for future use
                            saveToLocalStorage(jsonData.checklistItems);
                            console.log('Daily data loaded from JSON file:', jsonData.checklistItems);
                        } else {
                            // If JSON fetch fails, use default data
                            setItems(defaultItems);
                            saveToLocalStorage(defaultItems);
                            console.log('Using default checklist data');
                        }
                    } catch (error) {
                        console.error('Error fetching checklist data:', error);
                        setItems(defaultItems);
                        saveToLocalStorage(defaultItems);
                        console.log('Using default checklist data after fetch error');
                    }
                }

                // Load weekly plan data
                await loadWeeklyPlanData();
            } catch (error) {
                console.error('Error loading checklist data:', error);
                setItems(defaultItems);
                saveToLocalStorage(defaultItems);
            } finally {
                setIsLoading(false);
            }
        };

        loadChecklistData();

        // Setup midnight reset check
        const checkForReset = () => {
            const lastResetDate = localStorage.getItem('checklist-reset-date');
            const today = new Date().toDateString();

            if (lastResetDate !== today) {
                // Reset completed status at midnight
                const resetItems = items.map(item => ({
                    ...item,
                    completed: false
                }));

                setItems(resetItems);
                saveToLocalStorage(resetItems);
                localStorage.setItem('checklist-reset-date', today);
                console.log('Daily checklist reset completed');
            }
        };

        checkForReset();

        // Check for reset when the component mounts and becomes visible
        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'visible') {
                checkForReset();
            }
        });

        return () => {
            document.removeEventListener('visibilitychange', checkForReset);
        };
        //eslint-disable-next-line
    }, []);

    // Helper function to load weekly plan data
    const loadWeeklyPlanData = async () => {
        try {
            // Try to get weekly plan data from localStorage first
            const savedWeeklyData = localStorage.getItem('weekly-plan-data');

            if (savedWeeklyData) {
                const parsedData = JSON.parse(savedWeeklyData);
                setWeeklyPlan(parsedData.weeklyPlan);
                console.log('Weekly plan loaded from localStorage:', parsedData.weeklyPlan);
            } else {
                // If no localStorage data, try to fetch from JSON file
                try {
                    const response = await fetch('/src/data/weeklyPlanData.json');
                    if (response.ok) {
                        const jsonData = await response.json();
                        const currentWeeklyPlan = jsonData.weeklyPlans[0]; // Get first plan
                        setWeeklyPlan(currentWeeklyPlan);

                        // Save to localStorage for future use
                        saveWeeklyPlanToLocalStorage(currentWeeklyPlan);
                        console.log('Weekly plan loaded from JSON file:', currentWeeklyPlan);
                    } else {
                        console.error('Failed to load weekly plan data from JSON file');
                    }
                } catch (error) {
                    console.error('Error fetching weekly plan data:', error);
                }
            }
        } catch (error) {
            console.error('Error loading weekly plan data:', error);
        }
    };

    // Helper function to save daily data to localStorage
    const saveToLocalStorage = (checklistItems: ChecklistItem[]) => {
        const dataToSave = {
            items: checklistItems,
            lastUpdated: new Date().toISOString()
        };

        localStorage.setItem('checklist-data', JSON.stringify(dataToSave));
    };

    // Helper function to save weekly plan data to localStorage
    const saveWeeklyPlanToLocalStorage = (plan: WeeklyPlan) => {
        const dataToSave = {
            weeklyPlan: plan,
            lastUpdated: new Date().toISOString()
        };

        localStorage.setItem('weekly-plan-data', JSON.stringify(dataToSave));
    };

    // Handle toggles for daily items
    const handleToggleComplete = (id: string) => {
        const updatedItems = items.map((item) =>
            item.id === id ? { ...item, completed: !item.completed } : item
        );
        setItems(updatedItems);
        saveToLocalStorage(updatedItems);
    };

    // Handle toggles for weekly plan items
    const handleToggleWeeklyItem = (dayIndex: number, itemId: string) => {
        if (!weeklyPlan) return;

        const updatedWeeklyPlan = { ...weeklyPlan };
        const day = updatedWeeklyPlan.days[dayIndex];

        day.items = day.items.map(item =>
            item.id === itemId ? { ...item, completed: !item.completed } : item
        );

        setWeeklyPlan(updatedWeeklyPlan);
        saveWeeklyPlanToLocalStorage(updatedWeeklyPlan);
    };

    const handleAddItem = () => {
        if (newItemText.trim() === "") return;

        const newItem: ChecklistItem = {
            id: Date.now().toString(),
            text: newItemText,
            completed: false,
            category: activeCategory as "workout" | "nutrition" | "recovery" | "mindfulness" || "workout",
        };

        // Add to daily or weekly items based on view mode
        if (viewMode === 'daily') {
            const updatedItems = [...items, newItem];
            setItems(updatedItems);
            saveToLocalStorage(updatedItems);
        } else if (viewMode === 'weekly' && selectedDay && weeklyPlan) {
            const dayIndex = weeklyPlan.days.findIndex(d => d.day === selectedDay);
            if (dayIndex !== -1) {
                const updatedWeeklyPlan = { ...weeklyPlan };
                updatedWeeklyPlan.days[dayIndex].items.push(newItem);
                setWeeklyPlan(updatedWeeklyPlan);
                saveWeeklyPlanToLocalStorage(updatedWeeklyPlan);
            }
        }

        setNewItemText("");
    };

    const handleDeleteItem = (id: string) => {
        const updatedItems = items.filter((item) => item.id !== id);
        setItems(updatedItems);
        saveToLocalStorage(updatedItems);
    };

    // Handle delete weekly plan item
    const handleDeleteWeeklyItem = (dayIndex: number, itemId: string) => {
        if (!weeklyPlan) return;

        const updatedWeeklyPlan = { ...weeklyPlan };
        const day = updatedWeeklyPlan.days[dayIndex];

        day.items = day.items.filter(item => item.id !== itemId);

        setWeeklyPlan(updatedWeeklyPlan);
        saveWeeklyPlanToLocalStorage(updatedWeeklyPlan);
    };

    const startEditing = (item: ChecklistItem) => {
        setEditingId(item.id);
        setEditText(item.text);
    };

    const saveEdit = () => {
        if (editingId) {
            if (viewMode === 'daily') {
                const updatedItems = items.map((item) =>
                    item.id === editingId ? { ...item, text: editText } : item
                );
                setItems(updatedItems);
                saveToLocalStorage(updatedItems);
            } else if (viewMode === 'weekly' && selectedDay && weeklyPlan) {
                const dayIndex = weeklyPlan.days.findIndex(d => d.day === selectedDay);
                if (dayIndex !== -1) {
                    const updatedWeeklyPlan = { ...weeklyPlan };
                    updatedWeeklyPlan.days[dayIndex].items = updatedWeeklyPlan.days[dayIndex].items.map(item =>
                        item.id === editingId ? { ...item, text: editText } : item
                    );
                    setWeeklyPlan(updatedWeeklyPlan);
                    saveWeeklyPlanToLocalStorage(updatedWeeklyPlan);
                }
            }
            setEditingId(null);
        }
    };

    const filteredItems = activeCategory
        ? items.filter(item => item.category === activeCategory)
        : items;

    const categories = [
        { id: "workout", label: "Workout" },
        { id: "nutrition", label: "Nutrition" },
        { id: "recovery", label: "Recovery" },
        { id: "mindfulness", label: "Mindfulness" },
    ];

    const completedCount = items.filter(item => item.completed).length;
    const completionPercentage = items.length > 0 ? Math.round((completedCount / items.length) * 100) : 0;

    // For weekly view - calculate the completion percentage for the selected day
    const getWeeklyDayCompletionPercentage = (dayIndex: number) => {
        if (!weeklyPlan) return 0;

        const day = weeklyPlan.days[dayIndex];
        const totalItems = day.items.length;
        const completedItems = day.items.filter(item => item.completed).length;

        return totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;
    };

    // Get current day of the week
    const getCurrentDayOfWeek = () => {
        const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        return days[new Date().getDay()];
    };    return (
        <div className="w-full mx-auto my-2 sm:my-3">
            <div className="p-4 sm:p-6 rounded-xl sm:rounded-2xl shadow-sm sm:shadow-lg"
                style={{
                    backgroundColor: "var(--card)",
                    color: "var(--card-foreground)",
                    borderColor: "var(--border)",
                    borderWidth: "1px"
                }}>                <div className="flex justify-between items-center mb-4 sm:mb-6">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-2">
                        <h2 className="text-base sm:text-xl font-bold mb-1 sm:mb-0">
                            {viewMode === 'daily' ? "Daily Wellness Checklist" : "Weekly Wellness Plan"}
                        </h2>
                        <div className="flex bg-gray-100 dark:bg-gray-800 rounded-md p-0.5">
                            <button
                                onClick={() => setViewMode('daily')}
                                className={`px-2 sm:px-3 py-1 text-xs font-medium rounded ${viewMode === 'daily'
                                    ? 'bg-white dark:bg-gray-700 shadow-sm'
                                    : 'text-gray-500 dark:text-gray-400'
                                    }`}
                            >
                                Daily
                            </button>
                            <button
                                onClick={() => {
                                    setViewMode('weekly');
                                    if (!selectedDay && weeklyPlan) {
                                        // Auto-select current day when switching to weekly view
                                        const currentDay = getCurrentDayOfWeek();
                                        const dayExists = weeklyPlan.days.some(d => d.day === currentDay);
                                        setSelectedDay(dayExists ? currentDay : weeklyPlan.days[0].day);
                                    }
                                }}
                                className={`px-2 sm:px-3 py-1 text-xs font-medium rounded ${viewMode === 'weekly'
                                    ? 'bg-white dark:bg-gray-700 shadow-sm'
                                    : 'text-gray-500 dark:text-gray-400'
                                    }`}
                            >
                                Weekly
                            </button>
                        </div>
                    </div>

                    {viewMode === 'daily' && (
                        <div
                            className="text-sm font-medium px-3 py-1 rounded-full"
                            style={{
                                backgroundColor: completionPercentage >= 70
                                    ? "rgba(132, 204, 22, 0.2)"
                                    : completionPercentage >= 30
                                        ? "rgba(234, 179, 8, 0.2)"
                                        : "rgba(239, 68, 68, 0.2)",
                                color: completionPercentage >= 70
                                    ? "#65a30d"
                                    : completionPercentage >= 30
                                        ? "#d97706"
                                        : "#dc2626"
                            }}
                        >
                            {isLoading ? "Loading..." : `${completionPercentage}% Complete`}
                        </div>
                    )}
                </div>

                {viewMode === 'daily' && (
                    <div className="mb-6">
                        <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${completionPercentage}%` }}
                                transition={{ duration: 0.5 }}
                                className="h-full rounded-full"
                                style={{
                                    backgroundColor: completionPercentage >= 70
                                        ? "#84cc16"
                                        : completionPercentage >= 30
                                            ? "#eab308"
                                            : "#ef4444"
                                }}
                            />
                        </div>
                    </div>
                )}

                {viewMode === 'weekly' && weeklyPlan && (                    <div className="mb-4 sm:mb-6">
                        <div className="flex space-x-1 sm:space-x-2 overflow-x-auto pb-1 sm:pb-2">
                            {weeklyPlan.days.map((day, index) => (
                                <button
                                    key={day.day}
                                    onClick={() => setSelectedDay(day.day)}
                                    className={`px-2 sm:px-3 py-1 sm:py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap transition-colors
                                        ${selectedDay === day.day
                                            ? 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-100'
                                            : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                                        }
                                    `}
                                >
                                    <div className="flex flex-col items-center">
                                        <span>{day.day}</span>
                                        <span className="text-[10px] sm:text-xs mt-0.5 sm:mt-1 font-normal">
                                            {getWeeklyDayCompletionPercentage(index)}%
                                        </span>
                                    </div>
                                </button>
                            ))}
                        </div>

                        {selectedDay && (
                            <div className="text-sm text-gray-500 dark:text-gray-400">
                                <p>Selected plan: {weeklyPlan.name}</p>
                            </div>
                        )}
                    </div>
                )}                {viewMode === 'daily' && (
                    <div className="flex space-x-1 sm:space-x-2 mb-4 sm:mb-6 overflow-x-auto pb-1 sm:pb-2">
                        <button
                            onClick={() => setActiveCategory(null)}
                            className={cn(
                                "px-2 sm:px-3 py-1 sm:py-1.5 text-xs sm:text-sm font-medium rounded-full whitespace-nowrap transition-colors",
                                "border border-transparent",
                                !activeCategory
                                    ? "bg-gray-200 dark:bg-gray-700"
                                    : "hover:bg-gray-100 dark:hover:bg-gray-800"
                            )}
                        >
                            All
                        </button>
                        {categories.map((category) => (
                            <button
                                key={category.id}
                                onClick={() => setActiveCategory(
                                    activeCategory === category.id ? null : category.id
                                )}
                                className={cn(
                                    "px-2 sm:px-3 py-1 sm:py-1.5 text-xs sm:text-sm font-medium rounded-full whitespace-nowrap transition-colors flex items-center space-x-0.5 sm:space-x-1",
                                    "border border-transparent",
                                    activeCategory === category.id
                                        ? "bg-opacity-20 border-opacity-50"
                                        : "hover:bg-gray-100 dark:hover:bg-gray-800"
                                )}
                                style={{
                                    backgroundColor: activeCategory === category.id
                                        ? `${categoryColors[category.id as keyof typeof categoryColors]}20`
                                        : "transparent",
                                    borderColor: activeCategory === category.id
                                        ? categoryColors[category.id as keyof typeof categoryColors]
                                        : "transparent",
                                    color: activeCategory === category.id
                                        ? categoryColors[category.id as keyof typeof categoryColors]
                                        : "var(--foreground)"
                                }}
                            >
                                <span className="flex-shrink-0">
                                    {categoryIcons[category.id as keyof typeof categoryIcons]}
                                </span>
                                <span>{category.label}</span>
                            </button>
                        ))}
                    </div>
                )
                }

                <div className="space-y-2 mb-6">
                    {isLoading ? (
                        <div className="flex justify-center items-center py-8">
                            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2" style={{ borderColor: "var(--primary)" }}></div>
                        </div>
                    ) : viewMode === 'daily' ? (
                        <AnimatePresence>
                            {filteredItems.map((item) => (
                                <motion.div
                                    key={item.id}
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    exit={{ opacity: 0, height: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="flex items-start p-3 rounded-lg"
                                    style={{
                                        backgroundColor: `${categoryColors[item.category]}10`,
                                        borderLeft: `3px solid ${categoryColors[item.category]}`
                                    }}
                                >
                                    <div className="flex-shrink-0 pt-0.5">
                                        <button
                                            onClick={() => handleToggleComplete(item.id)}
                                            className={cn(
                                                "w-5 h-5 rounded-full border flex items-center justify-center transition-colors",
                                                item.completed ? "bg-opacity-100" : "bg-transparent"
                                            )}
                                            style={{
                                                borderColor: categoryColors[item.category],
                                                backgroundColor: item.completed ? categoryColors[item.category] : "transparent"
                                            }}
                                        >
                                            {item.completed && (
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    className="h-3 w-3 text-white"
                                                    viewBox="0 0 20 20"
                                                    fill="currentColor"
                                                >
                                                    <path
                                                        fillRule="evenodd"
                                                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                                        clipRule="evenodd"
                                                    />
                                                </svg>
                                            )}
                                        </button>
                                    </div>

                                    <div className="ml-3 flex-grow">
                                        {editingId === item.id ? (
                                            <div className="flex w-full">
                                                <input
                                                    type="text"
                                                    value={editText}
                                                    onChange={(e) => setEditText(e.target.value)}
                                                    onKeyDown={(e) => {
                                                        if (e.key === "Enter") saveEdit();
                                                        if (e.key === "Escape") setEditingId(null);
                                                    }}
                                                    onBlur={saveEdit}
                                                    autoFocus
                                                    className="w-full bg-transparent border-b border-dashed outline-none text-sm py-0.5"
                                                    style={{ borderColor: categoryColors[item.category] }}
                                                />
                                            </div>
                                        ) : (
                                            <p
                                                className={cn(
                                                    "text-sm transition-colors",
                                                    item.completed && "line-through opacity-60"
                                                )}
                                                onClick={() => startEditing(item)}
                                            >
                                                {item.text}
                                            </p>
                                        )}
                                    </div>

                                    <button
                                        onClick={() => handleDeleteItem(item.id)}
                                        className="ml-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            className="h-4 w-4"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M6 18L18 6M6 6l12 12"
                                            />
                                        </svg>
                                    </button>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    ) : weeklyPlan && selectedDay ? (
                        <AnimatePresence>
                            {weeklyPlan.days
                                .find(day => day.day === selectedDay)?.items
                                .filter(item => !activeCategory || item.category === activeCategory)
                                .map((item) => {
                                    const dayIndex = weeklyPlan.days.findIndex(d => d.day === selectedDay);

                                    return (
                                        <motion.div
                                            key={item.id}
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: "auto" }}
                                            exit={{ opacity: 0, height: 0 }}
                                            transition={{ duration: 0.2 }}
                                            className="flex items-start p-3 rounded-lg"
                                            style={{
                                                backgroundColor: `${categoryColors[item.category]}10`,
                                                borderLeft: `3px solid ${categoryColors[item.category]}`
                                            }}
                                        >
                                            <div className="flex-shrink-0 pt-0.5">
                                                <button
                                                    onClick={() => handleToggleWeeklyItem(dayIndex, item.id)}
                                                    className={cn(
                                                        "w-5 h-5 rounded-full border flex items-center justify-center transition-colors",
                                                        item.completed ? "bg-opacity-100" : "bg-transparent"
                                                    )}
                                                    style={{
                                                        borderColor: categoryColors[item.category],
                                                        backgroundColor: item.completed ? categoryColors[item.category] : "transparent"
                                                    }}
                                                >
                                                    {item.completed && (
                                                        <svg
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            className="h-3 w-3 text-white"
                                                            viewBox="0 0 20 20"
                                                            fill="currentColor"
                                                        >
                                                            <path
                                                                fillRule="evenodd"
                                                                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                                                clipRule="evenodd"
                                                            />
                                                        </svg>
                                                    )}
                                                </button>
                                            </div>

                                            <div className="ml-3 flex-grow">
                                                {editingId === item.id ? (
                                                    <div className="flex w-full">
                                                        <input
                                                            type="text"
                                                            value={editText}
                                                            onChange={(e) => setEditText(e.target.value)}
                                                            onKeyDown={(e) => {
                                                                if (e.key === "Enter") saveEdit();
                                                                if (e.key === "Escape") setEditingId(null);
                                                            }}
                                                            onBlur={saveEdit}
                                                            autoFocus
                                                            className="w-full bg-transparent border-b border-dashed outline-none text-sm py-0.5"
                                                            style={{ borderColor: categoryColors[item.category] }}
                                                        />
                                                    </div>
                                                ) : (
                                                    <p
                                                        className={cn(
                                                            "text-sm transition-colors",
                                                            item.completed && "line-through opacity-60"
                                                        )}
                                                        onClick={() => startEditing(item)}
                                                    >
                                                        {item.text}
                                                    </p>
                                                )}
                                            </div>

                                            <button
                                                onClick={() => handleDeleteWeeklyItem(dayIndex, item.id)}
                                                className="ml-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
                                            >
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    className="h-4 w-4"
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    stroke="currentColor"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M6 18L18 6M6 6l12 12"
                                                    />
                                                </svg>
                                            </button>
                                        </motion.div>
                                    );
                                })}
                        </AnimatePresence>
                    ) : null}
                </div>

                <div className="flex items-center space-x-2">
                    <div className="flex-grow relative">
                        <input
                            type="text"
                            value={newItemText}
                            onChange={(e) => setNewItemText(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && handleAddItem()}
                            placeholder={viewMode === 'daily'
                                ? "Add a new daily task..."
                                : `Add a new task for ${selectedDay || 'the week'}...`
                            }
                            className="w-full px-4 py-2 rounded-lg border outline-none text-sm"
                            style={{
                                borderColor: "var(--border)",
                                backgroundColor: "var(--background)",
                                color: "var(--foreground)"
                            }}
                        />

                        <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center space-x-1">
                            {categories.map((category) => (
                                <button
                                    key={category.id}
                                    onClick={() => setActiveCategory(category.id)}
                                    className={cn(
                                        "w-6 h-6 rounded-full flex items-center justify-center transition-colors",
                                        activeCategory === category.id
                                            ? "opacity-100 ring-2 ring-offset-2"
                                            : "opacity-70 hover:opacity-100"
                                    )}
                                    style={{
                                        backgroundColor: categoryColors[category.id as keyof typeof categoryColors],
                                        color: "white"
                                    }}
                                    title={`Set category to ${category.label}`}
                                >
                                    {categoryIcons[category.id as keyof typeof categoryIcons]}
                                </button>
                            ))}
                        </div>
                    </div>

                    <button
                        onClick={handleAddItem}
                        className="flex-shrink-0 px-4 py-2 rounded-lg text-sm font-medium"
                        style={{
                            backgroundColor: "var(--primary)",
                            color: "var(--primary-foreground)"
                        }}
                    >
                        Add
                    </button>
                </div>

                <div className="mt-4 text-xs" style={{ color: "var(--muted-foreground)" }}>
                    <p>
                        {viewMode === 'daily'
                            ? "Tip: Click on any task to edit it. Your progress is automatically saved and all tasks reset at midnight."
                            : "Tip: Switch between days to see your weekly plan. All changes are saved automatically."
                        }
                    </p>
                </div>
            </div>
        </div>
    );
}
