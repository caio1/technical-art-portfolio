import type { Metadata } from "next";
import "./globals.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://caio-lopes-technical-art.caio-w34.chatgpt.site";
const metadataBase = new URL(siteUrl.endsWith("/") ? siteUrl : `${siteUrl}/`);

export const metadata: Metadata = {
  metadataBase,
  title: "Caio Lopes — Senior Technical Artist",
  description:
    "Portfolio of Caio Lopes, a Senior Technical Artist working across Unity tools, AI-assisted workflows, optimization, shaders, and game production.",
  openGraph: {
    title: "Caio Lopes — Senior Technical Artist",
    description:
      "Tools, pipelines, shaders, optimization, and technical art for game production.",
    type: "website",
    images: ["og.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Caio Lopes — Senior Technical Artist",
    description:
      "Tools, pipelines, shaders, optimization, and technical art for game production.",
    images: ["og.png"],
  },
  icons: {
    icon: `${basePath}/favicon.svg`,
    shortcut: `${basePath}/favicon.svg`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-template="feed">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{document.documentElement.dataset.theme=localStorage.getItem("portfolio-theme")==="light"?"light":"dark"}catch(e){document.documentElement.dataset.theme="dark"}`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
