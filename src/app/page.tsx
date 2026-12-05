import ScrollProgress from "@/components/ScrollProgress";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProjectList from "@/components/ProjectList";
import Experience from "@/components/Experience";
import CoreStack from "@/components/CoreStack";
import About from "@/components/About";
import Journey from "@/components/Journey";
import Competencies from "@/components/Competencies";
import Achievements from "@/components/Achievements";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import MobileBottomNav from "@/components/MobileBottomNav";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-surface-canvas text-on-surface">
      <ScrollProgress />
      <Navbar />

      <main className="w-full pt-16 bg-surface-canvas flex-1">
        <div className="max-w-5xl mx-auto w-full px-margin md:px-margin-desktop py-space-xl flex flex-col gap-space-2xl">
          <Hero />
          <ProjectList />
          <Experience />
          <CoreStack />
          <About />
          <Journey />
          <Competencies />
          <Achievements />
          <Contact />
        </div>
      </main>

      <Footer />
      <MobileBottomNav />
    </div>
  );
}
