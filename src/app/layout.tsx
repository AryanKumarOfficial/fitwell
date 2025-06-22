import "./globals.css";
import { ThemeProvider } from "next-themes";
import LayoutWrapper from "@/components/LayoutWrapper";

export const metadata = {
  title: "FitWell Dashboard",
  description: "High-performance modular wellness dashboard for tracking health and fitness goals",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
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
