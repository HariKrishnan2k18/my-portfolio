import About from "./components/About";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import FloatingDock from "./components/FloatingDock";
import Hero from "./components/Hero";
import MagicCursor from "./components/MagicCursor";
import Portfolio from "./components/Portfolio";
import Preloader from "./components/Preloader";
import ScrollProgress from "./components/ScrollProgress";
import Services from "./components/Services";
import Testimonials from "./components/Testimonials";
import ThemeSettings from "./components/ThemeSettings";
import Topbar from "./components/Topbar";

export default function Home() {
  return (
    <>
      <Preloader />
      <ScrollProgress />
      <Topbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Services />
        <Portfolio />
        <Testimonials />
        <Contact />
      </main>
      <FloatingDock />
      <ThemeSettings />
      <MagicCursor />
    </>
  );
}
