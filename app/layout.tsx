import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IoT 设备 App 广告变现从 0 到 1｜黄西湖",
  description: "面向 IoT、摄像头、智能家居和设备类 App 团队的 30 天广告变现起步手册。",
  keywords: ["IoT", "设备 App", "广告变现", "App 商业化", "数据运营", "黄西湖"],
  authors: [{ name: "黄西湖" }],
  openGraph: {
    title: "IoT 设备 App 广告变现从 0 到 1",
    description: "30 天跑通第一版可验证、可回滚、可复盘的广告收入闭环。",
    type: "website",
    locale: "zh_CN",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
