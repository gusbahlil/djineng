import React from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

import './styles.css';

// import required modules
import { Pagination } from 'swiper/modules';

const ListingSection = () => {
    const data = [
        "",
        "",
        ""
    ];
    return (
        <section className='relative'>
            <div className='absolute inset-0 bg-cover bg-top bg-no-repeat'
                style={{ backgroundImage: 'url(/assets/images/hero-djineng-2.jpg)' }}
            >
                <div className='bg-black w-full h-full opacity-50'></div>
            </div>
            <div className='relative py-24 max-w-screen-2xl mx-auto px-4'>
                <div className='py-24'>
                    <h1 className='text-3xl font-bold text-white'>
                        Land Listings and Villa/Home Listings
                    </h1>
                    <div className='mt-8 flex'>
                        <div className='w-1/2 text-white'>
                            Discover your dream property with ease. Our comprehensive listings of land and villas/homes provide all the details you need to make an informed decision.
                        </div>
                    </div>
                    <div className='mt-8 text-white'>
                        <Swiper
                            slidesPerView={3}
                            spaceBetween={32}
                            pagination={{
                                clickable: true,
                            }}
                            modules={[Pagination]}
                            className="mySwiper"
                        >
                            {data.map((data, i) =>
                                <SwiperSlide className='mb-16'>
                                    <div className='aspect-square border-[1.5px] border-secondary w-full h-full bg-black'></div>
                                </SwiperSlide>
                            )}
                        </Swiper>
                    </div>
                    <div className='mt-8'>
                        <button className='px-10 py-4 text-secondary bg-primary font-semibold'>Explore More</button>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ListingSection
