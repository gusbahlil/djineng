const ResultSection = () => {
  return (
    <>
    <div className='px-3 py-4 bg-white border border-gray-300 rounded-md flex items-center justify-between'>
      <div className='flex items-center'>
        <span className='text-fourth mr-1 font-medium'>6</span>
        <span className='text-primary font-medium'>Result Found</span>
      </div>
      <div className='flex items-center'>
        <span className='text-gray-500 text-sm'>Sort by:</span>
        <select className='mt-2 bg-gray-50 w-full px-4 text-sm py-2 border-gray-200 shadow-sm focus:border-gray-100 focus:ring focus:ring-indigo-100 focus:ring-opacity-50 leading-none'>
          <option>Newest To Oldest</option>
          <option>Oldest To Newest</option>
          <option>Price High To Low</option>
          <option>Price Low To High</option>
          <option>Alphabetically [a-z]</option>
          <option>Alphabetically [z-a]</option>
        </select>
      </div>
    </div>
    </>
  )
}

export default ResultSection