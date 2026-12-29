import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Login() {
    
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const { login } = useAuth();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {

    e.preventDefault();

    setLoading(true);
    setSuccess("");
    setError("");

    try {

        const response = await fetch("http://localhost:5000/api/auth/login", {
            
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include",
            body: JSON.stringify({
                email,
                password
            })
        });

        const data = await response.json();
        console.log("Login response:", data);

        if (!response.ok) {
    
            setError(data.message || "Login failed");
            return;
        }

        login(data.user);

        setSuccess("Login successful!");

        navigate("/dashboard", { replace: true });

    } 
    catch (err) {

        console.error("ACTUAL LOGIN ERROR:", err);

        setError(err.message);

    } 
    finally {

        setLoading(false);
    }
};

    return (

        <main className="min-h-screen bg-bg text-heading flex">

            <section className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12 xl:p-16 relative overflow-hidden">

                <div className="absolute w-96 h-96 bg-primary/15 rounded-full blur-3xl -top-32 -left-32" />
                <div className="absolute w-80 h-80 bg-accent/10 rounded-full blur-3xl bottom-0 right-0" />

                <Link to="/" className="relative z-10 flex items-center gap-2">

                    <p className={`shrink-0 text-2xl font-bold tracking-[-0.03em] first-letter:text-sky-600 dark:first-letter:text-[#38BDF8] `} >
                    CodeSync
                    </p>
                
                </Link>

                <div className="relative z-10 max-w-lg">

                    <span className="inline-block px-4 py-2 rounded-full border border-accent/30 bg-accent/10 text-accent text-sm font-medium mb-6">
                        Built for developers
                    </span>

                    <h1 className="text-5xl xl:text-6xl font-bold leading-tight tracking-tight mb-6"> Code together.
                            
                        <span className="block text-primary"> Build together. </span>
                    
                    </h1>

                    <p className="text-text text-lg leading-relaxed mb-10">
                        A collaborative coding space where ideas become
                        reality. Write, share, and build projects together
                        in real time.
                    </p>

                    <div className="space-y-5">

                        <div className="flex items-center gap-4">
                    
                            <div className="w-11 h-11 rounded-xl bg-primary/15 flex items-center justify-center text-primary text-xl"> {"</>"} </div>

                            <div>

                                <h3 className="font-semibold"> Real-time collaboration </h3>
                                <p className="text-sm text-text"> Code together without boundaries. </p>
                            
                            </div>
                        
                        </div>

                        <div className="flex items-center gap-4">
                        
                            <div className="w-11 h-11 rounded-xl bg-accent/15 flex items-center justify-center text-accent text-xl"> ✦ </div>

                            <div>

                                <h3 className="font-semibold"> Developer focused </h3>
                                <p className="text-sm text-text"> Everything you need in one workspace. </p>
                            
                            </div>
                        
                        </div>

                        <div className="flex items-center gap-4">
                        
                            <div className="w-11 h-11 rounded-xl bg-primary/15 flex items-center justify-center text-primary text-xl"> ⌘ </div>

                            <div>

                                <h3 className="font-semibold"> Share your workspace </h3>
                                <p className="text-sm text-text"> Invite teammates and start building. </p>
                            
                            </div>
                        
                        </div>

                    
                    </div>
               
                </div>

                <p className="relative z-10 text-sm text-text"> © {new Date().getFullYear()} CodeSync. Built for creators. </p>

            </section>

            <section className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-10">

                <div className="w-full max-w-md">
            
                    <Link to="/" className="flex lg:hidden items-center justify-center gap-2 mb-12">
            
                        <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white font-bold text-xl"> C </div>
                        <span className="text-2xl font-bold"> Code <span className="text-accent"> Sync </span> </span>
                    
                    </Link>

                    <div className="mb-9">
                     
                        <p className="text-accent text-sm font-semibold uppercase tracking-widest mb-3"> Welcome back </p>
                        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3"> Sign in to CodeSync </h2>
                        <p className="text-text"> Enter your credentials to access your workspace. </p>
                    
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">

                        <div>

                            <label htmlFor="email" className="block text-sm font-medium mb-2"> Email address </label>
                            <input type="email" id="email" name="email" placeholder="you@example.com" autoComplete="email" required
                                className="w-full px-4 py-3.5 rounded-xl border border-text/20 bg-card text-heading placeholder:text-text/60 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                                value={email} onChange={(e) => setEmail(e.target.value)}
                            />
                        
                        </div>
                                        
                        <div>
                            
                            <div className="flex items-center justify-between mb-2">
                                
                                <label htmlFor="password" className="text-sm font-medium"> Password </label>
                                <Link to="/forgot-password" className="text-sm text-accent hover:text-primary transition"> Forgot password? </Link>
                            
                            </div>

                            <div className="relative">
                        
                                <input type={showPassword ? "text" : "password"} id="password" name="password" placeholder="Enter your password" autoComplete="current-password" value={password}
                                    onChange={(e) => setPassword(e.target.value)} required
                                    className="w-full px-4 py-3.5 pr-16 rounded-xl border border-text/20 bg-card text-heading placeholder:text-text/60 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                                />

                                <button  type="button" onClick={() => setShowPassword(!showPassword) }
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-accent hover:text-primary transition" >
                                    {showPassword ? "Hide" : "Show"}
                                </button>
                                
                            </div>
                        
                        </div>

                        <div className="flex items-center justify-between">

                            <label className="flex items-center gap-2 text-sm text-text cursor-pointer">
                                <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked) }
                                className="w-4 h-4 accent-primary cursor-pointer"/> Remember me
                            </label>

                        </div>

                        <button type="submit" disabled={loading} className="w-full py-3.5 rounded-xl bg-primary text-white font-semibold hover:brightness-110 active:scale-[0.98] transition duration-200 shadow-lg shadow-primary/20 disabled:opacity-60">
                            {loading ? "Signing in..." : "Sign in to your account"}
                        </button>
                    
                    </form>

                    {loading && <p> Please wait, logging in...</p>}
                    {success && <p style={{ color: "green" }}>{success}</p>}
                    {error && <p style={{ color: "red" }}>{error}</p>}
                    
                    <div className="flex items-center gap-4 my-7">
                        
                        <div className="flex-1 h-px bg-text/20" />
                        
                            <span className="text-sm text-text"> OR </span>
                        
                        <div className="flex-1 h-px bg-text/20" />
                    
                    </div>

                    <button type="button" disabled className="w-full flex items-center justify-center gap-3 py-3 rounded-xl border border-text/20 text-heading font-medium opacity-60 cursor-not-allowed"
                        title="Google sign-in will be available later" >
                        
                        <span className="font-bold text-lg">G</span>
                        Continue with Google
                    
                    </button>


                    <p className="text-center text-sm text-text mt-8"> Don't have an account?{" "}
                        
                        <Link to="/register" className="text-accent font-semibold hover:text-primary transition" > Create an account </Link>
                    
                    </p>

                </div>
            </section>

        </main>
    );
}

export default Login;