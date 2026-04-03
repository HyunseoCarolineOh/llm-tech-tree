import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LLM & Agent Tech Tree — 필독 논문 40편",
  description:
    "LLM과 에이전트 개발 역사를 시드 마이어의 문명 스타일 Tech Tree로 시각화. 40편의 필독 논문을 7개 카테고리, 5개 시대로 정리.",
  openGraph: {
    title: "LLM & Agent Tech Tree",
    description: "40편의 필독 논문으로 보는 LLM/에이전트 개발 역사",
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
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{ margin: 0, background: "#0a0703", minHeight: "100vh" }}>
        {children}
      </body>
    </html>
  );
}
