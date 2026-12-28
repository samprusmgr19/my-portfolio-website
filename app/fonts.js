import { Inter, JetBrains_Mono } from "next/font/google";

// Main typeface for headings and body text.
export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Monospace accent for small labels and code-flavoured details.
export const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});
