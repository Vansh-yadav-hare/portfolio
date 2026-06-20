import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, Space_Mono } from "next/font/google";
import "@/styles/globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import InteractiveCanvasBackground from "@/components/home/InteractiveCanvasBackground";
import AIAgentChat from "@/components/home/AIAgentChat";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-space-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vansh Yadav | Full-Stack & AI Engineer Portfolio",
  description: "Explore the portfolio of Vansh Yadav, a Full-Stack Developer and AI Engineer specializing in MERN stack, LangChain, LangGraph, and RAG architectures.",
  keywords: ["Vansh Yadav", "AI Engineer", "Full-Stack Developer", "MERN Stack", "LangChain", "LangGraph", "RAG Pipeline", "Generative AI", "Software Engineer"],
  authors: [{ name: "Vansh Yadav" }],
  openGraph: {
    title: "Vansh Yadav | Full-Stack & AI Engineer Portfolio",
    description: "Explore the portfolio of Vansh Yadav, a Full-Stack Developer and AI Engineer specializing in MERN stack, LangChain, LangGraph, and RAG architectures.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vansh Yadav | Full-Stack & AI Engineer Portfolio",
    description: "Explore the portfolio of Vansh Yadav, a Full-Stack Developer and AI Engineer specializing in MERN stack, LangChain, LangGraph, and RAG architectures.",
  },
};

export const viewport: Viewport = {
  themeColor: "#030712",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} ${spaceMono.variable}`}>
      <body className="antialiased relative bg-dark font-sans">
        <InteractiveCanvasBackground />
        <div className="relative z-10">
          <Header />
          {children}
          <Footer />
        </div>
        <AIAgentChat />
      </body>
    </html>
  );
}

