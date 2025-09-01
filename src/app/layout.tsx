import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "마선옥수수의 바이브코딩 | 재미있게 배우는 프로그래밍",
  description: "마선옥수수와 함께하는 바이브코딩! 재미있고 실용적인 프로그래밍 강의로 개발 실력을 향상시켜보세요.",
  keywords: "프로그래밍, 코딩, 바이브코딩, 마선옥수수, 개발, 웹개발, 강의",
  openGraph: {
    title: "마선옥수수의 바이브코딩",
    description: "재미있게 배우는 프로그래밍 강의",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
