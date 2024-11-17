import React from 'react'

const WhyChooseUsSection = () => {
    return (
        <section className='relative bg-primary-dark'>
            <div className='absolute lg:grid hidden inset-0 grid-cols-2'>
                <div></div>
                <div className='bg-cover bg-no-repeat w-full h-full'
                style={{ backgroundImage: `url('/assets/images/bg-why-choose-us.jpg')` }}
                ></div>
            </div>
            <div className='relative py-24  max-w-screen-2xl mx-auto'>
                <div className='bg-secondary py-24 px-4 sm:px-8 md:px-16 inline-block'>
                    <h1 className='text-4xl font-semibold text-primary'>Why Choose Djineng Heritages</h1>
                    <div className='mt-8'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga, eaque dolores. Deserunt, labore repellendus. Cumque, atque.</div>
                    <div className='mt-8'>
                        <ul className='grid-cols-1 sm:grid-cols-2 gap-y-8 gap-x-24 inline-grid list-disc list-inside'>
                            <li>Lorem, ipsum dolor.</li>
                            <li>Lorem, ipsum dolor.</li>
                            <li>Lorem, ipsum dolor.</li>
                            <li>Lorem, ipsum dolor.</li>
                        </ul>
                    </div>
                    <div className='mt-8'>
                        <button className='bg-primary text-secondary px-12 py-4 font-semibold'>
                            Read More
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default WhyChooseUsSection
