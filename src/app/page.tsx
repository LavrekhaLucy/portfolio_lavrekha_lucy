import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import About from "@/components/about/About";
import Skills from "@/components/skills/Skills";
import Projects from "@/components/projects/Projects";
import Contact from "@/components/contact/Contact";
import React from "react";


export default function Home() {
    return (
        <div className="w-full min-h-screen flex flex-col">
            <Header/>
            <main className="min-h-screen w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-6 gap-24 pt-28 pb-12 nordic-sand">
                {/* Секція "About" */}
                <div>
                    <section id="about" className="py-20 scroll-mt-28 flex flex-col gap-4">
                        <h2 className="text-xs font-mono tracking-widest text-emerald-700 uppercase p-5">About Me</h2>
                        <h1 className="text-4xl font-bold text-card-text">Welcome to my portfolio!</h1>
                        <About/>
                    </section>

                    {/* Секція "Skills" */}
                    <section id="skills" className="py-20 scroll-mt-28 flex flex-col gap-4">
                        <h2 className="text-xs font-mono tracking-widest text-emerald-700 uppercase p-5">My Skills</h2>
                        <Skills/>
                    </section>

                    {/* Секція "Projects" */}
                    <section id="projects" className="py-20 scroll-mt-28 flex flex-col gap-4">
                        <h2 className="text-xs font-mono tracking-widest text-emerald-700 uppercase p-5">My Projects</h2>
                        <Projects/>
                    </section>


                    {/* Секція "Contact" */}
                    <section id="contact" className="py-20 scroll-mt-28 flex flex-col gap-4">
                        <h2 className="p-5  flex justify-center  text-xl font-extrabold text-card-text dark:text-white mb-4">Contact me</h2>
                        <Contact/>
                    </section>
                </div>




            </main>

            <Footer/>
        </div>
    );
}

