const About = () => {
    return (
        <div>
            <section id="about" className="flex flex-col gap-4">
                <h2 className="text-xs font-mono tracking-widest text-emerald-700 uppercase">01. About Me</h2>
                <h1 className="text-4xl font-bold text-card-text">Welcome to my portfolio!</h1>
                <p className="text-base text-card-text max-w-2xl leading-relaxed">
                    Junior Full-Stack Developer based in Ukraine.
                    I spent some time working in accounting, but eventually realized that I enjoy building systems much more than just calculating them.
                    Now, I apply that same focus on precision and logic to building structured backends.
                    I strive to write readable code and follow best practices while deep-diving into NestJS and React,
                    making sure every piece of data is handled correctly and the system works seamlessly.

                </p>
            </section>
        </div>
    );
};
export default About;