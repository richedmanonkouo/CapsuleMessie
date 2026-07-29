import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Notre ciel",
  description: "Une constellation de souvenirs, qui grandit avec le temps.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
