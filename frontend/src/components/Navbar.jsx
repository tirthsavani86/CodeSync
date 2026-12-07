const Navbar = () =>{

    return (

        <header className="nav">
        <a className="logo" href="#home">CodeSync</a>
        
            <nav className="nav-links" aria-label="Primary">
        
                <a href="#home">Home</a>
                <a href="#about">About</a>
                <a href="#features">Features</a>
                <a href="#about">Login</a>
                <a className="btn btn-primary" href="#about">Get Started</a>
    
            </nav>
        </header>
    );
};

export default Navbar;