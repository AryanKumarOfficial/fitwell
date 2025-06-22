import { create } from "zustand";

interface DashboardState {
  goal: string;
  moodIndex: number | null;
  setGoal: (newGoal: string) => void;
  setMood: (idx: number) => void;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  goal: "Run 5 km daily",
  moodIndex: null,
  setGoal: (newGoal) => set({ goal: newGoal }),
  setMood: (idx) => set({ moodIndex: idx }),
}));