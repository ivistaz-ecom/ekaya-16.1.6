import React, { Suspense } from "react";
import Banner from "../components/HomePage/Banner";
import Crafted from "../components/HomePage/Crafted";
import Overview from "../components/HomePage/PropertyOverview";
import Clients from "../components/HomePage/Clients";
import WhyEkaya from "../components/HomePage/WhyEkaya";
import Insights from "../components/HomePage/Insights";
import Contact from "../components/HomePage/Contact";
import { pageMetadata } from '../lib/pageMeta';

export const metadata = pageMetadata({
  title:
    'Luxury apartments for sale in Bangalore | Best holiday home in Goa | Ekaya Spaces',
  description:
    'Explore exquisite premium luxury apartments for sale in Goa and Bangalore. Find your dream home in these prime locations with top-notch amenities',
  path: '/',
  image: '/home/Banner1.jpg',
  imageAlt: 'Ekaya Spaces luxury residences',
  imageWidth: 1920,
  imageHeight: 1080,
});

export default function Home() {
  return (
    <>
      <Banner />
      <Crafted />
      <Overview />
      {/* <Clients /> */}
      <WhyEkaya />
      <Insights />
      <Suspense fallback={<div className="min-h-[400px]"></div>}>
        <Contact />
      </Suspense>
    </>
  );
}
