import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "rr2",
  description: "Next.js + TypeScript + Tailwind on Clean Architecture",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-gray-900 antialiased dark:bg-gray-950 dark:text-gray-100">
        {children}
      </body>
    </html>
  );
}
