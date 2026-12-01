import React, { Suspense } from "react";
import Banner from "../../components/Ellen/Banner";
import Content from "../../components/Ellen/Content";
import Seo from "../../components/common/Seo";
import { pageMetadata, shareImage } from "../../lib/pageMeta";

const pageTitle =
  "Luxury Apartments at ELLEN by Ekaya - Premium Living in Bengaluru";
const pageDescription =
  "Discover ELLEN by Ekaya, your next home in Bengaluru. This exclusive three-storey development features 11 spacious, Vaastu-compliant apartments, each designed with privacy, space, and luxury in mind";
const ogImage = "/ellen/ellen-banner.webp";

export const metadata = pageMetadata({
  title: pageTitle,
  description: pageDescription,
  path: "/about-ellen",
  image: ogImage,
  imageAlt: "ELLEN by Ekaya Spaces",
});

const Page = () => {
  const MetaImage = shareImage(ogImage);
  const url = "https://ekaya-spaces.com/about-ellen";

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
