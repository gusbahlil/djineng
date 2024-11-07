import React from 'react'
import {
    Navbar,
    MobileNav,
    Typography,
    Button,
    IconButton,
} from "@material-tailwind/react";

const NavbarComponent = () => {
    const [openNav, setOpenNav] = React.useState(false);

    React.useEffect(() => {
        window.addEventListener(
            "resize",
            () => window.innerWidth >= 960 && setOpenNav(false),
        );
    }, []);

    const navListData = [
        {
            "title": "About Us",
            "url": "/about-us"
        },
        {
            "title": "Vision & Mission",
            "url": "/vision-mission"
        },
        {
            "title": "Why Choose Us",
            "url": "/why-choose-us"
        },
        {
            "title": "Practice Areas & Services",
            "url": "/practice-areas-services"
        },
        {
            "title": "Company Values",
            "url": "/company-values"
        },
        {
            "title": "Our Team",
            "url": "/our-team"
        },
        {
            "title": "Contact",
            "url": "/contact"
        }
    ];

    const navList = (
        <ul className="mt-2 mb-4 flex flex-col gap-2 lg:mb-0 lg:mt-0 lg:flex-row lg:items-center lg:gap-6">
            {navListData.map((data, i) =>

                <Typography
                    as="li"
                    variant="small"
                    className="flex items-center gap-x-2 p-1 font-medium"
                    key={i}
                >
                    <a href={data.url} className="flex items-center text-white">
                        {data.title}
                    </a>
                </Typography>
            )}
        </ul>
    );

    return (
        <Navbar className="mx-auto max-w-full px-4 py-2 lg:px-8 lg:py-4 backdrop-blur-none rounded-none shadow-none bg-opacity-100 border-none bg-primary">
            <div className="container mx-auto max-w-screen-2xl flex items-center justify-between text-blue-gray-900">
                <Typography
                    as="a"
                    href="/"
                    className="mr-4 cursor-pointer py-1.5 font-medium text-white"
                >
                    Djineng Logo
                </Typography>
                <div className="hidden lg:block">{navList}</div>
                <IconButton
                    variant="text"
                    className="ml-auto h-6 w-6 text-inherit hover:bg-transparent focus:bg-transparent active:bg-transparent lg:hidden"
                    ripple={false}
                    onClick={() => setOpenNav(!openNav)}
                >
                    {openNav ? (
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            className="h-6 w-6"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M6 18L18 6M6 6l12 12"
                            />
                        </svg>
                    ) : (
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-6 w-6"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={2}
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M4 6h16M4 12h16M4 18h16"
                            />
                        </svg>
                    )}
                </IconButton>
            </div>
            <MobileNav open={openNav}>
                <div className="container mx-auto">
                    {navList}
                </div>
            </MobileNav>
        </Navbar>
    )
}

export default NavbarComponent
