import React from 'react'

const ConsultancySection = () => {
  const dataService = [
    {
      name: "Villa & Resort Development Consultancy",
      detail: "Specializing in the hospitality sector, we offer expert advice on villa and resort development, including feasibility studies, design planning, and operational management",
      icon: ""
    },
    {
      name: "Market Analysis & Research",
      detail: "Gain in-depth insights into current market trends, property valuations, and investment opportunities. We provide data-driven analysis to inform your decisions and maximize your returns",
      icon: ""
    },
    {
      name: "Property Sourcing & Acquisition",
      detail: "Let us find your dream property. We leverage our extensive network and local expertise to identify off-market opportunities and negotiate the best possible deals",
      icon: ""
    },
    {
      name: "Due Diligence & Legal Guidance",
      detail: "Ensure a secure investment with our comprehensive due diligence services, including title searches, contract reviews, and legal representation. We protect your interests throughout the transaction",
      icon: ""
    },
    {
      name: "Investment Strategy Development",
      detail: "Craft a personalized investment strategy aligned with your financial objectives. We'll help you assess risk, diversify your portfolio, and optimize your long-term growth",
      icon: ""
    },
    {
      name: "Property Management & Rental Services",
      detail: "Maximize your investment potential with our professional property management services. We handle everything from tenant acquisition to maintenance, ensuring hassle-free ownership",
      icon: ""
    }
  ]
  return (
    <section className='relative bg-primary-dark'>
      <div className='py-24 relative mx-auto max-w-screen-2xl px-4'>
        <div className='flex flex-col lg:flex-row items-start justify-between gap-2'>
          <div className='lg:w-3/5'>
            <h1 className='text-4xl text-gray-200 font-bold'>Our Bespoke Consultancy Services</h1>
          </div>
          <div className='lg:w-2/5'>
            <p className='text-gray-300'>We understand that navigating the Bali real estate market can be complex. That's why we offer comprehensive consultancy services designed to empower you with the knowledge and support you need to achieve your property goals, whether you're buying, selling, or investing.</p>
          </div>
        </div>
        <div className='mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8'>
          {dataService.slice(0, 3).map((data, i) => 
            <div className='bg-primary p-8' key={i}>
              <div className='w-12 h-12 bg-black'></div>
              <div className='mt-12 flex flex-col'>
                <span className='mb-2 text-gray-300'>{data.name}</span>
                <h1 className='text-2xl text-gray-100 font-semibold'>{data.name}</h1>
              </div>
            </div>
          )}
        </div>
        <div className='mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8'>
          {dataService.slice(3, 6).map((data, i) => 
            <div className='bg-primary p-8' key={i}>
              <div className='w-12 h-12 bg-black'></div>
              <div className='mt-12 flex flex-col'>
                <span className='mb-2 text-gray-300'>{data.name}</span>
                <h1 className='text-2xl text-gray-100 font-semibold'>{data.name}</h1>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default ConsultancySection
