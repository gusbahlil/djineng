import React from 'react'

const Footer = () => {

    const footerListData = [
        {
            "title": "About Us",
            "url": "/about-us"
        },
        {
            "title": "Vision & Mission",
            "url": "/vision-mission"
        },
        {
            "title": "Why Choose Us",
            "url": "/why-choose-us"
        },
        {
            "title": "Practice Areas & Services",
            "url": "/practice-areas-services"
        },
        {
            "title": "Company Values",
            "url": "/company-values"
        },
        {
            "title": "Our Team",
            "url": "/our-team"
        },
        {
            "title": "Contact",
            "url": "/contact"
        }
    ];

    return (
        <section className='relative bg-primary'>
            <div className='max-w-screen-2xl mx-auto'>
                <div className='grid grid-cols-3 gap-8 text-white py-24'>
                    <div className=''>
                        <h1 className='text-3xl font-bold'>Djineng Heritages</h1>
                        <div className='mt-8'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates quae similique beatae adipisci sapiente porro sint!</div>
                        <div className='mt-8 inline-grid grid-cols-4 gap-4'>
                            <button className='bg-third w-8 h-8'></button>
                            <button className='bg-third w-8 h-8'></button>
                            <button className='bg-third w-8 h-8'></button>
                            <button className='bg-third w-8 h-8'></button>
                        </div>
                    </div>
                    <div className=''>
                        <h1 className='text-3xl font-bold'>
                            Quick Links
                        </h1>
                        <div className='mt-8 grid grid-cols-2 gap-4'>
                            {footerListData.map((data, i) =>
                                <a href={data.url} key={i} className='font-medium text-base'>
                                    {data.title}
                                </a>
                            )}
                        </div>
                    </div>
                    <div className=''>
                        <h1 className='text-3xl font-bold'>
                            Contact
                        </h1>
                        <div className='mt-8 grid grid-cols-1 gap-2'>
                            <div className='flex items-center space-x-4'>
                                <div className='bg-secondary w-8 h-8'>

                                </div>
                                <div className='flex flex-col'>
                                    <span className=''>+62 812 4567 8901</span>
                                    <span className=''>+62 812 4567 8901</span>
                                </div>
                            </div>
                            <div className='flex items-center space-x-4'>
                                <div className='bg-secondary w-8 h-8'>

                                </div>
                                <div className='flex flex-col'>
                                    <span className=''>info@example.com</span>
                                    <span className=''>info@example.com</span>
                                </div>
                            </div>
                            <div className='flex items-center space-x-4'>
                                <div className='bg-secondary w-8 h-8'>

                                </div>
                                <div className='flex flex-col'>
                                    <span className=''>Bali, Indonesias</span>
                                    <span className=''>Bali, Indonesias</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='bg-fourth w-full h-[1px]'></div>
                <div className='py-8 flex items-center justify-between text-white'>
                    <div className=''>
                        <h1 className=''>Copyright &copy; Djineng Heritages All Rights Reserved</h1>
                    </div>
                    <div className='flex items-center space-x-4'>
                        <span className=''>Privacy Policy</span>
                        <span className='bg-secondary w-2 h-2 rounded-full'></span>
                        <span className=''>Terms of Service</span>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Footer
