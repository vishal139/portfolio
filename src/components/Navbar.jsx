import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import ThemeToggle from "./ThemeToggle";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar({ theme, toggleTheme }) {
  return (
    <nav className="fixed inset-x-0 top-0 z-40 bg-slate-900/75 dark:bg-slate-950/75 backdrop-blur-md border-b border-slate-800/60">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 md:px-6">
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-blue-500 via-sky-400 to-cyan-300 flex items-center justify-center text-slate-950 font-bold">
            A
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold md:text-base">
              Anjali • Software Engineer
            </span>
            <span className="text-[11px] text-slate-400 md:text-xs">
              Frontend · UI · Animation
            </span>
          </div>
        </motion.div>

        <div className="flex items-center gap-3 md:gap-6">
          <div className="hidden items-center gap-4 text-xs md:flex md:text-sm">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `relative font-medium transition ${
                    isActive
                      ? "text-sky-400"
                      : "text-slate-300 hover:text-sky-300"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-sky-400"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* <ThemeToggle theme={theme} toggleTheme={toggleTheme} /> */}
        </div>
      </div>
    </nav>
  );
}
