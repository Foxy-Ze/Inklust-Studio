import React from "react";

export default function EditorialImage({ src, alt, className = "" }) {
  return (
    <div className={`relative overflow-hidden group cursor-crosshair ${className}`}>
      {/* The Halftone/B&W Layer */}
      <img 
        src={src} 
        alt={alt} 
        className="w-full h-full object-cover grayscale contrast-125 brightness-90 
                   group-hover:grayscale-0 group-hover:contrast-100 group-hover:brightness-100 
                   transition-all duration-700 ease-in-out"
        style={{
          // This SVG filter creates the "Printing Press" dot effect
          filter: "url(#halftone) grayscale(1)",
        }}
      />
      
      {/* The "Color Bleed" Overlay */}
      <div className="absolute inset-0 bg-[#1A1A1A]/10 group-hover:bg-transparent transition-colors duration-700"></div>

      {/* SVG Filter Definition (Hidden) */}
      <svg className="hidden">
        <filter id="halftone">
          <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0" />
          <feComponentTransfer>
            <feFuncR type="discrete" tableValues="0 1" />
            <feFuncG type="discrete" tableValues="0 1" />
            <feFuncB type="discrete" tableValues="0 1" />
          </feComponentTransfer>
        </filter>
      </svg>
    </div>
  );
}