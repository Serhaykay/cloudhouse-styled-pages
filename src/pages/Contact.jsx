import React from 'react';
import { Link } from 'react-router-dom';
import { PiCalendarCheckDuotone, PiEnvelopeSimpleDuotone, PiMapPinDuotone } from 'react-icons/pi';

import Footer from '../components/Footer';
import MessageForm from '../components/home/MessageForm';
import { Reveal } from '../components/home/motion';
import { PageHero } from '../components/home/sections';
import heroImage from '../assets/images/contact-cloudhouse1.jpg';

const details = [
  [PiEnvelopeSimpleDuotone, 'Email', 'support@cloudhouse247.com', 'mailto:support@cloudhouse247.com'],
  [PiCalendarCheckDuotone, 'Book a call', 'Pick a 30 minute slot', '/book'],
  [PiMapPinDuotone, 'Office', '9450 Southwest Gemini Drive, Beaverton, OR 97008, USA'],
];

const Contact = () => (
  <div className="bg-mist">
    <PageHero title="Contact us" text="Let’s bring your ideas to life. Reach out and let’s talk." image={heroImage} />

    <section className="px-6 py-24">
      <div className="mx-auto grid max-w-6xl items-start gap-5 lg:grid-cols-[1fr_1.6fr]">
        <Reveal className="space-y-5">
          {details.map(([Icon, title, value, href]) => (
            <div key={title} className="flex gap-4 rounded-3xl bg-black p-6 text-white">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-brand text-2xl"><Icon aria-hidden="true" /></span>
              <div className="min-w-0">
                <h2 className="font-display text-lg font-bold">{title}</h2>
                {href?.startsWith('/') ? (
                  <Link to={href} className="break-words text-white/70 underline underline-offset-4 hover:text-white">{value}</Link>
                ) : href ? (
                  <a href={href} className="break-words text-white/70 underline underline-offset-4 hover:text-white">{value}</a>
                ) : (
                  <p className="text-white/70">{value}</p>
                )}
              </div>
            </div>
          ))}
        </Reveal>
        <Reveal delay={0.12} className="rounded-3xl border border-black/10 bg-white p-7 shadow-2xl shadow-black/5 md:p-10">
          <h2 className="mb-8 font-display text-3xl font-extrabold tracking-tight">Send us a message</h2>
          <MessageForm />
        </Reveal>
      </div>
    </section>

    <Footer />
  </div>
);

export default Contact;
