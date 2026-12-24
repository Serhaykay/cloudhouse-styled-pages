import React from "react";
import { PiHeadsetDuotone, PiMoneyDuotone, PiSealCheckDuotone, PiToolboxDuotone } from "react-icons/pi";

import Footer from "../components/Footer";
import MessageForm from "../components/home/MessageForm";
import { Arrow, primaryClass, pulse } from "../components/home/buttons";
import { Reveal, Spotlight } from "../components/home/motion";
import { CallToAction, Faq, PageHero, SectionHead } from "../components/home/sections";

const faqs = [
  {
    question: "How can I become a partner?",
    answer: (
      <>
        You only need to register with us as a partner{" "}
        <a href="/contact" className="text-brand underline">
          here
        </a>
        .
      </>
    ),
  },
  {
    question: "How much would you pay for each project we do together?",
    answer: "It depends on the amount of the project, but our commission ranges from 20% to 30%.",
  },
  {
    question: "Do I need to do anything?",
    answer: "No, our team does all the heavy lifting.",
  },
  {
    question: "Do you pay me instantly?",
    answer: "You will receive your payment 30 days after the client officially starts working with us.",
  },
];

const benefits = [
  [PiMoneyDuotone, "Grow Your Income", "Earn passive income on every project without extra work."],
  [PiToolboxDuotone, "Premium Resources", "Get access to tools, insights, and support from our team."],
  [PiSealCheckDuotone, "Trusted by Brands", "We partner with global businesses you can trust."],
  [PiHeadsetDuotone, "Dedicated Support", "Our experts are here to help you succeed."],
];

const steps = ["Apply as a Partner", "Get Verified", "Start Earning", "Receive Payments"];

const quotes = [
  {
    name: "Sarah Johnson",
    feedback:
      "Partnering with Cloudhouse247 has been a game-changer. I earn commissions without extra effort!",
  },
  {
    name: "Michael Lee",
    feedback:
      "The process is smooth, the team is supportive, and payments are always on time.",
  },
  {
    name: "Aisha Bello",
    feedback:
      "I recommend Cloudhouse247 to anyone looking to grow their income through partnerships.",
  },
];

const PartnerPage = () => (
  <div className="bg-white">
    <PageHero
      title="Partner with Cloudhouse247"
      text="At Cloudhouse247, we believe that great things happen when we work together. Join us to earn, innovate, and grow — no technical expertise required."
    >
      <a href="#partner-form" className={`${primaryClass} ${pulse}`}>Become a partner<Arrow /></a>
    </PageHero>

    <section className="bg-mist px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHead title="Why partner with us" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {benefits.map(([Icon, title, text], i) => (
            <Reveal key={title} delay={i * 0.08}>
              <Spotlight className="border border-black/10 bg-white p-7 hover:border-brand/50 hover:shadow-2xl hover:shadow-brand/10">
                <span className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand text-3xl text-white"><Icon aria-hidden="true" /></span>
                <h3 className="font-display text-xl font-bold">{title}</h3>
                <p className="mt-2 text-black/60">{text}</p>
              </Spotlight>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <section className="bg-black px-6 py-28 text-white">
      <div className="mx-auto max-w-6xl">
        <SectionHead dark title="How it works" />
        <ol className="grid gap-8 md:grid-cols-4 md:gap-4">
          {steps.map((step, i) => (
            <li key={step}>
              <Reveal delay={i * 0.12}>
                <div className="mb-5 flex items-center gap-3">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/25 bg-brand font-display text-lg font-bold">{i + 1}</span>
                  {i < steps.length - 1 && <span aria-hidden="true" className="hidden h-px flex-1 bg-white/20 md:block" />}
                </div>
                <h3 className="font-display text-xl font-bold">{step}</h3>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <section className="px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHead title="What our partners say" />
        <div className="grid gap-5 md:grid-cols-3">
          {quotes.map((item, i) => (
            <Reveal key={item.name} delay={i * 0.1}>
              <figure className="flex h-full flex-col justify-between rounded-3xl border border-black/10 p-7">
                <blockquote className="text-lg leading-relaxed text-black/75">“{item.feedback}”</blockquote>
                <figcaption className="mt-8 flex items-center gap-3 font-semibold">
                  <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-full bg-brand font-display text-white">{item.name.charAt(0)}</span>
                  {item.name}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <div className="border-t border-black/10">
      <Faq faqs={faqs} title="Frequently asked questions" />
    </div>

    <section id="partner-form" className="scroll-mt-28 bg-mist px-6 py-28">
      <Reveal className="mx-auto max-w-3xl rounded-3xl border border-black/10 bg-white p-7 shadow-2xl shadow-black/5 md:p-12">
        <h2 className="font-display text-4xl font-extrabold tracking-tight">Get in touch</h2>
        <p className="mb-8 mt-3 text-black/60">Interested in becoming a partner? Fill out the form and we’ll get back to you.</p>
        <MessageForm label="Send my application" />
      </Reveal>
    </section>

    <CallToAction title="Ready to start partnering with us?" text="Talk to us about how the partner program works." label="Contact us today" />
    <Footer />
  </div>
);

export default PartnerPage;
