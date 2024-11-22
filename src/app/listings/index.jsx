import React from 'react'
import SearchSection from './searchSection'
import ResultSection from './resultSection'

const ListingsIndex = () => {
  return (
    <main className='overflow-x-hidden relative bg-secondary-light/50'>
      <section className='py-12 lg:py-24 max-w-screen-2xl mx-auto px-0 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
        <div className='col-span-1'>
          <SearchSection />
        </div>
        <div className='lg:col-span-2' id="result">
          <ResultSection />
        </div>
      </section>
    </main>
  )
}

export default ListingsIndex