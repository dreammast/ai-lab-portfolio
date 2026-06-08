import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dushyanth N | AI/ML Engineer Portfolio",
  description:
    "Recruiter-focused AI/ML Engineer portfolio presented as a futuristic AI research laboratory, featuring production ML, AI agents, automation, and full-stack AI projects.",
  keywords: [
    "Dushyanth N",
    "AI Engineer",
    "ML Engineer",
    "Generative AI",
    "LangChain",
    "N8N",
    "Machine Learning Portfolio",
  ],
  authors: [{ name: "Dushyanth N" }],
  openGraph: {
    title: "Dushyanth N | AI/ML Engineer Portfolio",
    description:
      "AI research lab style portfolio for machine learning, AI agents, automation workflows, and production-ready AI products.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F8FAFC",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}
