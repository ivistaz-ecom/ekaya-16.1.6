import React, { Suspense } from "react";
import Banner from "../../components/AboutMoira/Banner";
import Content from "../../components/AboutMoira/Content";
import Seo from "../../components/common/Seo";
import { pageMetadata, shareImage } from "../../lib/pageMeta";

const pageTitle =
  "Moira, Goa: A Luxurious Retreat in a Tranquil Village Setting";
const pageDescription =
  "Discover Moira in Goa, a serene village with a rich Portuguese heritage. Nestled among lush landscapes, Moira offers a peaceful retreat with its charming architecture and luxurious living";
const ogImage = "/moira/banner.webp";

export const metadata = pageMetadata({
  title: pageTitle,
  description: pageDescription,
  path: "/about-moira",
  image: ogImage,
  imageAlt: "Moira, Goa",
});

const Page = () => {
  const MetaImage = shareImage(ogImage);
  const url = "https://ekaya-spaces.com/about-moira";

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
      </Suspense>
      <Suspense fallback={<div></div>}>
        <Content />
      </Suspense>
    </>
  );
};

export default Page;
