import "./globals.css";
import { ThemeProvider } from "next-themes";
import LayoutWrapper from "@/components/LayoutWrapper";

export const metadata = {
  title: "Fitness Dashboard",
  description: "High-performance modular wellness dashboard",
};

export default function RootLayout({
  children,
}:
  {
    children: React.ReactNode;
  }) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider attribute="class">
          <LayoutWrapper>
            {children}
          </LayoutWrapper>
        </ThemeProvider>
      </body>

    </html>
  );
}
