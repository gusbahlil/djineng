import React, { useEffect, useState } from 'react';
import CardListing from './cardListing';

const ResultSection = () => {
  const [listings, setListings] = useState([]);
  const [filteredListings, setFilteredListings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch data from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/property.json');
        const data = await response.json();
        setListings(data);
        applyFilters(data); // Filter listings initially based on URL params
      } catch (error) {
        console.error('Error fetching property data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  // Apply filters based on URL query parameters
  const applyFilters = (data) => {
    const params = new URLSearchParams(window.location.search);
    const keywords = params.get('keywords')?.toLowerCase() || '';
    const category = params.get('category') || '';
    const maxPrice = parseFloat(params.get('maxPrice')) || Infinity;
    const city = params.get('city')?.toLowerCase() || '';
    const type = params.get('type')?.toLowerCase() || '';
    const sort = params.get('sort') || '';

    let filtered = data.filter((item) => {
      return (
        (!keywords ||
          [item.title, item.tags?.join(' '), item.description, item.shortDescription, item.location, item.address]
            .filter(Boolean)
            .some((field) => field.toLowerCase().includes(keywords))) &&
        (!category || item.category.toLowerCase() === category.toLowerCase()) &&
        (!city || item.city.toLowerCase() === city) &&
        (!type || item.type.toLowerCase() === type) &&
        (!maxPrice || item.price <= maxPrice)
      );
    });

    // Sort the filtered data
    if (sort) {
      filtered = filtered.sort((a, b) => {
        switch (sort) {
          case 'newest':
            return new Date(b.createdAt) - new Date(a.createdAt); // Assuming `createdAt` exists
          case 'oldest':
            return new Date(a.createdAt) - new Date(b.createdAt);
          case 'priceHigh':
            return b.price - a.price;
          case 'priceLow':
            return a.price - b.price;
          case 'alphaAsc':
            return a.title.localeCompare(b.title);
          case 'alphaDesc':
            return b.title.localeCompare(a.title);
          default:
            return 0;
        }
      });
    }

    setFilteredListings(filtered);
  };

  // Handle sorting changes
  const handleSortChange = (e) => {
    const sortValue = e.target.value;

    // Update the URL query
    const params = new URLSearchParams(window.location.search);
    params.set('sort', sortValue);
    window.location.href = `${window.location.pathname}?${params.toString()}`;
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <div className="mx-2 px-3 py-4 bg-white border border-gray-300 rounded-md flex md:flex-col lg:flex-row items-center justify-between" id="result">
        <div className="flex items-center">
          <span className="text-fourth mr-1 font-medium sm:text-base text-sm">{filteredListings.length}</span>
          <span className="text-primary font-medium sm:text-base text-sm">Results Found</span>
        </div>
        <div className="flex items-center space-x-1">
          <span className="text-gray-500 text-xs sm:text-sm">Sort by:</span>
          <select
            className="mt-2 bg-gray-50 px-3 py-2 text-xs sm:text-sm border-gray-200 shadow-sm focus:border-gray-100 focus:ring focus:ring-indigo-100 focus:ring-opacity-50"
            onChange={handleSortChange}
            defaultValue={new URLSearchParams(window.location.search).get('sort') || ''}
          >
            <option value="">Default</option>
            <option value="newest">Newest To Oldest</option>
            <option value="oldest">Oldest To Newest</option>
            <option value="priceHigh">Price High To Low</option>
            <option value="priceLow">Price Low To High</option>
            <option value="alphaAsc">Alphabetically [A-Z]</option>
            <option value="alphaDesc">Alphabetically [Z-A]</option>
          </select>
        </div>
      </div>

      {filteredListings.length === 0 ? (
        <div className="mt-8 rounded-md py-8 px-4 md:px-8 lg:px-12 border border-gray-300 flex items-center gap-4">
          <div>
            <svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 512 512">
              <path
                fill="#5d4c3c"
                d="M505 442.7L405.3 343c-4.5-4.5-10.6-7-17-7H372c27.6-35.3 44-79.7 44-128C416 93.1 322.9 0 208 0S0 93.1 0 208s93.1 208 208 208c48.3 0 92.7-16.4 128-44v16.3c0 6.4 2.5 12.5 7 17l99.7 99.7c9.4 9.4 24.6 9.4 33.9 0l28.3-28.3c9.4-9.4 9.4-24.6.1-34M208 336c-70.7 0-128-57.2-128-128c0-70.7 57.2-128 128-128c70.7 0 128 57.2 128 128c0 70.7-57.2 128-128 128"
              />
            </svg>
          </div>
          <div>
            <h1 className="Nothing Found"></h1>
            <span className="text-gray-500 text-sm">
              Uh oh, we can't seem to find the listing you're looking for. Try going back to the previous page or contact us for more
              information.
            </span>
          </div>
        </div>
      ) : (
        <div className="mt-4 grid grid-col-1 xl:grid-cols-2 gap-0">
          {filteredListings.map((listing) => (
            <CardListing key={listing.slug} data={listing} />
          ))}
        </div>
      )}
    </>
  );
};

export default ResultSection;
