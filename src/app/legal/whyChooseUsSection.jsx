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
            <div className='relative py-24  max-w-screen-2xl mx-auto flex'>
                <div className='bg-secondary py-24 px-4 sm:px-8 md:px-16 lg:w-4/5'>
                    <h1 className='text-4xl font-semibold text-primary'>Why Choose Rekonfu 87 Law Firm</h1>
                    <div className='mt-8'>Rekonfu 87 Law Firm hadir untuk memberikan dukungan hukum yang dapat diandalkan, dengan pendekatan yang jujur dan penuh perhatian. Kami memahami kebutuhan Anda dan berkomitmen untuk selalu memberikan layanan terbaik dengan cara yang transparan dan profesional</div>
                    <div className='mt-8'>
                        <ul className='grid-cols-1 sm:grid-cols-2 gap-y-8 gap-x-24 inline-grid list-disc list-inside'>
                            <li>Biaya Terjangkau</li>
                            <li>Membantu Dengan Hati </li>
                            <li>Profesional dan baik Berkualitas</li>
                            <li>Berpengalaman</li>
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
