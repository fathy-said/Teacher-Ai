import type { Metadata } from "next";
import {Readex_Pro } from "next/font/google";
import { ThemeProvider } from "@/components/theme/theme-provider";

import "./globals.css";


const readexPro = Readex_Pro({
  variable: "--font-readex-pro",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  icons: {
    icon: "/favicon.ico",
  },
  title: "Teacher Ai",
  description: "جاهز للإبداع؟ اختر مادة لننطلق معاً! معلمك الذكي هنا ليجعل دروسك أسهل وأكثر متعة",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body
        className={`${readexPro.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
