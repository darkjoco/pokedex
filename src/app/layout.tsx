import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.scss";

const RobotoFont = Roboto ({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-roboto",
});

export const metadata: Metadata = {
  title: "Pokedex",
  description: "A simple Pokedex app built with Next.js",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${RobotoFont.variable}`}>
      <body>{children}</body>
    </html>
  );
}
