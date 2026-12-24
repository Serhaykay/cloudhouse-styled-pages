import React from 'react';
import { Link } from 'react-router-dom';
import { PiBrowsersDuotone, PiGaugeDuotone, PiStorefrontDuotone, PiWrenchDuotone } from 'react-icons/pi';

import Footer from '../components/Footer';
import Packages from '../components/CloudhousePackages';
import { Reveal, Spotlight } from '../components/home/motion';
import { CallToAction, Faq, PageHero, SectionHead } from '../components/home/sections';
import { FixVisual, IntegrationVisual, SpeedVisual, WebVisual } from '../components/home/ServiceVisuals';
import heroImage from '../assets/images/cloudhouse-service.jpg';

const services = [
  {
    title: 'Web Development & Design',
    desc: 'Crafting modern, responsive websites with cutting-edge technology like React.js, Tailwind CSS, and more.',
    Visual: WebVisual,
    Icon: PiBrowsersDuotone,
  },
  {
    title: 'Shopify Services',
    desc: 'Custom Shopify store setup, app integrations, bug fixing, and full support for eCommerce growth.',
    Visual: IntegrationVisual,
    Icon: PiStorefrontDuotone,
  },
  {
    title: 'SEO & Optimization',
    desc: 'Boost your visibility on search engines with advanced SEO techniques and site performance improvements.',
    Visual: SpeedVisual,
    Icon: PiGaugeDuotone,
  },
  {
    title: 'Technical Support',
    desc: 'Ongoing support, maintenance, and troubleshooting to keep your site running smoothly.',
    Visual: FixVisual,
    Icon: PiWrenchDuotone,
  },
];

const processSteps = [
  'Initial Consultation & Discovery',
  'Proposal & Scope Agreement',
  'Design & Development Phase',
  'Testing & Quality Assurance',
  'Launch & Ongoing Support',
];

const faqs = [
  {
    question: "Why choose Cloudhouse247?",
    answer: (
      <div className="space-y-3">
        <p>
          <strong>1. 2+ years of Industry Expertise:</strong> We’ve gained deep
          insights and hands-on experience in delivering high-quality solutions
          tailored to our clients' unique needs. Our proven track record
          reflects our commitment to excellence and continuous growth in a
          competitive digital landscape.
        </p>
        <p>
          <strong>2. 150+ Successful Projects Delivered:</strong> We’ve worked
          with businesses of all sizes to help them grow and succeed through
          expert Shopify solutions.
        </p>
        <p>
          <strong>3. Serving Clients in 27+ Countries:</strong> Businesses
          around the world trust us to deliver custom Shopify solutions tailored
          to a wide range of markets and industries.
        </p>
      </div>
    ),
  },
  {
    question: "Who Can Join Our Partner Program?",
    answer: (
      <p>
        Anyone! No coding or tech background required. If you know someone who
        needs help building or growing an online store, web development, SEO,
        and page optimization you can partner with us. Whether you're a business
        owner or individual, simply connect us to someone seeking eCommerce or
        marketing services—there's an opportunity for you.
      </p>
    ),
  },
  {
    question: "How can I become a partner?",
    answer: (
      <p>
        You only need to register with us as a partner{" "}
        <Link to="/contact" className="text-brand underline">
          here
        </Link>
        .
      </p>
    ),
  },
  {
    question: "How much would you pay for each project we do together?",
    answer:
      "It depends on the amount of the project, but our commission ranges from 20% to 30%.",
  },
  {
    question: "Do I need to do anything?",
    answer: "No, our team does all the heavy lifting.",
  },
  {
    question: "Do you pay me instantly?",
    answer:
      "You will receive your payment 30 days after the client officially starts working with us.",
  },
];

const Services = () => (
  <div className="bg-white">
    <PageHero
      title="Our services"
      text="Expert solutions in Web Development, Shopify, SEO, and Support to elevate your digital presence."
      image={heroImage}
    />

    <section className="bg-mist px-6 py-28">
      <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2">
        {services.map(({ title, desc, Visual, Icon }, i) => (
          <Reveal key={title} delay={(i % 2) * 0.1}>
            <Spotlight className="border border-black/10 bg-white hover:border-brand/50 hover:shadow-2xl hover:shadow-brand/10">
              <div aria-hidden="true" className="flex h-72 items-center justify-center overflow-hidden bg-gradient-to-b from-mist to-white px-6">
                <Visual />
              </div>
              <div className="flex gap-4 p-7">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand text-2xl text-white"><Icon /></span>
                <div>
                  <h2 className="font-display text-xl font-bold">{title}</h2>
                  <p className="mt-1.5 text-black/60">{desc}</p>
                </div>
              </div>
            </Spotlight>
          </Reveal>
        ))}
      </div>
    </section>

    <section className="bg-black px-6 py-28 text-white">
      <div className="mx-auto max-w-6xl">
        <SectionHead dark title="How we work" />
        {/* A real sequence, so the steps are numbered */}
        <ol className="grid gap-8 md:grid-cols-5 md:gap-4">
          {processSteps.map((step, i) => (
            <li key={step}>
              <Reveal delay={i * 0.12}>
                <div className="mb-5 flex items-center gap-3">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/25 bg-brand font-display text-lg font-bold">{i + 1}</span>
                  {i < processSteps.length - 1 && <span aria-hidden="true" className="hidden h-px flex-1 bg-white/20 md:block" />}
                </div>
                <h3 className="font-display text-xl font-bold leading-snug">{step}</h3>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <Packages />
    <div className="border-t border-black/10">
      <Faq faqs={faqs} title="Frequently asked questions" />
    </div>
    <CallToAction title="Let’s build together" text="Have a custom project in mind? Let’s craft a solution just for you." label="Request a free quote" />
    <Footer />
  </div>
);

export default Services;
