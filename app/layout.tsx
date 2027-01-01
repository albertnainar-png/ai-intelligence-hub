import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Intelligence Hub | Technology, AI & Cybersecurity",
  description:
    "A source-first intelligence hub tracking artificial intelligence, cybersecurity incidents, data breaches, vulnerabilities, and global technology.",
  applicationName: "AI Intelligence Hub"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
