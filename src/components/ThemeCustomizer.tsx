"use client";
import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

// Theme color schemes
const colorSchemes = [
    {
        id: "default",
        name: "Default",
        colors: {
            light: "#22c55e",
            dark: "#ffc107"
        },
        primary: {
            light: "oklch(0.44 0.22 142)",
            dark: "oklch(0.71 0.19 88.41)"
        }
    },
    {
        id: "azure",
        name: "Azure",
        colors: {
            light: "#0ea5e9",
            dark: "#93c5fd"
        },
        primary: {
            light: "oklch(0.57 0.18 223.89)",
            dark: "oklch(0.75 0.12 231.72)"
        }
    },
    {
        id: "rose",
        name: "Rose",
        colors: {
            light: "#e11d48", // Rose
            dark: "#fb7185"   // Light rose
        },
        primary: {
            light: "oklch(0.61 0.24 17.23)",
            dark: "oklch(0.78 0.18 18.6)"
        }
    },
    {
        id: "amber",
        name: "Amber",
        colors: {
            light: "#d97706", // Amber
            dark: "#fbbf24"   // Light amber
        },
        primary: {
            light: "oklch(0.69 0.19 71.02)",
            dark: "oklch(0.84 0.16 78.1)"
        }
    },
    {
        id: "purple",
        name: "Purple",
        colors: {
            light: "#7c3aed", // Purple
            dark: "#c4b5fd"   // Light purple
        },
        primary: {
            light: "oklch(0.5 0.25 295.5)",
            dark: "oklch(0.83 0.1 290.3)"
        }
    }
];

export function ThemeCustomizer() {
    const { theme, setTheme } = useTheme();
    const [activeScheme, setActiveScheme] = useState<string>("default");
    const [isOpen, setIsOpen] = useState(false);

    // Apply the color scheme by updating CSS variables
    const handleSchemeChange = (schemeId: string) => {
        setActiveScheme(schemeId);

        const scheme = colorSchemes.find(s => s.id === schemeId);
        if (scheme) {
            // Apply based on current theme (light or dark)
            const currentTheme = theme === 'system'
                ? window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
                : theme;

            document.documentElement.style.setProperty('--primary', currentTheme === 'dark' ? scheme.primary.dark : scheme.primary.light);

            // Store the selection in localStorage
            localStorage.setItem('color-scheme', schemeId);
        }
    };
    // Initialize from localStorage on mount and respond to theme changes
    useEffect(() => {
        const savedScheme = localStorage.getItem('color-scheme') || 'default';
        setActiveScheme(savedScheme);

        const scheme = colorSchemes.find(s => s.id === savedScheme);
        if (scheme) {
            const currentTheme = theme === 'system'
                ? window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
                : theme;

            document.documentElement.style.setProperty('--primary', currentTheme === 'dark' ? scheme.primary.dark : scheme.primary.light);
        }
    }, [theme]);

    return (
        <div className="fixed bottom-4 right-4 z-50">
            <motion.div
                initial={false}
                animate={isOpen ? { width: "auto", height: "auto" } : { width: 40, height: 40 }}
                className="flex flex-col rounded-lg overflow-hidden shadow-lg"
                style={{
                    backgroundColor: "var(--card)",
                    borderColor: "var(--border)",
                    borderWidth: "1px"
                }}
            >                <Tooltip>
                    <TooltipTrigger asChild>
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="flex items-center justify-center w-10 h-10 relative"
                            style={{
                                backgroundColor: "var(--primary)",
                                color: "var(--primary-foreground)"
                            }}
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className={`h-5 w-5 transition-transform ${isOpen ? "rotate-45" : ""}`}
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
                                />
                            </svg>
                        </button>
                    </TooltipTrigger>
                    <TooltipContent 
                        side="left"
                        sideOffset={10}
                        className="font-medium bg-card text-card-foreground border border-border shadow-md animate-in zoom-in-90 duration-300"
                        style={{
                            backgroundColor: "var(--card)",
                            color: "var(--card-foreground)",
                            borderColor: "var(--border)"
                        }}
                    >
                        <div className="flex items-center gap-1.5">
                            <svg 
                                xmlns="http://www.w3.org/2000/svg" 
                                className="h-3.5 w-3.5" 
                                fill="none" 
                                viewBox="0 0 24 24" 
                                stroke="currentColor"
                            >
                                <path 
                                    strokeLinecap="round" 
                                    strokeLinejoin="round" 
                                    strokeWidth={2} 
                                    d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" 
                                />
                            </svg>
                            <span>Customize Theme</span>
                        </div>
                    </TooltipContent>
                </Tooltip>
                {isOpen && (
                    <div className="p-3 sm:p-4 flex flex-col space-y-3 sm:space-y-4">
                        <div className="flex justify-between items-center mb-1 sm:mb-2">
                            <h3 className="text-xs sm:text-sm font-medium">Appearance</h3>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="text-muted-foreground hover:text-foreground"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-3 w-3 sm:h-4 sm:w-4"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                </svg>
                            </button>
                        </div>                        <div className="space-y-1 sm:space-y-1.5">
                            <div className="text-[10px] sm:text-xs" style={{ color: "var(--muted-foreground)" }}>
                                Theme Mode
                            </div>
                            <div className="flex space-x-1">
                                <button
                                    onClick={() => setTheme("light")}
                                    className={cn(
                                        "flex-1 px-1 sm:px-2 py-1 text-[10px] sm:text-xs rounded-md",
                                        theme === "light" ? "bg-primary text-primary-foreground" : "bg-muted"
                                    )}
                                    style={{
                                        backgroundColor: theme === "light" ? "var(--primary)" : "var(--muted)",
                                        color: theme === "light" ? "var(--primary-foreground)" : "var(--muted-foreground)"
                                    }}
                                >
                                    Light
                                </button>
                                <button
                                    onClick={() => setTheme("dark")}
                                    className={cn(
                                        "flex-1 px-1 sm:px-2 py-1 text-[10px] sm:text-xs rounded-md",
                                        theme === "dark" ? "bg-primary text-primary-foreground" : "bg-muted"
                                    )}
                                    style={{
                                        backgroundColor: theme === "dark" ? "var(--primary)" : "var(--muted)",
                                        color: theme === "dark" ? "var(--primary-foreground)" : "var(--muted-foreground)"
                                    }}
                                >
                                    Dark
                                </button>
                                <button
                                    onClick={() => setTheme("system")}
                                    className={cn(
                                        "flex-1 px-1 sm:px-2 py-1 text-[10px] sm:text-xs rounded-md",
                                        theme === "system" ? "bg-primary text-primary-foreground" : "bg-muted"
                                    )}
                                    style={{
                                        backgroundColor: theme === "system" ? "var(--primary)" : "var(--muted)",
                                        color: theme === "system" ? "var(--primary-foreground)" : "var(--muted-foreground)"
                                    }}
                                >
                                    Auto
                                </button>
                            </div>
                        </div>                        <div className="space-y-1 sm:space-y-1.5">
                            <div className="text-[10px] sm:text-xs" style={{ color: "var(--muted-foreground)" }}>
                                Color Scheme
                            </div>
                            <div className="grid grid-cols-5 gap-1">
                                {colorSchemes.map((scheme) => (
                                    <button
                                        key={scheme.id}
                                        onClick={() => handleSchemeChange(scheme.id)}
                                        className={cn(
                                            "w-5 h-5 sm:w-6 sm:h-6 rounded-full relative transition-all",
                                            activeScheme === scheme.id && "ring-1 sm:ring-2 ring-offset-1 sm:ring-offset-2"
                                        )} style={{
                                            background: `linear-gradient(45deg, ${scheme.colors.light}, ${scheme.colors.dark})`,
                                            "--ring-color": scheme.colors.light,
                                            "--ring-offset-color": "var(--background)"
                                        } as React.CSSProperties}
                                        title={scheme.name}
                                    >
                                        {activeScheme === scheme.id && (
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                className="h-4 w-4 absolute inset-1 text-white drop-shadow-md"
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
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </motion.div>
        </div>
    );
}
