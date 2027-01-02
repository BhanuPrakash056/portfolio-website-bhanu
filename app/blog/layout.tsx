import type { ReactNode } from "react";
import Footer from "@/components/footer";
import Navigation from "@/components/navigation";
import "./blog.css";

export default function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <div className="blog-shell flex min-h-screen flex-col bg-background">
      <a
        href="#content"
        className="skip-link"
      >
        Skip to content
      </a>
      <Navigation />
      <main
        id="content"
        tabIndex={-1}
        className="w-full flex-1 px-(--gutter) pb-24 pt-14 outline-none md:pt-24"
      >
        {children}
      </main>
      <Footer />
    </div>
  );
}
