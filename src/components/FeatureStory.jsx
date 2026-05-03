import React from "react";

export default function FeatureStory() {
  return (
    // Reduced top padding (pt-4) to lift the entire grid higher on the screen
    <section className="min-h-screen pt-4 pb-24 px-6 md:px-12 bg-[#F5F5F0] border-t border-[#1A1A1A]/10 relative overflow-hidden">
      
      <div className="absolute -bottom-10 -right-10 pointer-events-none opacity-[0.03] select-none z-0">
        <span className="text-[35vw] font-black tracking-tighter leading-none text-[#1A1A1A]">XXVI</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start max-w-7xl mx-auto relative z-10">
        
        <div className="md:col-span-8">
          
          <h2 className="text-5xl md:text-8xl font-black italic mb-4 leading-[0.9] tracking-tighter text-[#1A1A1A]">
            The Art of <br /> Permanent <br /> Expression.
          </h2>

          {/* Compressed the vertical shelf (py-6 my-6 instead of 8/10) to lift content */}
          <p className="text-xl md:text-2xl font-medium mb-6 leading-snug border-y border-[#1A1A1A] py-6 my-6 text-[#1A1A1A]">
            Inklust is a sanctuary for the heritage craft of tattooing, treating 
            every human canvas as a high-end editorial publication.
          </p>
          
          <div className="columns-1 md:columns-2 gap-12 text-lg leading-relaxed text-justify text-[#1A1A1A] antialiased">
            <p className="mb-6 first-letter:text-8xl first-letter:font-black first-letter:mr-3 first-letter:float-left first-letter:leading-[0.8] first-letter:pt-2">
              Founded on the principles of minimalist editorial design and precision 
              ink-work, we prioritize the "brand identity" of the individual. Our 
              artists are curators of identity, specializing in custom black-work 
              that bridges the gap between vintage craftsmanship and modern aesthetics.
            </p>
            
            {/* Reduced mb-2 here to close the gap marked by your red line */}
            <p className="mb-2">
              Every needle stroke is a deliberate act of storytelling. In this volume, 
              we explore the intersection of technical architecture and skin-bound art, 
              where the "Printing Press" effects of our process leave a lasting mark 
              on the culture of the craft.
            </p>

            <p>
              The studio operates under a "Mouna" (silence) philosophy during the 
              active session, allowing the rhythmic hum of the machine to act as 
              the sole conductor of the creative frequency.
            </p>
          </div>
        </div>

        <aside className="md:col-span-4 sticky top-8">
          <div className="border-t-4 border-[#1A1A1A] pt-4 mb-8">
            <span className="block text-xs font-bold uppercase tracking-[0.3em] mb-4 text-[#1A1A1A]">Archive // 001</span>
            
            <div className="bg-[#1A1A1A] text-[#F5F5F0] p-6 mb-6 rotate-[-1.5deg] shadow-2xl transition-transform hover:rotate-0 duration-500">
              <p className="font-bold text-2xl italic leading-tight">
                "We aren't just tattooing; we are publishing your identity."
              </p>
            </div>

            <div className="space-y-3 text-[10px] uppercase tracking-widest font-bold opacity-80 text-[#1A1A1A]">
              <div className="flex justify-between border-b border-[#1A1A1A]/20 pb-2">
                <span>Medium</span>
                <span>Custom Blackwork</span>
              </div>
              <div className="flex justify-between border-b border-[#1A1A1A]/20 pb-2">
                <span>Curation</span>
                <span>Editorial Studio</span>
              </div>
              <div className="flex justify-between">
                <span>Heritage</span>
                <span>Est. 2026</span>
              </div>
            </div>
          </div>
        </aside>

      </div>
    </section>
  );
}