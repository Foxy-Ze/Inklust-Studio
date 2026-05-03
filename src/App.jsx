import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Modular Components
import Masthead from "./components/Masthead";
import FeatureStory from "./components/FeatureStory";
import DailyBrief from "./components/DailyBrief";
import Classifieds from "./components/Classifieds";
import TattooCursor from "./components/TattooCursor";
import VisualArchive from "./components/VisualArchive";

gsap.registerPlugin(ScrollTrigger);

function App() {
  const containerRef = useRef(null);

  useEffect(() => {
    const sections = gsap.utils.toArray(".zine-page");
    
    sections.forEach((section, i) => {
      // THE PAGE FLIP MECHANIC
      // Each page pins itself at the top. The next page slides OVER it.
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        pin: true, 
        pinSpacing: false, // This allows the "stacking" effect
      });
      
      // THE RECEDING EFFECT
      // As you scroll to the NEXT page, the CURRENT page shrinks and fades
      if (i !== sections.length - 1) {
        gsap.to(section, {
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom 20%",
            scrub: 0.5,
          },
          scale: 0.98,
          opacity: 0,
          filter: "blur(8px)",
        });
      }
    });

    return () => ScrollTrigger.getAll().forEach(t => t.kill());
  }, []);

  return (
    <div ref={containerRef} className="bg-[#F5F5F0] cursor-none">
      <TattooCursor />
      {/* Each section must have the 'zine-page' class for the engine to work */}
      <section className="zine-page">
        <Masthead />
      </section>
      
      <section className="zine-page">
        <FeatureStory />
      </section>
      
      <section className="zine-page">
        <VisualArchive />
      </section>
      
      <section className="zine-page">
        <DailyBrief />
      </section>

      <section className="zine-page">
        <Classifieds />
      </section>

      <section className="zine-page">
        <TattooCursor />
      </section>
    </div>
  );
}

export default App;