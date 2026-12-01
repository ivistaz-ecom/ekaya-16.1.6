import React from 'react'
import Banner from './Banner'
import Content from './Content'
import configData from '../../../config.json'
import { blogShareImage, pageMetadata } from '../../../lib/pageMeta'

function plainText(value) {
  if (!value) return ''
  return String(value)
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&#8217;|&rsquo;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&nbsp;/g, ' ')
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
  return (
    <div>
      <Banner slug={slug} />
      <Content slug={slug} />
    </div>
  )
}

export default page
