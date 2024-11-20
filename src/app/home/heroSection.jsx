import React from 'react'

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

import './styles.css';

// import required modules
import { Autoplay, Navigation } from 'swiper/modules';

const HeroSection = () => {
  const dataBgHero = [
    "/assets/images/hero-1.jpg",
    "/assets/images/hero-2.jpg",
    "/assets/images/hero-3.jpg",
    "/assets/images/hero-4.jpg"
  ]
  return (
    <section className='relative bg-primary border-t border-t-fourth border-b border-b-fourth'>
      <div className='absolute inset-0'>
        <Swiper
          slidesPerView={1}
          spaceBetween={48}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          modules={[Autoplay, Navigation]}
          className="mySwiper"
          loop={true}
        >
          {dataBgHero.map((item, i) =>
            <SwiperSlide key={i}>
              <div className='w-full h-full bg-cover bg-center bg-no-repeat'
                style={{ backgroundImage: `url(${item})` }}>
                <div className='bg-black w-full h-full opacity-30'></div>
              </div>
            </SwiperSlide>
          )}
        </Swiper>
      </div>
      <div className='py-16 lg:py-24 max-w-screen-2xl mx-auto px-4 relative z-10 flex xl:flex-row flex-col items-center justify-center gap-8'>
        <div className='pt-0 sm:pt-16 xl:pb-16 pb-0 xl:w-1/2'>
          <div className=''>
            <h1 className='font-semibold text-secondary'>MOST TRUSTED</h1>
          </div>
          <div className='flex mt-4'>
            <h1 className='text-4xl lg:text-6xl font-bold text-gray-200 leading-tight'>Discover Your Dream Bali Real Estate</h1>
          </div>
          <div className='mt-4 sm:mt-12 flex'>
            <span className='sm:text-xl font-normal text-gray-200 text-base'>Bali Homes Made Simple: Your partner for seamless real estate transactions and legal peace of mind.</span>
          </div>
          <div className='mt-8 lg:mt-4'>
            <div className='py-2 px-4 rounded-xl bg-black bg-opacity-60 items-center inline-flex'>
              <div className='flex items-center space-x-0.5'>
                {Array.from({ length: 5 }).map((_, i) => <svg xmlns="http://www.w3.org/2000/svg" key={i} width="20" height="20" viewBox="0 0 24 24"><path fill="#F6C800" fill-opacity="0" d="M12 3l2.35 5.76l6.21 0.46l-4.76 4.02l1.49 6.04l-5.29 -3.28l-5.29 3.28l1.49 -6.04l-4.76 -4.02l6.21 -0.46Z"><animate fill="freeze" attributeName="fill-opacity" begin="0.5s" dur="0.5s" values="0;1" /></path><path fill="none" stroke="#F6C800" stroke-dasharray="36" stroke-dashoffset="36" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3l-2.35 5.76l-6.21 0.46l4.76 4.02l-1.49 6.04l5.29 -3.28M12 3l2.35 5.76l6.21 0.46l-4.76 4.02l1.49 6.04l-5.29 -3.28"><animate fill="freeze" attributeName="stroke-dashoffset" dur="0.5s" values="36;0" /></path></svg>)}
              </div>
              <span className='text-white font-medium ml-2 sm:text-base text-sm'>4.9 Top rated by People</span>
            </div>
          </div>
        </div>
        <div className='w-full xl:w-1/2'>
          <div className='bg-black bg-opacity-10 backdrop-blur-md rounded-md p-2 inline-block'>
            <h1 className='text-gray-200 text-xl sm:text-2xl font-semibold pb-2'>More than Property, We Offer Possibilities</h1>
          </div>
          <div className='mt-4 grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-4 bg-white bg-opacity-15 sm:bg-opacity-25 backdrop-blur-xl rounded-lg p-4 sm:p-8'>
            <div className=''>
              <span className='text-gray-200'>Looking For</span>
              <input type='text' id='keyword' name='keyword' placeholder='Keywords'
                className='mt-2 w-full px-6 py-2 border-0 border-gray-200 focus:ring-0 leading-none rounded-full text-sm' />
            </div>
            <div className=''>
              <span className='text-gray-200'>Category</span>
              <select className='mt-2 w-full px-4 text-sm py-[12px] border-0 border-gray-200 focus:ring-0 leading-none rounded-full'>
                <option>Villa</option>
                <option>Land</option>
                <option>Apartment</option>
                <option>Studio & Offices</option>
              </select>
            </div>
            <div className='sm:hidden flex justify-end'>
              <span className='text-gray-100'>Advanced Search</span>
            </div>
            <div className=''>
              <span className='text-gray-200'>Your Price IDR</span>
              <input type='text' id='maxprice' name='maxprice' placeholder='Max Price IDR'
                className='mt-2 w-full px-6 py-2 border-0 border-gray-200 focus:ring-0 leading-none rounded-full text-sm' />
            </div>
            <div className=''>
              <span className='text-gray-200'>All Cities</span>
              <select className='mt-2 w-full px-4 text-sm py-[12px] border-0 border-gray-200 focus:ring-0 leading-none rounded-full'>
                <option>Ubud</option>
              </select>
            </div>
            <div className=''>
              <span className='text-gray-200'>Type</span>
              <select className='mt-2 w-full px-4 text-sm py-[12px] border-0 border-gray-200 focus:ring-0 leading-none rounded-full'>
                <option selected>Buy</option>
                <option>For Rent</option>
                <option>Sell</option>
              </select>
            </div>
            <div className='flex items-end justify-end'>
              <a href='/listings' className='w-full'>
                <button className='text-white font-medium bg-primrary-green rounded-full flex items-center justify-center w-full py-2'>
                  Search Property
                </button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
