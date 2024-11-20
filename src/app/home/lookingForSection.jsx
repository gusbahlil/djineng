import React from 'react'

const LookingForSection = () => {
    const data = [
        {
            name: "Land",
            detail: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quidem omnis velit recusandae aliquam. Eum, neque nam.",
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 256 256"><path fill="#e09a2f" d="M238.25 229a8 8 0 0 1-11.25 1.25c-.37-.3-38.82-30.25-99-30.25s-98.64 30-99 30.26a8 8 0 0 1-10-12.51c1.63-1.3 38.52-30.26 98.29-33.45a120 120 0 0 1-3.29-37.93c1.74-21.71 10.92-50.63 43-72.48A64.7 64.7 0 0 0 140.26 72c-19 .62-30.94 11.71-36.5 33.92A8 8 0 0 1 96 112a7.6 7.6 0 0 1-1.94-.24a8 8 0 0 1-5.82-9.7c9.25-36.95 33.11-45.42 51.5-46a81.5 81.5 0 0 1 21.68 2.45c-3.83-6.33-9.43-12.93-17.21-16.25c-10-4.24-22.17-2.39-36.31 5.51a8 8 0 0 1-7.8-14c18.74-10.45 35.72-12.54 50.48-6.2c12.49 5.36 20.73 15.78 25.87 25c6.18-9.64 13.88-16.17 22.39-18.94c11.86-3.87 24.64-.72 38 9.37a8 8 0 0 1-9.64 12.76c-8.91-6.73-16.77-9.06-23.35-6.93c-7.29 2.35-12.87 10-16.37 16.61A70.5 70.5 0 0 1 208 73.07c14.61 8.35 32 26.05 32 62.94a8 8 0 0 1-16 0c0-23.46-8.07-40-24-49a51 51 0 0 0-5.75-2.8a55.64 55.64 0 0 1 5.06 33.06a59.4 59.4 0 0 1-8.86 23.41a8 8 0 0 1-13.09-9.2c.74-1.09 16.33-24.38-3.26-49.37c-27 15.21-41.89 37.25-44.16 65.59a104.3 104.3 0 0 0 3.83 36.44c62.65 1.81 101.52 32.33 103.2 33.66a8 8 0 0 1 1.28 11.2M24 140a28 28 0 1 1 28 28a28 28 0 0 1-28-28m16 0a12 12 0 1 0 12-12a12 12 0 0 0-12 12" /></svg>
        },
        {
            name: "Villa",
            detail: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quidem omnis velit recusandae aliquam. Eum, neque nam.",
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24"><path fill="#e09a2f" d="M3 21V8l13-5v9h1q0-.825.588-1.412T19 10t1.413.588T21 12v9zm2-2h4v-7h5V5.9L5 9.375zm6 0h3v-3h2v3h3v-5h-8zm4-.5" /></svg>
        },
        {
            name: "Apartment",
            detail: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quidem omnis velit recusandae aliquam. Eum, neque nam.",
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 256 256"><path fill="#e09a2f" d="M240 208h-8V72a8 8 0 0 0-8-8h-40V40a8 8 0 0 0-8-8H80a8 8 0 0 0-8 8v56H32a8 8 0 0 0-8 8v104h-8a8 8 0 0 0 0 16h224a8 8 0 0 0 0-16M40 112h40a8 8 0 0 0 8-8V48h80v24a8 8 0 0 0 8 8h40v128h-64v-40a8 8 0 0 0-8-8h-32a8 8 0 0 0-8 8v40H40Zm96 96h-16v-32h16ZM112 72a8 8 0 0 1 8-8h16a8 8 0 0 1 0 16h-16a8 8 0 0 1-8-8m0 32a8 8 0 0 1 8-8h16a8 8 0 0 1 0 16h-16a8 8 0 0 1-8-8m56 0a8 8 0 0 1 8-8h16a8 8 0 0 1 0 16h-16a8 8 0 0 1-8-8m-80 32a8 8 0 0 1-8 8H64a8 8 0 0 1 0-16h16a8 8 0 0 1 8 8m0 32a8 8 0 0 1-8 8H64a8 8 0 0 1 0-16h16a8 8 0 0 1 8 8m24-32a8 8 0 0 1 8-8h16a8 8 0 0 1 0 16h-16a8 8 0 0 1-8-8m56 0a8 8 0 0 1 8-8h16a8 8 0 0 1 0 16h-16a8 8 0 0 1-8-8m0 32a8 8 0 0 1 8-8h16a8 8 0 0 1 0 16h-16a8 8 0 0 1-8-8" /></svg>
        },
        {
            name: "Studio & Offices",
            detail: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quidem omnis velit recusandae aliquam. Eum, neque nam.",
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 256 256"><path fill="#e09a2f" d="M248 208h-16V96a8 8 0 0 0 0-16h-48V48a8 8 0 0 0 0-16H40a8 8 0 0 0 0 16v160H24a8 8 0 0 0 0 16h224a8 8 0 0 0 0-16M216 96v112h-32V96ZM56 48h112v160h-24v-48a8 8 0 0 0-8-8H88a8 8 0 0 0-8 8v48H56Zm72 160H96v-40h32ZM72 80a8 8 0 0 1 8-8h16a8 8 0 0 1 0 16H80a8 8 0 0 1-8-8m48 0a8 8 0 0 1 8-8h16a8 8 0 0 1 0 16h-16a8 8 0 0 1-8-8m-48 40a8 8 0 0 1 8-8h16a8 8 0 0 1 0 16H80a8 8 0 0 1-8-8m48 0a8 8 0 0 1 8-8h16a8 8 0 0 1 0 16h-16a8 8 0 0 1-8-8" /></svg>
        }
    ]
    return (
        <section className='relative'>
            <div className='relative py-16 lg:py-24 mx-auto max-w-screen-2xl px-4'>
                <div className=''>
                    <h1 className='text-primary-dark font-semibold text-4xl'>What you are looking for</h1>
                </div>
                <div className='mt-8 grid grid-cols-1 xl:grid-cols-2 gap-16'>
                    <div className='xl:block hidden'>
                        <img src='/assets/images/side-2.png' alt='side 2' style={{ width: '100%', height: '100%' }} />
                    </div>
                    <div className='grid grid-cols-1 gap-4'>
                        {data.map((data, i) =>
                            <div className='pl-4 pr-8 sm:pr-16 py-4 bg-secondary/20 flex items-center justify-center' key={i}>
                                <i className='mr-6'>
                                    {data.icon}
                                </i>
                                <div className=''>
                                    <h1 className='text-primary-dark font-medium'>
                                        {data.name}
                                    </h1>
                                    <div className='mt-1'>
                                        <p className='text-gray-600 text-sm font-light'>{data.detail}</p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default LookingForSection
