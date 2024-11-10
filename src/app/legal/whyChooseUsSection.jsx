import React from 'react'

const WhyChooseUsSection = () => {
  return (
    <section className='relative'>
        <div className='relative py-24'>
            <div className='bg-secondary py-24 px-16 inline-block'>
                <h1 className='text-4xl font-semibold text-primary'>Why Choose Djineng Heritages</h1>
                <div className='mt-8'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga, eaque dolores. Deserunt, labore repellendus. Cumque, atque.</div>
                <div className='mt-8'>
                    <ul className='grid-cols-2 gap-y-8 gap-x-24 inline-grid'>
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
