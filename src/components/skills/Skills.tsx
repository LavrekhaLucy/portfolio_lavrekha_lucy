const Skills = () => {
    return (
        <div>
            <section id="skills" className="flex flex-col gap-4">
                <h2 className="text-xs font-mono tracking-widest text-emerald-700 uppercase">02. My Skills</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-5 rounded-2xl bg-card-bg border-slate-200  text-center  font-extrabold   flex flex-col gap-3 h-full ">
                        <h3 className="font-extrabold  text-card-text text-lg  mb-1">Frontend</h3>
                        <div className="p-2 rounded-xl bg-badge-bg text-badge-text border border-slate-300 text-center font-medium shadow-sm ">
                            HTML, CSS
                        </div>
                        <div className="p-2 rounded-xl bg-badge-bg text-badge-text border border-slate-300 text-center font-medium shadow-sm ">
                            JavaScript
                        </div>
                        <div className="p-2 rounded-xl bg-badge-bg text-badge-text border border-slate-300 text-center font-medium shadow-sm ">
                            React & Next
                        </div>
                        <div className="p-2 rounded-xl bg-badge-bg text-badge-text border border-slate-300 text-center font-medium shadow-sm ">
                            TypeScript
                        </div>
                    </div>

                    <div className="p-5 rounded-2xl bg-card-bg border-slate-200  text-center  font-extrabold  flex flex-col gap-3 h-full">
                        <h3 className="font-extrabold text-card-text text-lg mb-1">Backend</h3>
                        <div className="p-2 rounded-xl bg-badge-bg text-badge-text border border-slate-300 text-center font-medium shadow-sm ">
                            Node.js
                        </div>
                        <div className="p-2 rounded-xl bg-badge-bg text-badge-text border border-slate-300 text-center font-medium shadow-sm ">
                            NestJS
                        </div>
                        <div className="p-2 rounded-xl bg-badge-bg text-badge-text border border-slate-300 text-center font-medium shadow-sm ">
                            REST API, JWT
                        </div>
                        <div className="p-2 rounded-xl bg-badge-bg text-badge-text border border-slate-300 text-center font-medium shadow-sm ">
                            Middleware, TypeORM
                        </div>

                    </div>
                    <div className="p-5 rounded-2xl bg-card-bg border-slate-200  text-center  font-extrabold  flex flex-col gap-3 h-full ">
                        <h3 className="font-extrabold text-card-text text-lg mb-1">Data Base</h3>
                        <div className="p-2 rounded-xl bg-badge-bg text-badge-text border border-slate-300 text-center font-medium shadow-sm ">
                            MySQL
                        </div>
                        <div className="p-2 rounded-xl bg-badge-bg text-badge-text border border-slate-300 text-center font-medium shadow-sm ">
                            MongoDB
                        </div>
                        <div className="p-2 rounded-xl bg-badge-bg text-badge-text border border-slate-300 text-center font-medium shadow-sm ">
                            PostgreSQL
                        </div>
                        <div className="p-2 rounded-xl bg-badge-bg text-badge-text border border-slate-300 text-center font-medium shadow-sm ">
                            Redis
                        </div>
                    </div>
                    <div className="p-5 rounded-2xl bg-card-bg border-slate-200  text-center  font-extrabold   flex flex-col gap-3 h-full">
                        <h3 className="font-extrabold text-card-text text-lg mb-1">Tools & Other</h3>
                        <div className="p-2 rounded-xl bg-badge-bg text-badge-text border border-slate-300 text-center font-medium shadow-sm ">
                            Git, GitHub
                        </div>
                        <div className="p-2 rounded-xl bg-badge-bg text-badge-text border border-slate-300 text-center font-medium shadow-sm ">
                            Postman
                        </div>
                        <div className="p-2 rounded-xl bg-badge-bg text-badge-text border border-slate-300 text-center font-medium shadow-sm ">
                            Docker
                        </div>
                        <div className="p-2 rounded-xl bg-badge-bg text-badge-text border border-slate-300 text-center font-medium shadow-sm ">
                            Figma
                        </div>

                    </div>
                </div>
            </section>
        </div>


    );
};
export default Skills;

