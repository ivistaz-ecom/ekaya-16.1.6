"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import configData from "../../config.json";
import Link from "next/link";
import { IoIosArrowForward } from "react-icons/io";
import { LuArrowRight } from "react-icons/lu";

const POSTS_PER_PAGE = 6;

function Insights() {
  const [Blogs, setData] = useState([]);
  const [visibleCount, setVisibleCount] = useState(POSTS_PER_PAGE);
  const getPlainTitle = (title = "") =>
    title.replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").trim();

  const formatPublishDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    if (Number.isNaN(date.getTime())) return "";
    return date.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const fetchPost = async () => {
    try {
      const base = `${configData.SERVER_URL}posts?_embed&categories[]=2&production[]=${configData.SERVER}&status[]=publish&per_page=100`;
      const firstResponse = await fetch(`${base}&page=1`);
      if (!firstResponse.ok) {
        console.error(`Failed to fetch post. Status: ${firstResponse.status}`);
        return;
      }
      const totalPages = Number(firstResponse.headers.get("X-WP-TotalPages")) || 1;
      const firstPage = await firstResponse.json();
      const laterPages = await Promise.all(
        Array.from({ length: Math.max(0, totalPages - 1) }, (_, index) =>
          fetch(`${base}&page=${index + 2}`).then((response) =>
            response.ok ? response.json() : []
          )
        )
      );
      setData([
        ...(Array.isArray(firstPage) ? firstPage : []),
        ...laterPages.flat(),
      ]);
    } catch (error) {
      console.error("Error fetching post:", error);
    }
  };

  useEffect(() => {
    fetchPost();
  }, []);

  return (
    <>
      <div className="text-center mt-[0px] container mx-auto">
        {/* <h2 className="lg:text-5xl text-4xl poppins-regular py-10">Blogs</h2> */}
        {/* <p className="poppins-light text-[18px]">
          Gain valuable insights into the world of luxury real estate and what
          makes an Ekaya home the right choice for discerning buyers.
        </p> */}
      </div>
      <div className="mx-auto mt-10 justify-center container px-4 lg:px-0 z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Blogs.slice(0, visibleCount).map((items, index) => {
            // Safely get featured media image URL
            const featuredImageUrl = items["_embedded"]?.["wp:featuredmedia"]?.[0]?.["source_url"] || "/blogs/banner.webp";
            
            return (
            <div
              className={`z-10 dark:bg-gray-800 dark:border-gray-700 ${items.acf?.css || ""}`}
              key={index}
            >
              <div className="bg-gray-100 p-5">
                <div className="relative w-full aspect-[16/10] overflow-hidden">
                  <Image
                    className="object-cover"
                    src={featuredImageUrl}
                    alt={items.title?.rendered || "Blog post"}
                    fill
                    sizes="(min-width: 1280px) 384px, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    quality={60}
                  />
                </div>
                <div className="py-5">
                  {items.date ? (
                    <time
                      dateTime={items.date}
                      className="mb-2 block text-start text-sm tracking-wide poppins-regular text-gray-500"
                    >
                      {formatPublishDate(items.date)}
                    </time>
                  ) : null}
                  <h5
                    className="mb-2 text-start text-2xl font-light tracking-tight poppins-regular text-gray-900 dark:text-white post-content-title"
                    dangerouslySetInnerHTML={{ __html: items.title?.rendered || "" }}
                  />
                  <p
                    className="mb-3 text-start font-normal text-base poppins-regular text-gray-700 dark:text-gray-400 post-content"
                    dangerouslySetInnerHTML={{ __html: items.excerpt.rendered }}
                  />
                  <div>
                    <Link
                      href={`/blogs/${items.slug}`}
                      aria-label={`Read more about ${getPlainTitle(items.title?.rendered || "this article")}`}
                    >
                      <p className="text-start font-normal flex items-center w-40 gap-2 text-base poppins-regular bg-white shadow-md rounded-full dark:text-gray-400 px-5 py-1 border hover:bg-e-green hover:text-white transition-all duration-300 text-e-green">
                        Read More <LuArrowRight className="text-2xl" />
                      </p>
                    </Link>
                  </div>
                   {" "}
                </div>
              </div>
            </div>
            );
          })}
        </div>
        {visibleCount < Blogs.length ? (
          <div className="flex justify-center mt-10 mb-6">
            <button
              type="button"
              onClick={() =>
                setVisibleCount((count) => count + POSTS_PER_PAGE)
              }
              className="poppins-regular text-base text-e-green bg-white border border-e-green rounded-full px-8 py-2 hover:bg-e-green hover:text-white transition-all duration-300"
            >
              Load more
            </button>
          </div>
        ) : null}
      </div>
    </>
  );
}

export default Insights;
