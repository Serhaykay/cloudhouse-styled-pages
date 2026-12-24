import React from "react";
import { PiArrowRightBold, PiCheckBold } from "react-icons/pi";

export const primaryClass =
  "group/btn inline-flex items-center justify-between gap-4 rounded-full border border-white/25 py-2 pl-7 pr-2 font-semibold text-white " +
  "bg-[linear-gradient(110deg,#35187A_35%,#6241C4_50%,#35187A_65%)] bg-[length:250%_100%] bg-[position:100%_0] " +
  "shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_14px_32px_-12px_rgba(53,24,122,0.9)] " +
  "transition-all duration-700 hover:-translate-y-0.5 hover:bg-[position:0_0] " +
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7C5CD6]";

export const Arrow = ({ done = false }) => (
  <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-brand transition-transform duration-300 group-hover/btn:-rotate-45">
    {done ? <PiCheckBold /> : <PiArrowRightBold />}
  </span>
);

// A ring that pulses outwards from the main calls to action
export const pulse =
  "relative after:pointer-events-none after:absolute after:inset-0 after:rounded-full after:border-2 after:border-[#7C5CD6] after:opacity-0 motion-safe:after:animate-ring";
