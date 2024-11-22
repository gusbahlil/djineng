import React from 'react'

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

import './styles.css';

// import required modules
import { Pagination } from 'swiper/modules';

const HeroSection = () => {
    const dataImageList = [
        '/assets/images/lodundhu/image1.jpeg',
        '/assets/images/lodundhu/image2.jpeg',
        '/assets/images/lodundhu/image3.jpeg',
        '/assets/images/lodundhu/image4.jpeg',
        '/assets/images/lodundhu/image5.jpeg',
    ]
    return (
        <section className='relative'>
            <div className='relative pt-0 sm:pt-8 md:pt-12 lg:pt-16 mx-auto max-w-screen-2xl px-4'>
                <div className='flex lg:flex-col flex-col-reverse'>
                    <div className='flex lg:mt-0 mt-2 lg:flex-row flex-col items-start justify-between'>
                        <div className=''>
                            <h1 className='text-primary text-2xl sm:text-3xl lg:text-4xl font-medium'>Villa Lodundhu</h1>
                            <div className='mt-1 sm:mt-4 flex items-center justify-start space-x-1'>
                                <span className='text-primary text-sm leading-none py-1.5 px-2.5 bg-secondary-light'>Sell</span>
                                <div className='w-[4px] h-full bg-red-500'></div>
                                <span className='text-primary uppercase'>Villa</span>
                                <span className='text-primary uppercase'>Property Id : 1266712</span>
                            </div>
                        </div>
                        <div className='lg:mt-0 mt-4'>
                            <h1 className='text-primary text-2xl sm:text-3xl lg:text-4xl font-medium'>Price: 700,000,000 IDR</h1>
                            <div className='mt-1 sm:mt-4 flex items-center justify-start lg:justify-end space-x-1'>
                                <div className='bg-secondary-light flex items-center justify-center px-1.5 py-0.5 rounded-sm'>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24"><path fill="#1c1d20" d="M16 8.616v-3H8v3H7v-4h10v4zm-11.423 1h14.846zm13.038 2.5q.425 0 .713-.288t.287-.712t-.287-.713t-.713-.288t-.712.288t-.288.713t.288.712t.713.288M16 19v-4.538H8V19zm1 1H7v-4H3.577v-5.384q0-.85.577-1.425t1.423-.576h12.846q.85 0 1.425.576t.575 1.424V16H17zm2.423-5v-4.384q0-.425-.287-.713t-.713-.288H5.577q-.425 0-.712.288t-.288.713V15H7v-1.538h10V15z" /></svg>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='mt-4 sm:mt-8'>
                        <div className='w-full h-full mb-4'>
                            <img src='/assets/images/lodundhu/image5.jpeg' alt='Villa Lodundhu' className='object-cover w-full h-full rounded-md overflow-hidden' />
                        </div>
                        <Swiper
                            modules={[Pagination]}
                            className="mySwiper"
                            pagination={{
                                clickable: true,
                            }}
                            loop={true}
                            breakpoints={{
                                320: {
                                    slidesPerView: 2,
                                    spaceBetween: 16
                                },
                                640: {
                                    slidesPerView: 2,
                                    spaceBetween: 24
                                },
                                720: {
                                    slidesPerView: 3,
                                    spaceBetween: 24
                                },
                                1024: {
                                    slidesPerView: 5,
                                    spaceBetween: 24
                                }
                            }}
                        >
                            {dataImageList.map((data, i) =>
                                <SwiperSlide key={i} className='mb-8 w-full'>
                                    <div className='bg-cover bg-center bg-no-repeat w-full h-24 md:h-36 rounded-md'
                                        style={{ backgroundImage: `url(${data})` }}
                                    ></div>
                                </SwiperSlide>
                            )}
                        </Swiper>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default HeroSection
