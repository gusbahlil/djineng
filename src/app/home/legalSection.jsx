import React from 'react'

const LegalSection = () => {
    const dataLegal = [
        { title: "Due Diligence", detail: "Thorough investigation of property titles and legal documentation." },
        { title: "Contract Review", detail: "Careful review and negotiation of purchase agreements and other legal contracts." },
        { title: "Title Searches", detail: "Verification of clear and marketable title to ensure a secure purchase." },
        { title: "Land Acquisition", detail: "Expertise in the process of acquiring land and navigating the complex process" }
    ]
    return (
        <section className='relative bg-secondary/40'>
            <div className='relative py-24 max-w-screen-2xl mx-auto px-4'>
                <h1 className='text-2xl lg:text-3xl font-bold text-primary'>
                    Secure Your Investment with Expert Legal Counsel
                </h1>
                <div className='mt-8'>
                    <div className='flex'>
                    <p className='text-primary lg:w-3/5'>Investing in Bali real estate involves important legal considerations. Djineng Heritages provides expert legal counsel to safeguard your investment. Our services include:</p>
                        
                        </div>
                    <div className='mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8'>
                        {dataLegal.map((data, i) =>
                            <div className='flex flex-col justify-start' key={i}>
                                <div className='flex items-center'>
                                    <div className='min-w-10 min-h-10 rounded-full bg-black flex items-center justify-center'>
                                        <span className='text-white font-medium'>0{i+1}</span>
                                    </div>
                                    <div className='w-full h-[1.5px] bg-gray-400'></div>
                                </div>
                                <div className='mt-8'>
                                    <h1 className='text-primary font-bold text-xl'>{data.title}</h1>
                                    <p className='mt-4 text-primary'>{data.detail}</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
                <div className='mt-8 flex'>
                    <p className='text-primary lg:w-3/5'>
                        Our experienced legal team provides clear and concise advice, guiding you through every step of the legal process, protecting your interests, and minimizing potential risks.
                    </p>
                </div>
            </div>
        </section>
    )
}

export default LegalSection
