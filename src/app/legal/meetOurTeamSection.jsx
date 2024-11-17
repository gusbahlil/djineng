import React from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

import './styles.css';

// import required modules
import { Pagination } from 'swiper/modules';

const MeetOurTeamSection = () => {

    const dataTeam = [
        { name: "Ispektur Jendral Polisi (Purn) Dr. (cand) A. Kamil Razak, S.H., M.H", title: "Ketua Dewan Pengawasan", imageUrl: "/assets/images/teams/images1.jpeg" },
        { name: "Adv. Made Subudi, M.H.", title: "Manager Operasional", imageUrl: "/assets/images/teams/images2.jpeg" },
        { name: "Dr. Hadi Purnomo, M.H.", title: "Direktur", imageUrl: "/assets/images/teams/images3.jpeg" },
        { name: "Adv. Ikko Suar Agung Dewi. S.H., C.MSP., C.NSP.", title: "Advokat", imageUrl: "/assets/images/teams/images4.jpeg" },
        { name: "Desak Ari", title: "Pimpinan PT. Jineng Putri Sedana", imageUrl: "/assets/images/teams/images5.jpeg" },
        { name: "I Ketut Subagya", title: "Direktur PT. Bali Cahaya Makmur", imageUrl: "/assets/images/teams/images6.jpeg" },
        { name: "Mykyta Markov", title: "Direktur PT. Marcov Project", imageUrl: "/assets/images/teams/images7.jpeg" },
        { name: "AA. Gede Oka Puja Arigawan, S.E", title: "Bisnis Konsultan", imageUrl: "/assets/images/teams/images8.jpeg" }
    ]

    return (
        <section className='relative'>
            <div className='relative py-24 max-w-screen-2xl px-4 mx-auto'>
                <div className='flex flex-col'>
                    <h1 className='text-3xl font-bold text-primary'>Meet Our Legal Experts</h1>
                    <span className='mt-8 text-gray-700'>Our success is driven by the dedication and talent of our exceptional legal team.</span>
                    <span className='mt-1 text-gray-700'>Each member brings a unique set of skills and experiences</span>
                </div>
                <div className='mt-16'>
                    <Swiper
                        spaceBetween={32}
                        pagination={{
                            clickable: true,
                        }}
                        modules={[Pagination]}
                        className="mySwiper"
                        breakpoints={{
                            320: {
                                slidesPerView: 1
                            },
                            640: {
                                slidesPerView: 2
                            },
                            1024: {
                                slidesPerView: 3
                            }
                        }}
                    >
                        {dataTeam.map((data, i) =>
                            <SwiperSlide className='mb-16' key={i}>
                                <div className='aspect-square border-[1.5px] border-secondary w-full h-full p-8'>
                                    <div className='bg-cover bg-no-repeat w-full h-full'
                                        style={{ backgroundImage: `url(${data.imageUrl})` }}
                                    >

                                    </div>
                                    <div className='mt-4 flex items-start justify-between space-x-2'>
                                        <div className='flex flex-col items-start justify-start'>
                                            <h1 className='text-primary font-medium text-left'>{data.name}</h1>
                                            <h2 className='mt-2 text-sm text-primary text-left font-medium'>{data.title}</h2>
                                        </div>
                                        <div className='flex items-center justify-center p-8 border border-secondary w-12 h-12'>
                                            {i + 1}
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        )}
                    </Swiper>
                </div>
            </div>
        </section>
    )
}

export default MeetOurTeamSection
