import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: "Encurtador",
  description: "Encurte seu link",
  icons: {
    icon: "/scissor_icon.png"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable}`}>
      <body className="flex flex-col min-h-screen">
        <div className="flex-grow">
          {children}
        </div>
      </body>
    </html>
  );
}