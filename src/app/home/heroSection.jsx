import React from 'react'

const HeroSection = () => {
  return (
    <section className='relative bg-primary border-t border-t-fourth border-b border-b-fourth'>
      <div className='absolute inset-0 bg-cover bg-top bg-no-repeat overflow-hidden rounded-3xl'
        style={{ backgroundImage: 'url(/assets/images/hero-djineng.jpg)' }}
      >
        <div className='bg-black w-full h-full opacity-50'></div>
      </div>
      <div className='py-24 max-w-screen-2xl mx-auto px-4 relative z-10'>
        <div className='py-24'>
          <div className='flex'>
            <h1 className='w-1/2 text-6xl font-bold text-gray-200 leading-tight'>Discover Your Dream Bali Real Estate</h1>
          </div>
          <div className='mt-8 flex'>
            <span className='w-1/2 text-xl font-medium text-gray-200'>Bali Homes Made Simple: Your partner for seamless real estate transactions and legal peace of mind.</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
