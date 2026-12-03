import React from "react";
import Banner from "../../components/OurTeam/Banner";
import Content from "../../components/OurTeam/Content";
import Seo from "../../components/common/Seo";
import { pageMetadata, shareImage } from "../../lib/pageMeta";
import { jsonLd, teamSchema } from "../../lib/schema";

const pageTitle =
  "Ekaya Spaces: Leading Real Estate Development and Design Experts";
const pageDescription =
  "Discover Ekaya Spaces, where our team of dynamic partners combines decades of expertise in real estate development, design, and engineering to create exceptional spaces.";
const ogImage = "/our-team-banner.png";

export const metadata = pageMetadata({
  title: pageTitle,
  description: pageDescription,
  path: "/our-team",
  image: ogImage,
  imageAlt: "Ekaya Spaces team",
});

function AboutUs() {
  const MetaImage = shareImage(ogImage);
  const url = "https://ekaya-spaces.com/our-team";

  return (
    <>
      <Seo
        pageTitle={pageTitle}
        pageDescription={pageDescription}
        MetaImage={MetaImage}
        url={url}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(teamSchema) }}
      />
      <Banner />
      <Content />
    </>
  );
}

export default AboutUs;
