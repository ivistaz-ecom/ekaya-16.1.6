import React from 'react'
import Blogs from '../../components/Blogs'
import { pageMetadata } from '../../lib/pageMeta'

export const metadata = pageMetadata({
  title: 'Insights | Ekaya Spaces',
  description:
    'Stories and guides from Ekaya Spaces on luxury homes in Bangalore and Goa.',
  path: '/blogs',
  image: '/blogs/banner.webp',
  imageAlt: 'Ekaya Spaces insights',
})

const page = () => {
  return (
    <div>
      <Blogs />
    </div>
  )
}

export default page
