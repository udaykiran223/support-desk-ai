import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Support Desk AI",
  description: "Multi-tenant AI support desk — grounded answers from your own docs.",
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
