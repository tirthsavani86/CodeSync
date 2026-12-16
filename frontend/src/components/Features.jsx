import FeatureCard from "./FeatureCard.jsx";
import { headingText } from "./ui.js";

const Features = () => {

    return (

        <section className="mx-auto w-full max-w-300 scroll-mt-20 px-[6vw] py-16 md:py-20" id="features" >

            <h2 className={`mb-8 text-[clamp(1.75rem,3vw,2.4rem)] font-bold tracking-[-0.03em] ${headingText}`}>
                Why CodeSync?
            </h2>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

                <FeatureCard
                    title="Real-time Collaboration"
                    description="Collaborate with other developers."
                />

                <FeatureCard
                    title="Multiple Languages"
                    description="Work with different programming languages."
                />

                <FeatureCard
                    title="Shared Coding Rooms"
                    description="Create and join collaborative coding rooms."
                />

            </div>
        
        </section>
    );
};

export default Features;