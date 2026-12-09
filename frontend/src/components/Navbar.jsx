import useTheme from "../hooks/useTheme.js";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";

const Navbar = () => {

    const { theme, toggleTheme } = useTheme();
    const { data } = useContext(UserContext);

    return (

        <>
            <header className="nav">

                <a className="logo" href="#home">CodeSync</a>

                <div>

                    <p>{data.name}</p>
                    <p>Email: {data.email}</p>
                    <p>Username: @{data.username}</p>
                
                </div>

                <nav className="nav-links" aria-label="Primary">

                    <a href="#home">Home</a>
                    <a href="#about">About</a>
                    <a href="#features">Features</a>
                    <a href="#about">Login</a>
                    <a className="btn btn-primary" href="#about">Get Started</a>

                    <button
                        className="btn btn-ghost"
                        type="button"
                        onClick={toggleTheme}
                        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
                    >
                        {theme === "dark" ? " Light Mode" : " Dark Mode"}
                    </button>

                </nav>

            </header>

        </>
    );
};

export default Navbar;