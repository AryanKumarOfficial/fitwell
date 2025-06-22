"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";

export function CoachCard() {
  const [showContact, setShowContact] = useState(false);

  return (
    <div className="max-w-md w-full mx-auto my-6">
      <motion.div
        className="p-6 rounded-2xl shadow-lg overflow-hidden"
        style={{
          backgroundColor: "var(--card)",
          color: "var(--card-foreground)",
          borderColor: "var(--border)",
          borderWidth: "1px"
        }}
      >
        <div className="flex flex-col items-center">
          <div className="relative mb-4">
            <div
              className="absolute inset-0 rounded-full opacity-20"
              style={{
                backgroundColor: "var(--primary)",
                transform: "scale(1.15)",
              }}
            />
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="w-24 h-24 rounded-full border-2 overflow-hidden relative"
              style={{ borderColor: "var(--primary)" }}
            >
              {/* Fallback placeholder if image is not available */}
              <div
                className="absolute inset-0 flex items-center justify-center text-3xl font-bold"
                style={{ backgroundColor: "var(--primary)", color: "var(--primary-foreground)" }}
              >
                AF
              </div>
              {/* If you have the coach image, uncomment this:
              <img
                src="/coach-avatar.png"
                alt="Coach Aryan Fitness"
                className="w-full h-full object-cover"
              />
              */}
            </motion.div>
            <div
              className="absolute bottom-0 right-0 w-8 h-8 rounded-full flex items-center justify-center"
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--accent-foreground)",
                border: "2px solid var(--card)",
              }}
            >
              <span className="w-3 h-3 rounded-full bg-green-500"></span>
            </div>
          </div>

          <h4 className="text-xl font-bold mb-1">Aryan Fitness</h4>
          <p
            className="text-sm mb-3"
            style={{ color: "var(--muted-foreground)" }}
          >
            Certified Personal Trainer
          </p>

          <div className="flex gap-2 mb-4">
            <div
              className="px-3 py-1 rounded-full text-xs font-medium"
              style={{
                backgroundColor: "var(--primary)",
                color: "var(--primary-foreground)",
                opacity: 0.9,
              }}
            >
              Nutrition
            </div>
            <div
              className="px-3 py-1 rounded-full text-xs font-medium"
              style={{
                backgroundColor: "var(--primary)",
                color: "var(--primary-foreground)",
                opacity: 0.9,
              }}
            >
              Strength
            </div>
            <div
              className="px-3 py-1 rounded-full text-xs font-medium"
              style={{
                backgroundColor: "var(--primary)",
                color: "var(--primary-foreground)",
                opacity: 0.9,
              }}
            >
              Cardio
            </div>
          </div>

          <Button
            onClick={() => setShowContact(!showContact)}
            className="w-full mb-2"
            style={{
              backgroundColor: "var(--primary)",
              color: "var(--primary-foreground)"
            }}
          >
            {showContact ? "Hide Contact" : "Contact Coach"}
          </Button>

          {showContact && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="w-full mt-2"
            >
              <div
                className="p-3 rounded-lg text-sm"
                style={{
                  backgroundColor: "var(--muted)",
                  color: "var(--muted-foreground)"
                }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span>aryan@fitwell.coach</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span>(555) 123-4567</span>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        <div
          className="mt-4 pt-4 text-sm"
          style={{ borderTop: `1px solid var(--border)` }}
        >
          <div className="flex justify-between mb-2">
            <span style={{ color: "var(--muted-foreground)" }}>Experience</span>
            <span className="font-medium">7+ years</span>
          </div>
          <div className="flex justify-between">
            <span style={{ color: "var(--muted-foreground)" }}>Next Session</span>
            <span className="font-medium">Tomorrow, 10:00 AM</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}