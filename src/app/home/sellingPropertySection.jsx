import React from 'react'

const SellingPropertySection = () => {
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
                        Maximize Your Return with Djineng Heritages
                    </h1>
                    <div className='mt-8 flex'>
                        <div className='w-1/2 text-white'>
                            Selling your property in Bali requires a strategic approach. Djineng Heritages offers a comprehensive marketing strategy tailored to your property's unique features, reaching a wide network of potential buyers. Our experienced agents conduct thorough market research to determine the optimal pricing strategy, ensuring you receive the best possible return on your investment. We handle all aspects of the sales process, from marketing and viewings to negotiations and closing, making the experience stress-free and efficient. Our legal team ensures all documentation is accurate and compliant with local regulations.
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default SellingPropertySection
