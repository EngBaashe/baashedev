"use client";

import Hero from "./components/Hero";
import About from "./components/About";
import Achievements from "./components/Achievements";
import Expertise from "./components/Expertise";
import Projects from "./components/Projects";
import Technologies from "./components/Technologies";
import Certifications from "./components/Certifications";  // ← new import
import Contact from "./components/Contact";

export default function Home() {
  return (
    <main className="overflow-hidden">
      <Hero />
      <About />
      <Achievements />
      <Expertise />
      <Projects />
      <Technologies />
      <Certifications />   {/* ← new section */}
      <Contact />
    </main>
  );
}