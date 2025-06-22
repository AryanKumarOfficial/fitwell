"use client";
import { AnimatePresence, motion } from 'motion/react'
import React from 'react'
import { Footer } from './Footer'

const LayoutWrapper = ({
    children,
}:
    {
        children: React.ReactNode;
    }) => {
    return (
        <AnimatePresence mode="wait">
            <motion.div
                key={
                    typeof window !== "undefined" ? window.location.pathname : ""
                }
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="w-full overflow-x-hidden"
            >
                {children}
                <Footer />
            </motion.div>
        </AnimatePresence>
    )
}


export default LayoutWrapper
