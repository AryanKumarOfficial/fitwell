"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import { getIconComponent } from "@/lib/getIcons"

type StatItem = {
    id: string;
    label: string;
    value: string | number;
    icon: React.ReactNode;
    change?: {
        value: number;
        isPositive: boolean;
    };
};

type UserData = {
    name: string;
    joinDate: string;
    streak: number;
    level: number;
    points: number;
    profileImage: string | null;
};

type BadgeData = {
    id: string;
    name: string;
    icon: string;
    earned: boolean;
    date?: string;
    progress?: number;
    total?: number;
};



export function ProfileCard() {
    const [activeTab, setActiveTab] = useState<'stats' | 'badges'>('stats');

    // Define state for user data, stats, and badges
    const [userData, setUserData] = useState<UserData>({
        name: "Aditya Singh",
        joinDate: "March 2023",
        streak: 42,
        level: 8,
        points: 4350,
        profileImage: "https://img.freepik.com/premium-vector/male-face-avatar-icon-set-flat-design-social-media-profiles_1281173-3806.jpg?semt=ais_hybrid&w=740"
    });

    const [statsData, setStatsData] = useState<StatItem[]>([]);
    const [badgesData, setBadgesData] = useState<BadgeData[]>([]);

    useEffect(() => {
        const savedUserData = localStorage.getItem('user-data');
        const savedStatsData = localStorage.getItem('stats-data');
        const savedBadgesData = localStorage.getItem('badges-data');

        // Set user data if found in localStorage
        if (savedUserData) {
            setUserData(JSON.parse(savedUserData));
        } else {
            // Save default data to localStorage
            localStorage.setItem('user-data', JSON.stringify(userData));
        }

        // Set stats data if found in localStorage, otherwise use defaults
        if (savedStatsData) {
            const parsedStats = JSON.parse(savedStatsData);
            setStatsData(parsedStats.map((stat: any) => ({
                ...stat,
                icon: getIconComponent(stat.icon)
            })));
        } else {
            const defaultStatsData = [
                {
                    id: "calories",
                    label: "Calories Burned",
                    value: "2,460",
                    icon: getIconComponent("fire"),
                    change: {
                        value: 12,
                        isPositive: true
                    }
                },
                {
                    id: "steps",
                    label: "Steps",
                    value: "8,921",
                    icon: getIconComponent("footprints"),
                    change: {
                        value: 5,
                        isPositive: true
                    }
                },
                {
                    id: "workouts",
                    label: "Workouts",
                    value: "12",
                    icon: getIconComponent("award"),
                    change: {
                        value: 2,
                        isPositive: true
                    }
                },
                {
                    id: "sleep",
                    label: "Sleep",
                    value: "7h 15m",
                    icon: getIconComponent("moon"),
                    change: {
                        value: 3,
                        isPositive: false
                    }
                }
            ];

            setStatsData(defaultStatsData);
            localStorage.setItem('stats-data', JSON.stringify([
                {
                    id: "calories",
                    label: "Calories Burned",
                    value: "2,460",
                    icon: "fire",
                    change: {
                        value: 12,
                        isPositive: true
                    }
                },
                {
                    id: "steps",
                    label: "Steps",
                    value: "8,921",
                    icon: "footprints",
                    change: {
                        value: 5,
                        isPositive: true
                    }
                },
                {
                    id: "workouts",
                    label: "Workouts",
                    value: "12",
                    icon: "award",
                    change: {
                        value: 2,
                        isPositive: true
                    }
                },
                {
                    id: "sleep",
                    label: "Sleep",
                    value: "7h 15m",
                    icon: "moon",
                    change: {
                        value: 3,
                        isPositive: false
                    }
                }
            ]));
        }

        // Set badges data if found in localStorage, otherwise use defaults
        if (savedBadgesData) {
            setBadgesData(JSON.parse(savedBadgesData));
        } else {
            const defaultBadgesData = [
                { id: "streak30", name: "30-Day Streak", icon: "🔥", earned: true, date: "May 21, 2023" },
                { id: "workouts50", name: "50 Workouts", icon: "💪", earned: true, date: "April 15, 2023" },
                { id: "steps10k", name: "10K Steps", icon: "👣", earned: true, date: "June 2, 2023" },
                { id: "perfectWeek", name: "Perfect Week", icon: "⭐", earned: true, date: "Last week" },
                { id: "earlyRiser", name: "Early Riser", icon: "🌅", earned: false, progress: 3, total: 5 },
                { id: "nutrition", name: "Nutrition Master", icon: "🥗", earned: false, progress: 8, total: 10 }
            ];

            setBadgesData(defaultBadgesData);
            localStorage.setItem('badges-data', JSON.stringify(defaultBadgesData));
        }

        // Try to fetch from JSON file as an alternative data source
        fetch('/src/data/userStats.json')
            .catch(error => {
                console.error('Error fetching data from JSON file:', error);
            });
    }, []);

    return (
        <div className="w-full mx-auto my-3">
            <div className="p-6 rounded-2xl shadow-lg"
                style={{
                    backgroundColor: "var(--card)",
                    color: "var(--card-foreground)",
                    borderColor: "var(--border)",
                    borderWidth: "1px"
                }}
            >
                <div className="flex items-center mb-6">
                    <div className="relative mr-4">                        <div
                            className="w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border-2 flex items-center justify-center"
                            style={{
                                borderColor: "var(--primary)",
                                background: userData.profileImage ? "transparent" : "var(--primary)"
                            }}
                        >
                            {userData.profileImage ? (
                                <img src={userData.profileImage} alt={userData.name} className="w-full h-full object-cover" />
                            ) : (
                                <span className="text-base sm:text-xl font-bold" style={{ color: "var(--primary-foreground)" }}>
                                    {userData.name.split(' ').map(n => n[0]).join('')}
                                </span>
                            )}
                        </div>

                        <div
                            className="absolute -bottom-1 -right-1 w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center text-[10px] sm:text-xs font-bold"
                            style={{
                                backgroundColor: "var(--primary)",
                                color: "var(--primary-foreground)",
                                border: "2px solid var(--card)"
                            }}
                        >
                            {userData.level}
                        </div>
                    </div>

                    <div className="flex-grow">
                        <h3 className="text-base sm:text-lg font-bold">{userData.name}</h3>
                        <div className="flex items-center text-[10px] sm:text-xs" style={{ color: "var(--muted-foreground)" }}>
                            <span>Member since {userData.joinDate}</span>
                            <span className="mx-1 sm:mx-2">•</span>
                            <div className="flex items-center">
                                <span className="mr-1">🔥</span>
                                <span>{userData.streak} day streak</span>
                            </div>
                        </div>
                    </div>

                    <div
                        className="px-3 py-1 rounded-full text-xs font-medium flex items-center"
                        style={{
                            backgroundColor: "var(--primary)",
                            color: "var(--primary-foreground)"
                        }}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>{userData.points.toLocaleString()} pts</span>
                    </div>
                </div>

                <div className="flex justify-center space-x-2 mb-4">
                    <button
                        onClick={() => setActiveTab('stats')}
                        className={cn(
                            "px-4 py-2 text-sm font-medium rounded-lg transition-colors",
                            activeTab === 'stats'
                                ? "bg-primary text-primary-foreground"
                                : "bg-muted text-muted-foreground hover:bg-muted/80"
                        )}
                        style={{
                            backgroundColor: activeTab === 'stats' ? "var(--primary)" : "var(--muted)",
                            color: activeTab === 'stats' ? "var(--primary-foreground)" : "var(--muted-foreground)"
                        }}
                    >
                        Statistics
                    </button>
                    <button
                        onClick={() => setActiveTab('badges')}
                        className={cn(
                            "px-4 py-2 text-sm font-medium rounded-lg transition-colors",
                            activeTab === 'badges'
                                ? "bg-primary text-primary-foreground"
                                : "bg-muted text-muted-foreground hover:bg-muted/80"
                        )}
                        style={{
                            backgroundColor: activeTab === 'badges' ? "var(--primary)" : "var(--muted)",
                            color: activeTab === 'badges' ? "var(--primary-foreground)" : "var(--muted-foreground)"
                        }}
                    >
                        Achievements
                    </button>
                </div>

                <AnimatePresence mode="wait">
                    {activeTab === 'stats' ? (
                        <motion.div
                            key="stats"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                            className="grid grid-cols-2 gap-3"
                        >
                            {statsData.map((stat) => (
                                <div
                                    key={stat.id}
                                    className="p-3 rounded-lg"
                                    style={{
                                        backgroundColor: "var(--muted)",
                                        border: "1px solid var(--border)"
                                    }}
                                >
                                    <div className="flex justify-between items-center mb-1">
                                        <div className="text-xs" style={{ color: "var(--muted-foreground)" }}>
                                            {stat.label}
                                        </div>
                                        <div
                                            className="w-6 h-6 rounded-full flex items-center justify-center"
                                            style={{
                                                backgroundColor: "var(--primary)",
                                                color: "var(--primary-foreground)"
                                            }}
                                        >
                                            {stat.icon}
                                        </div>
                                    </div>

                                    <div className="flex items-end">
                                        <div className="text-xl font-bold mr-2">{stat.value}</div>
                                        {stat.change && (
                                            <div
                                                className="text-xs flex items-center"
                                                style={{
                                                    color: stat.change.isPositive ? "green" : "red"
                                                }}
                                            >
                                                {stat.change.isPositive ? (
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-0.5" viewBox="0 0 20 20" fill="currentColor">
                                                        <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
                                                    </svg>
                                                ) : (
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-0.5" viewBox="0 0 20 20" fill="currentColor">
                                                        <path fillRule="evenodd" d="M12 13a1 1 0 100 2h5a1 1 0 001-1V9a1 1 0 10-2 0v2.586l-4.293-4.293a1 1 0 00-1.414 0L8 9.586 3.707 5.293a1 1 0 00-1.414 1.414l5 5a1 1 0 001.414 0L11 9.414 14.586 13H12z" clipRule="evenodd" />
                                                    </svg>
                                                )}
                                                <span>{stat.change.value}%</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    ) : (
                        <motion.div
                            key="badges"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                            className="grid grid-cols-3 gap-3"
                        >
                            {badgesData.map((badge) => (
                                <div
                                    key={badge.id}
                                    className="p-3 rounded-lg flex flex-col items-center text-center"
                                    style={{
                                        backgroundColor: "var(--muted)",
                                        border: "1px solid var(--border)",
                                        opacity: badge.earned ? 1 : 0.7
                                    }}
                                >
                                    <div
                                        className="text-2xl mb-2 w-10 h-10 rounded-full flex items-center justify-center"
                                        style={{
                                            backgroundColor: badge.earned ? "var(--primary)" : "var(--muted-foreground)",
                                            color: badge.earned ? "var(--primary-foreground)" : "var(--muted)"
                                        }}
                                    >
                                        {badge.icon}
                                    </div>
                                    <div className="text-xs font-medium mb-1">{badge.name}</div>
                                    {badge.earned ? (
                                        <div className="text-xs" style={{ color: "var(--muted-foreground)" }}>
                                            {badge.date}
                                        </div>
                                    ) : (
                                        <div className="w-full mt-1">
                                            <div className="text-xs mb-1" style={{ color: "var(--muted-foreground)" }}>
                                                {badge.progress}/{badge.total}
                                            </div>
                                            <div className="w-full h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                                <div
                                                    className="h-full rounded-full"
                                                    style={{
                                                        width: `${((badge.progress || 0) / (badge.total || 1)) * 100}%`,
                                                        backgroundColor: "var(--primary)"
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
