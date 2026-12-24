import React from 'react';
import { PiHandshakeDuotone, PiLightbulbDuotone, PiShieldCheckDuotone } from 'react-icons/pi';

import Footer from '../components/Footer';
import { Reveal, Spotlight } from '../components/home/motion';
import { CallToAction, PageHero, SectionHead } from '../components/home/sections';
import storyImage from '../assets/images/aboutCloudhouse.jpg';
import heroImage from '../assets/images/about-cloudhouse1.jpg';
import profile1 from '../assets/images/profile1.jpg';
import profile2 from '../assets/images/profile4.jpg';
import profile3 from '../assets/images/profile3.jpg';

const values = [
  [PiLightbulbDuotone, 'Innovation', 'We thrive on innovation, using cutting-edge technologies to deliver unique solutions that meet the evolving needs of our clients.'],
  [PiShieldCheckDuotone, 'Integrity', 'We believe in honesty and transparency. Our clients can trust us to deliver on our promises and provide high-quality solutions every time.'],
  [PiHandshakeDuotone, 'Collaboration', 'We believe in working closely with our clients to understand their goals and collaborate towards creating the best solution.'],
];

const team = [
  [profile1, 'Usman A.O', 'Developer'],
  [profile2, 'Raph A.', 'Project Manager'],
  [profile3, 'Emmy A.O', 'Developer'],
];

const About = () => (
  <div className="bg-white">
    <PageHero
      title="About Cloudhouse247"
      text="We are a team of passionate developers, designers, and digital experts dedicated to delivering impactful solutions for your online presence."
      image={heroImage}
    />

    <section className="px-6 py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-display text-4xl font-extrabold tracking-tight md:text-6xl">Our story</h2>
          <p className="mt-8 text-lg text-black/70">
            At Cloudhouse247, we believe in transforming ideas into reality. From custom web development to tailored eCommerce solutions, we work hand-in-hand with our clients to help them achieve their goals.
          </p>
          <p className="mt-5 text-lg text-black/70">
            We started as a small team of developers and designers with a shared vision: to make powerful and user-friendly web experiences accessible to everyone. Today, we work with a diverse range of businesses to create impactful digital solutions.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <img src={storyImage} alt="People planning work together" className="aspect-[4/5] w-full rounded-t-full object-cover grayscale" />
        </Reveal>
      </div>
    </section>

    <section className="bg-black px-6 py-28 text-white">
      <div className="mx-auto max-w-6xl">
        <SectionHead dark title="Our values" />
        <div className="grid gap-5 md:grid-cols-3">
          {values.map(([Icon, title, text], i) => (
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

    <section className="bg-mist px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHead title="Meet our team" />
        <div className="grid gap-5 md:grid-cols-3">
          {team.map(([photo, name, role], i) => (
            <Reveal key={name} delay={i * 0.1}>
              <figure className="group overflow-hidden rounded-3xl border border-black/10 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand/10">
                <img src={photo} alt={name} draggable="false" className="aspect-square w-full object-cover grayscale transition duration-500 group-hover:grayscale-0" />
                <figcaption className="p-6">
                  <h3 className="font-display text-2xl font-bold">{name}</h3>
                  <p className="text-black/60">{role}</p>
                  <p className="mt-3 inline-block rounded-full bg-brand px-3 py-1 text-xs font-semibold text-white">Co-founder</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <CallToAction title="Join us on our journey" text="Ready to take your project to the next level? Let’s make it happen together." label="Get in touch" />
    <Footer />
  </div>
);

export default About;
