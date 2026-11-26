import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = "https://www.foundrycodeworks.com";
const title = "Foundry Codeworks — Web & Software Development, Burlington ON";
const description =
  "Foundry Codeworks is a web & software development studio in Burlington, Ontario. Websites, custom software and ongoing support — designed and coded in-house by a developer, not resold from a template shop.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "web developer Burlington",
    "software developer Burlington Ontario",
    "custom website development Halton",
    "web development Oakville",
    "web development Milton",
    "custom software development Ontario",
  ],
  authors: [{ name: "Foundry Codeworks" }],
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Foundry Codeworks",
    title,
    description,
    locale: "en_CA",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Archivo:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400&family=JetBrains+Mono:wght@400;500;700&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
