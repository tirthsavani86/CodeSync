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

            <main>
        
                <Hero />
                <About />
                <Features />

                <section className={`${card} mx-auto mb-12 flex w-[min(calc(100%-2rem),1200px)] flex-col items-center gap-3 px-6 py-12 text-center`} >
                    
                    <h2 className={`${headingText} text-2xl font-bold`}> Ready to collaborate? </h2>

                    <p> Open your CodeSync workspace and manage your coding rooms. </p>

                    <Link to="/dashboard" className={btnPrimary}> Open Dashboard → </Link>
                
                </section>
            
            </main>

            <Footer />
        </>
    );
}

export default Home;