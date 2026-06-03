const Skills = () => {
    return (
        <div>
            <section id="skills" className="flex flex-col gap-4">
                <h2 className="text-xs font-mono tracking-widest text-emerald-700 uppercase">02. My Skills</h2>
                <div className="grid grid-cols-2 md:grid-cols-2 gap-8">
                    {/* Картки технологій (наприклад React, NestJS, JavaScript) */}
                    <div className="p-4 rounded-xl bg-slate-100 border border-slate-205/60 text-center  font-extrabold text-slate-700 gap-y-6 ">
                        Frontend
                        <div className="p-2 rounded-xl bg-slate-100 border border-slate-205/60 text-center font-medium text-slate-700 ">
                            HTML5, CSS3
                        </div>
                        <div className="p-2 rounded-xl bg-slate-100 border border-slate-205/60 text-center font-medium text-slate-700">
                            JavaScript (ES6+)
                        </div>
                        <div className="p-2 rounded-xl bg-slate-100 border border-slate-205/60 text-center font-medium text-slate-700">
                            React & Next
                        </div>
                        <div className="p-2 rounded-xl bg-slate-100 border border-slate-205/60 text-center font-medium text-slate-700">
                            TypeScript
                        </div>
                    </div>

                    <div className="p-4 rounded-xl bg-slate-100 border border-slate-205/60 text-center font-extrabold text-slate-700">
                        Backend
                        <div className="p-2 rounded-xl bg-slate-100 border border-slate-205/60 text-center font-medium text-slate-700">
                            Node.js
                        </div>
                        <div className="p-2 rounded-xl bg-slate-100 border border-slate-205/60 text-center font-medium text-slate-700">
                            NestJS
                        </div>
                        <div className="p-2 rounded-xl bg-slate-100 border border-slate-205/60 text-center font-medium text-slate-700">
                            REST API, JWT, Middleware, TypeORM
                        </div>

                    </div>
                    <div className="p-4 rounded-xl bg-slate-100 border border-slate-205/60 text-center font-extrabold text-slate-700">
                        Data Base
                        <div className="p-2 rounded-xl bg-slate-100 border border-slate-205/60 text-center font-medium text-slate-700">
                            MySQL
                        </div>
                        <div className="p-2 rounded-xl bg-slate-100 border border-slate-205/60 text-center font-medium text-slate-700">
                            MongoDB
                        </div>
                        <div className="p-2 rounded-xl bg-slate-100 border border-slate-205/60 text-center font-medium text-slate-700">
                            Postgres
                        </div>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-100 border border-slate-205/60 text-center font-extrabold text-slate-700">
                        Tools & Other
                        <div className="p-2 rounded-xl bg-slate-100 border border-slate-205/60 text-center font-medium text-slate-700">
                            Git, GitHub,
                        </div>
                        <div className="p-2 rounded-xl bg-slate-100 border border-slate-205/60 text-center font-medium text-slate-700">
                            Postman
                        </div>
                        <div className="p-2 rounded-xl bg-slate-100 border border-slate-205/60 text-center font-medium text-slate-700">
                            Docker
                        </div>
                        <div className="p-2 rounded-xl bg-slate-100 border border-slate-205/60 text-center font-medium text-slate-700">
                            Figma
                        </div>
                        <div className="p-2 rounded-xl bg-slate-100 border border-slate-205/60 text-center font-medium text-slate-700">
                            Linux (базово)
                        </div>

                    </div>
                </div>
            </section>
        </div>
    );
};
export default Skills;

