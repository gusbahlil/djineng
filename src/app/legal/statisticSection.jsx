import React from 'react'

const StatisticSection = () => {
    const statisticData = [
        {name: "Years of experiences", value: "25+"},
        {name: "Successfully projects", value: "3.7+"},
        {name: "Experiences lawyers & attorneys", value: "500+"},
        {name: "Awards Achievement", value: "47+"}
    ]
  return (
    <section className='relative bg-secondary'>
      <div className='py-24 max-w-screen-2xl mx-auto px-4'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8'>
            {statisticData.map((data, i) =>
            <div className='flex items-center justify-center flex-col' key={i}>
                <h1 className='text-5xl font-bold text-primary'>{data.value}</h1>
                <div className='mt-8'>
                    <span className='text-base font-semibold text-primary'>{data.name}</span>
                </div>
            </div>
            )}
        </div>
      </div>
    </section>
  )
}

export default StatisticSection
