import React from 'react'

const AboutUsSection = () => {
  return (
    <section className='relative'>
        <div className='grid grid-cols-2'>
            <div className=''>

            </div>
            <div className='py-24 bg-primary px-4'>
                <div className=''>
                    <h1 className='text-4   xl font-bold text-white'>Meet Our Expert Team</h1>
                </div>
                <div className='mt-8'>
                    <span className='text-base font-medium text-white'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat minus sapiente unde architecto fugiat ea officiis.</span>
                </div>
                <div className='mt-8 text-white text-lg'>
                    <div className='grid grid-cols-1'>
                        <div className='flex items-center space-x-4'>
                            <div>V</div>
                            <div className=''>
                                <span className=''>Lorem ipsum dolor sit.</span>
                            </div>
                        </div>
                    </div>
                    <div className='grid grid-cols-1'>
                        <div className='flex items-center space-x-4'>
                            <div>V</div>
                            <div className=''>
                                <span className=''>Lorem ipsum dolor sit.</span>
                            </div>
                        </div>
                    </div>
                    <div className='grid grid-cols-1'>
                        <div className='flex items-center space-x-4'>
                            <div>V</div>
                            <div className=''>
                                <span className=''>Lorem ipsum dolor sit.</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='mt-8'>
                    <button className='bg-secondary text-primary py-4 px-12 font-semibold'>Read More</button>
                </div>
            </div>
        </div>
    </section>
  )
}

export default AboutUsSection
