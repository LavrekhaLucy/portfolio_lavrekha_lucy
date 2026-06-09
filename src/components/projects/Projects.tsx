import Image from 'next/image';
import {githubFrontend, githubFullstack, urlMovieApp} from "@/components/res_constants/info";

const Projects = () => {
    return (
        <div>
            <section id="projects" className="flex flex-col gap-4 ">

                <div className="p-5 rounded-2xl bg-card-bg border border-slate-200 shadow-sm flex flex-col h-full  mx-auto w-full justify-center">

                    <div >

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">

                            <div className="relative h-64 w-64  bg-slate-100 rounded-xl overflow-hidden border border-slate-200">
                                <Image src="/projects/dashboard-login.jpg"
                                       alt="CRM System"
                                       fill
                                       sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                       priority
                                       className="w-full h-full object-cover" />
                            </div>

                            <div className="relative h-64 w-64 bg-slate-100 rounded-xl overflow-hidden border border-slate-200">
                                <Image src="/projects/dashboard-orders.jpg"
                                       alt="CRM System"
                                       fill
                                       sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                       priority
                                       className="w-full h-full object-cover" />
                            </div>

                            <div className="relative h-64 w-64 bg-slate-100 rounded-xl overflow-hidden border border-slate-200">
                                <Image src="/projects/dashboard-edit-order.jpg"
                                       alt="CRM System"
                                       fill
                                       sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                       priority
                                       className="w-full h-full object-cover" />
                            </div>
                            <div className="relative h-64 w-64 bg-slate-100 rounded-xl overflow-hidden border border-slate-200">
                                <Image src="/projects/dashboard-filter.jpg"
                                       alt="CRM System"
                                       fill
                                       sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                       priority
                                       className="w-full h-full object-cover" />
                            </div>

                            <div className="relative h-64 w-64 bg-slate-100 rounded-xl overflow-hidden border border-slate-200">
                                <Image src="/projects/dashboard-admin-panel.jpg"
                                       alt="CRM System"
                                       fill
                                       sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                       priority
                                       className="w-full h-full object-cover" />
                            </div>
                            <div className="relative h-64 w-64 bg-slate-100 rounded-xl overflow-hidden border border-slate-200">
                                <Image src="/projects/dashboard-create-manager.jpg"
                                       alt="CRM System"
                                       fill
                                       sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                       priority
                                       className="w-full h-full object-cover" />
                            </div>

                        </div>

                        {/* Назва та опис */}
                        <h3 className="font-extrabold text-card-text text-xl mb-2">Full-Stack CRM System</h3>
                        <p className="text-sm text-slate-600 mb-4">
                            Order management system with role-based access control (Admin, Manager, Student) and built-in analytics.
                        </p>

                        {/* Технології (Баджі) */}
                        <div className="flex flex-wrap gap-1.5 mb-6">
                            <span className="text-xs font-mono bg-badge-bg text-badge-text px-2.5 py-1 rounded-md border border-slate-200">Node.js</span>
                            <span className="text-xs font-mono bg-badge-bg text-badge-text px-2.5 py-1 rounded-md border border-slate-200">NestJS</span>
                            <span className="text-xs font-mono bg-badge-bg text-badge-text px-2.5 py-1 rounded-md border border-slate-200">TypeScript</span>
                        </div>
                    </div>

                    {/* Кнопки дій — посилання на Vercel та GitHub */}
                    <div className="grid grid-cols-2 gap-3 mt-auto justify-center">
                        <a
                            href={githubFullstack}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2.5 rounded-xl bg-badge-bg hover:bg-slate-500 text-card-text border border-slate-300 text-center text-sm font-medium transition-colors shadow-sm"
                        >
                            GitHub Code
                        </a>
                    </div>

                </div>

                <div className="p-5 rounded-2xl bg-card-bg border border-slate-200 shadow-sm flex flex-col h-full justify-between w-full">
                    <div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">

                            <div className="relative h-64 w-64 bg-slate-100 rounded-xl overflow-hidden border border-slate-200">
                                <Image
                                    src="/projects/main-page.jpg"
                                    alt="Movie App"
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    priority
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="relative h-64 w-64 bg-slate-100 rounded-xl overflow-hidden border border-slate-200">
                                <Image
                                    src="/projects/genres.jpg"
                                    alt="Movie App"
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    priority
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="relative h-64 w-64 bg-slate-100 rounded-xl overflow-hidden border border-slate-200">
                                <Image
                                    src="/projects/sort-by.jpg"
                                    alt="Movie App"
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    priority
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="relative h-64 w-64 bg-slate-100 rounded-xl overflow-hidden border border-slate-200">
                                <Image
                                    src="/projects/pagination.jpg"
                                    alt="Movie App"
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    priority
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="relative h-64 w-64 bg-slate-100 rounded-xl overflow-hidden border border-slate-200">
                                <Image
                                    src="/projects/movie-card.jpg"
                                    alt="Movie App"
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    priority
                                    className="w-full h-full object-cover"
                                />
                            </div>

                        </div>

                            {/* Назва та опис */}
                            <h3 className="font-extrabold text-card-text text-xl mb-2">Frontend Movie App</h3>
                            <p className="text-sm text-slate-600 mb-4">
                                An interactive movie database application with fast search, category filtering, and responsive design, powered by Next.js and REST API.
                            </p>

                            {/* Технології */}
                            <div className="flex flex-wrap gap-1.5 mb-6">
                                <span className="text-xs font-mono bg-badge-bg text-badge-text px-2.5 py-1 rounded-md border border-slate-200">React</span>
                                <span className="text-xs font-mono bg-badge-bg text-badge-text px-2.5 py-1 rounded-md border border-slate-200">Next.js</span>
                                <span className="text-xs font-mono bg-badge-bg text-badge-text px-2.5 py-1 rounded-md border border-slate-200">TypeScript</span>
                            </div>
                        </div>

                        {/* Кнопки дій — посилання на Vercel та GitHub */}
                        <div className="grid grid-cols-2 gap-3 mt-auto justify-center">
                            <a
                                href={urlMovieApp}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-center text-sm font-medium transition-colors shadow-sm"
                            >
                                Live Demo (Vercel)
                            </a>
                            <a
                                href={githubFrontend}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2.5 rounded-xl bg-badge-bg hover:bg-slate-100 text-card-text border border-slate-300 text-center text-sm font-medium transition-colors shadow-sm"
                            >
                                GitHub Code
                            </a>
                        </div>

                    </div>

            </section>
        </div>
    );
};
export default Projects;
