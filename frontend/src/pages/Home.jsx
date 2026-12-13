
import Navbar from "../components/Navbar.jsx";
import Hero from "../components/Hero.jsx";
import About from "../components/About.jsx";
import Features from "../components/Features.jsx";
import Footer from "../components/Footer.jsx";
import { Link } from "react-router-dom";
import { card, headingText, btnPrimary } from "../components/ui.js";

function Home() {
    return (
        <>
            <Navbar />
            <Hero />
            <About />
            <Features />

            <section className={`${card} mx-4 mt-4 mb-12 flex flex-col items-center gap-3 px-6 py-12 text-center min-[651px]:mx-[6vw]`}>
                <h2 className={`${headingText} text-2xl font-bold`}>
                    Ready to collaborate?
                </h2>

                <p>Open your CodeSync workspace and manage your coding rooms.</p>

                <Link to="/dashboard" className={btnPrimary}>
                    Open Dashboard →
                </Link>
            </section>

            <Footer />
        </>
    );
}

export default Home;
