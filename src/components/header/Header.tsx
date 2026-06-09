'use client'
import * as React from "react";
import Link from "next/link";
import IconButtonToggle from "@/components/hooks/button-toggle";
import Menu from "@/components/menu/Menu";

export default function Header() {
    return (
            <header className="w-full bg-header-bg text-card-text  fixed top-0 left-0 z-50 border-white/10 shadow-header flex justify-between items-center py-4">

            <div className="w-full max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">

                <Link
                    href="#"
                    className="font-tangerine text-5xl font-normal text-card-text antialiased tracking-wide hover:text-orange-200 transition-colors duration-300"
                >
                    Lavrekha Liudmyla
                </Link>
                <Menu />
                <IconButtonToggle />
            </div>
        </header>
    );
}