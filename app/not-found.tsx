import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/footer";
import Navigation from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { AUTHOR } from "@/lib/site";
import "./not-found.css";

export const metadata: Metadata = { title: `Page not found | ${AUTHOR}` };

const NotFound = () => (
  <>
    <Navigation />
    <main className="lost">
      <p className="lost-code" aria-hidden="true">
        4<i />4
      </p>
      <div>
        <h1>This page doesn’t exist.</h1>
        <div className="buttons">
          <Button asChild size="lg" variant="inverse">
            <Link href="/">Go to the home page</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/#projects">See my projects</Link>
          </Button>
        </div>
      </div>
    </main>
    <Footer />
  </>
);

export default NotFound;
