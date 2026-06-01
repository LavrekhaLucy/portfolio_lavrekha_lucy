'use client'
import * as React from "react";
import Link from "next/link";

export default function Header() {
    return (
            <header className="w-full bg-linear-to-r from-forest-deep to-forest-moss text-white  fixed top-0 left-0 z-50 border-white/10 shadow-[0_4px_30px_-5px_rgba(27,76,36,0.4)] m-0 p-0">
            <div className="w-full max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">

                <Link
                    href="#"
                    className="font-tangerine text-5xl font-normal text-white antialiased tracking-wide hover:text-nordic-mint transition-colors duration-300"
                >
                    Lavrekha Liudmyla
                </Link>

                {/* Навігаційне меню */}
                <nav>
                    <ul className="flex flex-row items-center gap-8 font-tangerine text-4xl m-0 p-0 list-none">
                        <li>
                            <a href="/about" className="hover:text-nordic-mint transition-colors duration-300">About</a>
                        </li>
                        <li>
                            <a href="/projects" className="hover:text-nordic-mint transition-colors duration-300">Projects</a>
                        </li>
                        <li>
                            <a href="/skills" className="hover:text-nordic-mint transition-colors duration-300">Skills</a>
                        </li>
                        <li>
                            <a href="/contact" className="hover:text-nordic-mint transition-colors duration-300">Contact</a>
                        </li>
                    </ul>
                </nav>

            </div>
        </header>
    );
}