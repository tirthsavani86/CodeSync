import { card, headingText } from "./ui.js";

const About = () => {

    const items = [
        {
            title: "Collaborate",
            description: "Work on coding projects with other developers."
        },
        {
            title: "Connect",
            description: "Bring your team together in one shared space."
        },
        {
            title: "Create",
            description: "Turn ideas into working projects."
        }
    ];

    return (
    
        <section className="mx-auto w-full max-w-300 scroll-mt-20 px-[6vw] py-16 md:py-20" id="about" >
           
            <h2 className={`mb-8 text-[clamp(1.75rem,3vw,2.4rem)] font-bold tracking-[-0.03em] ${headingText}`}>
                One space. Multiple minds. Better code.
            </h2>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

                {items.map((item) => (
                    <article
                        key={item.title}
                        className={`${card} p-6`}
                    >
                        <h3 className="mb-2 text-lg font-bold text-sky-600 dark:text-[#38BDF8]">
                            {item.title}
                        </h3>

                        <p>{item.description}</p>
                    </article>
           
                ))}

            </div>
        
        </section>
    );
};

export default About;