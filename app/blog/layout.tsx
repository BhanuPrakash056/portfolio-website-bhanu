import type { ReactNode } from "react";
import Footer from "@/components/footer";
import Navigation from "@/components/navigation";
import "./blog.css";

export default function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <div className="blog-shell flex min-h-screen flex-col bg-background">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-background focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <Navigation />
      <main
        id="content"
        tabIndex={-1}
        className="w-full flex-1 px-4 pb-24 pt-28 outline-none sm:px-6 md:pt-36"
      >
        {children}
      </main>
      <Footer />
    </div>
  );
}
