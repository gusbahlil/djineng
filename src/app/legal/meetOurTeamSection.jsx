import React, { useRef, useState } from 'react';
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
        { name: "Ispektur Jendral Polisi (Purn) Dr. (cand) A. Kamil Razak, S.H., M.H", title: "Ketua Dewan Pengawasan", imageUrl: "" },
        { name: "Adv. Made Subudi, M.H.", title: "Manager Operasional", imageUrl: "" },
        { name: "Dr. Hadi Purnomo, M.H.", title: "Direktur", imageUrl: "" },
        { name: "Adv. Ikko Suar Agung Dewi. S.H., C.MSP., C.NSP.", title: "Advokat", imageUrl: "" },
        { name: "Desak Ari", title: "Pimpinan PT. Jineng Putri Sedana", imageUrl: "" },
        { name: "I Ketut Subagya", title: "Direktur PT. Bali Cahaya Makmur", imageUrl: "" },
        { name: "Mykyta Markov", title: "Direktur PT. Marcov Project", imageUrl: "" },
        { name: "AA. Gede Oka Puja Arigawan, S.E", title: "Bisnis Konsultan", imageUrl: "" }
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
                        slidesPerView={3}
                        spaceBetween={32}
                        pagination={{
                            clickable: true,
                        }}
                        modules={[Pagination]}
                        className="mySwiper"
                    >
                        {dataTeam.map((data, i) =>
                            <SwiperSlide className='mb-16'>
                                <div className='aspect-square border-[1.5px] border-secondary w-full h-full'></div>
                            </SwiperSlide>
                        )}
                    </Swiper>
                </div>
            </div>
        </section>
    )
}

export default MeetOurTeamSection
