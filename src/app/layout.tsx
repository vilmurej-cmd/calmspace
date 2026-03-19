import type { Metadata } from "next";import "./globals.css";
export const metadata: Metadata = { title: "CALM SPACE — Sensory-Friendly Companion", description: "Your calm in the chaos. Fully customizable." };
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="en" className="h-full"><body className="min-h-full flex flex-col font-sans text-[20px]">{children}</body></html>; }
