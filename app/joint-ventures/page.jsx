import React from 'react'
import Banner from '../../components/JointVentures/Banner'
import Content from '../../components/JointVentures/Content'
import Seo from '../../components/common/Seo'
import { pageMetadata, shareImage } from '../../lib/pageMeta'

const pageTitle = 'Luxury apartments for sale in Bangalore | Best holiday home in Goa | Ekaya Spaces'
const pageDescription = 'Explore exquisite premium luxury apartments for sale in Goa and Bangalore. Find your dream home in these prime locations with top-notch amenities'
const ogImage = '/joint-ventures.webp'

export const metadata = pageMetadata({
  title: pageTitle,
  description: pageDescription,
  path: '/joint-ventures',
  image: ogImage,
  imageAlt: 'Ekaya Spaces joint ventures',
})

function AboutUs() {
  const MetaImage = shareImage(ogImage)
  const url = 'https://ekaya-spaces.com/joint-ventures'


  return (
    <>
      < Seo pageTitle={pageTitle} pageDescription={pageDescription} MetaImage={MetaImage} url={url} />
          <Banner />
          <Content/>

    </>
  )
}

export default AboutUs
