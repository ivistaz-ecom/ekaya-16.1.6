const SITE = "https://ekaya-spaces.com";

export function shareImage(image) {
  if (!image) return "";
  if (image.startsWith("http://") || image.startsWith("https://")) return image;
  return `${SITE}${image.startsWith("/") ? image : `/${image}`}`;
}

/**
 * @param {{
 *   title: string,
 *   description: string,
 *   path: string,
 *   image: string,
 *   imageAlt?: string,
 *   ogTitle?: string,
 *   ogDescription?: string,
 *   imageWidth?: number,
 *   imageHeight?: number,
 * }} options
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
  imageAlt,
  ogTitle,
  ogDescription,
  imageWidth,
  imageHeight,
}) {
  const url = path === "/" ? `${SITE}/` : `${SITE}${path}`;
  const imageUrl = shareImage(image);
  const shareTitle = ogTitle || title;
  const shareDescription = ogDescription || description;
  const ogImage = {
    url: imageUrl,
    alt: imageAlt || shareTitle,
    ...(imageWidth ? { width: imageWidth } : {}),
    ...(imageHeight ? { height: imageHeight } : {}),
  };

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: "Ekaya Spaces",
      url,
      title: shareTitle,
      description: shareDescription,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description: shareDescription,
      images: [imageUrl],
    },
  };
}

export function blogShareImage(post) {
  const banner = post?.acf?.banner_image;
  let imageUrl = null;

  if (typeof banner === "string" && banner) {
    imageUrl = banner;
  } else if (banner?.url) {
    imageUrl = banner.url;
  } else if (banner?.sizes) {
    imageUrl =
      banner.sizes.full || banner.sizes.large || banner.sizes.medium_large;
  }

  if (!imageUrl) {
    imageUrl = post?._embedded?.["wp:featuredmedia"]?.[0]?.source_url;
  }

  return imageUrl || "/blogs/banner.webp";
}
