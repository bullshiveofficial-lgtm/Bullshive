import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import TopNavBar from "@/components/TopNavBar";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Bullshive",
  description: "Elite operations hub for traders who demand institutional-grade performance.",
  icons: {
    icon: [
      { url: "/assets/Logo/Logo 2.png", type: "image/png" },
    ],
    apple: [
      { url: "/assets/Logo/Logo 2.png" },
    ],
  },
  openGraph: {
    title: "Bullshive",
    description: "Elite operations hub for traders who demand institutional-grade performance.",
    images: [{ url: "/assets/Logo/Logo 2.png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bullshive",
    description: "Elite operations hub for traders who demand institutional-grade performance.",
    images: ["/assets/Logo/Logo 2.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark scroll-smooth ${inter.variable}`}>
      <body
        className="relative antialiased bg-[#0A0A0A] text-white selection:bg-[#EF4444]/30 font-sans"
      >
        <CustomCursor />
        <main className="relative z-10">
          {children}
        </main>
      </body>
    </html>
  );
}
