import React from 'react';
import { Link } from 'react-router-dom';

import Footer from '../components/Footer';
import { Arrow, primaryClass } from '../components/home/buttons';
import { PageHero } from '../components/home/sections';

export const NotFoundPage = () => (
  <div>
    <PageHero title="Page not found" text="The page you are looking for does not exist.">
      <Link to="/" className={primaryClass}>Go to the home page<Arrow /></Link>
    </PageHero>
    <Footer />
  </div>
);
