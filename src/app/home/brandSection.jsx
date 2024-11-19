import React from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

import './styles.css';

// import required modules
import { Pagination } from 'swiper/modules';

const BrandSection = () => {
    const dataBrand = [
        "brand-1.png",
        "brand-2.png",
        "brand-3.png",
        "brand-4.png",
        "brand-5.png"
    ];

    return (
        <section className='relative'>
            <div className='relative py-12 lg:py-24 max-w-screen-2xl mx-auto px-4'>
                <Swiper
                    modules={[Pagination]}
                    className="mySwiper"
                    pagination={{
                        clickable: true,
                    }}
                    breakpoints={{
                        320: {
                            slidesPerView: 2,
                            spaceBetween: 64
                        },
                        640: {
                            slidesPerView: 3,
                            spaceBetween: 128
                        },
                        720: {
                            slidesPerView: 3,
                            spaceBetween: 96
                        },
                        1024: {
                            slidesPerView: 5,
                            spaceBetween: 96
                        }
                    }}
                >
                    {dataBrand.map((data, i) =>
                        <SwiperSlide key={i} className='mb-8'>
                            <img src={`/assets/images/brands/${data}`} alt={data} style={{ width: '100%', height: '100%' }} />
                        </SwiperSlide>
                    )}
                </Swiper>
            </div>
        </section>
    )
}

export default BrandSection
