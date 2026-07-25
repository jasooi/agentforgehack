import "./globals.css";
import React from "react";

export const metadata = {
  title: "Visitor Campaign Localization Agent",
  description:
    "Localize Japanese craft promo posts into market-native RedNote & Instagram campaign packs with grounded AI agents.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
