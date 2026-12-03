import React, { Suspense } from 'react'
import Banner from '../../components/VistaDoMar/Banner'
import BuyerMarquee from '../../components/VistaDoMar/BuyerMarquee'
import Content from '../../components/VistaDoMar/Content'
import { pageMetadata } from '../../lib/pageMeta'

export const metadata = pageMetadata({
  title:
    'Vista Do Mar | 4 BHK Ocean-View Residences in Dona Paula, Goa | Ekaya Spaces',
  description:
    'One residence per floor in Dona Paula, Goa: 4 BHK with staff quarter, pool, rooftop lounge and sea views. 3 residences available from Rs 8.75 Cr. Ekaya Spaces, building since 2014.',
  ogTitle: 'Vista Do Mar | 4 BHK Ocean-View Residences in Dona Paula, Goa',
  ogDescription:
    'One residence per floor: 4 BHK with staff quarter, pool, rooftop lounge and sea views. 3 residences available from Rs 8.75 Cr.',
  path: '/vista-do-mar',
  image: '/VistaDoMar/image-1.webp',
  imageAlt: 'Vista Do Mar, Dona Paula, Goa',
  imageWidth: 552,
  imageHeight: 552,
})

const Page = () => {
  return (
    <>
      <Suspense fallback={<div></div>}>
        <Banner />
        <BuyerMarquee />
        <Content />
      </Suspense>
    </>
  )
}

export default Page
