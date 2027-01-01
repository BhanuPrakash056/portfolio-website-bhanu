import type React from "react";
import type { Metadata } from "next";
import { Anek_Latin, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import ErrorBoundary from "@/components/error-boundary";
import ThemeScript from "@/components/theme-script";
import { EMAIL, EMPLOYER, JOB_TITLE } from "@/lib/resume";
import { SITE_URL } from "@/lib/site";
import { THEME_COLOR } from "@/lib/theme";
import "./globals.css";

const anek = Anek_Latin({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-anek",
  axes: ["wdth"],
});
const geistMono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-mono",
  // Only code in blog posts uses it, so it must not hold up the first screen
  preload: false,
});

const TITLE = `Bhanu Prakash R | ${JOB_TITLE} at ${EMPLOYER}`;
const DESCRIPTION = `Bhanu Prakash R is a ${JOB_TITLE} at ${EMPLOYER} in Bengaluru, and a full-stack developer who works with React, Next.js, Node.js, cloud and AI agents. See the story, projects and experience.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  applicationName: "Bhanu Prakash R Portfolio",
  category: "technology",
  referrer: "origin-when-cross-origin",
  keywords: [
    "Bhanu Prakash R",
    "Senior Platform Engineer",
    "Full Stack Software Engineer",
    "Full Stack Developer",
    "React Developer",
    "Next.js Developer",
    "TypeScript",
    "Node.js",
    "DevOps Engineer",
    "AWS",
    "Cloud Engineer",
    "Software Engineer Elanco",
    "Portfolio",
    "Bangalore Software Engineer",
    "India Developer",
  ],
  authors: [
    { name: "Bhanu Prakash R", url: "https://github.com/BhanuPrakash056" },
  ],
  creator: "Bhanu Prakash R",
  publisher: "Bhanu Prakash R",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: "Bhanu Prakash R Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: TITLE,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.png"],
    creator: "@bhanuprakash_r",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      {
        url: "/favicon.ico",
        sizes: "any",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
  },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=5"
        />
        <meta
          name="theme-color"
          content={THEME_COLOR.light}
          suppressHydrationWarning
        />
        <ThemeScript />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="BP Portfolio" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/svg+xml" href="/icon.svg" />
        {/* JSON-LD: Person schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Bhanu Prakash R",
              url: SITE_URL,
              image: `${SITE_URL}/og-image.png`,
              jobTitle: JOB_TITLE,
              worksFor: {
                "@type": "Organization",
                name: EMPLOYER,
                url: "https://www.elanco.com",
              },
              sameAs: [
                "https://github.com/BhanuPrakash056",
                "https://linkedin.com/in/bhanuprakash-r",
              ],
              email: EMAIL,
              knowsAbout: [
                "React",
                "Next.js",
                "TypeScript",
                "Node.js",
                "AWS",
                "DevOps",
                "Kubernetes",
                "Docker",
                "PostgreSQL",
              ],
            }),
          }}
        />
        {/* JSON-LD: WebSite schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Bhanu Prakash R Portfolio",
              url: SITE_URL,
              description: DESCRIPTION,
              author: {
                "@type": "Person",
                name: "Bhanu Prakash R",
              },
            }),
          }}
        />
      </head>
      <body className={`${anek.variable} ${geistMono.variable} antialiased`}>
        <ErrorBoundary>{children}</ErrorBoundary>
        <Analytics />
      </body>
    </html>
  );
}
