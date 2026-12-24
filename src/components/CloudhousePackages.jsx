import React, { useState } from "react";
import { Link } from "react-router-dom";
import { PiArrowsClockwiseDuotone, PiCheckBold, PiCubeDuotone, PiRocketLaunchDuotone, PiTrendUpDuotone } from "react-icons/pi";

import { Arrow, primaryClass, pulse } from "./home/buttons";
import { Reveal, Spotlight } from "./home/motion";
import { SectionHead } from "./home/sections";

export const plans = [
  {
    name: "Starter Package",
    description:
      "For new businesses looking to get started with a professional online presence.",
    features: [
      "Complete Shopify store setup (themes, navigation, collections, pages)",
      "Theme customization (Liquid, CSS, JavaScript)",
      "Page builder support (GemPages, PageFly, Replo)",
      "Custom WordPress site design",
      "Elementor / Gutenberg page building",
      "Basic blog setup",
      "Single-page website (React, Next.js, or HTML/CSS/JS)",
    ],
    button: "Get Started",
    highlight: false,
    link: "/contact",
  },
  {
    name: "Growth Package",
    description:
      "For businesses looking to scale with professional design, SEO, and integrations.",
    features: [
      "Custom Shopify theme design",
      "UX/UI optimization for better conversions",
      "App installation & configuration (reviews, email, subscriptions, upsells)",
      "Conversion rate optimization (CRO)",
      "Checkout optimization",
      "SEO for Shopify stores",
      "Speed & performance optimization",
      "WooCommerce store setup & product pages",
      "Plugin integration (payment gateways, shipping, subscriptions)",
      "Website speed optimization & Core Web Vitals",
      "API & CRM integrations (Mailchimp, Klaviyo, HubSpot)",
    ],
    button: "Get Started",
    highlight: true, // most popular
    link: "/contact",
  },
  {
    name: "Custom Package",
    description:
      "For brands that need tailored solutions, advanced features, or full-stack projects.",
    features: [
      "Custom Shopify app development",
      "Advanced WooCommerce customizations",
      "Plugin customization or development",
      "Theme development for unique brand needs",
      "Progressive Web Apps (PWAs)",
      "Advanced full-stack projects",
      "Mobile-first optimization",
      "Custom API & third-party integrations",
    ],
    button: "Contact Us",
    highlight: false,
    link: "/contact",
  },
  {
    name: "Monthly Maintenance",
    description:
      "For ongoing updates, monitoring, and professional support.",
    features: [
      "Product uploads & management",
      "Store updates & maintenance",
      "Monthly support plans",
      "Backup & restore setup",
      "Site hardening & security monitoring",
      "Regular updates & fixes",
      "Google Analytics & tracking setup",
      "Email marketing automation (Mailchimp, Klaviyo, MailPoet)",
      "Website audits & consultations",
      "Training & tutorials for client teams",
    ],
    button: "Subscribe",
    highlight: false,
    link: "/contact",
  },
];

const planIcons = [PiRocketLaunchDuotone, PiTrendUpDuotone, PiCubeDuotone, PiArrowsClockwiseDuotone];

const PlanCard = ({ plan, Icon }) => {
  const [expanded, setExpanded] = useState(false);
  const features = expanded ? plan.features : plan.features.slice(0, 6);
  const dark = plan.highlight;

  return (
    <Spotlight
      dark={dark}
      className={`flex flex-col border p-7 ${dark ? "border-brand bg-black text-white shadow-2xl shadow-brand/40" : "border-black/10 bg-white hover:border-black hover:shadow-2xl hover:shadow-black/10"}`}
    >
      <div className="flex items-center justify-between">
        <span className={`flex h-14 w-14 items-center justify-center rounded-2xl text-3xl ${dark ? "border border-white/20 bg-brand text-white" : "bg-mist text-brand"}`}>
          <Icon aria-hidden="true" />
        </span>
        {dark && <span className="rounded-full bg-brand px-3 py-1 text-xs font-bold text-white">Most popular</span>}
      </div>
      <h3 className="mt-7 font-display text-2xl font-bold">{plan.name}</h3>
      <p className={`mt-2 min-h-[4rem] text-sm ${dark ? "text-white/65" : "text-black/60"}`}>{plan.description}</p>
      <Link
        to={plan.link}
        className={dark ? `${primaryClass} ${pulse} z-10 mt-6` : "relative z-10 mt-6 block rounded-full border border-black bg-black py-3.5 text-center font-semibold text-white transition hover:border-brand hover:bg-brand"}
      >
        {plan.button}
        {dark && <Arrow />}
      </Link>
      <ul className={`mt-7 space-y-3 border-t pt-7 text-sm ${dark ? "border-white/15" : "border-black/10"}`}>
        {features.map((feature) => (
          <li key={feature} className="flex gap-3">
            <PiCheckBold className={`mt-1 shrink-0 ${dark ? "text-[#9B7EEA]" : "text-brand"}`} />
            {feature}
          </li>
        ))}
      </ul>
      {plan.features.length > 6 && (
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          aria-expanded={expanded}
          className={`relative z-10 mt-5 self-start text-sm font-semibold underline underline-offset-4 ${dark ? "text-[#9B7EEA]" : "text-brand"}`}
        >
          {expanded ? "Show fewer" : `Show ${plan.features.length - 6} more`}
        </button>
      )}
    </Spotlight>
  );
};

const Packages = () => (
  <section className="px-6 py-28">
    <div className="mx-auto max-w-7xl">
      <div className="mx-auto max-w-6xl">
        <SectionHead title="Choose a package" text="Pick a starting point. We shape each one around your project." />
      </div>
      <div className="grid items-start gap-5 md:grid-cols-2 xl:grid-cols-4">
        {plans.map((plan, i) => (
          <Reveal key={plan.name} delay={i * 0.08}>
            <PlanCard plan={plan} Icon={planIcons[i]} />
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Packages;
