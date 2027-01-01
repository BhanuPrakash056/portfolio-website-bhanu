import type React from "react";
import type { Metadata } from "next";
import { Anek_Latin, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import ErrorBoundary from "@/components/error-boundary";
import { ThemeProvider } from "@/components/theme-provider";
import { SITE_URL } from "@/lib/site";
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
});

export const metadata: Metadata = {
  title:
    "Bhanu Prakash R | Full Stack Software Engineer, React Developer, Next.js Developer",
  description:
    "Bhanu Prakash R is a Full Stack Software Engineer, React Developer, and Next.js Developer at Elanco specializing in TypeScript, Node.js, AWS, and DevOps. Explore projects, experience, and skills.",
  applicationName: "Bhanu Prakash R Portfolio",
  category: "technology",
  referrer: "origin-when-cross-origin",
  keywords: [
    "Bhanu Prakash R",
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
  authors: [{ name: "Bhanu Prakash R", url: "https://github.com/BhanuPrakash056" }],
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
    title:
      "Bhanu Prakash R | Full Stack Software Engineer, React Developer, Next.js Developer",
    description:
      "Professional portfolio of a Full Stack Software Engineer, React Developer, and Next.js Developer focused on DevOps and cloud technologies.",
    url: SITE_URL,
    siteName: "Bhanu Prakash R Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Bhanu Prakash R - Full Stack Developer",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Bhanu Prakash R | Full Stack Software Engineer, React Developer, Next.js Developer",
    description:
      "Professional portfolio of a Full Stack Software Engineer, React Developer, and Next.js Developer focused on DevOps and cloud technologies.",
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
          content="#f3f6f5"
          media="(prefers-color-scheme: light)"
        />
        <meta
          name="theme-color"
          content="#0e1613"
          media="(prefers-color-scheme: dark)"
        />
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
              jobTitle: "Senior Engineer, Platform Engineering",
              worksFor: {
                "@type": "Organization",
                name: "Elanco",
                url: "https://www.elanco.com",
              },
              sameAs: [
                "https://github.com/BhanuPrakash056",
                "https://linkedin.com/in/bhanuprakash-r",
              ],
              email: "bp71712@gmail.com",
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
              description:
                "Portfolio of Bhanu Prakash R — Full Stack Software Engineer specializing in React, Next.js, and cloud technologies.",
              author: {
                "@type": "Person",
                name: "Bhanu Prakash R",
              },
            }),
          }}
        />
      </head>
      <body
        className={`${anek.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <ErrorBoundary>{children}</ErrorBoundary>
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
