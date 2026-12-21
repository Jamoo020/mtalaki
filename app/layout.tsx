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
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ),
  title: "Anderson M. Mtalaki | Taita-Taveta County",
  description:
    "Official public website for Anderson M. Mtalaki — engineering leadership, professional journey and aspirations for Taita-Taveta County.",
  openGraph: {
    title: "Anderson M. Mtalaki",
    description:
      "Engineering leadership and public service for Taita-Taveta County.",
    type: "website",
    images: [
      {
        url: "/images/Anderson-Mtaliki-photo-KPA.png",
        width: 720,
        height: 720,
        alt: "Portrait of Anderson M. Mtalaki",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Anderson M. Mtalaki",
    description:
      "Engineering leadership and public service for Taita-Taveta County.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
