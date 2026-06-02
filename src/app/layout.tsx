import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MadarX 1.0",
  description: "AI Operating System",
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
