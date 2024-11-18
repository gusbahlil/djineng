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
            <div className='relative py-24 max-w-screen-2xl mx-auto px-4'>
                <div className='flex items-center justify-center'>
                    <h1 className='text-3xl lg:text-4xl font-bold text-primray text-center tracking-wide'>
                        Land Listings and Villa/Home Listings
                    </h1>
                </div>
                <div className='mt-8 flex items-center justify-center'>
                    <div className='lg:w-1/2 text-primray text-center'>
                        Discover your dream property with ease. Our comprehensive listings of land and villas/homes provide all the details you need to make an informed decision.
                    </div>
                </div>
                <div className='mt-16 text-primary'>
                    <Swiper
                        spaceBetween={32}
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
                                <div className='w-full rounded-md shadow-xl drop-shadow-md'>
                                    <div className='relative w-full h-80 bg-cover bg-no-repeat bg-center z-0'
                                        style={{ backgroundImage: `url(${data.imagesUrl})` }}
                                    >
                                        <div className='absolute inset-0 p-4 z-10 flex flex-col justify-between items-start'>
                                            <div className='flex items-center justify-between w-full'>
                                                <div className='rounded-md px-3 py-1 flex items-center justify-center bg-fourth'>
                                                    <span className='text-white font-semibold text-sm'>Featured</span>
                                                </div>
                                                <div className='rounded-md px-3 py-1 flex items-center justify-center bg-primary-dark'>
                                                    <span className='text-white font-semibold text-sm'>Villa</span>
                                                </div>
                                            </div>
                                            <div className='flex items-center justify-start gap-6'>
                                                <div className='flex items-center space-x-2'>
                                                    <div className='flex items-center justify-center bg-[#ab8b64] rounded-full w-9 h-9'>
                                                        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 48 48"><g fill="none" stroke="white" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"><path d="M8 12a3 3 0 0 1 3-3h26a3 3 0 0 1 3 3v11H8zM6 35v4m36-4v4" /><path fill="white" d="M29 18H19a3 3 0 0 0-3 3v2h16v-2a3 3 0 0 0-3-3" /><path d="M4 26a3 3 0 0 1 3-3h34a3 3 0 0 1 3 3v9H4z" /></g></svg>
                                                    </div>
                                                    <div className='flex items-center justify-center'>
                                                        <span className='text-white font-bold'>2</span>
                                                    </div>
                                                </div>
                                                <div className='flex items-center space-x-2'>
                                                    <div className='flex items-center justify-center bg-[#ab8b64] rounded-full w-9 h-9'>
                                                        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24"><path fill="none" stroke="white" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12h1m16 0a1 1 0 0 0 1-1V7c0-1-.6-3-3-3s-3 2-3 3m5 5v2c0 1.138-.583 3.248-2.745 3.841M20 12H4m0 0v2c0 1.138.583 3.248 2.745 3.841M6 20l.745-2.159m0 0c.37.102.787.159 1.255.159h8a4.7 4.7 0 0 0 1.255-.159M18 20l-.745-2.159M15 7h-2m2 0h2" /></svg>
                                                    </div>
                                                    <div className='flex items-center justify-center'>
                                                        <span className='text-white font-bold'>3</span>
                                                    </div>
                                                </div>
                                                <div className='flex items-center space-x-2'>
                                                    <div className='flex items-center justify-center bg-[#ab8b64] rounded-full w-9 h-9'>
                                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="none" stroke="white" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 5h2a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1h-1a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1h2M4 12v6m0-4a2 2 0 0 1 2-2h.5A2.5 2.5 0 0 1 9 14.5V18m0-2.5v-1a2.5 2.5 0 1 1 5 0V18" /></svg>
                                                    </div>
                                                    <div className='flex items-center justify-center'>
                                                        <span className='text-white font-bold'>140</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className='absolute inset-0 bg-black opacity-20 z-0'></div>
                                    </div>
                                    <div className='relative bg-[#f8eddc]/60 z-10'>
                                        <div className='relative px-8 py-4'>
                                            <div className='relative flex items-center justify-between w-full z-10'>
                                                <div className=''>
                                                    <h1 className='text-base lg:text-lg font-semibold text-fourth tracking-wide'>{data.title}</h1>
                                                </div>
                                                <div className=''>
                                                    <span className='text-base lg:text-lg font-bold text-fourth'>IDR 700,000,000</span>
                                                </div>
                                            </div>
                                            <div className='mt-2 flex items-start justify-start'>
                                                <span className='text-primary-dark text-sm'>Parking Car, Garden, Swimming Pool</span>
                                            </div>
                                        </div>
                                        <div className='relative px-8 py-4 border-t border-t-gray-300'>
                                            <div className='flex items-center justify-between w-full'>
                                                <div className='flex items-center justify-center'>
                                                    <i className='mr-2'>
                                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><g fill="none" stroke="#85827d" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /><circle cx="12" cy="10" r="3" /></g></svg>
                                                    </i>
                                                    <span className='text-gray-700 text-sm'>Bali, Indonesia</span>
                                                </div>
                                                <div className=''>
                                                    <button className='px-4 rounded-full py-1 bg-fourth text-gray-200 font-semibold text-sm'>View</button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        )}
                    </Swiper>
                </div>
                <div className='mt-4 flex items-center justify-center'>
                    <button className='px-10 py-4 text-secondary bg-primary font-semibold'>Explore More</button>
                </div>
            </div>
        </section>
    )
}

export default ListingSection
