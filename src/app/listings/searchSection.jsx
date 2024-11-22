import React, { useState, useEffect } from 'react';

const SearchSection = () => {
  const [searchParams, setSearchParams] = useState({
    keywords: '',
    category: 'Villa',
    maxPrice: '',
    city: 'Ubud',
    type: 'Buy'
  });

  // Parse query params and set default state
  useEffect(() => {
    const queryParams = new URLSearchParams(window.location.search);

    setSearchParams({
      keywords: queryParams.get('keywords') || '',
      category: queryParams.get('category') || 'Villa',
      maxPrice: queryParams.get('maxPrice') || '',
      city: queryParams.get('city') || 'Ubud',
      type: queryParams.get('type') || 'Buy',
    });
  }, []);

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

    // Redirect using window.location
    window.location.href = `/listings?${queryString}`;
  };

  return (
    <div className='rounded-md bg-white border border-gray-300 p-4 sm:p-8 mx-2'>
      <div>
        <h1 className='text-primary text-lg sm:text-xl font-medium'>Advanced Search</h1>
      </div>
      <div className='mt-4 sm:mt-8'>
        <span className='text-primary  sm:text-base text-sm'>Looking For</span>
        <input 
          type='text' 
          id='keywords' 
          name='keywords' 
          placeholder="Keyword (e.g 'office')"
          value={searchParams.keywords}
          onChange={handleInputChange}
          className='mt-1 bg-gray-50 block w-full text-sm leading-none py-3 rounded-md border-gray-200 shadow-sm focus:border-gray-100 focus:ring focus:ring-indigo-100 focus:ring-opacity-50' 
        />
      </div>
      <div className='mt-4 sm:mt-8'>
        <span className='text-primary  sm:text-base text-sm'>Category</span>
        <select 
          name='category'
          value={searchParams.category}
          onChange={handleInputChange}
          className='mt-2 bg-gray-50 w-full px-4 text-sm py-4 border-gray-200 rounded-md shadow-sm focus:border-gray-100 focus:ring focus:ring-indigo-100 focus:ring-opacity-50 leading-none'
        >
          <option>Villa</option>
          <option>Land</option>
          <option>Apartment</option>
          <option>Studio & Offices</option>
        </select>
      </div>
      <div className='mt-4 sm:mt-8'>
        <span className='text-primary  sm:text-base text-sm'>Your Price IDR</span>
        <input 
          type='text' 
          id='maxPrice' 
          name='maxPrice' 
          placeholder="Max Price IDR"
          value={searchParams.maxPrice}
          onChange={handleInputChange}
          className='mt-1 bg-gray-50 block w-full text-sm leading-none py-3 rounded-md border-gray-200 shadow-sm focus:border-gray-100 focus:ring focus:ring-indigo-100 focus:ring-opacity-50' 
        />
      </div>
      <div className='mt-4 sm:mt-8'>
        <span className='text-primary  sm:text-base text-sm'>All Cities</span>
        <select 
          name='city'
          value={searchParams.city}
          onChange={handleInputChange}
          className='mt-2 bg-gray-50 w-full px-4 text-sm py-4 border-gray-200 rounded-md shadow-sm focus:border-gray-100 focus:ring focus:ring-indigo-100 focus:ring-opacity-50 leading-none'
        >
          <option>Ubud</option>
        </select>
      </div>
      <div className='mt-4 sm:mt-8'>
        <span className='text-primary  sm:text-base text-sm'>Type</span>
        <select 
          name='type'
          value={searchParams.type}
          onChange={handleInputChange}
          className='mt-2 bg-gray-50 w-full px-4 text-sm py-4 border-gray-200 rounded-md shadow-sm focus:border-gray-100 focus:ring focus:ring-indigo-100 focus:ring-opacity-50 leading-none'
        >
          <option>Buy</option>
          <option>For Rent</option>
          <option>Sell</option>
        </select>
      </div>
      <div className='mt-4 sm:mt-8'>
        <button 
          onClick={handleSearch}
          className='text-white font-medium bg-fourth rounded-full flex items-center justify-center w-full py-3'
        >
          Search Property
        </button>
      </div>
    </div>
  );
}

export default SearchSection;
