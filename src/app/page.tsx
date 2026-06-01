import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import About from "@/components/about/About";
import Skills from "@/components/skills/Skills";
import Projects from "@/components/projects/Projects";
import Contact from "@/components/contact/Contact";


export default function Home() {
    return (
        <div className="w-full min-h-screen flex flex-col bg-slate-50 text-slate-900">
            <Header />


             <main className="w-full max-w-5xl mx-auto px-6 py-12 flex flex-col gap-24 pt-28 pb-12 ">

                     <About />
            <section id="about" className="flex flex-col gap-4">
                <h2 className="text-xs font-mono tracking-widest text-emerald-700 uppercase">01. About Me</h2>
                <h1 className="text-4xl font-bold text-slate-800">Welcome to my portfolio!</h1>
                <p className="text-base text-slate-600 max-w-2xl leading-relaxed">
                    Тут буде твій сильний професійний опис як Full-Stack розробниці.
                </p>
            </section>

                     <Skills />
            <section id="skills" className="flex flex-col gap-4">
                <h2 className="text-xs font-mono tracking-widest text-emerald-700 uppercase">02. My Skills</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {/* Картки технологій (наприклад React, NestJS, JavaScript) */}
                    <div className="p-4 rounded-xl bg-slate-100 border border-slate-205/60 text-center font-medium text-slate-700">
                        JavaScript
                    </div>
                    <div className="p-4 rounded-xl bg-slate-100 border border-slate-205/60 text-center font-medium text-slate-700">
                        React
                    </div>
                    <div className="p-4 rounded-xl bg-slate-100 border border-slate-205/60 text-center font-medium text-slate-700">
                        NestJS
                    </div>
                    <div className="p-4 rounded-xl bg-slate-100 border border-slate-205/60 text-center font-medium text-slate-700">
                        Node.js
                    </div>
                </div>
            </section>

                     <Projects />
            <section id="projects" className="flex flex-col gap-4">
                <h2 className="text-xs font-mono tracking-widest text-emerald-700 uppercase">03. My Projects</h2>
                {/* Сюди згодом додамо твої Bento-картки для CRM та Snippet Vault */}
                <p className="text-slate-600">Проєкти в розробці...</p>
            </section>

        </main>

            {/*<main className="grow w-full max-w-5xl mx-auto px-6 space-y-24 py-12">*/}


                <Contact />

            <Footer />
        </div>
    );
}

