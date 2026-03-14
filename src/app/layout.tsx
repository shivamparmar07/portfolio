import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Shivam Parmar — Portfolio",
  description:
    "B.Tech student at NIT Delhi. Full-stack developer, cloud enthusiast, and competitive programmer. Explore my projects, skills, and certifications.",
  keywords: [
    "Shivam Parmar",
    "portfolio",
    "NIT Delhi",
    "full-stack developer",
    "React",
    "TypeScript",
    "Node.js",
    "cloud computing",
  ],
  authors: [{ name: "Shivam Parmar" }],
  openGraph: {
    title: "Shivam Parmar — Portfolio",
    description:
      "Full-stack developer & cloud enthusiast. B.Tech @ NIT Delhi.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0a0a0f] text-gray-100`}
      >
        {children}
      </body>
    </html>
  );
}
