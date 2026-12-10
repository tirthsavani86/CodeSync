import { card, headingText } from "./ui.js";

function FeatureCard({ title, description }) {
    return (
        <article
            className={`${card} p-6 transition-all duration-200
                        hover:-translate-y-1 hover:border-violet-600 hover:shadow-lg
                        dark:hover:border-[#8B5CF6] dark:hover:shadow-none`}
        >
            <h3 className={`mb-[0.4rem] text-[1.15rem] font-bold ${headingText}`}>
                {title}
            </h3>
            <p>{description}</p>
        </article>
    );
}

export default FeatureCard;
