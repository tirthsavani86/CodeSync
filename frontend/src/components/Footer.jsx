const Footer = () => {
    
    return (

        <footer className="w-full border-t border-slate-400/20 px-[6vw]">

            <div className="mx-auto grid w-full max-w-300 grid-cols-1 gap-6 py-10 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">

                <div className="min-w-0">
                    
                    <a className="text-xl font-bold tracking-[-0.03em] text-slate-900 first-letter:text-sky-600 dark:text-white dark:first-letter:text-[#38BDF8]" href="#home" >
                        CodeSync
                    </a>

                    <p className="mt-2 max-w-sm text-sm">
                        Great code is better when created together.
                    </p>
       
                </div>

                <nav className="flex flex-wrap items-center gap-x-6 gap-y-3 sm:justify-end" aria-label="Footer" >
                    
                    <a className="text-sm transition-colors hover:text-sky-600 dark:hover:text-[#38BDF8]" href="#home" >
                        Home
                    </a>

                    <a className="text-sm transition-colors hover:text-sky-600 dark:hover:text-[#38BDF8]" href="#about" >
                        About
                    </a>

                    <a className="text-sm transition-colors hover:text-sky-600 dark:hover:text-[#38BDF8]" href="#features" >
                        Features
                    </a>
                
                </nav>

                <p className="border-t border-slate-400/20 pt-5 text-sm sm:col-span-2">
                    © 2026 CodeSync. All rights reserved.
                </p>

            </div>
        </footer>
    );
};

export default Footer;