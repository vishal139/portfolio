import { motion } from "framer-motion";
import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section className="pt-24 pb-16">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight">Projects</h2>
          <p className="mt-2 text-sm text-slate-300 max-w-xl">
            A selection of interfaces and tools I’ve built recently. Most of
            them focus on smooth UX, clean layouts, and maintainable code.
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {projects.map((project, i) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70 p-5"
          >
            <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition opacity duration-300 bg-gradient-to-br from-sky-500/5 via-cyan-500/5 to-transparent" />
            <h3 className="text-lg font-semibold text-slate-50">
              {project.title}
            </h3>
            <p className="mt-2 text-xs text-slate-300">{project.description}</p>
            <div className="mt-3 flex flex-wrap gap-2 text-[11px]">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-slate-700 bg-slate-900 px-2 py-1 text-slate-200"
                >
                  {t}
                </span>
              ))}
            </div>
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex text-xs font-medium text-sky-400 hover:text-sky-300"
              >
                View project →
              </a>
            )}
          </motion.article>
        ))}
      </div>
    </section>
  );
}
