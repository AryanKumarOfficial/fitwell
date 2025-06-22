"use client";
import { motion } from "framer-motion";

const progressData = [
  { title: "Water Intake", value: 70 },
  { title: "Sleep", value: 50 },
  { title: "Workout", value: 90 },
];

export function ProgressGrid() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {progressData.map((item, i) => (
        <div key={i} className="p-4 bg-white dark:bg-zinc-900 rounded-2xl">
          <h4 className="mb-2 font-semibold">{item.title}</h4>
          <div className="w-full h-4 bg-zinc-300 dark:bg-zinc-700 rounded-full">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: ${item.value}% }}
              transition={{ duration: 1 }}
              className="h-full bg-blue-500 rounded-full"
            />
          </div>
          <p className="mt-1 text-sm text-right text-zinc-500 dark:text-zinc-400">
            {item.value}%
          </p>
        </div>
      ))}
    </div>
  );
}