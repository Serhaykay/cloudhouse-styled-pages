import React from "react";
import { PiCheckBold, PiStorefrontDuotone, PiCreditCardDuotone, PiEnvelopeSimpleDuotone, PiPackageDuotone, PiStarDuotone } from "react-icons/pi";

// Small animated interface drawings, one per service. Decorative only.
const Window = ({ children, className = "" }) => (
  <div className={`overflow-hidden rounded-xl border border-black/10 bg-white shadow-xl shadow-black/10 ${className}`}>
    <div className="flex gap-1.5 border-b border-black/5 px-3 py-2">
      {[0, 1, 2].map((i) => <span key={i} className="h-2 w-2 rounded-full bg-black/15" />)}
    </div>
    {children}
  </div>
);

const Bar = ({ className }) => <span className={`block h-2 rounded-full ${className}`} />;

export const WebVisual = () => (
  <Window className="w-full max-w-lg">
    <div className="grid grid-cols-[1fr_1.1fr]">
      <div className="space-y-2.5 bg-black p-4">
        {["w-2/3 bg-brand", "w-11/12 bg-white/30", "ml-3 w-3/4 bg-white/30", "ml-3 w-1/2 bg-[#9B7EEA]", "ml-6 w-2/3 bg-white/30", "w-1/3 bg-brand"].map((c, i) => (
          <span key={i} className={`block h-2 origin-left rounded-full motion-safe:animate-fill ${c}`} style={{ animationDelay: `${i * 0.18}s` }} />
        ))}
      </div>
      <div className="space-y-3 p-4">
        <Bar className="w-1/2 bg-black" />
        <Bar className="w-3/4 bg-black/10" />
        <span className="block h-4 w-16 rounded-full bg-brand" />
        <div className="grid grid-cols-3 gap-2 pt-1">
          {[0, 1, 2].map((i) => <span key={i} className="aspect-square rounded-lg bg-black/[0.07]" />)}
        </div>
      </div>
    </div>
  </Window>
);

const nodes = [
  [PiCreditCardDuotone, "left-[8%] top-[12%]", 40, 30],
  [PiEnvelopeSimpleDuotone, "right-[8%] top-[12%]", 160, 30],
  [PiPackageDuotone, "left-[8%] bottom-[12%]", 40, 130],
  [PiStarDuotone, "right-[8%] bottom-[12%]", 160, 130],
];

export const IntegrationVisual = () => (
  <div className="relative h-44 w-full max-w-xs">
    <svg viewBox="0 0 200 160" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
      {nodes.map(([, , x, y], i) => (
        <path key={i} d={`M100 80 L${x} ${y}`} fill="none" stroke="#35187A" strokeWidth="1.5" strokeDasharray="5 7" className="motion-safe:animate-flow" />
      ))}
    </svg>
    <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl bg-black text-3xl text-white shadow-xl">
      <PiStorefrontDuotone />
    </span>
    {nodes.map(([Icon, position], i) => (
      <span key={i} className={`absolute flex h-11 w-11 items-center justify-center rounded-xl border border-black/10 bg-white text-xl shadow-md ${position}`}>
        <Icon />
      </span>
    ))}
  </div>
);

export const FixVisual = () => (
  <div className="w-full max-w-xs space-y-2.5">
    {["Checkout button fixed", "Broken images restored", "Cart total corrected"].map((text, i) => (
      <div key={text} className="flex items-center gap-3 rounded-xl border border-black/10 bg-white px-3.5 py-3 text-sm font-semibold shadow-md motion-safe:animate-pop" style={{ animationDelay: `${i * 0.5}s` }}>
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand text-xs text-white"><PiCheckBold /></span>
        {text}
      </div>
    ))}
  </div>
);

export const SpeedVisual = () => (
  <div className="w-full max-w-md space-y-3 rounded-xl border border-black/10 bg-white p-5 shadow-xl shadow-black/10">
    {[["Images", "w-11/12"], ["Scripts", "w-4/5"], ["Fonts", "w-2/3"], ["Alt text", "w-full"]].map(([label, width], i) => (
      <div key={label} className="grid grid-cols-[4.5rem_1fr_1rem] items-center gap-3 text-xs font-semibold">
        {label}
        <span className="h-2 overflow-hidden rounded-full bg-black/[0.07]">
          <span className={`block h-full origin-left rounded-full bg-gradient-to-r from-black to-brand motion-safe:animate-fill ${width}`} style={{ animationDelay: `${i * 0.2}s` }} />
        </span>
        <PiCheckBold className="text-brand" />
      </div>
    ))}
  </div>
);

export const AppVisual = () => (
  <div className="flex items-end gap-4 motion-safe:animate-float">
    {["h-44", "h-52"].map((height, i) => (
      <div key={height} className={`w-28 rounded-[1.6rem] border-4 border-black bg-white p-2.5 shadow-2xl shadow-black/20 ${height}`}>
        <span className="mx-auto mb-3 block h-1.5 w-8 rounded-full bg-black" />
        <span className={`block h-16 rounded-xl ${i ? "bg-brand" : "bg-black/10"}`} />
        <div className="mt-3 space-y-2">
          <Bar className="w-full bg-black/80" />
          <Bar className="w-2/3 bg-black/10" />
        </div>
      </div>
    ))}
  </div>
);

export const ThemeVisual = () => (
  <Window className="w-full max-w-sm">
    <div className="space-y-2 p-4">
      <span className="block h-5 rounded-md bg-black" />
      <span className="relative z-10 block h-14 rounded-md bg-brand motion-safe:animate-swap" />
      <span className="block h-14 rounded-md border-2 border-dashed border-black/20 bg-white motion-safe:animate-swap-up" />
      <div className="grid grid-cols-3 gap-2">
        {[0, 1, 2].map((i) => <span key={i} className="h-10 rounded-md bg-black/10" />)}
      </div>
    </div>
  </Window>
);
