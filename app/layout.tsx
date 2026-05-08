import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lab 7 – i18n",
  description: "Internationalization with i18next and Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // lang и body-стили задаются в [lang]/layout.tsx через suppressHydrationWarning
  return (
    <html suppressHydrationWarning>
      <body suppressHydrationWarning className="min-h-screen bg-gray-50">
        {children}
      </body>
    </html>
  );
}
