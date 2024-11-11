import React from 'react'

const WhyChooseUsSection = () => {
    const dataHighlights = [
        { title: "Expert Local Knowledge", detail: "We understand the nuances of each region, ensuring you find the perfect location." },
        { title: "Legal Expertise", detail: "Our in-house legal team handles all the paperwork, ensuring a legally sound and secure transaction." },
        { title: "Personalized Serivce", detail: "We take the time to understand your unique needs and preferences, providing tailored guidance and support." },
        { title: "Secure Transactions", detail: " Your investment is safe with us. We adhere to the highest ethical standards and ensure all transactions are conducted with transparency and integrity." }
    ]
    return (
        <section className='relative'>
            <div className='relative py-24 max-w-screen-2xl mx-auto px-4'>
                <div className='flex flex-col items-center justify-center'>
                    <h1 className='text-primary font-bold text-3xl text-center inline-block pb-2 border-b-4 border-b-secondary'>Your Bali Real Estate Journey, Simplified</h1>
                    {/* <div className='mt-8 max-w-screen-lg mx-auto'>
                        <p className='text-primary font-medium text-base'>
                            Navigating the Bali real estate market can be complex. Djineng Heritages is here to make it simple. We offer comprehensive real estate sales services, combined with expert legal guidance, to ensure a smooth and secure experience. From finding the perfect property to closing the deal, we're with you every step of the way.
                        </p>
                        <p className='mt-4 text-primary font-medium text-base'>
                            Our deep understanding of local regulations, coupled with our extensive network of trusted partners, allows us to provide unparalleled service and support to both buyers and sellers.
                        </p>
                    </div> */}
                    <div className='mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8'>
                        {dataHighlights.map((data, i) =>
                            <div className='flex flex-col items-start justify-start' key={i}>
                                <div className='w-16 h-16 rounded-full bg-secondary/40 border border-secondary flex items-center justify-center'>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 16 16"><path fill="#c46232" d="M16 6.6L8 1.4L6 2.7V1H4v3L0 6.6l1.9 2.7l.1-.1V15h5v-4h2v4h5V9.2l.1.1zm-14.6.3L8 2.6l6.6 4.3l-.7 1L8 4L2.1 7.9zM13 14h-3v-4H6v4H3V8.6l5-3.3l5 3.3z" /></svg>
                                </div>
                                <div className='mt-4'>
                                    <h1 className='font-bold text-xl text-primary'>{data.title}</h1>
                                    <div className='mt-4'>
                                        <span className='text-primary'>{data.detail}</span>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default WhyChooseUsSection
