import React from "react";

export default function DailyBrief() {
  const services = [
    {
      category: "Custom Ink",
      headline: "The Anatomy of Blackwork: A New Standard",
      date: "May 03, 2026",
      desc: "Our artists are currently pioneering a technique that treats high-contrast ink as a structural element. Every piece is a commissioned archive of the individual's journey.",
    },
    {
      category: "Precision Piercing",
      headline: "The Curated Ear: Editorial Placement",
      date: "Spring Issue",
      desc: "Moving beyond standard procedures, our piercing studio focuses on architectural alignment. We use only high-end, hypoallergenic metals that age as gracefully as the craft itself.",
    },
    {
      category: "Aftercare Archive",
      headline: "The Preservation of the Heritage Craft",
      date: "Urgent News",
      desc: "The ritual does not end at the needle. Our curated aftercare protocols ensure the 'ink-bleed' remains sharp and the parchment—your skin—remains healthy for the long term.",
    },
  ];

  return (
    <section className="min-h-screen p-6 md:p-12 bg-[#F5F5F0] border-t-2 border-[#1A1A1A]">
      <div className="max-w-7xl mx-auto">
        
        {/* News Header */}
        <div className="flex flex-col md:flex-row justify-between items-baseline border-b border-[#1A1A1A] pb-4 mb-12">
          <h3 className="text-6xl md:text-8xl font-black uppercase tracking-tighter italic">
            Daily Brief
          </h3>
          <span className="text-sm font-bold uppercase tracking-widest opacity-60">
            Services & Current Events // Vol 01
          </span>
        </div>

        {/* 3-Column News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-b border-[#1A1A1A]">
          {services.map((item, index) => (
            <div 
              key={index} 
              className={`p-8 group hover:bg-[#1A1A1A] hover:text-[#F5F5F0] transition-colors duration-500 cursor-default
                ${index !== 2 ? "md:border-r border-[#1A1A1A]" : ""} 
                ${index !== 0 ? "border-t md:border-t-0 border-[#1A1A1A]" : ""}
              `}
            >
              <span className="block text-xs font-black uppercase tracking-[0.3em] mb-8 border-b border-current pb-2 w-fit">
                {item.category}
              </span>
              
              <h4 className="text-3xl font-black leading-[1.1] mb-6 group-hover:italic transition-all">
                {item.headline}
              </h4>
              
              <p className="text-sm italic mb-8 opacity-70 italic">
                {item.date} — Staff Writer
              </p>
              
              <p className="text-lg leading-relaxed text-justify antialiased">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Footer Detail */}
        <div className="mt-8 flex justify-between items-center text-[10px] font-bold uppercase tracking-widest">
          <span>Inklust Press © 2026</span>
          <div className="flex gap-4">
            <span className="animate-pulse">● Live Archive</span>
            <span>Ref No. 772-INK</span>
          </div>
        </div>

      </div>
    </section>
  );
}