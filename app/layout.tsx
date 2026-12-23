
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Sehatin - Healthcare Platform",
    template: "%s | Sehatin",
  },
  description:
    "Platform layanan kesehatan untuk mencari dokter dan membuat janji temu konsultasi dengan mudah.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
