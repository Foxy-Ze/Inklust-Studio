import React from "react";
import EditorialImage from "./EditorialImage";

export default function Classifieds() {
  return (
    <section className="min-h-screen py-10 px-6 md:px-12 bg-[#F5F5F0] border-t-4 border-[#1A1A1A] flex flex-col justify-start overflow-hidden">
      <div className="max-w-6xl mx-auto w-full relative h-[900px] md:h-[850px]">
        
        {/* Section Header */}
        <div className="text-center mb-16 rotate-[-1deg] absolute top-0 left-1/2 -translate-x-1/2 z-0 w-full">
          <h3 className="text-5xl md:text-7xl font-black uppercase tracking-tighter border-y-4 border-[#1A1A1A] inline-block py-2 px-6 bg-white shadow-[8px_8px_0px_rgba(26,26,26,1)]">
            The Classifieds
          </h3>
          <p className="mt-4 text-xs font-bold uppercase tracking-[0.6em] opacity-60">
            Commission Available // India Issue 01
          </p>
        </div>

        {/* AD 01: THE "WANTED" CUTOUT */}
        <div className="w-[300px] md:w-[320px] absolute top-[140px] left-0 md:left-[5%] z-20 
                        bg-white p-5 border border-[#1A1A1A]/10 
                        rotate-[-3deg] shadow-[15px_15px_30px_rgba(0,0,0,0.15)] 
                        hover:rotate-0 transition-transform duration-500">
          
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-28 h-8 bg-[#1A1A1A]/10 backdrop-blur-sm border border-white/20 rotate-2 z-30"></div>
          
          <EditorialImage 
            src="https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?q=80&w=500" 
            alt="Ink Detail"
            className="w-full h-36 mb-4 grayscale border border-[#1A1A1A]/5"
          />
          
          <span className="bg-[#1A1A1A] text-[#F5F5F0] text-[10px] px-2 py-1 uppercase font-bold tracking-widest">Wanted</span>
          <h4 className="text-2xl font-black mt-3 uppercase tracking-tighter leading-none">New Canvas <br/> for Archive</h4>
          <p className="mt-3 text-[11px] font-mono leading-relaxed opacity-80">
            Seeking individuals with a commitment to the craft. Custom blackwork sessions opening Summer 2026.
          </p>
          <div className="mt-4 pt-3 border-t border-dashed border-[#1A1A1A]/30 text-center">
            <span className="text-[10px] font-bold uppercase tracking-widest italic cursor-pointer hover:underline">Apply via ink-link</span>
          </div>
        </div>

        {/* AD 02: THE "MOUNA" RITUAL (Centerpiece) */}
        <div className="absolute top-[180px] left-1/2 -translate-x-1/2 w-[340px] z-30 
                        bg-[#1A1A1A] text-[#F5F5F0] 
                        rotate-[1.5deg] shadow-[25px_25px_60px_rgba(0,0,0,0.4)] 
                        hover:rotate-0 transition-all duration-500">
          
          <EditorialImage 
            src="https://images.unsplash.com/photo-1590247813693-5541d1c609fd?q=80&w=800" 
            alt="Studio Session"
            className="w-full h-40 object-cover grayscale brightness-50"
          />

          <div className="p-8">
            <h4 className="text-4xl font-black uppercase italic leading-none mb-4">
              Book Your <br/> Ritual
            </h4>
            <p className="text-[10px] uppercase tracking-[0.2em] mb-6 opacity-60">
              "Mouna" (Silence) sessions. A meditative approach to tattooing.
            </p>
            <div className="border-2 border-dashed border-[#F5F5F0]/50 p-4 text-center hover:bg-[#F5F5F0] hover:text-[#1A1A1A] transition-all cursor-pointer">
              <button className="w-full py-3 border border-[#F5F5F0] hover:border-[#1A1A1A] uppercase font-bold text-xs tracking-widest">
                Reserve Canvas
              </button>
            </div>
          </div>
        </div>

        {/* AD 03: THE "TORN" SIDEBAR (Lost & Found) */}
        <div className="absolute top-[520px] right-0 md:right-[5%] w-72 z-10 
                        bg-[#F5F5F0] p-6 border-2 border-[#1A1A1A] 
                        rotate-[-4deg] shadow-[10px_10px_20px_rgba(0,0,0,0.1)]">
            
           <EditorialImage 
            src="https://images.unsplash.com/photo-1562967914-608f134c672e?q=80&w=400" 
            alt="Piercing Art"
            className="w-full h-28 mb-4 grayscale"
          />

          <div className="space-y-4">
            <div className="pb-3 border-b border-[#1A1A1A]/20">
              <h5 className="font-bold uppercase text-[10px] tracking-widest mb-1 italic">Lost & Found</h5>
              <p className="text-xs font-mono">Found: One original identity. Lost: The fear of the needle.</p>
            </div>
            <div className="bg-[#1A1A1A] text-[#F5F5F0] p-3 text-center text-[10px] font-bold uppercase tracking-tighter">
              "Ink is the only thing we take with us."
            </div>
          </div>
        </div>

        {/* Handwritten Outro */}
        <div className="absolute bottom-[20px] left-0 w-full text-center rotate-[-1deg] opacity-40">
          <p className="font-serif italic text-2xl">End of Vol 01 — Published in India</p>
        </div>

      </div>
    </section>
  );
}