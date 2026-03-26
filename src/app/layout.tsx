import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "EXOPUBLIC - Professional Animal Finance",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className={`${inter.className} bg-[#09090b] text-[#fafafa] antialiased`}>
        {/* 데스크톱 최적화를 위해 max-w-md 제약을 제거함 */}
        <div className="min-h-screen">
          {children}
        </div>
      </body>
    </html>
  );
}
