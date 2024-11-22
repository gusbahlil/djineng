import React, { useEffect, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

import './styles.css';
import CardProperty from '../../components/CardProperty';

const ListingSection = () => {
    const [properties, setProperties] = useState([]);

    useEffect(() => {
        const loadProperties = async () => {
            try {
                const response = await fetch('/property.json');
                const data = await response.json();
                setProperties(data);
                console.log('Properties:', data);
            } catch (error) {
                console.error('Error loading properties:', error);
            }
        };

        loadProperties();
    }, []);
    return (
        <section className='relative'>
            <div className='relative py-12 lg:py-24 max-w-screen-2xl mx-auto px-0'>
                <div className='flex items-center justify-center px-4'>
                    <h1 className='text-3xl lg:text-4xl font-bold text-primray text-center tracking-wide'>
                        Land Listings and Villa/Home Listings
                    </h1>
                </div>
                <div className='mt-8 flex items-center justify-center px-4'>
                    <div className='lg:w-1/2 text-primray text-left sm:text-center sm:text-base text-sm'>
                        Discover your dream property with ease. Our comprehensive listings of land and villas/homes provide all the details you need to make an informed decision.
                    </div>
                </div>
                <div className='mt-8 sm:mt-16 text-primary grid grid-cols-1 lg:grid-cols-3 gap-0'>
                    {properties.map((data, i) =>
                        <CardProperty key={i} data={data} />
                    )}
                </div>
                <div className='mt-8 sm:mt-10 lg:mt-16 flex items-center justify-center'>
                    <button className='px-10 py-4 text-secondary bg-primary font-semibold'>Explore More</button>
                </div>
            </div>
        </section>
    )
}

export default ListingSection
