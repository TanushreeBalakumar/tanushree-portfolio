import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tanushree | Full Stack & Flutter Developer",
  description:
    "Portfolio of Tanushree showcasing web development, Flutter development, AI projects, UI/UX design, and software engineering experience.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}