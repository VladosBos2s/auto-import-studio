import type { Metadata } from "next";
import { Onest, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const onest = Onest({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-onest",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Пригон та підбір авто під ключ — Калькулятор розмитнення та акцизу",
  description:
    "Комплексний підбір, перевірка та пригон авто зі США, Європи та Кореї до Польщі й України з розрахунком акцизу та митних платежів онлайн.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uk" className={`${onest.variable} ${jetbrainsMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
