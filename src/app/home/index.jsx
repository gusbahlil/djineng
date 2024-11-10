import React from 'react'
import HeroSection from './heroSection'
import WhyChooseUsSection from './whyChooseUsSection'
import SellingPropertySection from './sellingPropertySection'
import LegalSection from './legalSection'

const HomeIndex = () => {
  return (
    <main className='overflow-x-hidden relative'>
        <HeroSection />
        <WhyChooseUsSection />
        <SellingPropertySection />
        <LegalSection />
    </main>
  )
}

export default HomeIndex
