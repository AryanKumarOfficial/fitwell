"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useDashboardStore } from "@/lib/useDashboardStore";

export function GoalCard() {
  const { goal, setGoal } = useDashboardStore();
  const [editedGoal, setEditedGoal] = useState(goal);
  const [isEditing, setIsEditing] = useState(false);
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

  return (
    <div className="max-w-md w-full mx-auto my-6">
      <div className="p-6 rounded-2xl shadow-lg"
        style={{
          backgroundColor: "var(--card)",
          color: "var(--card-foreground)",
          borderColor: "var(--border)",
          borderWidth: "1px"
        }}>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold">My Fitness Goal</h3>
          {showSuccess && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-sm py-1 px-3 rounded-full"
              style={{ backgroundColor: "var(--primary)", color: "var(--primary-foreground)" }}
            >
              Goal saved!
            </motion.div>
          )}
        </div>

        <div className="mb-4">
          {isEditing ? (
            <div className="space-y-3">
              <Input
                value={editedGoal}
                onChange={(e) => setEditedGoal(e.target.value)}
                className="text-base w-full"
                placeholder="What's your fitness goal?"
                style={{
                  borderColor: "var(--primary)",
                  backgroundColor: "transparent",
                  color: "var(--foreground)"
                }}
                autoFocus
              />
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
              className="flex items-center justify-between p-3 rounded-lg cursor-pointer transition-all hover:shadow-md"
              style={{
                backgroundColor: "var(--background)",
                borderColor: "var(--border)",
                borderWidth: "1px"
              }}
            >
              <div>
                <p className="font-medium mb-1">{goal}</p>
                <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>
                  Click to edit your goal
                </p>
              </div>
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-5 w-5" 
                style={{ color: "var(--primary)" }}
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 0L11.828 15.1l-3.4.9.9-3.4 9.414-9.414z" />
              </svg>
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
            <p>Set specific, measurable, achievable goals</p>
          </div>
        </div>
      </div>
    </div>
  );
}