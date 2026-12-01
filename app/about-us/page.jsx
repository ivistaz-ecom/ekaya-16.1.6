import React from "react";
import Banner from "../../components/Aboutus/Banner";
import Content from "../../components/Aboutus/Content";
import { pageMetadata } from "../../lib/pageMeta";

export const metadata = pageMetadata({
  title:
    "Ekaya Spaces: Pioneering Luxury Real Estate with Surbhi Sharma and Chethan Puvannaa",
  description:
    "Discover Ekaya Spaces, founded by Surbhi Sharma and Chethan Puvannaa in 2014, a leader in luxury real estate development in sought-after locations. Explore our journey of excellence and innovation in creating unique, high-quality properties that offer not just luxury but lasting value",
  path: "/about-us",
  image: "/about-us.png",
  imageAlt: "Ekaya Spaces",
});

function AboutUs() {
  return (
    <>
      <Banner />
      <Content />
    </>
  );
}

export default AboutUs;
