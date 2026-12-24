import React, { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

// An illustration of a made-up store, showing the kind of fixes we make.
const products = [
  ["Clay mug", "$18", <path key="m" d="M22 26h28v26a8 8 0 0 1-8 8H30a8 8 0 0 1-8-8V26Zm28 6h6a9 9 0 0 1 0 18h-6v-6h6a3 3 0 0 0 0-6h-6v-6Z" />],
  ["Table lamp", "$64", <path key="l" d="M28 14h24l10 26H18l10-26Zm9 26h6v20h12v6H25v-6h12V40Z" />],
  ["Plant pot", "$24", <path key="p" d="M20 38h40l-6 28H26l-6-28Zm18-4c-14 0-18-8-18-18 12 0 18 6 18 18Zm4 0c0-12 6-18 18-18 0 10-4 18-18 18Z" />],
];

const notes = {
  before: ["A picture fails to load", "The buy button is easy to miss", "The layout is crowded and uneven"],
  after: ["Every picture loads", "The buy button is clear", "The layout fits a phone and a desktop"],
};

const StoreDemo = () => {
  const reduceMotion = useReducedMotion();
  const [view, setView] = useState("before");
  const [touched, setTouched] = useState(false);
  const fixed = view === "after";

  // Show the fix once on load, unless the visitor has already chosen a view
  useEffect(() => {
    if (touched || reduceMotion) return undefined;
    const timer = setTimeout(() => setView("after"), 2200);
    return () => clearTimeout(timer);
  }, [touched, reduceMotion]);

  const choose = (next) => {
    setTouched(true);
    setView(next);
  };

  return (
    <figure className="text-ink">
      <div role="group" aria-label="Compare the sample store" className="mb-3 inline-flex rounded-full bg-white/15 p-1">
        {[["before", "Before our work"], ["after", "After our work"]].map(([key, label]) => (
          <button
            key={key}
            type="button"
            aria-pressed={view === key}
            onClick={() => choose(key)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand ${view === key ? "bg-white text-ink" : "text-white"}`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl bg-white shadow-2xl shadow-ink/40">
        <div className="flex items-center gap-1.5 border-b border-slate-200 bg-slate-100 px-4 py-2.5">
          {[0, 1, 2].map((i) => <span key={i} className="h-2.5 w-2.5 rounded-full bg-slate-300" />)}
          <span className="ml-3 flex-1 rounded-md bg-white px-3 py-1 text-xs text-slate-500">sample-store.example</span>
        </div>

        <div aria-hidden="true" className="p-4 sm:p-5">
          <div className={`flex items-center justify-between transition-all duration-500 ${fixed ? "" : "flex-wrap gap-1"}`}>
            <span className={`font-bold ${fixed ? "font-display text-lg" : "font-serif text-2xl text-neutral-700 underline"}`}>Sample Store</span>
            <span className={`text-xs ${fixed ? "text-slate-500" : "text-neutral-700"}`}>Shop&nbsp;&nbsp;About&nbsp;&nbsp;Cart&nbsp;(0)</span>
          </div>

          <div className={`mt-4 transition-all duration-500 ${fixed ? "rounded-xl bg-mist p-5" : "border-4 border-double border-neutral-500 bg-neutral-300 p-2"}`}>
            <p className={`font-bold leading-tight ${fixed ? "font-display text-2xl" : "text-center font-serif text-lg text-neutral-800"}`}>
              {fixed ? "Things for a calmer home" : "HUGE SALE!!! BUY NOW!!! LIMITED!!!"}
            </p>
            <span className={`mt-3 inline-block font-semibold transition-all duration-500 ${fixed ? "rounded-full bg-brand px-5 py-2 text-sm text-white" : "text-[10px] text-neutral-700 underline"}`}>
              Shop the collection
            </span>
          </div>

          <div className={`mt-4 grid grid-cols-3 transition-all duration-500 ${fixed ? "gap-3" : "gap-1"}`}>
            {products.map(([name, price, shape], i) => {
              const broken = !fixed && i === 1;
              return (
                <div key={name} className={!fixed && i === 2 ? "translate-y-4" : ""}>
                  <div className={`flex aspect-square items-center justify-center ${broken ? "border border-slate-400 text-xs text-slate-500" : "rounded-lg bg-mist"}`}>
                    {broken ? "⌧ image" : <svg viewBox="0 0 80 80" className="h-3/4 w-3/4 fill-brand">{shape}</svg>}
                  </div>
                  <p className="mt-2 text-xs font-semibold sm:text-sm">{name}</p>
                  <p className="text-xs text-slate-500">{price}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <figcaption className="mt-4 text-sm text-white/90">
        <ul className="space-y-1" aria-live="polite">
          {notes[view].map((note) => (
            <li key={note} className="flex items-center gap-2.5">
              <span className={`h-2 w-2 rounded-full ${fixed ? "bg-[#9B7EEA]" : "bg-white/40"}`} />
              {note}
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-white/70">An illustration with a made-up store.</p>
      </figcaption>
    </figure>
  );
};

export default StoreDemo;
