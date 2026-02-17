import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Huntr - Job Search Dashboard",
  description: "Track your job applications and interview pipeline",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 antialiased">{children}</body>
    </html>
  );
}
