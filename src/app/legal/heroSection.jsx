import React from 'react'

const HeroSection = () => {
  return (
    <section className='relative bg-primary-dark'>
      <div className='relative py-16 lg:py-24 max-w-screen-2xl mx-auto px-4'>
        <div className='py-16 lg:py-24 relative'>
            <div className=''>
                <h1 className='text-5xl lg:text-6xl font-bold text-secondary leading-tight lg:leading-snug'>Rekonfu 87 Law Firm &<br /> Consultant Solution</h1>
            </div>
            <div className='mt-8 flex'>
                <span className='text-xl font-bold text-gray-300 lg:w-1/2'>Rekonfu 87 is dedicated to offering comprehensive legal solutions through a team of experienced attorneys who prioritize your needs.</span>
            </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
