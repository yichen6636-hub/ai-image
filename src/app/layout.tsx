import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI-Image - AI 图片生成",
  description: "AI 图片生成平台，使用先进AI模型生成高质量图片",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
