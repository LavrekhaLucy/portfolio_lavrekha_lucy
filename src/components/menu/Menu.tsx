import * as React from "react";

const Menu = () => {
    return (
        <div>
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
    );
};
export default Menu;
