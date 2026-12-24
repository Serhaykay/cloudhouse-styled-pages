import React from "react";
import { SiFiverr, SiFreelancer, SiShopify, SiUpwork, SiWoocommerce, SiWordpress } from "react-icons/si";

import gemLogo from "../../assets/images/gemcommerce.png";
import reploLogo from "../../assets/images/replo.svg";
import pageflyLogo from "../../assets/images/pagefly1.png";

// Every logo is drawn in solid black so the row reads as one set
const marks = [
  ["Shopify", SiShopify], ["Upwork", SiUpwork], ["GemCommerce", gemLogo, "h-7"],
  ["Fiverr", SiFiverr, "wordmark", "h-20 w-20"], ["Replo", reploLogo, "h-8"], ["WordPress", SiWordpress],
  ["Freelancer", SiFreelancer], ["PageFly", pageflyLogo, "h-9"], ["WooCommerce", SiWoocommerce, "wordmark", "h-28 w-28"],
];

const Logo = ([name, Mark, height, size]) =>
  height === "wordmark" ? (
    // these two icons already spell out the name
    <Mark role="img" aria-label={name} className={size} />
  ) : typeof Mark === "string" ? (
    <img src={Mark} alt={name} className={`${height} w-auto brightness-0`} />
  ) : (
    <span className="flex items-center gap-2.5 whitespace-nowrap font-display text-2xl font-bold">
      <Mark aria-hidden="true" className="text-3xl" />
      {name}
    </span>
  );

const PartnerLogos = () => (
  <section aria-label="Our partners" className="border-b border-black/10 bg-white py-12">
    <p className="mb-8 text-center font-semibold text-black/60">Trusted by 20+ partners</p>
    <div className="group overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
      <div className="flex h-16 w-max items-center motion-safe:animate-marquee group-hover:[animation-play-state:paused]">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
            {marks.map((mark) => (
              <li key={mark[0]} className="px-10 text-black opacity-60 transition hover:opacity-100">{Logo(mark)}</li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  </section>
);

export default PartnerLogos;
