import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://nexus2027.ephemrix.com"),
  alternates: { canonical: "/" },
  applicationName: "Nexus2027",
  authors: [{ name: "历象 Ephemrix", url: "https://ephemrix.com" }],
  openGraph: {
    title: "NEXUS 2027 · 历象出品",
    description: "18 家全球机构年度展望 · 中英双语研究终端",
    url: "https://nexus2027.ephemrix.com",
    siteName: "Nexus2027",
    locale: "zh_CN",
    type: "website",
  },
  title: "NEXUS 2027 · 全球 18 家机构年度投资展望",
  description:
    "整合摩根大通、高盛、摩根士丹利、瑞银、巴克莱、PGIM、景顺、纽伯格伯曼等 18 家全球投行与资管机构 2027 年度展望，提供核心宏观判断、机构立场矩阵、情景压测、跟踪指标及逐份机构简报。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="dark">
      <body className="min-h-screen font-sans overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
