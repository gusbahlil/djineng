import React from 'react'

const Footer = () => {

    const socialMediaData = [
        {
            "title": "Facebook",
            "url": "/facebook",
            "icon": <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="#e8bf96" fill-rule="evenodd" d="M10.488 3.788A5.25 5.25 0 0 1 14.2 2.25h2.7a.75.75 0 0 1 .75.75v3.6a.75.75 0 0 1-.75.75h-2.7a.15.15 0 0 0-.15.15v1.95h2.85a.75.75 0 0 1 .728.932l-.9 3.6a.75.75 0 0 1-.728.568h-1.95V21a.75.75 0 0 1-.75.75H9.7a.75.75 0 0 1-.75-.75v-6.45H7a.75.75 0 0 1-.75-.75v-3.6A.75.75 0 0 1 7 9.45h1.95V7.5a5.25 5.25 0 0 1 1.538-3.712M14.2 3.75a3.75 3.75 0 0 0-3.75 3.75v2.7a.75.75 0 0 1-.75.75H7.75v2.1H9.7a.75.75 0 0 1 .75.75v6.45h2.1V13.8a.75.75 0 0 1 .75-.75h2.114l.525-2.1H13.3a.75.75 0 0 1-.75-.75V7.5a1.65 1.65 0 0 1 1.65-1.65h1.95v-2.1z" clip-rule="evenodd" /></svg>
        },
        {
            "title": "Instagram",
            "url": "/instagram",
            "icon": <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="#e8bf96" d="M16 7a1 1 0 1 1 2 0a1 1 0 0 1-2 0" /><path fill="#e8bf96" fill-rule="evenodd" d="M12 7.25a4.75 4.75 0 1 0 0 9.5a4.75 4.75 0 0 0 0-9.5M8.75 12a3.25 3.25 0 1 1 6.5 0a3.25 3.25 0 0 1-6.5 0" clip-rule="evenodd" /><path fill="#e8bf96" fill-rule="evenodd" d="M17.258 2.833a47.7 47.7 0 0 0-10.516 0c-2.012.225-3.637 1.81-3.873 3.832a46 46 0 0 0 0 10.67c.236 2.022 1.86 3.607 3.873 3.832a47.8 47.8 0 0 0 10.516 0c2.012-.225 3.637-1.81 3.873-3.832a46 46 0 0 0 0-10.67c-.236-2.022-1.86-3.607-3.873-3.832m-10.35 1.49a46.2 46.2 0 0 1 10.184 0c1.33.15 2.395 1.199 2.55 2.517a44.4 44.4 0 0 1 0 10.32a2.89 2.89 0 0 1-2.55 2.516a46.2 46.2 0 0 1-10.184 0a2.89 2.89 0 0 1-2.55-2.516a44.4 44.4 0 0 1 0-10.32a2.89 2.89 0 0 1 2.55-2.516" clip-rule="evenodd" /></svg>
        },
        {
            "title": "LinkedIn",
            "url": "/linkedin",
            "icon": <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="-2 -2 24 24"><g fill="#e8bf96"><path d="M15 11.13v3.697h-2.143v-3.45c0-.866-.31-1.457-1.086-1.457c-.592 0-.945.398-1.1.784c-.056.138-.071.33-.071.522v3.601H8.456s.029-5.842 0-6.447H10.6v.913l-.014.021h.014v-.02c.285-.44.793-1.066 1.932-1.066c1.41 0 2.468.922 2.468 2.902M6.213 5.271C5.48 5.271 5 5.753 5 6.385c0 .62.466 1.115 1.185 1.115h.014c.748 0 1.213-.496 1.213-1.115c-.014-.632-.465-1.114-1.199-1.114m-1.086 9.556h2.144V8.38H5.127z" /><path d="M4 2a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zm0-2h12a4 4 0 0 1 4 4v12a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4V4a4 4 0 0 1 4-4" /></g></svg>
        },
        {
            "title": "Twitter",
            "url": "/twitter",
            "icon": <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="#e8bf96" fill-rule="evenodd" d="M15.022 3.343c.508-.087 1.077-.116 1.613-.025a4.85 4.85 0 0 1 2.54 1.273c.456.01.905-.08 1.302-.208a5.4 5.4 0 0 0 1.098-.501l.009-.006a.75.75 0 0 1 1.042 1.037c-.207.315-.496.877-.819 1.507l-.155.301c-.185.36-.375.724-.552 1.036c-.111.196-.23.395-.35.567v.274A12.34 12.34 0 0 1 8.287 21.03a12.3 12.3 0 0 1-6.694-1.97a.75.75 0 0 1 .5-1.375q.45.055.905.055a7.5 7.5 0 0 0 3.128-.696a4.86 4.86 0 0 1-2.61-2.923a.75.75 0 0 1 .147-.722l.01-.01A4.85 4.85 0 0 1 2.05 9.793V9.74a.75.75 0 0 1 .553-.724A4.84 4.84 0 0 1 2.09 6.84a4.9 4.9 0 0 1 .65-2.442a.75.75 0 0 1 1.232-.1a10.9 10.9 0 0 0 7.006 3.93a4.85 4.85 0 0 1 2.562-4.406c.402-.214.934-.385 1.482-.479m-11.28 7.548a3.35 3.35 0 0 0 2.503 2.164a.75.75 0 0 1 .072 1.453q-.409.124-.834.173a3.36 3.36 0 0 0 2.59 1.3a.75.75 0 0 1 .45 1.339a9 9 0 0 1-3.548 1.695a10.8 10.8 0 0 0 3.313.515h.009A10.84 10.84 0 0 0 19.25 8.607v-.535a.75.75 0 0 1 .186-.495c.07-.079.19-.261.36-.56c.16-.282.338-.622.523-.981l.033-.066a5 5 0 0 1-1.593.097a.75.75 0 0 1-.47-.237a3.35 3.35 0 0 0-1.904-1.032a3.4 3.4 0 0 0-1.11.025a3.6 3.6 0 0 0-1.028.323a3.35 3.35 0 0 0-1.678 3.74a.75.75 0 0 1-.767.925a12.4 12.4 0 0 1-8.149-3.627a3.4 3.4 0 0 0-.063.657v.002a3.34 3.34 0 0 0 1.486 2.785A.75.75 0 0 1 4.64 11a5 5 0 0 1-.897-.11" clip-rule="evenodd" /></svg>
        },
    ]

    const footerListData = [
        {
            "title": "Real Estate",
            "url": "/"
        },
        {
            "title": "Consultancy",
            "url": "/consultancy"
        },
        {
            "title": "Legal",
            "url": "/legal"
        }
    ];

    return (
        <section className='relative bg-primary'>
            <div className='max-w-screen-2xl mx-auto px-4'>
                <div className='grid grid-cols-1 lg:grid-cols-3 gap-8 text-white py-24'>
                    <div className=''>
                        <h1 className='text-3xl font-bold'>Djineng Heritages</h1>
                        <div className='mt-8'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates quae similique beatae adipisci sapiente porro sint!</div>
                        <div className='mt-8 inline-grid grid-cols-4 gap-3 lg:gap-4'>
                            {socialMediaData.map((data, i) =>
                                <button className='bg-fourth w-10 h-10 min-w-10 min-h-10 flex items-center justify-center' key={i}>
                                    {data.icon}
                                </button>
                            )}
                        </div>
                    </div>
                    <div className=''>
                        <h1 className='text-3xl font-bold'>
                            Quick Links
                        </h1>
                        <div className='mt-8 grid grid-cols-1 gap-4'>
                            {footerListData.map((data, i) =>
                                <a href={data.url} key={i} className='font-medium text-base'>
                                    {data.title}
                                </a>
                            )}
                        </div>
                    </div>
                    <div className='lg:-ml-28'>
                        <h1 className='text-3xl font-bold'>
                            Contact
                        </h1>
                        <div className='mt-8 grid grid-cols-1 gap-4'>
                            <div className='flex items-center space-x-4'>
                                <div className='bg-secondary w-10 h-10 min-w-10 min-h-10 flex items-center justify-center'>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 16 16"><path fill="none" stroke="#262629" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M1.75 1.75c0 8.5 4 12.5 12.5 12.5v-4l-3.5-1l-1 1.5c-2 0-4.5-2.5-4.5-4.5l1.5-1l-1-3.5zm8 0c2.5 0 4.5 2 4.5 4.5m-4.5-2c1 0 2 1 2 2" /></svg>
                                </div>
                                <div className='flex flex-col'>
                                    <span className=''>+62 812 3441 0008</span>
                                    <span className=''>+62 812 3441 0008</span>
                                </div>
                            </div>
                            <div className='flex items-center space-x-4'>
                                <div className='bg-secondary w-10 h-10 min-w-10 min-h-10 flex items-center justify-center'>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24"><g fill="none" stroke="#262629" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7l-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></g></svg>
                                </div>
                                <div className='flex flex-col'>
                                    <span className=''>87rekonfulawfirm@gmail.com</span>
                                    <span className=''>jinengputrisedana111@gmail.com</span>
                                </div>
                            </div>
                            <div className='flex items-center space-x-4'>
                                <div className='bg-secondary w-10 h-10 min-w-10 min-h-10 flex items-center justify-center'>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24"><g fill="none" stroke="#262629" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M14.916 11.707A3 3 0 1 0 12 14" /><path d="M11.991 21.485a2 2 0 0 1-1.404-.585l-4.244-4.243a8 8 0 1 1 13.651-5.351" /><path d="M15 18a3 3 0 1 0 6 0a3 3 0 1 0-6 0m5.2 2.2L22 22" /></g></svg>
                                </div>
                                <div className='flex flex-col'>
                                    <span className=''>Kantor Pusat</span>
                                    <span className=''>Jl. Darmawangsa Raya, Jakarta Selatan, 12160, Jakarta</span>
                                </div>
                            </div>
                            <div className='flex items-center space-x-4'>
                                <div className='bg-secondary w-10 h-10 min-w-10 min-h-10 flex items-center justify-center'>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24"><g fill="none" stroke="#262629" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M14.916 11.707A3 3 0 1 0 12 14" /><path d="M11.991 21.485a2 2 0 0 1-1.404-.585l-4.244-4.243a8 8 0 1 1 13.651-5.351" /><path d="M15 18a3 3 0 1 0 6 0a3 3 0 1 0-6 0m5.2 2.2L22 22" /></g></svg>
                                </div>
                                <div className='flex flex-col'>
                                    <span className=''>Kantor Cabang</span>
                                    <span className=''>Jl. Raya Pengosekan, Ubud, Gianyar, Bali (Cabang)</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='bg-fourth w-full h-[1px]'></div>
                <div className='py-8 flex flex-col-reverse lg:flex-row items-center justify-between text-white gap-4'>
                    <div className='flex items-center justify-center'>
                        <h1 className='text-center'>Copyright &copy; <a href='/' className='text-secondary font-semibold'>Djineng Heritages</a> All Rights Reserved</h1>
                    </div>
                    <div className='flex items-center space-x-2 lg:space-x-4'>
                        <span className=''>Privacy Policy</span>
                        <span className='bg-secondary w-[6px] h-[6px] rounded-full lg:block hidden'></span>
                        <span className=''>Terms of Service</span>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Footer
