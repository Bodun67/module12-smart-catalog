import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Smart Catalog — техніка для щоденних ідей",
  description: "Навчальний каталог техніки з пошуком і фільтрацією товарів.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="uk">
      <body>{children}</body>
    </html>
  );
}
