import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ContentResonance.ai — Landing Page Sample",
  description: "Public code sample from a production AI content platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
