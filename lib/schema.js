const SITE = "https://ekaya-spaces.com";

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE}/#organization`,
  name: "Ekaya Spaces",
  legalName: "Ekaya Spaces LLP",
  url: `${SITE}/`,
  description:
    "Ekaya Spaces is a boutique real estate development company creating thoughtfully designed premium residential properties in Bengaluru and Goa, with a focus on community living, environmental harmony and personalized service.",
  telephone: "+91 82174 79108",
  email: "info@ekaya-spaces.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "No.136, Residency Road, Shanthala Nagar, G.5 Cears Plaza",
    addressLocality: "Bangalore",
    postalCode: "560025",
    addressRegion: "Karnataka",
    addressCountry: "IN",
  },
  founder: [
    { "@id": `${SITE}/our-team#chethan-puvannaa` },
    { "@id": `${SITE}/our-team#surbhi-sharma` },
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91 82174 79108",
    email: "info@ekaya-spaces.com",
    contactType: "customer enquiries",
    availableLanguage: ["English"],
  },
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE}/#website`,
  url: `${SITE}/`,
  name: "Ekaya Spaces",
  description:
    "Explore premium boutique residential developments, luxury apartments and holiday homes by Ekaya Spaces in Bengaluru and Goa.",
  publisher: {
    "@id": `${SITE}/#organization`,
  },
  inLanguage: "en-IN",
};

export const teamSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE}/our-team#chethan-puvannaa`,
      name: "Chethan Puvannaa KI",
      jobTitle: "Co-founder and Partner",
      description:
        "Chethan Puvannaa is the Co-founder and Partner of Ekaya Spaces LLP. He is involved in design, development, business strategy, landowner relationships, joint venture opportunities and project execution.",
      worksFor: {
        "@id": `${SITE}/#organization`,
      },
    },
    {
      "@type": "Person",
      "@id": `${SITE}/our-team#surbhi-sharma`,
      name: "Surbhi Sharma",
      jobTitle: "Co-founder and Partner",
      description:
        "Surbhi Sharma is the Co-founder and Partner of Ekaya Spaces LLP. She oversees financials and cost control and brings experience in entrepreneurship, technology consulting and international business collaboration.",
      worksFor: {
        "@id": `${SITE}/#organization`,
      },
      alumniOf: [
        {
          "@type": "CollegeOrUniversity",
          name: "Bangalore University",
        },
      ],
    },
    {
      "@type": "Person",
      "@id": `${SITE}/our-team#sanibha-sohliya`,
      name: "Sanibha Sohliya",
      jobTitle: "Senior Manager - Residential Sales and Marketing Services",
      description:
        "Sanibha Sohliya works in residential sales and marketing services at Ekaya Spaces, bringing experience in real estate, client relationships and personalised property experiences.",
      worksFor: {
        "@id": `${SITE}/#organization`,
      },
    },
  ],
};

export function blogPostingSchema({
  url,
  headline,
  description,
  image,
  datePublished,
  dateModified,
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    headline,
    description,
    image: [image],
    datePublished,
    dateModified,
    author: {
      "@type": "Organization",
      "@id": `${SITE}/#organization`,
    },
    publisher: {
      "@id": `${SITE}/#organization`,
    },
    articleSection: "Luxury Real Estate",
    inLanguage: "en-IN",
  };
}

export function jsonLd(data) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
