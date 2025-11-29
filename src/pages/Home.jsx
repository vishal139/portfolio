import { motion } from "framer-motion";
import Hero3D from "../components/Hero3D";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="space-y-10 pt-24 pb-16">
      <div className="grid gap-10 md:grid-cols-[1.4fr,1fr] items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-5"
        >
          <span className="inline-flex items-center rounded-full border border-sky-500/40 bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-300">
            Available for frontend & UI roles
          </span>
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
            I design & build{" "}
            <span className="bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent">
              smooth, animated experiences
            </span>{" "}
            for the web.
          </h1>
          <p className="max-w-xl text-sm text-slate-300 md:text-base">
            I'm Anjali, a software engineer focused on React, delightful UI, and
            performance. I love turning complex ideas into interfaces that feel
            effortless.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <motion.div whileHover={{ scale: 1.03 }}>
              <Link
                to="/projects"
                className="inline-flex items-center rounded-xl bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/30 hover:bg-sky-400"
              >
                View Projects
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.03 }}>
              <Link
                to="/contact"
                className="inline-flex items-center rounded-xl border border-slate-700 px-4 py-2 text-sm font-medium text-slate-100 hover:bg-slate-800/80"
              >
                Contact Me
              </Link>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <Hero3D />
        </motion.div>
      </div>

      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid gap-5 rounded-3xl border border-slate-800/70 bg-slate-900/60 p-6 md:grid-cols-3"
      >
        {[
          {
            label: "Core stack",
            value: "React · TypeScript · Tailwind",
          },
          {
            label: "Also comfortable with",
            value: "Node · Express · PostgreSQL",
          },
          {
            label: "Currently exploring",
            value: "3D experiences & design systems",
          },
        ].map((item) => (
          <div key={item.label} className="space-y-1">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              {item.label}
            </p>
            <p className="text-sm text-slate-100">{item.value}</p>
          </div>
        ))}
      </motion.section>
    </div>
  );
}
