import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Noida Hub - AI Calling Agent",
  description: "Automatic calling agent for Noida Hub Real Estate",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
