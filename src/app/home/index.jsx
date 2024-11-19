import React from 'react'
import HeroSection from './heroSection'
import WhyChooseUsSection from './whyChooseUsSection'
import ListingSection from './listingSection'
import LegalSection from './legalSection'
import ExploreSection from './exploreSection'
import ContactSection from './contactSection'
import BrandSection from './brandSection'
import LookingForSection from './lookingForSection'

const HomeIndex = () => {
  return (
    <main className='overflow-x-hidden relative'>
        <HeroSection />
        {/* <WhyChooseUsSection /> */}
        <ListingSection />
        <ExploreSection />
        <LookingForSection />
        <LegalSection />
        <BrandSection />
        <ContactSection />
    </main>
  )
}

export default HomeIndex
