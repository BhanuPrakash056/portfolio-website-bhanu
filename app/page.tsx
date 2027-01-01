import Contact from "@/components/contact";
import Experience from "@/components/experience";
import Footer from "@/components/footer";
import Hackathon from "@/components/hackathon";
import Hero from "@/components/hero";
import LoadingScreen from "@/components/loading-screen";
import Motion from "@/components/motion";
import Navigation from "@/components/navigation";
import Projects from "@/components/projects";
import Skills from "@/components/skills";
import Story from "@/components/story";
import "./home.css";
import "./story.css";

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <a href="#content" className="skip-link">
        Skip to content
      </a>
      <Navigation />
      <main id="content" tabIndex={-1}>
        <Hero />
        <Story />
        <Projects />
        <Hackathon />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
