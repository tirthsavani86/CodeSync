export const headingText = "text-slate-900 dark:text-[#fcf8f8]";

const btnBase =
    "inline-flex items-center justify-center whitespace-nowrap cursor-pointer rounded-full border px-[1.15rem] py-[0.65rem] text-[0.95rem] font-semibold " +
    "transition duration-200 " +
    "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-sky-600 dark:focus-visible:outline-[#38BDF8]";

export const btnPrimary =
    `${btnBase} border-transparent bg-violet-600 text-slate-900 dark:bg-[#8B5CF6] dark:text-[#fcf8f8] hover:brightness-110`;

export const btnGhost =
    `${btnBase} bg-transparent ${headingText} border-sky-600/40 dark:border-[#38BDF8]/45 ` +
    "hover:border-sky-600 hover:text-sky-600 dark:hover:border-[#38BDF8] dark:hover:text-[#38BDF8]";

export const card =
    "rounded-2xl border bg-white border-violet-600/15 shadow-sm dark:bg-[#151E30] dark:border-[#8B5CF6]/20 dark:shadow-none transition-colors duration-200";

export const inputStyle =
    "w-full min-w-0 rounded-lg border px-[0.9rem] py-[0.8rem] text-sm outline-none transition duration-200 " +
    "bg-white text-slate-900 border-slate-900/20 placeholder:text-slate-600 placeholder:opacity-80 " +
    "focus:border-sky-600 focus:ring-4 focus:ring-sky-600/10 " +
    "dark:bg-[#0B1120] dark:text-[#fcf8f8] dark:border-slate-400/25 dark:placeholder:text-[#94A3B8] " +
    "dark:focus:border-[#38BDF8] dark:focus:ring-[#38BDF8]/10";
