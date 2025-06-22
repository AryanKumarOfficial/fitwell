"use client";
import { Input } from "@/components/ui/input";
import { useDashboardStore } from "@/lib/store/useDashboardStore";

export function GoalCard() {
  const { goal, setGoal } = useDashboardStore();
  return (
    <div className="p-4 bg-white dark:bg-zinc-900 rounded-2xl shadow-md">
      <h3 className="text-lg font-semibold mb-2">My Goal</h3>
      <Input
        value={goal}
        onChange={(e) => setGoal(e.target.value)}
        className="text-md"
      />
    </div>
  );
}