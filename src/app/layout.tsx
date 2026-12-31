import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "South Bay Grading Estimating",
  description: "Company estimating tables and job bidding for South Bay Grading.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
