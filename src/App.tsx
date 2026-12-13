import { MotionConfig } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";
import { About } from "./components/About";
import { Certifications } from "./components/Certifications";
import { Contact } from "./components/Contact";
import { CursorGlow, ScrollProgressBar } from "./components/CursorGlow";
import { DataNetworkBackground } from "./components/DataNetworkBackground";
import { DigitalFootprint } from "./components/DigitalFootprint";
import { Experience } from "./components/Experience";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { Preloader } from "./components/Preloader";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { PORTFOLIO_DATA } from "./data/portfolioData";

function isKnownRoute(pathname: string): boolean {
  if (pathname === "/" || pathname === "" || pathname === "/index.html") {
    return true;
  }
  const match = pathname.match(/^\/projects\/([^/]+)\/?$/);
  if (match) {
    return PORTFOLIO_DATA.projects.items.some((item) => item.id === match[1]);
  }
  return false;
}

export function App() {
  const [notFound, setNotFound] = useState<boolean>(() =>
    typeof window !== "undefined" ? !isKnownRoute(window.location.pathname) : false
  );

  useEffect(() => {
    const onPopState = () => {
      setNotFound(!isKnownRoute(window.location.pathname));
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  if (notFound) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#070912] px-6 text-center text-white">
        <span className="rounded-full border border-[#00D4FF]/35 bg-[#00D4FF]/10 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-[#00D4FF]">
          404 &mdash; Route Not Found
        </span>
        <h1 className="mt-5 font-display text-4xl font-bold tracking-tight sm:text-5xl">
          Dataset Path Missing
        </h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-[#CBD5E1]">
          The page you requested does not exist on Aditya Bhoi&apos;s Data Analytics portfolio.
        </p>
        <button
          type="button"
          onClick={() => {
            window.history.pushState(null, "", "/");
            setNotFound(false);
          }}
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00D4FF] to-[#8B5CF6] px-5 py-3 text-sm font-bold text-[#070912]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return to Portfolio</span>
        </button>
      </div>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <Preloader />
      <DataNetworkBackground />
      <CursorGlow />
      <ScrollProgressBar />
      <Navbar />
      <main id="main-content" className="relative overflow-x-clip">
        <Hero />
        <DigitalFootprint />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}

export default App;
