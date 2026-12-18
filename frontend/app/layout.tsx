import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Valtieri",
  description: "Gerencie suas finanças responsavelmente",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${inter.className} h-full antialiased`}>
      <body className={inter.variable}>{children}</body>
    </html>
  );
}
