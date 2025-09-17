"use client";

import { useState } from "react";
import Link from "next/link";

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="bg-white shadow-md py-3">
            <div className="container mx-auto px-4 flex items-center justify-between ">
                <Link href="/" aria-label="go to home">
                    <button>
                    <img
                        src="/logos/logo-main.png"
                        alt="Logo de la empresa"
                        className="h-14 w-auto mt-2"
                    />
                    </button>
                </Link>

                <button
                    type="button"
                    className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    aria-controls="primary-navigation"
                    aria-expanded={isOpen}
                    onClick={() => setIsOpen((prev) => !prev)}
                >
                    <span className="sr-only">Abrir menú</span>
                    <svg
                        className="h-6 w-6"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                        aria-hidden="true"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5" />
                    </svg>
                </button>

                <nav
                    id="primary-navigation"
                    className={`${isOpen ? "block" : "hidden"} absolute left-0 right-0 top-[72px] z-50 bg-white border-t border-gray-200 md:static md:block md:border-0`}
                >
                    <ol className="flex flex-col gap-3 px-4 py-4 md:flex-row md:items-center md:gap-8 md:p-0">
                        <li className="text-gray-700 hover:text-secondary-color cursor-pointer"><Link href="/" aria-label="go to home">Home</Link></li>
                        <li className="text-gray-700 hover:text-secondary-color cursor-pointer"><Link href="/process-and-tech#tech" aria-label="go to service">Service</Link></li>
                        <li className="text-gray-700 hover:text-secondary-color cursor-pointer"><Link href="/career" aria-label="go to career">Careers</Link></li>
                        <li className="text-gray-700 hover:text-secondary-color cursor-pointer"><Link href="/process-and-tech" aria-label="go to tech">Tech</Link></li>
                        <li className="text-white hover:text-white cursor-pointer bg-secondary-color rounded-xl px-1 py-1"><Link href="/schedule-a-call" aria-label="go to schedule a call">Schedule a Call</Link> </li>
                    </ol>
                </nav>
            </div>
        </header>
    );
}