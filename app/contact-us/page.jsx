import React, { Suspense } from "react";
import ContactUS from "../../components/ContactUs";
import { pageMetadata } from "../../lib/pageMeta";

export const metadata = pageMetadata({
  title: "Contact Ekaya Spaces",
  description:
    "Speak with Ekaya Spaces about residences in Bangalore and Goa. Call +91 82174 79108 or send a message.",
  path: "/contact-us",
  image: "/home/Banner1.jpg",
  imageAlt: "Ekaya Spaces",
  imageWidth: 1920,
  imageHeight: 1080,
});

const Page = () => {
  return (
    <Suspense fallback={<div></div>}>
      <ContactUS />
    </Suspense>
  );
};

export default Page;
