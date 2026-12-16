
import { btnPrimary, btnGhost, headingText } from "./ui.js";

const Hero = () => {

    return (
  
      <section className="mx-auto w-full max-w-300 scroll-mt-20 px-[6vw] pt-16 pb-20 md:pt-28" id="home" >
            
            <h1 className={`mb-4 text-[clamp(2.75rem,6vw,4.5rem)] font-bold leading-[1.05] tracking-[-0.04em] ${headingText}`} >
                CodeSync
            </h1>

            <p className="mb-5 text-[1.35rem] text-sky-600 dark:text-[#38BDF8]">
                (Build together)
            </p>

            <p className={`mb-3 text-[1.35rem] ${headingText}`}>
                Great code is better when created together.
            </p>

            <p className="mb-8 max-w-152">
                A collaborative coding space where developers can share ideas,
                solve problems, and build amazing things together.
            </p>

            <div className="flex flex-wrap gap-3">
                
                <a className={btnPrimary} href="#about">
                    Get Started →
                </a>

                <a className={btnGhost} href="#about">
                    Learn More
                </a>
           
            </div>
        
        </section>
    );
};

export default Hero;