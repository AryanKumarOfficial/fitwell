"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { useDashboardStore, DashboardStatistic } from "@/lib/useDashboardStore";

// Icon mapping for different categories
const categoryIcons = {
  'activity': (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  ),
  'nutrition': (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
    </svg>
  ),
  'sleep': (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
    </svg>
  ),
  'wellness': (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  )
};

// Color mapping for different categories
const categoryColors = {
  'activity': "#ef4444", // red-500
  'nutrition': "#84cc16", // lime-500
  'sleep': "#8b5cf6", // violet-500
  'wellness': "#3b82f6" // blue-500
};

export function ProgressGrid() {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const { statistics, updateStatistic } = useDashboardStore();
  
  // Function to calculate progress percentage
  const getProgressPercentage = (stat: DashboardStatistic) => {
    return Math.min(100, Math.round((stat.value / stat.goal) * 100));
  };
  
  // Group statistics by period
  const dailyStats = statistics.filter(stat => stat.period === 'daily');
  const weeklyStats = statistics.filter(stat => stat.period === 'weekly');
    return (
    <div className="w-full mx-auto my-2 sm:my-3">
      <div className="mb-3 sm:mb-4">
        <h2 className="text-lg sm:text-xl font-bold mb-1" style={{ color: "var(--foreground)" }}>
          Wellness Progress
        </h2>
        <p className="text-xs sm:text-sm" style={{ color: "var(--muted-foreground)" }}>
          Track your wellness metrics and stay on target
        </p>
      </div>

      <div className="mb-4 sm:mb-5">
        <h3 className="text-base sm:text-lg font-semibold mb-2 sm:mb-3">Daily Metrics</h3>
        <div className="grid gap-2 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {dailyStats.map((stat) => (
            <motion.div 
              key={stat.id} 
              whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }}
              onHoverStart={() => setHoveredItem(stat.id)}
              onHoverEnd={() => setHoveredItem(null)}
              className="p-3 sm:p-5 rounded-xl sm:rounded-2xl relative overflow-hidden"
              style={{
                backgroundColor: "var(--card)",
                color: "var(--card-foreground)",
                borderColor: "var(--border)",
                borderWidth: "1px"
              }}
            >
              <div 
                className="absolute top-0 right-0 w-20 h-20 -mr-5 -mt-5 opacity-5 rounded-full"
                style={{ backgroundColor: categoryColors[stat.category] }}
              />
              
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center">
                  <div 
                    className="p-2 rounded-lg mr-3"
                    style={{ 
                      backgroundColor: `${categoryColors[stat.category]}20`,
                      color: categoryColors[stat.category]
                    }}
                  >
                    {categoryIcons[stat.category]}
                  </div>
                  <h4 className="font-semibold">{stat.name}</h4>
                </div>
                <div 
                  className="text-sm font-medium rounded-full px-2 py-1 flex items-center"
                  style={{ 
                    backgroundColor: `${categoryColors[stat.category]}20`,
                    color: categoryColors[stat.category]
                  }}
                >
                  {getProgressPercentage(stat)}%
                  {stat.change !== undefined && (
                    <span className="ml-1 flex items-center" style={{ color: stat.change >= 0 ? "#10b981" : "#ef4444" }}>
                      {stat.change >= 0 ? (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
                        </svg>
                      ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M12 13a1 1 0 100 2h5a1 1 0 001-1V9a1 1 0 10-2 0v2.586l-4.293-4.293a1 1 0 00-1.414 0L8 9.586 3.707 5.293a1 1 0 00-1.414 1.414l5 5a1 1 0 001.414 0L11 9.414 14.586 13H12z" clipRule="evenodd" />
                        </svg>
                      )}
                    </span>
                  )}
                </div>
              </div>
              
              <div className="mb-3">
                <div className="w-full h-2 rounded-full overflow-hidden" style={{ backgroundColor: "var(--muted)" }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${getProgressPercentage(stat)}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: categoryColors[stat.category] }}
                  />
                </div>
              </div>
              
              <div className="flex justify-between text-sm">
                <div style={{ color: "var(--muted-foreground)" }}>
                  {stat.value} of {stat.goal} {stat.unit}
                </div>
                {stat.period === 'daily' && (
                  <div className="font-medium cursor-pointer hover:underline" onClick={() => updateStatistic(stat.id, stat.value + 1)}>
                    + Add
                  </div>
                )}
              </div>
              
              {hoveredItem === stat.id && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="absolute bottom-0 left-0 right-0 p-3 text-xs"
                  style={{ 
                    backgroundColor: "var(--primary)",
                    color: "var(--primary-foreground)"
                  }}
                >
                  {getProgressPercentage(stat) < 50 ? 'Keep going! 💪' : getProgressPercentage(stat) < 80 ? 'Good progress! 👍' : 'Excellent work! 🎉'}
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
        {weeklyStats.length > 0 && (
        <div className="mb-4 sm:mb-5">
          <h3 className="text-base sm:text-lg font-semibold mb-2 sm:mb-3">Weekly Goals</h3>
          <div className="grid gap-2 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {weeklyStats.map((stat) => (
              <motion.div 
                key={stat.id} 
                whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }}
                onHoverStart={() => setHoveredItem(stat.id)}
                onHoverEnd={() => setHoveredItem(null)}
                className="p-3 sm:p-5 rounded-xl sm:rounded-2xl relative overflow-hidden"
                style={{
                  backgroundColor: "var(--card)",
                  color: "var(--card-foreground)",
                  borderColor: "var(--border)",
                  borderWidth: "1px"
                }}
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center">
                    <div 
                      className="p-2 rounded-lg mr-3"
                      style={{ 
                        backgroundColor: `${categoryColors[stat.category]}20`,
                        color: categoryColors[stat.category]
                      }}
                    >
                      {categoryIcons[stat.category]}
                    </div>
                    <h4 className="font-semibold">{stat.name}</h4>
                  </div>
                  <div 
                    className="text-sm font-medium rounded-full px-2 py-1"
                    style={{ 
                      backgroundColor: `${categoryColors[stat.category]}20`,
                      color: categoryColors[stat.category]
                    }}
                  >
                    {getProgressPercentage(stat)}%
                  </div>
                </div>
                
                <div className="mb-3">
                  <div className="w-full h-2 rounded-full overflow-hidden" style={{ backgroundColor: "var(--muted)" }}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${getProgressPercentage(stat)}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: categoryColors[stat.category] }}
                    />
                  </div>
                </div>
                
                <div className="flex justify-between text-sm">
                  <div style={{ color: "var(--muted-foreground)" }}>
                    {stat.value} of {stat.goal} {stat.unit}
                  </div>
                  <div className="font-medium cursor-pointer hover:underline" onClick={() => updateStatistic(stat.id, stat.value + 1)}>
                    + Update
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
      
      <div className="mt-4 p-4 rounded-lg text-sm" style={{ backgroundColor: "var(--muted)", color: "var(--muted-foreground)" }}>
        <div className="flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>Click "+ Add" to update your progress. Hover over each card for personalized feedback.</span>
        </div>
      </div>
    </div>
  );
}