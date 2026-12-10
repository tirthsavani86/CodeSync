import useTheme from "../hooks/useTheme.js";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import { btnPrimary, btnGhost, headingText } from "./ui.js";

const navLink =
    "text-[0.95rem] text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#fcf8f8] " +
    "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-sky-600 dark:focus-visible:outline-[#38BDF8]";

const Navbar = () => {

    const { theme, toggleTheme } = useTheme();
    const { data } = useContext(UserContext);

    return (

        <header
            className="sticky top-0 z-10 flex flex-col items-start gap-4 px-[6vw] py-4
                       md:flex-row md:items-center md:justify-between md:gap-6
                       border-b border-slate-900/10 bg-slate-50/90
                       dark:border-slate-400/10 dark:bg-[rgba(11,17,32,0.9)]
                       transition-colors duration-200"
        >

            <a
                className={`text-xl font-bold tracking-[-0.03em] first-letter:text-sky-600 dark:first-letter:text-[#38BDF8] ${headingText}`}
                href="#home"
            >
                CodeSync
            </a>

            <div>
                <p>{data.name}</p>
                <p>Email: {data.email}</p>
                <p>Username: @{data.username}</p>
            </div>

            <nav
                className="flex flex-wrap items-center gap-x-4 gap-y-3 md:gap-6"
                aria-label="Primary"
            >

                <a className={navLink} href="#home">Home</a>
                <a className={navLink} href="#about">About</a>
                <a className={navLink} href="#features">Features</a>
                <a className={navLink} href="#about">Login</a>
                <a className={btnPrimary} href="#about">Get Started</a>

                <button
                    className={btnGhost}
                    type="button"
                    onClick={toggleTheme}
                    aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
                >
                    {theme === "dark" ? " Light Mode" : " Dark Mode"}
                </button>

            </nav>

        </header>
    );
};

export default Navbar;
