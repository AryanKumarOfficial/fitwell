import "./globals.css";
import { ThemeProvider } from "next-themes";
import { AnimatePresence, motion } from "framer-motion";

export const metadata = {
  title: "Fitness Dashboard",
  description: "High-performance modular wellness dashboard",
};

export default function RootLayout({
  children,
}: // @ts-ignore
{
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider attribute="class">
          <AnimatePresence mode="wait">
            <motion.div
              key={
                typeof window !== "undefined" ? window.location.pathname : ""
              }
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </ThemeProvider>
      </body>
        
    </html>
  );
}
