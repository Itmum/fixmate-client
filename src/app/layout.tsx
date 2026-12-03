import type { Metadata } from "next";
import { DM_Sans, JetBrains_Mono, Sora } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

// Fonts from the Figma design system.
// Each font gets a CSS variable; globals.css tells Tailwind to use them.

// Headings (h1, h2, h3...)
const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

// Body text (paragraphs, buttons, forms)
const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

// Codes and IDs (e.g. transaction ID)
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FixMate",
  description: "Book verified technicians to repair your devices and home appliances.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${dmSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        {/* Place where toast messages pop up (used on every page) */}
        <Toaster theme="light" richColors position="top-center" />
      </body>
    </html>
  );
}
