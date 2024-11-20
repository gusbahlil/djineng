import React from 'react'
import CardListing from './cardListing'

const ResultSection = () => {
  return (
    <>
      <div className='px-3 py-4 bg-white border border-gray-300 rounded-md flex md:flex-col lg:flex-row items-center justify-between'>
        <div className='flex items-center'>
          <span className='text-fourth mr-1 font-medium'>6</span>
          <span className='text-primary font-medium'>Result Found</span>
        </div>
        <div className='flex items-center space-x-1'>
          <span className='text-gray-500 text-sm'>Sort by:</span>
          <select className='mt-2 bg-gray-50 px-3 py-2 text-sm border-gray-200 shadow-sm focus:border-gray-100 focus:ring focus:ring-indigo-100 focus:ring-opacity-50'>
            <option>Newest To Oldest</option>
            <option>Oldest To Newest</option>
            <option>Price High To Low</option>
            <option>Price Low To High</option>
            <option>Alphabetically [a-z]</option>
            <option>Alphabetically [z-a]</option>
          </select>
        </div>
      </div>
      <div className='mt-8 rounded-md py-8 px-4 md:px-8 lg:px-12 border border-gray-300 flex items-center gap-4'>
        <div className=''>
          <svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 512 512"><path fill="#5d4c3c" d="M505 442.7L405.3 343c-4.5-4.5-10.6-7-17-7H372c27.6-35.3 44-79.7 44-128C416 93.1 322.9 0 208 0S0 93.1 0 208s93.1 208 208 208c48.3 0 92.7-16.4 128-44v16.3c0 6.4 2.5 12.5 7 17l99.7 99.7c9.4 9.4 24.6 9.4 33.9 0l28.3-28.3c9.4-9.4 9.4-24.6.1-34M208 336c-70.7 0-128-57.2-128-128c0-70.7 57.2-128 128-128c70.7 0 128 57.2 128 128c0 70.7-57.2 128-128 128" /></svg>
        </div>
        <div className=''>
          <h1 className='Nothing Found'></h1>
          <span className='text-gray-500 text-sm'>Uh oh, we can't seem to find the listing you're looking for. Try going back to previous page or contact us for more information</span>
        </div>
      </div>
      <div className='grid grid-col-1 xl:grid-cols-2 gap-4'>
        <CardListing />
        <CardListing />
        <CardListing />
        <CardListing />
      </div>
    </>
  )
}

export default ResultSection
