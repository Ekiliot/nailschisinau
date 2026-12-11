import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aura Nails Chișinău — Маникюр и гель-лак | Manichiură și ojă semipermanentă",
  description:
    "Студия эстетичного маникюра в центре Кишинёва. Стерилизация 100%, чистый минимализм и бережный уход. Онлайн-запись в WhatsApp.",
};

export const viewport: Viewport = {
  themeColor: "#FAF9F6",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${cormorant.variable} ${inter.variable} antialiased`}
    >
      <body className="min-h-screen bg-[#F3F0EA] text-[#1C1917] font-sans selection:bg-[#D6B2A0]/30 selection:text-[#1C1917]">
        {children}
      </body>
    </html>
  );
}
