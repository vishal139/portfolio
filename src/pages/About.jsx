import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.section
      className="pt-24 pb-16 space-y-6"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h2 className="text-3xl font-semibold tracking-tight">About Me</h2>
      <p className="max-w-3xl text-sm text-slate-300 md:text-base leading-relaxed">
        I'm a frontend-focused software engineer who cares deeply about user
        experience. My work lives at the intersection of design and
        engineering—building interfaces that not only look good, but also feel
        intuitive and fast.
      </p>
      <p className="max-w-3xl text-sm text-slate-300 md:text-base leading-relaxed">
        When I'm not coding, you'll find me experimenting with motion design,
        learning more about system design, or helping friends debug their UI
        layouts. I enjoy working on products where small visual details matter.
      </p>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 pt-4">
        {[
          {
            title: "Frontend",
            items: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
          },
          {
            title: "UI & Tooling",
            items: ["Figma", "Storybook", "Framer Motion"],
          },
          {
            title: "Backend & DevOps",
            items: ["Node.js", "Express", "PostgreSQL", "Docker (basics)"],
          },
        ].map((section) => (
          <motion.div
            key={section.title}
            whileHover={{ y: -4 }}
            className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4"
          >
            <h3 className="text-sm font-semibold text-slate-100">
              {section.title}
            </h3>
            <ul className="mt-3 space-y-1 text-xs text-slate-300">
              {section.items.map((tech) => (
                <li key={tech}>• {tech}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
