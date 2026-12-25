import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kaam Sahayak",
  description: "Voice-first task assistant for everyday tasks and bills.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <body>{children}</body>
    </html>
  );
}
