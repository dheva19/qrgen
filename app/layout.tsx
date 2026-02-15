import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import BottomBar from "@/components/ui/bottom-bar";
import Header from "@/components/ui/header";
import { Toaster } from "sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "QR Gen",
  description: "Simple QR Tool",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Header/>
        <main className="w-screen h-screen flex flex-col justify-center items-center"> 
          {children}
          <div id="accent" className="w-screen h-2/3 bg-accent rounded-t-full blur-2xl absolute bottom-0 opacity-70 z-10"></div>
        </main>
        <Toaster/>
        <BottomBar/>
      </body>
    </html>
  );
}
