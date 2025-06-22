"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useDashboardStore, DashboardGoal } from "@/lib/useDashboardStore";

export function GoalCard() {
  const { goal, setGoal } = useDashboardStore();
  const [isEditing, setIsEditing] = useState(false);
  const [editedGoal, setEditedGoal] = useState<DashboardGoal>(goal);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSave = () => {
    setGoal(editedGoal);
    setIsEditing(false);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2000);
  };

  const handleCancel = () => {
    setEditedGoal(goal);
    setIsEditing(false);
  };

  // Calculate progress percentage
  const progressPercentage = Math.min(100, Math.round((goal.current / goal.target) * 100));
  return (
    <div className="w-full mx-auto my-2 sm:my-3">
      <div className="p-4 sm:p-6 rounded-xl sm:rounded-2xl shadow-sm sm:shadow-lg"
        style={{
          backgroundColor: "var(--card)",
          color: "var(--card-foreground)",
          borderColor: "var(--border)",
          borderWidth: "1px"
        }}>
        <div className="flex justify-between items-center mb-3 sm:mb-4">
          <h3 className="text-base sm:text-xl font-semibold">My Fitness Goal</h3>
          {showSuccess && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-sm py-1 px-3 rounded-full"
              style={{ backgroundColor: "var(--primary)", color: "var(--primary-foreground)" }}
            >
              Goal updated!
            </motion.div>
          )}
        </div>

        <div className="mb-4">
          {isEditing ? (
            <div className="space-y-3">
              <Input
                value={editedGoal.text}
                onChange={(e) => setEditedGoal({...editedGoal, text: e.target.value})}
                className="text-base w-full mb-2"
                placeholder="What's your fitness goal?"
                style={{
                  borderColor: "var(--primary)",
                  backgroundColor: "transparent",
                  color: "var(--foreground)"
                }}
                autoFocus
              />
              
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs mb-1 block" style={{ color: "var(--muted-foreground)" }}>
                    Current progress
                  </label>
                  <div className="flex items-center">
                    <Input
                      type="number"
                      value={editedGoal.current}
                      onChange={(e) => setEditedGoal({...editedGoal, current: parseFloat(e.target.value) || 0})}
                      className="text-sm"
                      style={{
                        borderColor: "var(--border)",
                        backgroundColor: "var(--background)",
                        color: "var(--foreground)"
                      }}
                    />
                    <span className="ml-2">{editedGoal.unit}</span>
                  </div>
                </div>
                
                <div>
                  <label className="text-xs mb-1 block" style={{ color: "var(--muted-foreground)" }}>
                    Target
                  </label>
                  <div className="flex items-center">
                    <Input
                      type="number"
                      value={editedGoal.target}
                      onChange={(e) => setEditedGoal({...editedGoal, target: parseFloat(e.target.value) || 0})}
                      className="text-sm"
                      style={{
                        borderColor: "var(--border)",
                        backgroundColor: "var(--background)",
                        color: "var(--foreground)"
                      }}
                    />
                    <span className="ml-2">{editedGoal.unit}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex space-x-2 mt-2">
                <Button 
                  onClick={handleSave}
                  className="flex-1"
                  style={{
                    backgroundColor: "var(--primary)",
                    color: "var(--primary-foreground)"
                  }}
                >
                  Save
                </Button>
                <Button 
                  onClick={handleCancel}
                  variant="outline"
                  className="flex-1"
                  style={{
                    borderColor: "var(--border)",
                    color: "var(--foreground)"
                  }}
                >
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
            <div 
              onClick={() => setIsEditing(true)}
              className="p-4 rounded-lg cursor-pointer transition-all hover:shadow-md"
              style={{
                backgroundColor: "var(--background)",
                borderColor: "var(--border)",
                borderWidth: "1px"
              }}
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="font-medium mb-1">{goal.text}</p>
                  <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
                    Progress: {goal.current} / {goal.target} {goal.unit}
                  </p>
                </div>
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  className="h-5 w-5 flex-shrink-0" 
                  style={{ color: "var(--primary)" }}
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 0L11.828 15.1l-3.4.9.9-3.4 9.414-9.414z" />
                </svg>
              </div>
              
              <div className="mt-2">
                <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPercentage}%` }}
                    transition={{ duration: 0.5 }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: "var(--primary)" }}
                  />
                </div>
                <div className="flex justify-between mt-1 text-xs" style={{ color: "var(--muted-foreground)" }}>
                  <span>{progressPercentage}% complete</span>
                  <span>Target: {goal.target} {goal.unit}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mt-3">
          <div className="flex items-center space-x-2 text-sm" style={{ color: "var(--muted-foreground)" }}>
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="h-4 w-4" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <p>Click to edit your goal and track progress</p>
          </div>
        </div>
      </div>
    </div>
  );
}