import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import { clerkEnabled } from "@/lib/clerk";
import PwaSetup from "@/components/PwaSetup";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-bricolage",
});
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: "Nexvar Math Academy — Canadian K–10 Math, Alberta Curriculum",
  description:
    "Alberta-curriculum math for Grades 1–10: guided lessons, hint-first practice, quizzes and Maple, a math coach who gives hints — never answers.",
  appleWebApp: {
    capable: true,
    title: "Math Academy",
    statusBarStyle: "default",
  },
};

export const viewport: Viewport = {
  themeColor: "#C8392B",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${bricolage.variable} ${jakarta.variable}`}>
        {clerkEnabled ? <ClerkProvider>{children}</ClerkProvider> : children}
        <PwaSetup />
      </body>
    </html>
  );
}
