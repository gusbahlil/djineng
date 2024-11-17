import React from 'react'

const AreaPraktikPelayananSection = () => {
    const data = [
        "Litigasi & Penyelesaian Sengketa",
        "Koorporasi & Komersil",
        "Hak Kekayaan Intelektual",
        "Narkotika",
        "Korupsi",
        "Kelautan",
        "Pertambangan",
        "Real Estate",
        "Vila Management",
        "Konstruksi",
        "Tanah",
        "Pajak",
        "Perbankan & Keuangan",
        "Notaris",
        "Uji Kelayakan",
        "Lingkungan Hidup"
    ]
    return (
        <section className='relative bg-primary-dark'>
            <div className='absolute lg:grid hidden inset-0 grid-cols-2'>
                <div className='bg-cover bg-no-repeat w-full h-full'
                    style={{ backgroundImage: `url('/assets/images/bg-area.jpg')` }}
                ></div>
                <div></div>
            </div>
            <div className='relative py-24 flex justify-end max-w-screen-2xl mx-auto'>
                <div className='bg-secondary py-24 px-16 inline-block max-w-screen-lg'>
                    <h1 className='text-4xl font-semibold text-primary'>Area Praktik & Pelayanan</h1>
                    <div className='mt-8'>
                        <div className='flex gap-4 flex-wrap'>
                            {data.map((data, i) =>
                                <div key={i} className='bg-primary text-secondary font-medium px-8 py-2 inline-block'>
                                    {data}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default AreaPraktikPelayananSection
