import React, { Suspense } from "react";
import Banner from "../../components/Takshavi/Banner";
import Content from "../../components/Takshavi/Content";
import Seo from "../../components/common/Seo";
import Contact from "@/components/HomePage/Contact";
import LocationHighlights from "@/components/Takshavi/LocationHighlights";
import { pageMetadata, shareImage } from "../../lib/pageMeta";

const pageTitle =
  "Takshavi by Ekaya Spaces - Tranquil 3-Bedroom Apartments in Frazer Town, Bengaluru";
const pageDescription =
  "Discover Takshavi by Ekaya Spaces, a boutique residential development in Frazer Town’s Spencer Road, Bengaluru. Offering exclusive 3-bedroom apartments designed for tranquility and luxury, enjoy proximity to parks, schools, and amenities in a serene community setting";
const ogImage = "/takshavi/banner.webp";

export const metadata = pageMetadata({
  title: pageTitle,
  description: pageDescription,
  path: "/takshavi",
  image: ogImage,
  imageAlt: "Takshavi by Ekaya Spaces",
});

const Page = () => {
  const MetaImage = shareImage(ogImage);
  const url = "https://ekaya-spaces.com/takshavi";

  return (
    <>
      <Seo
        pageTitle={pageTitle}
        pageDescription={pageDescription}
        MetaImage={MetaImage}
        url={url}
      />
      <Suspense fallback={<div></div>}>
        <Banner />
        <Content />
        <LocationHighlights />
        <Contact />
      </Suspense>
    </>
  );
};

export default Page;
