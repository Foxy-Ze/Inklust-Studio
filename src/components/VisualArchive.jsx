import React from "react";
import EditorialImage from "./EditorialImage";

// Assets mapped to your local JPG files
import earMan from "../assets/Ear pierced man.jpg";
import earWoman from "../assets/Ear pierced woman.jpg";
import eyebrow from "../assets/Eyebrow pierce.jpg";
import handTatt from "../assets/Hand tattoo.jpg";
import randomImg from "../assets/Random.jpg";
import sideView from "../assets/Side view.jpg";
import studio from "../assets/Studio.jpg";

export default function VisualArchive() {
  const archivePhotos = [
    { 
      src: sideView, 
      alt: "Side View Composition", 
      pos: "top-[2%] left-[2%]", 
      rot: "-5deg", 
      z: "z-10" 
    },
    { 
      src: earWoman, 
      alt: "Ear Curation Woman", 
      pos: "top-[5%] right-[5%]", 
      rot: "3deg", 
      z: "z-10" 
    },
    { 
      src: eyebrow, 
      alt: "Eyebrow Placement", 
      pos: "top-[38%] left-[4%]", 
      rot: "-2deg", 
      z: "z-20" 
    },
    { 
      src: handTatt, 
      alt: "Hand Tattoo Detail", 
      pos: "top-[42%] right-[6%]", 
      rot: "6deg", 
      z: "z-20" 
    },
    { 
      src: randomImg, 
      alt: "Studio Process", 
      pos: "bottom-[5%] left-[6%]", 
      rot: "-4deg", 
      z: "z-30" 
    },
    { 
      src: earMan, 
      alt: "Ear Curation Man", 
      pos: "bottom-[10%] right-[8%]", 
      rot: "2deg", 
      z: "z-30" 
    },
    { 
      src: studio, 
      alt: "Inklust Studio Environment", 
      pos: "top-[22%] left-[34%]", 
      rot: "-1deg", 
      z: "z-0" 
    },
  ];

  const romanBackgrounds = [
    { val: "MMXXVI", pos: "top-[15%] left-[20%]", size: "text-9xl" },
    { val: "IX", pos: "top-[60%] right-[15%]", size: "text-8xl" },
    { val: "IV", pos: "bottom-[10%] left-[10%]", size: "text-7xl" },
    { val: "XII", pos: "top-[5%] right-[30%]", size: "text-9xl" },
  ];

  return (
    <section className="min-h-screen p-6 md:p-12 bg-[#F5F5F0] relative overflow-hidden flex items-center justify-center">
      
      {/* 1. LAYERED BACKGROUND: Roman Numerals (Ghost Marks) */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        {romanBackgrounds.map((num, i) => (
          <span 
            key={i} 
            className={`absolute ${num.pos} ${num.size} font-black text-[#1A1A1A] opacity-[0.03] tracking-tighter`}
          >
            {num.val}
          </span>
        ))}
        {/* Main Section Background Branding */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.02]">
          <h2 className="text-[30vw] font-black uppercase leading-none text-[#1A1A1A]">
            ARCHIVE
          </h2>
        </div>
      </div>

      {/* 2. THE EXPLODED COLLAGE CANVAS */}
      <div className="relative w-full h-full max-w-screen-2xl mx-auto min-h-[90vh]">
        
        {archivePhotos.map((photo, i) => (
          <div 
            key={i} 
            className={`absolute ${photo.pos} ${photo.z} w-52 md:w-[300px] p-2 bg-white shadow-[20px_20px_60px_rgba(0,0,0,0.1)] border border-[#1A1A1A]/5 transition-transform duration-500 hover:scale-105 hover:z-50`}
            style={{ transform: `rotate(${photo.rot})` }}
          >
            {/* Masking tape visual */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-7 bg-[#1A1A1A]/5 backdrop-blur-sm border border-white/10 rotate-[-1deg] z-20"></div>
            
            {/* The Image component handles the hover Reveal effect */}
            <EditorialImage 
              src={photo.src} 
              alt={photo.alt} 
              className="w-full aspect-[4/5] object-cover"
            />
            
            <div className="mt-3 flex justify-between items-center text-[10px] font-bold uppercase tracking-[0.2em] text-[#1A1A1A]/40">
              <span>Curation // 00{i + 1}</span>
              <span>Ref: {photo.val || 'INK-26'}</span>
            </div>
          </div>
        ))}

        {/* 3. CENTERPIECE LABEL (Floating above the chaos) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[100] pointer-events-none">
          <div className="bg-[#1A1A1A] text-[#F5F5F0] px-12 py-6 rotate-[-1deg] shadow-[20px_20px_0px_rgba(26,26,26,0.1)]">
            <h3 className="text-5xl font-black uppercase italic tracking-tighter leading-none text-center">
              Proof of Craft
              <span className="block text-xs font-bold uppercase tracking-[0.5em] mt-3 not-italic opacity-60 text-center">
                Issue 01 // Archive
              </span>
            </h3>
          </div>
        </div>

      </div>
    </section>
  );
}