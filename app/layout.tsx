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
  title: "Caio Lopes — Senior Technical Artist",
  description:
    "Portfolio of Caio Lopes, a Senior Technical Artist working across Unity tools, AI-assisted workflows, optimization, shaders, and game production.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{document.documentElement.dataset.theme=localStorage.getItem("portfolio-theme")==="light"?"light":"dark";const s=localStorage.getItem("portfolio-style");document.documentElement.dataset.style=["editorial","technical","studio"].includes(s)?s:"editorial"}catch(e){document.documentElement.dataset.theme="dark";document.documentElement.dataset.style="editorial"}`,
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
