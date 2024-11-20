import React from 'react'

const SearchSection = () => {
  return (
    <div className='rounded-md bg-white border border-gray-300 p-8'>
      <div className=''>
        <h1 className='text-primary text-xl font-medium'>Advanced Search</h1>
      </div>
      <div className='mt-8'>
        <span className='text-primrary'>Looking For</span>
        <input type='text' id='keywords' name='keywords' placeholder="Keyword (e.g 'office')"
          className='mt-1 bg-gray-50 block w-full text-sm leading-none py-3 rounded-md border-gray-200 shadow-sm focus:border-gray-100 focus:ring focus:ring-indigo-100 focus:ring-opacity-50' />
      </div>
      <div className='mt-8'>
        <span className='text-primrary'>Category</span>
        <select className='mt-2 bg-gray-50 w-full px-4 text-sm py-4 border-gray-200 rounded-md shadow-sm focus:border-gray-100 focus:ring focus:ring-indigo-100 focus:ring-opacity-50 leading-none'>
          <option>Villa</option>
          <option>Land</option>
          <option>Apartment</option>
          <option>Studio & Offices</option>
        </select>
      </div>
      <div className='mt-8'>
        <span className='text-primrary'>Your Price IDR</span>
        <input type='text' id='maxprice' name='maxprice' placeholder="Max Price IDR"
          className='mt-1 bg-gray-50 block w-full text-sm leading-none py-3 rounded-md border-gray-200 shadow-sm focus:border-gray-100 focus:ring focus:ring-indigo-100 focus:ring-opacity-50' />
      </div>
      <div className='mt-8'>
        <span className='text-primrary'>All Cities</span>
        <select className='mt-2 bg-gray-50 w-full px-4 text-sm py-4 border-gray-200 rounded-md shadow-sm focus:border-gray-100 focus:ring focus:ring-indigo-100 focus:ring-opacity-50 leading-none'>
          <option>Ubud</option>
        </select>
      </div>
      <div className='mt-8'>
        <span className='text-primrary'>Type</span>
        <select className='mt-2 bg-gray-50 w-full px-4 text-sm py-4 border-gray-200 rounded-md shadow-sm focus:border-gray-100 focus:ring focus:ring-indigo-100 focus:ring-opacity-50 leading-none'>
          <option selected>Buy</option>
          <option>For Rent</option>
          <option>Sell</option>
        </select>
      </div>
      <div className='mt-8'>
        <button className='text-white font-medium bg-fourth rounded-full flex items-center justify-center w-full py-3'>
          Search Property
        </button>
      </div>
    </div>
  )
}

export default SearchSection
