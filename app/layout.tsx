import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jaya Prabha | Forward Deployed Engineer",
  description: "Ask me about my work.",
  openGraph: {
    title: "Jaya Prabha | Forward Deployed Engineer",
    description: "Ask me about my work.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Ask me about my work. Jaya Prabha | Forward Deployed Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jaya Prabha | Forward Deployed Engineer",
    description: "Ask me about my work.",
    images: ["/og-image.png"],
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@700;800&family=Instrument+Sans:wght@400;500&family=JetBrains+Mono:wght@400;500&display=swap"
        />
      </head>
      <body>
        {children}
        <span className="cornerMark" aria-hidden="true">
          J
        </span>
      </body>
    </html>
  );
}
