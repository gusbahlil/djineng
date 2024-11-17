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
        {
            type: "Villa",
            title: "Villa Lodundhu",
            description: "a brand new 2 bed room villa minimalist Balinese style nested in the hart of the village of Lodundhu seronded bby newly built villas with a fairly  large acess road for the privet resident only wich assures the security of the area exceptionally standing out with its unique open air  sun set bar wich will defenetly inpress your gest and leave them with a very unique review",
            imagesUrl: "/assets/images/villa-lodundhu.jpeg"
        },
        {
            type: "Villa",
            title: "Villa Lodundhu",
            description: "a brand new 2 bed room villa minimalist Balinese style nested in the hart of the village of Lodundhu seronded bby newly built villas with a fairly  large acess road for the privet resident only wich assures the security of the area exceptionally standing out with its unique open air  sun set bar wich will defenetly inpress your gest and leave them with a very unique review",
            imagesUrl: "/assets/images/villa-lodundhu.jpeg"
        },
        {
            type: "Villa",
            title: "Villa Lodundhu",
            description: "a brand new 2 bed room villa minimalist Balinese style nested in the hart of the village of Lodundhu seronded bby newly built villas with a fairly  large acess road for the privet resident only wich assures the security of the area exceptionally standing out with its unique open air  sun set bar wich will defenetly inpress your gest and leave them with a very unique review",
            imagesUrl: "/assets/images/villa-lodundhu.jpeg"
        }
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
                        <div className='lg:w-1/2 text-white'>
                            Discover your dream property with ease. Our comprehensive listings of land and villas/homes provide all the details you need to make an informed decision.
                        </div>
                    </div>
                    <div className='mt-8 text-white'>
                        <Swiper
                            spaceBetween={48}
                            pagination={{
                                clickable: true,
                            }}
                            modules={[Pagination]}
                            className="mySwiper"
                            breakpoints={{
                                320: {
                                    slidesPerView: 1
                                },
                                640: {
                                    slidesPerView: 2
                                },
                                1024: {
                                    slidesPerView: 3
                                }
                            }}
                        >
                            {data.map((data, i) =>
                                <SwiperSlide className='mb-16' key={i}>
                                    <div className='border border-secondary w-full'>
                                        <div className='aspect-square bg-cover bg-no-repeat bg-center'
                                        style={{ backgroundImage: `url(${data.imagesUrl})` }}
                                        ></div>
                                        <div className='p-8 relative flex flex-col items-start justify-start'>
                                            <div className='absolute inset-0 bg-black opacity-40'></div>
                                            <div className='relative flex flex-col items-start justify-start'>
                                                <div className='bg-fourth pb-1 px-3 inline-block leading-none tracking-wider'>
                                                    <span className='text-xs text-secondary font-semibold'>{data.type}</span>
                                                </div>
                                                <div className='mt-4'>
                                                    <h1 className='text-2xl lg:text-3xl font-medium text-secondary tracking-wide'>{data.title}</h1>
                                                </div>
                                                <div className='mt-4'>
                                                    <p className='text-gray-300 text-left lg:text-base text-sm'>{data.description}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </SwiperSlide>
                            )}
                        </Swiper>
                    </div>
                    <div className='mt-4'>
                        <button className='px-10 py-4 text-secondary bg-primary font-semibold'>Explore More</button>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ListingSection
