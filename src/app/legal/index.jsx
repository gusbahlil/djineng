import React from 'react'
import HeroSection from './heroSection'
import StatisticSection from './statisticSection'
import AboutUsSection from './aboutUsSection'
import WhyChooseUsSection from './whyChooseUsSection'
import AreaPraktikPelayananSection from './areaPraktikPelayananSection'
import NilaiPerusahaanSection from './nilaiPerusahaanSection'
import MeetOurTeamSection from './meetOurTeamSection'

const LegalIndex = () => {
  return (
    <main className='overflow-x-hidden relative'>
        <HeroSection />
        <StatisticSection />
        <AboutUsSection />
        <WhyChooseUsSection />
        <AreaPraktikPelayananSection />
        <NilaiPerusahaanSection />
        <MeetOurTeamSection />
    </main>
  )
}

export default LegalIndex
