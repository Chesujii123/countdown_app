import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "年末カウントダウン",
  description: "今年が終わるまでのカウントダウン",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
