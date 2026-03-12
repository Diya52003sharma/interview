import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Patient Directory",
  description: "1000 Patient Records - Search, Filter, Sort",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
