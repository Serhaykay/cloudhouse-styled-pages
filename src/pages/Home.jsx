import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { toast } from "react-hot-toast";
import {
  PiBrowsersDuotone, PiCheckBold, PiCodeDuotone, PiDeviceMobileDuotone, PiGaugeDuotone, PiLightningDuotone, PiPaintBrushBroadDuotone,
  PiPlugsConnectedDuotone, PiSealCheckDuotone, PiStarFill,
  PiWrenchDuotone,
} from "react-icons/pi";

import Footer from "../components/Footer";
import StoreDemo from "../components/StoreDemo";
import { Arrow, primaryClass, pulse } from "../components/home/buttons";
import PartnerLogos from "../components/home/PartnerLogos";
import { CountUp, Reveal, Spotlight } from "../components/home/motion";
import { AppVisual, FixVisual, IntegrationVisual, SpeedVisual, ThemeVisual, WebVisual } from "../components/home/ServiceVisuals";
import Packages from "../components/CloudhousePackages";
import { CallToAction, Faq, SectionHead, heading } from "../components/home/sections";
import { faqs, testimonials, services } from "../Utils/data";

const AUDIT_ENDPOINT = "https://sheetdb.io/api/v1/6y0ilhmev30cb";

// Drawing, icon and grid width for each service, keyed by its title
const serviceStyle = {
  "Web Development": [WebVisual, PiBrowsersDuotone, "lg:col-span-4"],
  "Shopify Integration": [IntegrationVisual, PiPlugsConnectedDuotone, "lg:col-span-2"],
  "Bug Fixing & Support": [FixVisual, PiWrenchDuotone, "lg:col-span-2"],
  "Page Optimization": [SpeedVisual, PiGaugeDuotone, "lg:col-span-4"],
  "App Development": [AppVisual, PiDeviceMobileDuotone, "lg:col-span-3"],
  "Shopify Theme Set ups": [ThemeVisual, PiPaintBrushBroadDuotone, "lg:col-span-3"],
};

const reasons = [
  [PiLightningDuotone, "Fast delivery", "We ensure your projects are completed on time, every time."],
  [PiSealCheckDuotone, "Shopify experts", "Certified developers ready to take your store to the next level."],
  [PiCodeDuotone, "Clean, modern code", "We write scalable, maintainable code that performs perfectly."],
];

const stats = [
  [2, "Years of industry expertise"],
  [150, "Successful projects delivered"],
  [27, "Countries served"],
  [20, "Partners trust us"],
];

const Hero = () => {
  const reduce = useReducedMotion();
  const rise = (delay) => ({
    initial: reduce ? false : { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.21, 0.65, 0.35, 1] },
  });

  return (
    <section className="relative overflow-hidden bg-black px-6 pb-24 pt-36 text-white md:pt-44">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 [background-image:linear-gradient(rgba(255,255,255,.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.07)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 right-0 h-[36rem] w-[36rem] rounded-full bg-brand/70 blur-[120px]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <motion.h1 {...rise(0)} className="font-display text-5xl font-extrabold leading-[0.98] tracking-tight sm:text-7xl">
            Let’s build your store and elevate your brand
          </motion.h1>
          <motion.p {...rise(0.12)} className="mt-7 max-w-lg text-lg text-white/70 md:text-xl">
            Cloudhouse247 builds, fixes and speeds up Shopify stores, websites and apps.
          </motion.p>
          <motion.div {...rise(0.24)} className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link to="/contact" className={`${primaryClass} ${pulse}`}>Start your project<Arrow /></Link>
            <a href="#audit" className="inline-flex items-center justify-center rounded-full border border-white/25 px-7 py-4 font-semibold transition hover:bg-white hover:text-black">
              Get a free page review
            </a>
          </motion.div>
        </div>
        <motion.div {...rise(0.3)}>
          <StoreDemo />
        </motion.div>
      </div>
    </section>
  );
};

const Services = () => (
  <section className="bg-mist px-6 py-28">
    <div className="mx-auto max-w-6xl">
      <SectionHead title="What we can do for you" text="Everything your store needs, from the first build to ongoing support." />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
        {services.map((item, i) => {
          const [Visual, Icon, span] = serviceStyle[item.title];
          return (
            <Reveal key={item.title} delay={(i % 2) * 0.1} className={span}>
              <Spotlight className="border border-black/10 bg-white hover:border-brand/50 hover:shadow-2xl hover:shadow-brand/10">
                <Link to="/services" className="flex h-full flex-col">
                  <div aria-hidden="true" className="flex h-72 items-center justify-center overflow-hidden bg-gradient-to-b from-mist to-white px-6">
                    <Visual />
                  </div>
                  <div className="flex flex-1 gap-4 p-7">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand text-2xl text-white">
                      <Icon />
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-bold">{item.title}</h3>
                      <p className="mt-1.5 text-black/60">{item.desc}</p>
                    </div>
                  </div>
                </Link>
              </Spotlight>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);

const WhyUs = () => (
  <section className="bg-black px-6 py-28 text-white">
    <div className="mx-auto max-w-6xl">
      <SectionHead dark title="Why stores choose Cloudhouse247" />
      <dl className="mb-16 grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-white/10 lg:grid-cols-4">
        {stats.map(([value, label]) => (
          <div key={label} className="flex flex-col-reverse justify-end bg-black p-7 md:p-9">
            <dt className="mt-3 text-white/60">{label}</dt>
            <dd className="font-display text-5xl font-extrabold tabular-nums md:text-6xl"><CountUp to={value} /></dd>
          </div>
        ))}
      </dl>
      <div className="grid gap-5 md:grid-cols-3">
        {reasons.map(([Icon, title, text], i) => (
          <Reveal key={title} delay={i * 0.1}>
            <Spotlight dark className="border border-white/10 bg-gradient-to-b from-white/[0.07] to-transparent p-8 hover:border-[#7C5CD6]">
              <span className="mb-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-brand text-3xl"><Icon aria-hidden="true" /></span>
              <h3 className="font-display text-2xl font-bold">{title}</h3>
              <p className="mt-3 text-white/65">{text}</p>
            </Spotlight>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

const Review = ({ item }) => (
  <figure className="flex w-[19rem] shrink-0 flex-col justify-between rounded-3xl border border-black/10 bg-white p-7 md:w-[25rem]">
    <div>
      <div role="img" aria-label="5 out of 5 stars" className="mb-5 flex gap-1 text-brand">
        {[0, 1, 2, 3, 4].map((n) => <PiStarFill key={n} />)}
      </div>
      <blockquote className="leading-relaxed text-black/75">“{item.quote}”</blockquote>
    </div>
    <figcaption className="mt-7 flex items-center gap-3 font-semibold">
      <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-full bg-brand font-display text-white">{item.name.charAt(0)}</span>
      {item.name}
    </figcaption>
  </figure>
);

// Two rows that drift in opposite directions and pause while being read
const Testimonials = () => {
  const [paused, setPaused] = useState(false);
  const rows = [testimonials.slice(0, 6), testimonials.slice(6)];

  return (
    <section className="overflow-hidden bg-mist py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHead title="What our clients say" />
      </div>
      <div className="space-y-5">
        {rows.map((row, r) => (
          <div key={r} className="group overflow-hidden motion-reduce:overflow-x-auto">
            <div
              className={`flex w-max motion-safe:animate-marquee-slow group-hover:[animation-play-state:paused] ${r ? "[animation-direction:reverse]" : ""}`}
              style={paused ? { animationPlayState: "paused" } : undefined}
            >
              {[0, 1].map((copy) => (
                <div key={copy} aria-hidden={copy === 1} className={`flex gap-5 pr-5 ${copy ? "motion-reduce:hidden" : ""}`}>
                  {row.map((item) => <Review key={item.name} item={item} />)}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-10 text-center motion-reduce:hidden">
        <button type="button" onClick={() => setPaused(!paused)} aria-pressed={paused} className="rounded-full border border-black/20 bg-white px-6 py-3 text-sm font-semibold hover:border-black">
          {paused ? "Resume scrolling" : "Pause scrolling"}
        </button>
      </div>
    </section>
  );
};

const AuditForm = () => {
  const [formData, setFormData] = useState({ email: "", website_url: "" });
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  // If the duplicate check fails, the submission is still allowed
  const checkEmailExists = async (email) => {
    try {
      const res = await fetch(`${AUDIT_ENDPOINT}/search?email=${encodeURIComponent(email)}`);
      const data = await res.json();
      return data.length > 0;
    } catch (err) {
      console.error("Error checking email:", err);
      return false;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Accept "mystore.com" as well as a full URL
    const raw = formData.website_url.trim();
    const website = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
    if (!/^https?:\/\/[^\s/]+\.[^\s]{2,}$/i.test(website)) {
      setError("Please enter a valid website address, for example mystore.com");
      return;
    }

    setError("");
    setSending(true);
    try {
      if (await checkEmailExists(formData.email)) {
        toast.error("⚠️ This email has already submitted a request.");
        return;
      }

      const res = await fetch(AUDIT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          data: { email: formData.email, website_url: website, requested_at: new Date().toISOString() },
        }),
      });

      if (res.ok) {
        toast.success("🎉 Audit request submitted successfully! Our team will get back to you within 24hrs. Thank you!");
        setFormData({ email: "", website_url: "" });
        setSent(true);
        setTimeout(() => setSent(false), 4000);
      } else {
        console.error("SheetDB error:", res.status, await res.text());
        toast.error("⚠️ Failed to submit request. Try again.");
      }
    } catch (err) {
      console.error("Submission error:", err);
      toast.error("⚠️ Failed to submit request. Try again.");
    } finally {
      setSending(false);
    }
  };

  const inputClass =
    "w-full rounded-2xl border border-white/15 bg-white/5 px-5 py-4 text-white placeholder:text-white/40 transition focus:border-white focus:bg-white/10 focus:outline-none focus:ring-1 focus:ring-white";

  return (
    <section id="audit" className="scroll-mt-28 px-6 pt-28">
      <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-black px-6 py-14 text-white md:px-14 md:py-20">
        <div className="relative grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className={heading}>Get a free page review</h2>
            <p className="mt-5 max-w-md text-lg text-white/65">Tell us which page to look at. Our team gets back to you within 24 hours.</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block">
              <span className="mb-2 block text-sm font-semibold">Website address</span>
              <input type="text" name="website_url" value={formData.website_url} onChange={handleChange} placeholder="mystore.com" required className={inputClass} />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold">Your email</span>
              <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="you@email.com" required className={inputClass} />
            </label>
            <button type="submit" disabled={sending} className={`${primaryClass} w-full disabled:opacity-60 ${sent ? "motion-safe:animate-confirm" : sending ? "" : pulse}`}>
              {sent ? "Request sent" : sending ? "Sending..." : "Get my review"}
              <Arrow done={sent} />
            </button>
            {error && <p role="alert" className="font-semibold text-red-300">{error}</p>}
          </form>
        </div>
      </Reveal>
    </section>
  );
};

const Home = () => (
  <div className="bg-white font-ui text-black">
    <main>
      <Hero />
      <PartnerLogos />
      <Services />
      <WhyUs />
      <Packages />
      <Testimonials />
      <AuditForm />
      <Faq faqs={faqs} />
      <CallToAction />
    </main>
    <Footer />
  </div>
);

export default Home;
