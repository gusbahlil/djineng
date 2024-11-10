import React from 'react'

const NilaiPerusahaanSection = () => {
  return (
    <section className='relative bg-primary-dark'>
      <div className='py-24 max-w-screen-2xl mx-auto px-4'>
        <div className='grid grid-cols-2'>
            <div className='grid grid-cols-2 gap-4'>
                <div className='bg-primary p-8'>
                    <div className='w-12 h-12 bg-black'></div>
                    <div className='mt-12 flex flex-col'>
                        <span className='mb-2 text-gray-300'>Integritas</span>
                        <h1 className='text-3xl text-gray-100 font-semibold'>Integritas</h1>
                    </div>
                </div>
                <div className='bg-primary p-8'>
                    <div className='w-12 h-12 bg-black'></div>
                    <div className='mt-12 flex flex-col'>
                        <span className='mb-2 text-gray-300'>Komitmen</span>
                        <h1 className='text-3xl text-gray-100 font-semibold'>Komitmen</h1>
                    </div>
                </div>
                <div className='bg-primary p-8'>
                    <div className='w-12 h-12 bg-black'></div>
                    <div className='mt-12 flex flex-col'>
                        <span className='mb-2 text-gray-300'>Kerjasama Tim</span>
                        <h1 className='text-3xl text-gray-100 font-semibold'>Kerjasama Tim</h1>
                    </div>
                </div>
                <div className='bg-primary p-8'>
                    <div className='w-12 h-12 bg-black'></div>
                    <div className='mt-12 flex flex-col'>
                        <span className='mb-2 text-gray-300'>Ketentuan</span>
                        <h1 className='text-3xl text-gray-100 font-semibold'>Ketentuan</h1>
                    </div>
                </div>
                <div className='bg-primary p-8'>
                    <div className='w-12 h-12 bg-black'></div>
                    <div className='mt-12 flex flex-col'>
                        <span className='mb-2 text-gray-300'>Kualitas</span>
                        <h1 className='text-3xl text-gray-100 font-semibold'>Kualitas</h1>
                    </div>
                </div>
            </div>
            <div className='flex items-center justify-center py-24'>
                <div className=''>
                    <h1 className='text-4xl font-bold text-white'>Nilai Perusahaan</h1>
                </div>
            </div>
        </div>
      </div>
    </section>
  )
}

export default NilaiPerusahaanSection
