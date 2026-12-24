import React from 'react';
import Cal from '@calcom/embed-react';

import Footer from '../components/Footer';
import { BOOKING_LINK, BOOKING_URL, heading } from '../components/home/sections';

const Book = () => (
  <div className="bg-mist">
    <header className="bg-black px-6 pb-16 pt-36 text-center text-white md:pt-44">
      <h1 className={heading}>Book a call</h1>
      <p className="mx-auto mt-5 max-w-xl text-lg text-white/70">
        Pick a 30 minute slot that suits you. Your booking is confirmed straight away.
      </p>
    </header>

    <section className="px-4 py-10 md:py-16">
      <div className="mx-auto min-h-[600px] max-w-6xl">
        <Cal calLink={BOOKING_LINK} config={{ layout: 'month_view', theme: 'light' }} style={{ width: '100%', height: '100%', overflow: 'auto' }} />
      </div>
      <p className="mt-6 text-center text-black/60">
        Calendar not showing?{' '}
        <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand underline underline-offset-4">
          Open the booking page
        </a>
      </p>
    </section>

    <Footer />
  </div>
);

export default Book;
