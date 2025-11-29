import { motion } from "framer-motion";

export default function ThemeToggle({ theme, toggleTheme }) {
  const isDark = theme === "dark";

  return (
    <motion.button
      whileHover={{ scale: 1.05, rotate: 2 }}
      whileTap={{ scale: 0.9 }}
      onClick={toggleTheme}
      className="flex items-center gap-2 rounded-full border border-slate-500/50 px-3 py-1 text-xs md:text-sm
                 bg-slate-900/70 dark:bg-slate-800/70 shadow-lg backdrop-blur"
    >
      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-yellow-400/80 text-slate-900 text-xs">
        {isDark ? "🌙" : "☀️"}
      </span>
      <span className="text-slate-200 dark:text-slate-100">
        {isDark ? "Dark" : "Light"} mode
      </span>
    </motion.button>
  );
}
