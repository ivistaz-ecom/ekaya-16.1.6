"use client";
import React, { useState, useEffect } from "react";
import configData from "../../../config.json";
import Seo from "../../../components/common/Seo";
import { blogShareImage, shareImage } from "../../../lib/pageMeta";

function Content({ slug }) {
  const [Page, setData] = useState();
  const [pageTitle, setPageTitle] = useState();
  const [pageDescription, setPageDescription] = useState();
  const [metaImage, setMetaImage] = useState("");
  const [error, setError] = useState(false);

  const fetchPost = async () => {
    try {
      const postResponse = await fetch(
        `${configData.SERVER_URL}posts?_embed&slug=${slug}`
      );
      const postData = await postResponse.json();

      if (postData.length === 0) {
        setError(true);
      } else {
        setData(postData[0].content.rendered);
        setPageTitle(postData[0].acf.meta_title);
        setPageDescription(postData[0].acf.meta_description);
        setMetaImage(shareImage(blogShareImage(postData[0])));
      }
    } catch (error) {
      console.error("Error fetching post:", error);
    }
  };

  useEffect(() => {
    fetchPost();
  }, [slug]); // Ensure the effect runs when `slug` changes

  return (
    <>
      <style>
        {`
        h1, h2, h3, h4, h5, h6 {
          margin-bottom: 1rem !important;
        }
        h1, h2, h3, h4, h5, h6, p {
          margin-top: 1rem !important;
        }
        
        ul li {
          margin-bottom: 1rem !important;
        }

        ul {
          padding-left: 20px !important;
          margin-top: 1rem !important;
          // list-style-type: disc;
          
        }

        h4 {
          font-size: 24px !important;
        }

        h3 {
          font-size: 24px !important;
        }
        
        h2 {
          font-size: 24px !important;
        }
        h1 {
          font-size: 40px !important;
          font-weight: 600 !important;
        }

        b {
          font-weight: 600 !important;
          font-style: normal !important;
        }
          .wb-marker-red::marker {
  color: #ed2225 !important;
}

        .blog-post-content {
          overflow-wrap: anywhere;
          word-break: break-word;
          max-width: 100%;
        }

        .blog-post-content a,
        .blog-post-content p {
          overflow-wrap: anywhere;
          word-break: break-word;
          max-width: 100%;
        }

        .blog-post-content img,
        .blog-post-content iframe,
        .blog-post-content table,
        .blog-post-content pre {
          max-width: 100%;
        }

        .blog-post-content [id^="fn"] {
          display: inline-block;
          max-width: 100%;
          overflow-wrap: anywhere;
          word-break: break-word;
        }

      `}
      </style>
      <Seo
        pageTitle={pageTitle}
        pageDescription={pageDescription}
        MetaImage={metaImage}
        url={`${configData.WEBSITE_URL}blogs/${slug}`}
      />
      {error ? (
        <div className="text-center py-12 poppins-light text-[24px] z-50">
          <p>Oops! We couldn't find the page that you're looking for.</p>
          <p>Please check the address and try again.</p>
        </div>
      ) : (
        <div className="mt-10 lg:mt-[60px] w-[80%] max-w-full mx-auto overflow-x-hidden" data-aos="fade-up">
          <div
            className="blog-post-content poppins-light text-[18px] text-start pb-5"
            dangerouslySetInnerHTML={{ __html: Page }}
          />
        </div>
      )}
    </>
  );
}

export default Content;
