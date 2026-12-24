import React, { useState, useEffect } from 'react';
import { PiPlayFill, PiXBold } from 'react-icons/pi';

import Footer from '../components/Footer';
import ProjectCover from '../components/home/ProjectCover';
import { Reveal, Spotlight } from '../components/home/motion';
import { CallToAction, PageHero, SectionHead } from '../components/home/sections';
import heroImage from '../assets/images/cloudhouse-portfolio1.jpg';

const projects = [
  {
    title: 'Clothing Brand Shopify Store',
    description:
    'A visually engaging and fully responsive Shopify store built for a modern clothing brand using Shopify Page Builder. The project emphasizes clean aesthetics, intuitive navigation, and seamless shopping experience — showcasing strong skills in Shopify customization, product presentation, and conversion-focused design.',
    video:
    'https://cdn.shopify.com/videos/c/o/v/14b6b90ccc2d4bc8868296a857aa794b.mp4',
    thumbnail: 'https://cdn.shopify.com/s/files/1/0601/9386/5826/files/haykaycloudhouse.png?v=1760980534',
  },
  {
    title: 'Shopify Landing Page Design',
    description:
    'Showcasing our expertise in creating high-quality Shopify solutions. This landing page was fully designed and built using the Shopify Page Builder, focusing on clean design, modern aesthetics, and smooth user experience.',
    video:
    'https://cdn.shopify.com/videos/c/o/v/3c7c75db6eee4e19a6139d7abfbe20fb.mp4',
    thumbnail: 'https://cdn.shopify.com/s/files/1/0601/9386/5826/files/bikes.png?v=1760610887',
  },
  {
    title: 'E-commerce Website for Fashion Brand',
    description:
      'A fully responsive react based project with custom features, fetching data using GraphQL and seamless user experience.',
    video:
      'https://cdn.shopify.com/videos/c/o/v/9b927f8c0ee746e79b240b7e8989f5b6.mp4',
    thumbnail: 'https://cdn.shopify.com/s/files/1/0601/9386/5826/files/ecommerce-brand.png?v=1759999893',
  },
  {
    title: 'Herbal store Landing Page Design',
    description:
      'A thoughtfully crafted Shopify landing page designed for a herbal medicine brand. Built using Shopify Page Builder, it highlights natural wellness products through clean visuals, persuasive copy, and an intuitive layout that drives trust and conversions. Developed and showcased by Cloudhouse247.',
    video:
      'https://cdn.shopify.com/videos/c/o/v/d67f4c2c17904619bed69d73bff3b26f.mp4',
    thumbnail: 'https://cdn.shopify.com/s/files/1/0601/9386/5826/files/cloudhouse-herbal.png?v=1760877808',
  },
  {
    title: 'Happy client site development',
    description:
    'Developed a fully responsive website using HTML, CSS, and JavaScript, ensuring optimal performance across devices. Implemented clean, maintainable code and intuitive design to enhance usability. Delivered a solution that met the client’s requirements while demonstrating strong front-end development expertise.',
    video:
    'https://cdn.shopify.com/videos/c/o/v/63fe023c0ef74a39a47b14a210f61812.mp4',
    thumbnail: 'https://cdn.shopify.com/s/files/1/0601/9386/5826/files/happy-client-site.png?v=1760000452',
  },
  {
    title: 'Synthesia website clone',
    description:
      'A Synthesia-inspired website clone with HTML, CSS, and JavaScript, highlighting frontend development, layout design, and DOM interactivity.',
    video:
      'https://cdn.shopify.com/videos/c/o/v/941015b57f4a4064a9ca69db45ad3244.mp4',
    thumbnail: 'https://cdn.shopify.com/s/files/1/0601/9386/5826/files/synthesia.png?v=1760000224',
  },
];

const Portfolio = () => {
  const [selected, setSelected] = useState(null);

  // Escape closes the video
  useEffect(() => {
    if (!selected) return undefined;
    const onKey = (e) => e.key === 'Escape' && setSelected(null);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [selected]);

  return (
    <div className="bg-white">
      <PageHero title="Our portfolio" text="Explore our work and see how we’ve helped businesses achieve digital excellence." image={heroImage} />

      <section className="bg-mist px-6 py-28">
        <div className="mx-auto max-w-6xl">
          <SectionHead title="Featured projects" />
          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((project, i) => (
              <Reveal key={project.title} delay={(i % 2) * 0.1}>
                <Spotlight className="border border-black/10 bg-white hover:border-brand/50 hover:shadow-2xl hover:shadow-brand/10">
                  <button type="button" onClick={() => setSelected(project)} aria-label={`Watch the demo of ${project.title}`} className="relative block w-full overflow-hidden bg-black">
                    <ProjectCover src={project.thumbnail} title={project.title} />
                    <span className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-white/25 bg-brand px-5 py-3 text-sm font-semibold text-white shadow-xl">
                      <PiPlayFill aria-hidden="true" /> View demo
                    </span>
                  </button>
                  <div className="p-7">
                    <h3 className="font-display text-2xl font-bold">{project.title}</h3>
                    <p className="mt-3 text-black/60">{project.description}</p>
                  </div>
                </Spotlight>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {selected && (
        <div role="dialog" aria-modal="true" aria-label={selected.title} onClick={(e) => e.target === e.currentTarget && setSelected(null)} className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4">
          <button type="button" autoFocus onClick={() => setSelected(null)} aria-label="Close video" className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full bg-white text-xl text-black hover:bg-neutral-200">
            <PiXBold />
          </button>
          <video src={selected.video} autoPlay muted controls loop playsInline className="max-h-[80vh] w-full max-w-5xl rounded-2xl">
            Your browser does not support the video tag.
          </video>
        </div>
      )}

      <CallToAction title="Ready to create something amazing?" text="Interested in working with us? Let’s discuss your project and bring your ideas to life!" label="Get in touch" />
      <Footer />
    </div>
  );
};

export default Portfolio;
