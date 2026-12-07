import FeatureCard from "./Featurecard";

const Features = () => {
    return (
        <section className="why" id="features">

            <h2>Why CodeSync?</h2>

            <div className="cards">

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