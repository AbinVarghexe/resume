import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Abin Varghese — Frontend & Full Stack Developer | Resume",
  description:
    "Resume and credentials of Abin Varghese — Frontend & Full Stack Developer building production React, Next.js, Tailwind CSS, Firebase, cloud, and AI/ML products from Kerala, India.",
  metadataBase: new URL("https://resume.abinvarghese.app"),
  keywords: [
    "Abin Varghese",
    "Abin Varghese Resume",
    "Frontend Developer",
    "Full Stack Developer",
    "Next.js Developer",
    "React Developer",
    "Amal Jyothi College of Engineering",
    "NASA Space Apps Challenge",
  ],
  authors: [{ name: "Abin Varghese", url: "https://abinvarghese.app" }],
  creator: "Abin Varghese",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://resume.abinvarghese.app",
    title: "Abin Varghese — Frontend & Full Stack Developer | Resume",
    description:
      "Resume of Abin Varghese — Frontend & Full Stack Developer with 2+ years shipping React, Next.js, cloud, and AI/ML products.",
    siteName: "Abin Varghese Resume",
    images: [
      {
        url: "/profile.jpg",
        width: 1200,
        height: 1200,
        alt: "Abin Varghese",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Abin Varghese — Frontend & Full Stack Developer",
    description:
      "Resume and credentials of Abin Varghese — Frontend & Full Stack Developer.",
    creator: "@toabinvarghese",
    images: ["/profile.jpg"],
  },
  icons: {
    icon: "/Logo.svg",
    shortcut: "/Logo.svg",
    apple: "/Logo.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#faf8f4",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen bg-[#121214] font-sans text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
