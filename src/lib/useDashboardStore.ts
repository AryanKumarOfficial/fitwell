import { create } from "zustand";
import { persist } from "zustand/middleware";

export type DashboardStatistic = {
  id: string;
  name: string;
  value: number;
  goal: number;
  unit: string;
  change?: number; // Percentage change, positive or negative
  category: 'activity' | 'nutrition' | 'sleep' | 'wellness';
  period: 'daily' | 'weekly' | 'monthly';
};

export type UserProfile = {
  name: string;
  joinDate: string;
  streak: number;
  level: number;
  points: number;
  profileImage: string | null;
}

export type DashboardGoal = {
  id: string;
  text: string;
  target: number;
  current: number;
  unit: string;
  dueDate?: string;
}

export type MoodEntry = {
  date: string;
  index: number;
  note?: string;
}

interface DashboardState {
  goal: DashboardGoal;
  moodEntries: MoodEntry[];
  currentMood: number | null;
  userProfile: UserProfile;
  statistics: DashboardStatistic[];
  // Action setters
  setGoal: (newGoal: Partial<DashboardGoal>) => void;
  setMood: (idx: number, note?: string) => void;
  updateStatistic: (id: string, value: number) => void;
  updateUserProfile: (updates: Partial<UserProfile>) => void;
}

export const useDashboardStore = create<DashboardState>()(
  persist(
    (set) => ({
      goal: {
        id: "run-5k",
        text: "Run 5 km daily",
        target: 5,
        current: 3.2,
        unit: "km"
      },
      moodEntries: [],
      currentMood: null,
      userProfile: {
        name: "Alex Morgan",
        joinDate: "March 2023",
        streak: 42,
        level: 8,
        points: 4350,
        profileImage: null
      },
      statistics: [
        {
          id: "steps",
          name: "Daily Steps",
          value: 8921,
          goal: 10000,
          unit: "steps",
          change: 5,
          category: 'activity',
          period: 'daily'
        },
        {
          id: "calories",
          name: "Calories Burned",
          value: 2460,
          goal: 3000,
          unit: "kcal",
          change: 12,
          category: 'activity',
          period: 'daily'
        },
        {
          id: "water",
          name: "Water Intake",
          value: 1.8,
          goal: 2.5,
          unit: "L",
          change: 8,
          category: 'nutrition',
          period: 'daily'
        },
        {
          id: "sleep",
          name: "Sleep Duration",
          value: 7.25,
          goal: 8,
          unit: "hours",
          change: -3,
          category: 'sleep',
          period: 'daily'
        },
        {
          id: "workouts",
          name: "Weekly Workouts",
          value: 4,
          goal: 5,
          unit: "sessions",
          change: 0,
          category: 'activity',
          period: 'weekly'
        },
        {
          id: "meditation",
          name: "Meditation",
          value: 15,
          goal: 20,
          unit: "minutes",
          change: 25,
          category: 'wellness',
          period: 'daily'
        }
      ],
      
      // Actions
      setGoal: (newGoalData) => 
        set((state) => ({
          goal: { ...state.goal, ...newGoalData }
        })),
      
      setMood: (idx, note) => 
        set((state) => {
          const today = new Date().toISOString().split('T')[0];
          const existingEntryIndex = state.moodEntries.findIndex(entry => entry.date === today);
          
          const newEntries = [...state.moodEntries];
          
          if (existingEntryIndex >= 0) {
            // Update existing entry
            newEntries[existingEntryIndex] = {
              ...newEntries[existingEntryIndex],
              index: idx,
              note: note || newEntries[existingEntryIndex].note
            };
          } else {
            // Add new entry
            newEntries.push({
              date: today,
              index: idx,
              note
            });
          }
          
          return {
            moodEntries: newEntries,
            currentMood: idx
          };
        }),
      
      updateStatistic: (id, value) => 
        set((state) => ({
          statistics: state.statistics.map(stat => 
            stat.id === id ? { ...stat, value } : stat
          )
        })),
      
      updateUserProfile: (updates) =>
        set((state) => ({
          userProfile: { ...state.userProfile, ...updates }
        }))
    }),
    {
      name: "fitwell-dashboard"
    }
  )
);