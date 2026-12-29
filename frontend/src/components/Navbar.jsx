
import useTheme from "../hooks/useTheme.js";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import { useAuth } from "../context/AuthContext";
import { btnPrimary, btnGhost, headingText } from "./ui.js";
import { Link, useNavigate } from "react-router-dom";

const navLink = "text-sm text-slate-600 transition-colors hover:text-slate-900 dark:text-[#94A3B8] dark:hover:text-white";

const Navbar = () => {

    const { theme, toggleTheme } = useTheme();

    const { user, isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();

    const hasUserInfo = user?.name || user?.email || user?.username;

    const handleLogout = async () => {
    
        await logout();
        navigate("/login", { replace: true });
    };

    return (

        <header className="sticky top-0 z-50 w-full border-b border-slate-900/10 bg-slate-50/95 px-[5vw] py-4 backdrop-blur-md transition-colors duration-200 dark:border-slate-400/10 dark:bg-[rgba(11,17,32,0.95)]">

            <div className="mx-auto flex w-full max-w-350 flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

                <a href="#home" className={`shrink-0 text-xl font-bold tracking-[-0.03em] first-letter:text-sky-600 dark:first-letter:text-[#38BDF8] ${headingText}`}>
                    CodeSync
                </a>

                <div className="flex min-w-0 flex-col gap-3 lg:items-end">

                    {user && (
                        
                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-[#94A3B8] lg:justify-end">
        
                            {user.username && <span>Username: @{user.username}</span>}
                            {user.email && <span>Email: {user.email}</span>}
                        
                        </div>
                    )}

                    <nav className="flex flex-wrap items-center gap-x-4 gap-y-3 lg:justify-end lg:gap-x-5" aria-label="Primary">

                        <a className={navLink} href="#home">Home</a>
                        <a className={navLink} href="#about">About</a>
                        <a className={navLink} href="#features">Features</a>

                        {!isAuthenticated ? (
                            <>
                                <Link to="/login" className={navLink}>
                                    Login
                                </Link>

                                <Link to="/register" className={navLink}>
                                    Register
                                </Link>

                                <a className={btnPrimary} href="#about">
                                    Get Started
                                </a>
                            </>
                        ) : (
                            <button
                                className={btnPrimary}
                                type="button"
                                onClick={handleLogout}
                            >
                                Logout
                            </button>
                        )}

                        <button
                            className={btnGhost}
                            type="button"
                            onClick={toggleTheme}
                            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
                        >
                            {theme === "dark" ? "Light Mode" : "Dark Mode"}
                        </button>

                    </nav>

                </div>

            </div>

        </header>
    );
};

export default Navbar;
