"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";

type Workout = {
  id: string;
  title: string;
  day: string;
  time: string;
  duration: string;
  type: "cardio" | "strength" | "flexibility" | "recovery";
  difficulty: "beginner" | "intermediate" | "advanced";
  completed: boolean;
};

const typeIcons = {
  cardio: (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  strength: (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
    </svg>
  ),
  flexibility: (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
    </svg>
  ),
  recovery: (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.618 5.984A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016zM12 9v2m0 4h.01" />
    </svg>
  ),
};

const typeColors = {
  cardio: "#ef4444", // red-500
  strength: "#3b82f6", // blue-500
  flexibility: "#8b5cf6", // violet-500
  recovery: "#10b981", // emerald-500
};

const difficultyBadges = {
  beginner: { bg: "#dcfce7", text: "#166534" }, // green-100, green-800
  intermediate: { bg: "#fef3c7", text: "#92400e" }, // amber-100, amber-800
  advanced: { bg: "#fee2e2", text: "#991b1b" }, // red-100, red-800
};

const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export function WorkoutSchedule() {
  const [workouts, setWorkouts] = useState<Workout[]>([
    {
      id: "1",
      title: "Morning Run",
      day: "Monday",
      time: "07:00",
      duration: "30 min",
      type: "cardio",
      difficulty: "intermediate",
      completed: true
    },
    {
      id: "2",
      title: "Upper Body Strength",
      day: "Tuesday",
      time: "18:30",
      duration: "45 min",
      type: "strength",
      difficulty: "advanced",
      completed: false
    },
    {
      id: "3",
      title: "Yoga Flow",
      day: "Wednesday",
      time: "19:00",
      duration: "60 min",
      type: "flexibility",
      difficulty: "beginner",
      completed: false
    },
    {
      id: "4",
      title: "Active Recovery",
      day: "Thursday",
      time: "17:30",
      duration: "30 min",
      type: "recovery",
      difficulty: "beginner",
      completed: false
    },
    {
      id: "5",
      title: "HIIT Workout",
      day: "Friday",
      time: "18:00",
      duration: "25 min",
      type: "cardio",
      difficulty: "advanced",
      completed: false
    },
    {
      id: "6",
      title: "Lower Body Strength",
      day: "Saturday",
      time: "09:30",
      duration: "45 min",
      type: "strength",
      difficulty: "intermediate",
      completed: false
    },
  ]);

  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  const [expandedWorkout, setExpandedWorkout] = useState<string | null>(null);

  const handleToggleComplete = (id: string) => {
    setWorkouts(
      workouts.map((workout) =>
        workout.id === id ? { ...workout, completed: !workout.completed } : workout
      )
    );
  };

  const toggleExpandWorkout = (id: string) => {
    setExpandedWorkout(expandedWorkout === id ? null : id);
  };

  // Filter workouts by selected day
  const filteredWorkouts = selectedDay
    ? workouts.filter(workout => workout.day === selectedDay)
    : workouts;

  // Calculate completion percentage
  const completedCount = workouts.filter(workout => workout.completed).length;
  const completionPercentage = Math.round((completedCount / workouts.length) * 100) || 0;  // Get today's day name
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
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
          <h2 className="text-base sm:text-xl font-bold">Weekly Workout Plan</h2>
          <div
            className="text-xs sm:text-sm font-medium px-2 sm:px-3 py-0.5 sm:py-1 rounded-full"
            style={{
              backgroundColor: "var(--primary)",
              color: "var(--primary-foreground)"
            }}
          >
            {completionPercentage}% Completed
          </div>
        </div>
        <div className="mb-4 sm:mb-6">
          <div className="w-full h-1.5 sm:h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${completionPercentage}%` }}
              transition={{ duration: 0.5 }}
              className="h-full rounded-full"
              style={{ backgroundColor: "var(--primary)" }}
            />
          </div>
        </div>

        <div className="flex space-x-1 sm:space-x-2 mb-4 sm:mb-6 overflow-x-auto pb-1 sm:pb-2">
          <button
            onClick={() => setSelectedDay(null)}
            className={cn(
              "px-2 sm:px-3 py-1 sm:py-1.5 text-xs sm:text-sm font-medium rounded-full whitespace-nowrap transition-colors",
              "border border-transparent",
              !selectedDay
                ? "bg-gray-200 dark:bg-gray-700"
                : "hover:bg-gray-100 dark:hover:bg-gray-800"
            )}
          >
            All
          </button>
          {daysOfWeek.map((day) => (
            <button
              key={day}
              onClick={() => setSelectedDay(
                selectedDay === day ? null : day
              )}
              className={cn(
                "px-2 sm:px-3 py-1 sm:py-1.5 text-xs sm:text-sm font-medium rounded-full whitespace-nowrap transition-colors flex items-center space-x-0.5 sm:space-x-1",
                "border border-transparent",
                selectedDay === day
                  ? "bg-opacity-20 border-opacity-50"
                  : "hover:bg-gray-100 dark:hover:bg-gray-800",
                day === today && "ring-1 ring-primary"
              )}
              style={{
                backgroundColor: selectedDay === day
                  ? `var(--primary-opacity-light)`
                  : "transparent",
                borderColor: selectedDay === day
                  ? "var(--primary)"
                  : "transparent",
                color: selectedDay === day
                  ? "var(--primary)"
                  : "var(--foreground)"
              }}
            >
              <span>{day.slice(0, 3)}</span>
              {day === today && (
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary ml-1" />
              )}          </button>
          ))}        </div>

        <div className="overflow-y-auto pr-1 max-h-[25rem] scroll-smooth"
          style={{
            scrollbarGutter: "stable",
            scrollbarWidth: "thin",
            scrollbarColor: "var(--primary-opacity-light) var(--card)"
          }}>
          <div className="space-y-3">
            <AnimatePresence>
              {filteredWorkouts.map((workout) => (
                <motion.div
                  key={workout.id}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-lg overflow-hidden border"
                  style={{ borderColor: "var(--border)" }}
                >
                  <div
                    className="p-4 flex items-center justify-between cursor-pointer"
                    onClick={() => toggleExpandWorkout(workout.id)}
                    style={{
                      backgroundColor: expandedWorkout === workout.id
                        ? `${typeColors[workout.type]}10`
                        : "transparent",
                      borderLeft: `3px solid ${typeColors[workout.type]}`
                    }}
                  >
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleToggleComplete(workout.id);
                        }}
                        className={cn(
                          "w-5 h-5 rounded-full border flex items-center justify-center transition-colors flex-shrink-0",
                          workout.completed ? "bg-opacity-100" : "bg-transparent"
                        )}
                        style={{
                          borderColor: typeColors[workout.type],
                          backgroundColor: workout.completed ? typeColors[workout.type] : "transparent"
                        }}
                      >
                        {workout.completed && (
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

                      <div>
                        <div className="font-medium">
                          {workout.title}
                        </div>
                        <div className="text-xs flex items-center mt-1" style={{ color: "var(--muted-foreground)" }}>
                          <span className="mr-2">{workout.day}</span>
                          <span>•</span>
                          <span className="mx-2">{workout.time}</span>
                          <span>•</span>
                          <span className="ml-2">{workout.duration}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <div
                        className="text-xs px-2 py-0.5 rounded-full"
                        style={{
                          backgroundColor: difficultyBadges[workout.difficulty].bg,
                          color: difficultyBadges[workout.difficulty].text
                        }}
                      >
                        {workout.difficulty}
                      </div>

                      <div
                        className="w-6 h-6 rounded-full flex items-center justify-center"
                        style={{
                          backgroundColor: `${typeColors[workout.type]}20`,
                          color: typeColors[workout.type]
                        }}
                      >
                        {typeIcons[workout.type]}
                      </div>

                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className={`h-4 w-4 transition-transform ${expandedWorkout === workout.id ? "rotate-180" : ""}`}
                        style={{ color: "var(--muted-foreground)" }}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>

                  {expandedWorkout === workout.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="p-4 border-t text-sm"
                      style={{ borderColor: "var(--border)" }}
                    >
                      <div className="flex justify-between">
                        <div>
                          <div className="font-medium mb-2">Workout Details</div>
                          <ul className="space-y-1 list-disc list-inside" style={{ color: "var(--muted-foreground)" }}>
                            <li>Focus on proper form throughout</li>
                            <li>Stay hydrated during exercise</li>
                            <li>Include proper warm-up and cool-down</li>
                          </ul>
                        </div>

                        <div className="flex flex-col items-end justify-between">
                          <div className="flex space-x-2">
                            <button
                              className="text-xs px-3 py-1 rounded-md"
                              style={{
                                backgroundColor: "var(--primary)",
                                color: "var(--primary-foreground)"
                              }}
                            >
                              Start
                            </button>
                            <button
                              className="text-xs px-3 py-1 rounded-md"
                              style={{
                                backgroundColor: "var(--muted)",
                                color: "var(--muted-foreground)"
                              }}
                            >
                              Reschedule
                            </button>
                          </div>

                          <div
                            className="text-xs mt-4 flex items-center"
                            style={{ color: "var(--muted-foreground)" }}
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="h-3 w-3 mr-1"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M13 10V3L4 14h7v7l9-11h-7z"
                              />
                            </svg>
                            <span>Est. calories: 300-400</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="mt-4 text-xs" style={{ color: "var(--muted-foreground)" }}>
            <p>Tip: Click on a workout to see details. Mark completed workouts to track your progress.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
