import React from 'react'
import HeroSection from './heroSection'
import WhyChooseUsSection from './whyChooseUsSection'
import ListingSection from './listingSection'
import LegalSection from './legalSection'

const HomeIndex = () => {
  return (
    <main className='overflow-x-hidden relative'>
        <HeroSection />
        {/* <WhyChooseUsSection /> */}
        <ListingSection />
        <LegalSection />
    </main>
  )
}

export default HomeIndex
