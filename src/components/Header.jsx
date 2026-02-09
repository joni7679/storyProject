import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
    const navLinks = [
        {
            label: "Feed",
        },
        {
            label: "Profile",
        }
    ]
    return (
        <>
            <header className="bg-white shadow-md  w-full">
                <div className="container mx-auto flex h-16 max-w-7xl items-center gap-8 px-4 sm:px-6 lg:px-8 justify-between">
                  <div className="logo">
                    <Link to={`/`}>StoryHub</Link>
                  </div>
                    <div className="flex flex-1 items-center justify-end md:justify-between">
                        <nav aria-label="Global" className="hidden md:block w-[70%] mx-auto">
                            <ul className="flex items-center gap-6 text-sm">
                                {
                                    navLinks.map((v, i) => {
                                        const {label}=v
                                        return (
                                            <li key={i}>
                                                <a className="text-gray-500 transition hover:text-gray-500/75" href="#"> {label} </a>
                                            </li>
                                        )
                                    })
                                }
                            </ul>
                        </nav>
                        <div className="flex items-center gap-4">
                            <div className="sm:flex sm:gap-4">
                                <Link to={`/login`} className="block rounded-md bg-teal-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-teal-700" href="#">
                                    Login
                                </Link>
                                <a className="hidden rounded-md bg-gray-100 px-5 py-2.5 text-sm font-medium text-teal-600 transition hover:text-teal-600/75 sm:block" href="#">
                                    Register
                                </a>
                            </div>
                            <button className="block rounded-sm bg-gray-100 p-2.5 text-gray-600 transition hover:text-gray-600/75 md:hidden">
                                <span className="sr-only">Toggle menu</span>
                                <svg xmlns="http://www.w3.org/2000/svg" className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"></path>
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </header>
        </>
    )
}

export default Header
