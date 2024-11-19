import React from 'react'

const ExploreSection = () => {
    return (
        <section className='relative'>
            <div className='relative max-w-screen-2xl mx-auto px-4'>
                <div className='py-16 px-12 bg-gradient-to-b from-[#e8eef1] to-[#eae8db] flex flex-col xl:flex-row items-center justify-between xl:gap-0 gap-8'>
                    <div className=''>
                        <div className='bg-fourth rounded-md px-4 py-1 inline-flex items-center justify-center'>
                            <span className='text-white sm:text-base text-sm text-center'>
                                Exploring Unique Homes in the Real Estate Market
                            </span>
                        </div>
                        <div className='mt-8'>
                            <h1 className='text-2xl md:text-3xl lg:text-4xl font-semibold text-primary-dark text-center'>Looking To Buy A Property?</h1>
                        </div>
                    </div>
                    <div className='flex sm:flex-row flex-col items-center gap-6'>
                        <div className='flex items-center justify-center space-x-2'>
                            <i className=''>
                                <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24"><path fill="none" stroke="#97855b" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M22 16.92v3a2 2 0 0 1-2.18 2a19.8 19.8 0 0 1-8.63-3.07a19.5 19.5 0 0 1-6-6a19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72a12.8 12.8 0 0 0 .7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45a12.8 12.8 0 0 0 2.81.7A2 2 0 0 1 22 16.92" /></svg>
                            </i>
                            <span className='text-primary font-semibold text-lg pr-6'>+6281234410008</span>
                        </div>
                        <button className='rounded-full px-6 lg:px-8 py-4 flex items-center justify-center text-gray-200 font-medium bg-primrary-green text-sm tracking-wide'>Find Premium Property</button>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ExploreSection
