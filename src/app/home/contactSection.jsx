import React from 'react'

const ContactSection = () => {
    return (
        <section className='relative bg-[#41c69e] '>
            <div className='relative py-16 mx-auto max-w-screen-2xl px-4 flex items-start lg:items-center justify-between gap-4 lg:flex-row flex-col'>
                <div className=''>
                    <div className=''>
                        <h1 className='text-3xl sm:text-4xl font-semibold text-gray-100'>Do You Have Questions?</h1>
                    </div>
                    <div className='mt-4'>
                        <span className='text-gray-100'>We'll help you grow your real estate career and expand your business.</span>
                    </div>
                </div>
                <div className='p-1 rounded-full bg-[#78ddbb]'>
                    <a href='https://wa.me/+6281234410008' target='_blank'>
                        <button className='bg-white text-primary flex items-center justify-center px-8 py-4 rounded-full'>
                            Contact Us Today
                        </button>
                    </a>
                </div>
            </div>
        </section>
    )
}

export default ContactSection
