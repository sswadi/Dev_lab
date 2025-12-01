import type { Metadata } from "next";
import "./styles.css";

export const metadata: Metadata = {
  title: "Word Game",
  description: "A word game built with Next.js",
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
