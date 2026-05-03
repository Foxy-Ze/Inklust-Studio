export default function Masthead() {
  return (
    <header className="h-screen p-6 md:p-12 flex flex-col justify-between border-b-4 border-[#1A1A1A] bg-[#F5F5F0]">
      <div className="flex justify-between items-end text-sm font-bold tracking-widest uppercase">
        <div className="underline decoration-1 underline-offset-4">Volume 01</div>
        <div className="italic">The Zine Edition</div>
        <div>Est. 2026</div>
      </div>

      <h1 className="text-[#1A1A1A] text-[clamp(4rem,18vw,22rem)] leading-[0.75] text-center font-black tracking-tighter uppercase">
        INKLUST
      </h1>

      <div className="flex justify-between items-center border-t border-[#1A1A1A] pt-4 text-xs font-bold uppercase tracking-[0.2em]">
        <span>Traditional Craftsmanship</span>
        <span>•</span>
        <span>High-End Tattooing</span>
        <span>•</span>
        <span>Editorial Showcase</span>
      </div>
    </header>
  );
}