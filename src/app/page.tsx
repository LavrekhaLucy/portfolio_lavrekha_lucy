import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import About from "@/components/about/About";
import Skills from "@/components/skills/Skills";
import Projects from "@/components/projects/Projects";
import Contact from "@/components/contact/Contact";


export default function Home() {
    return (
        <div className="w-full min-h-screen flex flex-col bg-slate-50 text-slate-900">
            <Header/>


            <main className="w-full max-w-5xl mx-auto px-6 py-12 flex flex-col gap-24 pt-28 pb-12 nordic-sand ">

                <About/>
                <Skills/>
                <Projects/>
                <Contact/>
            </main>

            <Footer/>
        </div>
    );
}

