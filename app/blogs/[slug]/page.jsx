import React from 'react'
import Banner from './Banner'
import Content from './Content'
import configData from '../../../config.json'
import { blogShareImage, pageMetadata, shareImage } from '../../../lib/pageMeta'
import { blogPostingSchema, jsonLd } from '../../../lib/schema'

function plainText(value) {
  if (!value) return ''
  return String(value)
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;|&#0*38;|&#x0*26;/gi, '&')
    .replace(/&#8217;|&rsquo;|&apos;|&#0*39;/g, "'")
    .replace(/&quot;|&#0*34;/g, '"')
    .replace(/&nbsp;|&#0*160;/g, ' ')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .trim()
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const path = `/blogs/${slug}`
  const fallback = {
    title: 'Insights | Ekaya Spaces',
    description: 'Stories and guides from Ekaya Spaces.',
    path,
    image: '/blogs/banner.webp',
    imageAlt: 'Ekaya Spaces insights',
  }

  try {
    const response = await fetch(
      `${configData.SERVER_URL}posts?_embed&slug=${encodeURIComponent(slug)}`,
      { next: { revalidate: 3600 } }
    )
    if (!response.ok) return pageMetadata(fallback)
    const posts = await response.json()
    const post = posts?.[0]
    if (!post) return pageMetadata(fallback)

    const title =
      plainText(post.acf?.meta_title) ||
      plainText(post.title?.rendered) ||
      fallback.title
    const description =
      plainText(post.acf?.meta_description) ||
      plainText(post.excerpt?.rendered) ||
      fallback.description

    return pageMetadata({
      title,
      description,
      path,
      image: blogShareImage(post),
      imageAlt: title,
    })
  } catch {
    return pageMetadata(fallback)
  }
}

async function page({ params }) {
  const { slug } = await params
  const articleSchema = await articleJsonLd(slug)

  return (
    <div>
      {articleSchema ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(articleSchema) }}
        />
      ) : null}
      <Banner slug={slug} />
      <Content slug={slug} />
    </div>
  )
}

async function articleJsonLd(slug) {
  try {
    const response = await fetch(
      `${configData.SERVER_URL}posts?_embed&slug=${encodeURIComponent(slug)}`,
      { next: { revalidate: 3600 } }
    )
    if (!response.ok) return null
    const posts = await response.json()
    const post = posts?.[0]
    if (!post) return null

    const url = `https://ekaya-spaces.com/blogs/${slug}`
    const headline =
      plainText(post.title?.rendered) ||
      plainText(post.acf?.meta_title) ||
      'Insights | Ekaya Spaces'
    const description =
      plainText(post.acf?.meta_description) ||
      plainText(post.excerpt?.rendered) ||
      'Stories and guides from Ekaya Spaces.'

    return blogPostingSchema({
      url,
      headline,
      description,
      image: shareImage(blogShareImage(post)),
      datePublished: post.date,
      dateModified: post.modified || post.date,
    })
  } catch {
    return null
  }
}

export default page
