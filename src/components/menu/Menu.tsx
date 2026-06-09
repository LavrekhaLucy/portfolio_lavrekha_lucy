import * as React from "react";
import Link from "next/link";

const Menu = () => {
    return (
        <div>
           <nav className="hidden md:flex gap-6">
                <ul className="flex flex-row items-center gap-8 font-tangerine text-4xl m-0 p-0 list-none">
                    <li>
                        <Link href="/#about" className="hover:text-orange-200 transition-colors duration-300">About</Link>
                    </li>
                    <li>
                        <Link href="/#skills" className="hover:text-orange-200 transition-colors duration-300">Skills</Link>
                    </li>
                    <li>
                        <Link href="/#projects" className="hover:text-orange-200 transition-colors duration-300">Projects</Link>
                    </li>
                    <li>
                        <Link href="/#contact" className="hover:text-orange-200 transition-colors duration-300">Contact</Link>
                    </li>
                </ul>
            </nav>


        </div>
    );
};
export default Menu;
