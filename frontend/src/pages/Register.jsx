import { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function Register() {

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [formData, setFormData] = useState({ username: "", email: "", password: "", confirmPassword: "", });
    const [message, setMessage] = useState("");
    const navigate = useNavigate();

    const handleChange = (e) => {
    
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value, }));
    };

    const handleSubmit = async (e) => {
    
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
    
            alert("Passwords do not match!");
            return;
        }

        const response = await fetch("http://localhost:5000/api/auth/register",
        
            {
        
                method: "POST",
                headers: {
                
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
            
                    username: formData.username,
                    email: formData.email,
                    password: formData.password,
                    c_password: formData.password
                })
            }
        );

        const data = await response.json();
        if (response.ok) {
            
            setMessage(data.message);

            setTimeout(() => {
    
                navigate("/login");
            }, 3000);

        } else {
    
            setMessage(data.message);
        }
        
        <p>{message}</p>

        console.log("Registration form submitted:", data);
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
                        Start building together
                    </span>

                    <h1 className="text-5xl xl:text-6xl font-bold leading-tight tracking-tight mb-6">
                        Your ideas.
                        <span className="block text-primary">
                            Your workspace.
                        </span>
                    </h1>

                    <p className="text-text text-lg leading-relaxed mb-10">
                        Create your CodeSync account and experience
                        a better way to collaborate, share ideas,
                        and build software with other developers.
                    </p>

                    <div className="space-y-5">

                        <div className="flex items-center gap-4">
                
                            <div className="w-11 h-11 rounded-xl bg-primary/15 flex items-center justify-center text-primary text-xl">
                                {"</>"}
                            </div>

                            <div>
                
                                <h3 className="font-semibold"> Create coding rooms </h3>
                                <p className="text-sm text-text"> Start your own collaborative workspace. </p>
                            
                            </div>
                        
                        </div>

                        <div className="flex items-center gap-4">
                        
                            <div className="w-11 h-11 rounded-xl bg-accent/15 flex items-center justify-center text-accent text-xl"> ✦ </div>

                            <div>

                                <h3 className="font-semibold"> Collaborate in real time </h3>
                                <p className="text-sm text-text"> Work alongside developers seamlessly. </p>
                            
                            </div>
                        
                        </div>

                        <div className="flex items-center gap-4">
                           
                            <div className="w-11 h-11 rounded-xl bg-primary/15 flex items-center justify-center text-primary text-xl"> ⌘ </div>

                            <div>

                                <h3 className="font-semibold"> Bring ideas to life </h3>
                                <p className="text-sm text-text"> Turn your ideas into real projects. </p>

                            </div>

                        </div>

                    </div>
                
                </div>

                <p className="relative z-10 text-sm text-text"> © {new Date().getFullYear()} CodeSync. Built for creators. </p>

            </section>

            <section className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-10">

                <div className="w-full max-w-md">

                    <Link to="/" className="flex lg:hidden items-center justify-center gap-2 mb-10">
                        
                        <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white font-bold text-xl"> C </div>

                        <span className="text-2xl font-bold">
                            Code<span className="text-accent">Sync</span>
                        </span>
                   
                    </Link>

                    <div className="mb-8">
                        
                        <p className="text-accent text-sm font-semibold uppercase tracking-widest mb-3"> Get started </p>

                        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3"> Create your account </h2>

                        <p className="text-text"> Join CodeSync and start building together. </p>
                    
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">

                        <div>
                            
                            <label htmlFor="username" className="block text-sm font-medium mb-2" > Username </label>

                            <input
                                type="text"
                                id="username"
                                name="username"
                                value={formData.username}
                                onChange={handleChange}
                                placeholder="Choose a username"
                                autoComplete="username"
                                minLength={3}
                                required
                                className="w-full px-4 py-3 rounded-xl border border-text/20 bg-card text-heading placeholder:text-text/60 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                            />
                        
                        </div>

                        <div>
                            
                            <label htmlFor="email" className="block text-sm font-medium mb-2" > Email address </label>

                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="you@example.com"
                                autoComplete="email"
                                required
                                className="w-full px-4 py-3 rounded-xl border border-text/20 bg-card text-heading placeholder:text-text/60 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                            />
                        
                        </div>

                        <div>

                            <label htmlFor="password" className="block text-sm font-medium mb-2" > Password </label>

                            <div className="relative">
                               
                                <input
                                    type={showPassword ? "text" : "password"}
                                    id="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Create a password"
                                    autoComplete="new-password"
                                    minLength={8}
                                    required
                                    className="w-full px-4 py-3 pr-16 rounded-xl border border-text/20 bg-card text-heading placeholder:text-text/60 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                                />

                                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-accent hover:text-primary transition">
                                    {showPassword ? "Hide" : "Show"}
                                </button>
                            
                            </div>
                        
                        </div>

                        <div>
                            
                            <label htmlFor="confirmPassword" className="block text-sm font-medium mb-2" > Confirm password </label>

                            <div className="relative">
                               
                                <input
                                    type={showConfirmPassword ? "text" : "password"}
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    placeholder="Confirm your password"
                                    autoComplete="new-password"
                                    minLength={8}
                                    required
                                    className="w-full px-4 py-3 pr-16 rounded-xl border border-text/20 bg-card text-heading placeholder:text-text/60 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                                />

                                <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword) }
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-accent hover:text-primary transition"
                                >
                                    {showConfirmPassword ? "Hide" : "Show"}
                                </button>
                            
                            </div>
                       
                        </div>

                        <button type="submit"
                            className="w-full py-3.5 rounded-xl bg-primary text-white font-semibold hover:brightness-110 active:scale-[0.98] transition duration-200 shadow-lg shadow-primary/20 mt-2"
                        > Create account 
                        </button>

                    </form>

                    {message && (<p style={{ color: "green" }}> {message}</p>)}

                    <div className="flex items-center gap-4 my-6">
                        
                        <div className="flex-1 h-px bg-text/20" />
                        
                        <span className="text-sm text-text"> OR </span>
                        <div className="flex-1 h-px bg-text/20" />
                   
                    </div>

                    <button type="button" disabled className="w-full flex items-center justify-center gap-3 py-3 rounded-xl border border-text/20 text-heading font-medium opacity-60 cursor-not-allowed"
                        title="Google sign-up will be available later"
                    >
                        <span className="font-bold text-lg">G</span>
                        Sign up with Google
                    
                    </button>

                    <p className="text-center text-sm text-text mt-7"> Already have an account?{" "}
                        
                        <Link to="/login" className="text-accent font-semibold hover:text-primary transition" > Sign in </Link>
                    
                    </p>

                </div>
           
            </section>

        </main>
    );
}

export default Register;