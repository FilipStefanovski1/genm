import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Generation M | Generation Macedonia",
  description:
    "Gen M (Generation Macedonia) is a youth initiative by the United Macedonian Diaspora bringing together ambitious young Macedonians from around the world.",
  keywords:
    "Generation Macedonia, Gen M, UMD, United Macedonian Diaspora, Birthright Macedonia, Macedonian youth, diaspora",
  openGraph: {
    title: "Generation M | Generation Macedonia",
    description:
      "Empowering the next generation of Macedonian leaders through culture, community, and global connection.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-white text-black antialiased">{children}</body>
    </html>
  );
}
