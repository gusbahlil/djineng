import React from 'react'

const WhyChooseUsSection = () => {
    const dataHighlights = [
        {title: "Expert Local Knowledge", detail: "We understand the nuances of each region, ensuring you find the perfect location."},
        {title: "Legal Expertise", detail: "Our in-house legal team handles all the paperwork, ensuring a legally sound and secure transaction."},
        {title: "Personalized Serivce", detail: "We take the time to understand your unique needs and preferences, providing tailored guidance and support."},
        {title: "Secure Transactions", detail: " Your investment is safe with us. We adhere to the highest ethical standards and ensure all transactions are conducted with transparency and integrity."}
    ]
    return (
        <section className='relative'>
            <div className='relative py-24 max-w-screen-2xl mx-auto px-4'>
                <div className='flex flex-col items-center justify-center'>
                    <h1 className='text-primary font-bold text-3xl text-center inline-block pb-2 border-b-4 border-b-secondary'>Your Bali Real Estate Journey, Simplified</h1>
                    <div className='mt-8 max-w-screen-lg mx-auto'>
                        <p className='text-primary font-medium text-base'>
                            Navigating the Bali real estate market can be complex. Djineng Heritages is here to make it simple. We offer comprehensive real estate sales services, combined with expert legal guidance, to ensure a smooth and secure experience. From finding the perfect property to closing the deal, we're with you every step of the way.
                        </p>
                        <p className='mt-4 text-primary font-medium text-base'>
                            Our deep understanding of local regulations, coupled with our extensive network of trusted partners, allows us to provide unparalleled service and support to both buyers and sellers.
                        </p>
                    </div>
                    <div className='mt-16 grid grid-cols-4 gap-8'>
                        {dataHighlights.map((data, i) =>
                            <div className='flex flex-col items-start justify-start' key={i}>
                                <div className='w-20 h-20 rounded-full bg-secondary'>
                                </div>
                                <div className='mt-8'>
                                    <h1 className='font-bold text-xl text-primary'>{data.title}</h1>
                                    <div className='mt-4'>
                                        <span className='text-primary'>{data.detail}</span>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>s
        </section>
    )
}

export default WhyChooseUsSection
