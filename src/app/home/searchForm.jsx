import React, { useState } from 'react';

const PropertySearchForm = () => {
  const [searchParams, setSearchParams] = useState({
    keywords: '',
    category: 'Villa',
    maxPrice: '',
    city: 'Ubud',
    type: 'Buy'
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSearchParams(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSearch = () => {
    // Create query string from search parameters
    const queryString = new URLSearchParams(
      Object.fromEntries(
        Object.entries(searchParams).filter(([_, v]) => v != null && v !== '')
      )
    ).toString();

    // Navigate to listings with query parameters
    window.location.href = `/listings#result?${queryString}`;
  };

  return (
    <div className='mt-4 grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-4 bg-white bg-opacity-15 sm:bg-opacity-25 backdrop-blur-xl rounded-lg p-4 sm:p-8'>
      <div>
        <span className='text-gray-200'>Looking For</span>
        <input 
          type='text' 
          id='keywords' 
          name='keywords' 
          placeholder='keywords'
          value={searchParams.keywords}
          onChange={handleInputChange}
          className='mt-2 w-full px-6 py-2 border-0 border-gray-200 focus:ring-0 leading-none rounded-full text-sm' 
        />
      </div>
      <div>
        <span className='text-gray-200'>Category</span>
        <select 
          name='category'
          value={searchParams.category}
          onChange={handleInputChange}
          className='mt-2 w-full px-4 text-sm py-[12px] border-0 border-gray-200 focus:ring-0 leading-none rounded-full'
        >
          <option>Villa</option>
          <option>Land</option>
          <option>Apartment</option>
          <option>Studio & Offices</option>
        </select>
      </div>
      <div>
        <span className='text-gray-200'>Your Price IDR</span>
        <input 
          type='text' 
          id='maxPrice' 
          name='maxPrice' 
          placeholder='Max Price IDR'
          value={searchParams.maxPrice}
          onChange={handleInputChange}
          className='mt-2 w-full px-6 py-2 border-0 border-gray-200 focus:ring-0 leading-none rounded-full text-sm' 
        />
      </div>
      <div>
        <span className='text-gray-200'>All Cities</span>
        <select 
          name='city'
          value={searchParams.city}
          onChange={handleInputChange}
          className='mt-2 w-full px-4 text-sm py-[12px] border-0 border-gray-200 focus:ring-0 leading-none rounded-full'
        >
          <option>Ubud</option>
        </select>
      </div>
      <div>
        <span className='text-gray-200'>Type</span>
        <select 
          name='type'
          value={searchParams.type}
          onChange={handleInputChange}
          className='mt-2 w-full px-4 text-sm py-[12px] border-0 border-gray-200 focus:ring-0 leading-none rounded-full'
        >
          <option>Buy</option>
          <option>For Rent</option>
          <option>Sell</option>
        </select>
      </div>
      <div className='items-end justify-end flex'>
        <button 
          onClick={handleSearch}
          className='text-white font-medium bg-primrary-green rounded-full flex items-center justify-center w-full py-2'
        >
          Search Property
        </button>
      </div>
    </div>
  );
};

export default PropertySearchForm;