import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "Dasari Sai Balaji | Portfolio",
  description: "Portfolio of Dasari Sai Balaji - Vice Chair @ IEEE Amrita Chennai, specialized in Electrical, Electronics, and Communications Engineering and Applied Machine Learning.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${outfit.variable} font-sans antialiased bg-[#0f0f12]`}>
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
