import { PILLARS } from '../data/salonData';

export default function PillarsMarquee() {
  const repeated = [...PILLARS, ...PILLARS, ...PILLARS, ...PILLARS];

  return (
    <div
      className="bg-[#0E0D0B] border-y border-[#C6A45C]/25 py-4 overflow-hidden select-none"
      aria-hidden="true"
    >
      <div className="animate-marquee flex items-center">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center shrink-0">
            <span className="px-7 sm:px-9 text-[11px] uppercase tracking-[0.28em] text-[#DFC488]/90 font-light">
              {item}
            </span>
            <span className="w-1.5 h-1.5 rotate-45 border border-[#C6A45C]/70" />
          </div>
        ))}
      </div>
    </div>
  );
}
