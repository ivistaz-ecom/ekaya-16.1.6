import React, { Suspense } from "react";
import Banner from "../../components/Lucilia/Banner";
import Content from "../../components/Lucilia/Content";
import BuyerMarquee from "../../components/VistaDoMar/BuyerMarquee";
import Seo from "../../components/common/Seo";
import { pageMetadata, shareImage } from "../../lib/pageMeta";

const pageTitle =
  "Luxury Villas in Moira, Goa - Lucilia Villas by Ekaya Spaces LLP";
const pageDescription =
  "Discover the epitome of luxury vacation living at Amora Villas in Moira, Goa. Nestled amidst lush landscapes, our exclusive four-villa development offers spacious bedrooms, private gardens, and bespoke tranquillity";
const ogImage = "/lucilia/banner1.webp";

export const metadata = pageMetadata({
  title: pageTitle,
  description: pageDescription,
  path: "/about-lucilia",
  image: ogImage,
  imageAlt: "Lucilia Villas by Ekaya Spaces",
});

const Page = () => {
  const MetaImage = shareImage(ogImage);
  const url = "https://ekaya-spaces.com/about-lucilia";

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
        <BuyerMarquee
          parts={[
            "2 towers, 5 floors each, and a single home on every floor.",
            "Residences available - from Rs 5.5 Cr.",
            "All-inclusive. Stamp duty and registration extra.",
          ]}
        />
      </Suspense>
      <Suspense fallback={<div></div>}>
        <Content />
      </Suspense>
    </>
  );
};

export default Page;
