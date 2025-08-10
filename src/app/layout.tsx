import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WarRoom.ai - Crisis Response Platform",
  description: "Just-in-Time Crisis Response Platform for Production Systems",
  keywords: ["crisis management", "database monitoring", "production systems", "incident response"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
