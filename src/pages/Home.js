import { useState, useEffect, useRef } from "react";
import { Sidebar } from "../modules/Sidebar";
import Project from "../modules/Project";

export default function Home() {

    const [isSelected, setIsSelected] = useState("about");
    const refs = useRef({});

    // Detects selected section based on scroll position
    useEffect(() => {
        const handleScroll = () => {
            const sectionIds = ["about", "projects"];
            const viewportMiddle = window.innerHeight / 2;

            let closestSection = null;
            let closestDistance = Infinity;

            sectionIds.forEach((id) => {
                const el = refs.current[id];
                if (el) {
                    const rect = el.getBoundingClientRect();
                    const distance = Math.min(Math.abs(rect.top + 1 - viewportMiddle), Math.abs(rect.bottom - 1 - viewportMiddle));
                    if (distance < closestDistance) {
                        closestDistance = distance;
                        closestSection = id;
                    }
                }
            });

            if (closestSection) {
                setIsSelected(closestSection);
            }
        };

        // Initial check
        handleScroll();

        // Listen to scroll events
        window.addEventListener("scroll", handleScroll, { passive: true });
        window.addEventListener("resize", handleScroll);
        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("resize", handleScroll);
        };
    }, []);

    // Color selection
    const backgroundColor = "#0F172A";
    const textColor = "#FFFFFF";

    return (
        <div
            style={{ color: textColor, backgroundColor: backgroundColor }}
            className={`w-full min-h-screen lg:flex lg:flex-row lg:justify-center`}
        >

            <div id="top" className="scroll-mt-12"></div>
            <Sidebar isSelected={isSelected} />

            <main className="w-full px-12 overflow-visible lg:min-w-2xl lg:max-w-4xl lg:flex-1 lg:pt-16 pb-16">

                <section
                    id="about"
                    ref={el => refs.current["about"] = el}
                    className="min-h-[60vh] flex flex-col items-center scroll-mt-8 lg:scroll-mt-16"
                >
                    <h2 className="mb-4 text-3xl font-bold w-full">About me</h2>
                    <div className="text-sm lg:text-base">
                        <p className="indent-5">
                            Hey! I'm Logan Witte, a computer science graduate of UCF (April '26).
                            I'm most interested in software engineering, especially full-stack web and mobile development, but I have a strong passion for all things computers and technology.
                            When I'm not working on something technical, I enjoy fitness, nature, reading, shows and movies, and videogames.
                        </p>
                        <p className="indent-5">
                            For fitness, I mainly lift weights and play basketball. My project <em>LoganLifts</em> has been a blast to build because it makes tracking my lifting progress so much easier.
                            I like to enjoy nature by going on hikes and painting or drawing plants and animals, especially with my partner, who is a wonderfully talented artist.
                        </p>
                        <p className="indent-5">
                            Lately, I've been reading <em>The Vampire Chronicles</em>, after getting hooked on the recent TV adaptation. <br />
                            I've also been watching <em>3 Body Problem</em>, a fascinating sci-fi show about scientists facing an alien threat that humanity invited by broadcasting a greeting into deep space.
                        </p>
                        <p className="indent-5">
                            My all-time favorite game is <em>Factorio</em>, where the goal is to design and scale the most productive factory you can. It's a satisfying exercise in systems thinking, with huge numbers of simple parts like machines, belts, and trains adding up to something massive.
                        </p>
                        <p className="indent-5">
                            I've also got two amazing furry friends, Benny and Leo, pictured below :)
                        </p>
                    </div>

                    <div className="grid grid-cols-2 max-w-lg gap-4 mt-6">
                        <figure>
                            <img src={"/benny.jpg"} alt={`Benny, one of my cats`} loading="lazy" className="w-full aspect-square object-cover rounded-lg bg-slate-800 border border-white" />
                            <figcaption className="mt-2 text-sm text-center opacity-65">Benny</figcaption>
                        </figure>
                        <figure>
                            <img src={"/leo.jpg"} alt={`Leo, one of my cats`} loading="lazy" className="w-full aspect-square object-cover rounded-lg bg-slate-800 border border-white" />
                            <figcaption className="mt-2 text-sm text-center opacity-65">Leo</figcaption>
                        </figure>
                    </div>
                </section>

                <section
                    id="projects"
                    ref={el => refs.current["projects"] = el}
                    className="min-h-[60vh] scroll-mt-8"
                >
                    <h2 className="mb-4 text-3xl font-bold">Projects</h2>
                    <div className="flex flex-col items-start">

                        <Project
                            name="LoganLifts"
                            description="All-in-one lifting platform. Track lifts, view PRs, and plan your next workout all in one spot!"
                            link="https://github.com/LoganWitte/loganlifts3"
                            liveLink="https://loganlifts.app"
                            imageLink="/loganlifts.jpg"
                            technologies={[
                                "Next.js", "React", "TypeScript", "Tailwind CSS", "Prisma", "Neon", "Auth.js",
                                "bcryptjs", "Cloudinary", "Resend", "KaTeX", "Lucide", "React Icons", "obscenity",
                            ]}
                            technologyLinks={[
                                "https://nextjs.org",
                                "https://react.dev",
                                "https://www.typescriptlang.org",
                                "https://tailwindcss.com",
                                "https://www.prisma.io",
                                "https://neon.com",
                                "https://authjs.dev",
                                "https://github.com/dcodeIO/bcrypt.js",
                                "https://cloudinary.com",
                                "https://resend.com",
                                "https://katex.org",
                                "https://lucide.dev",
                                "https://react-icons.github.io/react-icons",
                                "https://github.com/jo3-l/obscenity",
                            ]}
                        />

                        <Project
                            name="ConversationELLE"
                            description="UCF senior design project. Language learners chat in Spanish with Tito, an AI parrot mascot who asks them about their assigned vocabulary words. Built into the existing ELLE language-learning games."
                            imageLink="/conversationelle.jpg"
                            technologies={[
                                "React", "Unity", "Node.js", "Express.js", "Axios",
                                "AWS Elastic Beanstalk", "CHDR Server", "MySQL", "Qwen 2.5",
                            ]}
                            technologyLinks={[
                                "https://react.dev",
                                "https://unity.com",
                                "https://nodejs.org",
                                "https://expressjs.com",
                                "https://axios-http.com",
                                "https://aws.amazon.com/elasticbeanstalk",
                                "https://chdr.cah.ucf.edu/projects/",
                                "https://www.mysql.com",
                                "https://qwenlm.github.io/blog/qwen2.5",
                            ]}
                        />

                        <Project
                            name="Sudoku"
                            description="Sudoku web app. Users can generate 9x9 Sudoku boards varying in difficulty from easy to extreme."
                            link="https://github.com/LoganWitte/SudokuProject"
                            liveLink="https://loganssudoku.vercel.app/"
                            imageLink="/sudoku.jpg"
                            technologies={[
                                "React",
                                "TypeScript"
                            ]}
                            technologyLinks={[
                                "https://react.dev",
                                "https://www.typescriptlang.org"
                            ]}
                        />

                        <Project
                            name="Portfolio"
                            description="This website :D"
                            link="https://github.com/LoganWitte/portfolio"
                            liveLink="https://loganwitte.vercel.app/"
                            imageLink="/portfolio.jpg"
                            technologies={[
                                "React",
                                "Tailwind CSS"
                            ]}
                            technologyLinks={[
                                "https://react.dev",
                                "https://tailwindcss.com"
                            ]}
                        />

                    </div>

                </section>

                <div className="flex justify-center mt-8">
                    <a href="/#top" className="flex items-center px-3 py-1 text-sm font-semibold border border-white/30 rounded-full hover:underline hover:border-white">
                        Back to top
                        <i className="ml-1 text-xs fa-solid fa-arrow-up" aria-hidden="true" />
                    </a>
                </div>

            </main>

        </div>
    );
};