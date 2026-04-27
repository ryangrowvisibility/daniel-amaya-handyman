import type { Metadata } from "next";
import { Sora, Albert_Sans } from "next/font/google";
import "./globals.css";

const sora = Sora({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const albert = Albert_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Daniel Amaya Handyman — Redding's Restoration-Trained Handyman",
  description:
    "Daniel Amaya — Redding handyman with 10+ years in water, mold, and fire restoration. General home repair across Redding, Anderson, Palo Cedro, and Shasta Lake. 100% recommended.",
  openGraph: {
    title: "Daniel Amaya Handyman — Redding, CA",
    description:
      "Restoration-trained handyman serving Redding, Anderson, Palo Cedro, and Shasta Lake. 5.0★ on every platform.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sora.variable} ${albert.variable} antialiased`}>
      <body className="min-h-[100dvh] flex flex-col">{children}</body>
    </html>
  );
}
