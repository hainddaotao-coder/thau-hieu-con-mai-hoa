import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Thấu Hiểu Con | Mai Hoa Mệnh & Tên – Tử Vi Chi Đạo",
  description: "Luận quẻ mệnh và tượng ý tên gọi cho trẻ, chuyển thành gợi ý giáo dục về khí chất, học tập, cảm xúc và kỷ luật.",
  icons: { icon: "/logo-round.png" },
  other: { "codex-preview": "development" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="vi"><body>{children}</body></html>;
}
