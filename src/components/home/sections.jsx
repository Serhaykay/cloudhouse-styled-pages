import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { PiMinusBold, PiPlusBold } from "react-icons/pi";

import { Arrow, primaryClass, pulse } from "./buttons";
import { Reveal } from "./motion";

export const BOOKING_LINK = "usman-abdulhakeem-olamilekan-olarlemilion-othohh/30min";
export const BOOKING_URL = `https://cal.com/${BOOKING_LINK}`;

export const heading = "font-display text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl";

export const fieldClass =
  "mt-2 w-full rounded-2xl border border-black/15 bg-white px-5 py-4 text-black placeholder:text-black/35 transition focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30";

export const SectionHead = ({ title, text, dark = false }) => (
  <Reveal className="mb-14 max-w-3xl">
    <h2 className={heading}>{title}</h2>
    {text && <p className={`mt-5 max-w-xl text-lg ${dark ? "text-white/65" : "text-black/60"}`}>{text}</p>}
  </Reveal>
);

// The black banner at the top of every inner page, with an optional dimmed photo
export const PageHero = ({ title, text, image, children }) => {
  const reduce = useReducedMotion();
  const rise = (delay) => ({
    initial: reduce ? false : { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.21, 0.65, 0.35, 1] },
  });

  return (
    <header className="relative overflow-hidden bg-black px-6 pb-24 pt-40 text-white md:pb-32 md:pt-52">
      {image && (
        <img src={image} alt="" className="absolute inset-y-0 right-0 h-full w-full object-cover opacity-40 grayscale [mask-image:linear-gradient(to_right,transparent,black_80%)] lg:w-2/3" />
      )}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 [background-image:linear-gradient(rgba(255,255,255,.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.07)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/3 h-[30rem] w-[30rem] rounded-full bg-brand/70 blur-[120px]" />
      <div className="relative mx-auto max-w-6xl">
        <motion.h1 {...rise(0)} className="max-w-4xl font-display text-5xl font-extrabold leading-[1] tracking-tight sm:text-7xl">
          {title}
        </motion.h1>
        {text && (
          <motion.p {...rise(0.12)} className="mt-7 max-w-xl text-lg text-white/70 md:text-xl">
            {text}
          </motion.p>
        )}
        {children && <motion.div {...rise(0.24)} className="mt-10">{children}</motion.div>}
      </div>
    </header>
  );
};

export const Faq = ({ faqs, title = "Questions and answers" }) => {
  const [open, setOpen] = useState(0);

  return (
    <section className="px-6 py-28">
      <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[1fr_1.6fr]">
        <SectionHead title={title} />
        <div className="space-y-3">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.question} className={`rounded-2xl border transition ${isOpen ? "border-black shadow-xl shadow-black/5" : "border-black/10 hover:border-black/40"}`}>
                <h3>
                  <button type="button" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen} aria-controls={`faq-${i}`} className="flex w-full items-center justify-between gap-4 p-5 text-left text-lg font-semibold">
                    {item.question}
                    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition ${isOpen ? "bg-brand text-white" : "bg-mist"}`}>
                      {isOpen ? <PiMinusBold /> : <PiPlusBold />}
                    </span>
                  </button>
                </h3>
                <motion.div id={`faq-${i}`} initial={false} animate={isOpen ? "open" : "closed"} variants={{ open: { height: "auto", visibility: "visible" }, closed: { height: 0, transitionEnd: { visibility: "hidden" } } }} className="overflow-hidden">
                  <div className="px-5 pb-6 text-black/65">{item.answer}</div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export const CallToAction = ({
  title = "Let’s build something amazing together",
  text = "We offer tailored solutions to suit your needs. Book a free consultation with us.",
  label,
}) => (
  <section className="border-t border-black/10 bg-white px-6 py-28 text-center text-black">
    <Reveal className="mx-auto max-w-4xl">
      <h2 className="font-display text-5xl font-extrabold leading-[1.02] tracking-tight md:text-7xl">{title}</h2>
      <p className="mx-auto mt-6 max-w-lg text-lg text-black/60">{text}</p>
      <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <Link to={label ? "/contact" : "/book"} className={`${primaryClass} ${pulse}`}>{label || "Book a free consultation"}<Arrow /></Link>
        <Link to={label ? "/book" : "/contact"} className="inline-flex items-center justify-center rounded-full border-2 border-black px-7 py-4 font-semibold transition hover:bg-black hover:text-white">
          {label ? "Book a call" : "Send a message"}
        </Link>
      </div>
    </Reveal>
  </section>
);
