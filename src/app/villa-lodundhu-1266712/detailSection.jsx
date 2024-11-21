import React from 'react'

const DetailSection = () => {
    return (
        <section className='relative'>
            <div className='relative py-8 max-w-screen-2xl mx-auto px-4'>
                <div className=''>
                    <h1 className='text-2xl font-medium text-primary'>Description</h1>
                    <p className='mt-4 text-gray-700 text-sm sm:text-base'>
                        a brand new 2 bed room villa minimalist Balinese style nested in the hart of the village of Lodundhu seronded bby newly built villas with a fairly  large acess road for the privet resident only wich assures the security of the area exceptionally standing out with its unique open air  sun set bar wich will defenetly inpress your gest and leave them with a very unique review
                    </p>
                </div>
                <div className='my-8 w-full h-[1px] bg-gray-400'></div>
                <div className=''>
                    <h1 className='text-2xl font-medium text-primary'>Property feature</h1>
                    <p className='mt-4 text-gray-700 text-sm sm:text-base'>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam ipsum facere voluptatibus aliquid repudiandae dignissimos tempora iste, cum veritatis praesentium sunt eaque quaerat quod assumenda molestias in earum quasi necessitatibus dolor nisi! Delectus dolores tempora pariatur, velit, iusto rerum, alias quasi atque beatae quisquam possimus aspernatur consectetur consequatur?
                    </p>
                </div>
                <div className='my-8'>
                    <h1 className='text-lg font-medium text-primary'>Property details</h1>
                    <p className='mt-4 text-gray-700 text-sm sm:text-base'>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam ipsum facere voluptatibus aliquid repudiandae dignissimos tempora iste, cum veritatis praesentium sunt eaque quaerat quod assumenda molestias in earum quasi necessitatibus dolor nisi! Delectus dolores tempora pariatur, velit, iusto rerum, alias quasi atque beatae quisquam possimus aspernatur consectetur consequatur?
                    </p>
                </div>
                <div className='my-8 w-full h-[1px] bg-gray-400'></div>
                <div className=''>
                    <h1 className='text-2xl font-medium text-primary'>Location</h1>
                    <div className='mt-4 flex sm:flex-row flex-col items-start sm:items-center justify-between'>
                        <div className='flex flex-col'>
                            <p className='text-primary'>Bali, Indonesia</p>
                            <p className='text-primary'>Bali, Indonesia</p>
                        </div>
                        <div className='sm:mt-0 mt-4'>
                            <button className='px-8 py-4 bg-primary text-white'>Show on map</button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default DetailSection
