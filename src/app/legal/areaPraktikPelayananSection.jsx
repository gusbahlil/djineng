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
        <section className='relative'>
            <div className='relative py-24 flex justify-end'>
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
