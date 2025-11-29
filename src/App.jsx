import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Hero3D from "./components/Hero3D";

const sections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "blog", label: "Blog" },
  { id: "contact", label: "Contact" },
];

export default function App() {
  const [activeSection, setActiveSection] = useState("home");

  // smooth scroll
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    return () => {
      document.documentElement.style.scrollBehavior = "";
    };
  }, []);

  // update active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const ids = sections.map((s) => s.id);
      let current = "home";

      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            current = id;
          }
        }
      });

      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setActiveSection(id);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* NAVBAR */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-slate-800/70 bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 md:px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 via-cyan-400 to-emerald-300 text-xs font-bold text-slate-950">
              AM
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold md:text-base">
                Anjali Murmu
              </div>
              <div className="text-[11px] text-slate-400 md:text-xs">
                Software Engineer · Frontend · UI
              </div>
            </div>
          </div>

          <nav className="hidden items-center gap-4 text-xs md:flex md:text-sm">
            {sections.map((s) => (
              <button
                key={s.id}
                onClick={() => scrollToSection(s.id)}
                className={`relative font-medium transition ${
                  activeSection === s.id
                    ? "text-sky-400"
                    : "text-slate-300 hover:text-sky-300"
                }`}
              >
                {s.label}
                {activeSection === s.id && (
                  <span className="absolute -bottom-1 left-0 right-0 mx-auto h-0.5 rounded-full bg-sky-400" />
                )}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* PAGE CONTENT */}
      <main className="mx-auto mt-16 max-w-5xl px-4 pb-16 md:px-6">
        {/* HERO SECTION */}
        <section
          id="home"
          className="flex min-h-[80vh] flex-col justify-center py-10 md:py-16"
        >
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            {/* LEFT: text */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="space-y-5"
            >
              <span className="inline-flex items-center rounded-full border border-sky-500/40 bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-300">
                Software Engineer · React · UI
              </span>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl"
              >
                I build{" "}
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                  className="bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent"
                >
                  clean, responsive
                </motion.span>{" "}
                interfaces for the web.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.7 }}
                className="max-w-xl text-sm text-slate-300 md:text-base"
              >
                I’m Anjali, a frontend-focused developer who loves React,
                Tailwind, and smooth animations. I care about performance,
                accessibility, and UI that feels effortless on any screen size.
              </motion.p>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.7 }}
                className="flex flex-wrap gap-3 pt-2"
              >
                <button
                  onClick={() => scrollToSection("projects")}
                  className="inline-flex items-center rounded-xl bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/30 hover:bg-sky-400"
                >
                  View Projects
                </button>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="inline-flex items-center rounded-xl border border-slate-700 px-4 py-2 text-sm font-medium text-slate-100 hover:bg-slate-900/70"
                >
                  Contact Me
                </button>
              </motion.div>
            </motion.div>

            {/* RIGHT: 3D card */}
            <motion.div
              className="w-full"
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <Hero3D />
            </motion.div>
          </div>
        </section>

        {/* ABOUT */}
        <section
          id="about"
          className="scroll-mt-20 py-12 md:py-16 border-t border-slate-800/60"
        >
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
            About Me
          </h2>
          <p className="mt-3 max-w-3xl text-sm text-slate-300 md:text-base leading-relaxed">
            I enjoy turning complex problems into intuitive, responsive UIs. My
            main stack is <span className="text-sky-300">React</span>,{" "}
            <span className="text-sky-300">TypeScript</span>, and{" "}
            <span className="text-sky-300">Tailwind</span>. I pay a lot of
            attention to spacing, typography, and motion so that each interface
            feels polished and easy to use.
          </p>

          {/* skills section – neon glow + scroll reveal */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mt-8 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-6 md:p-8 shadow-[0_0_40px_rgba(56,189,248,0.18)]"
          >
            <div className="grid gap-8 md:grid-cols-[0.95fr,1.05fr] md:items-start">
              {/* left side: summary + main stack */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="space-y-5"
              >
                <div className="inline-flex items-center rounded-full border border-sky-500/40 bg-sky-500/10 px-3 py-1 text-[11px] font-medium text-sky-300 shadow-[0_0_18px_rgba(56,189,248,0.4)]">
                  Skills &amp; Tools
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-slate-50 md:text-xl">
                    A frontend-first engineer with a strong eye for UI.
                  </h3>
                  <p className="mt-2 text-xs text-slate-300 md:text-sm leading-relaxed">
                    I work mostly in the frontend: building crisp interfaces,
                    smooth animations and systems that scale. I like taking
                    designs from concept to pixel-perfect, production-ready
                    implementations.
                  </p>
                </div>

                <div>
                  <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                    Core stack
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {["React", "TypeScript", "Tailwind CSS", "Framer Motion"].map(
                      (item) => (
                        <span
                          key={item}
                          className="rounded-full border border-sky-500/40 bg-slate-950/80 px-3 py-1 text-[11px] text-sky-100 shadow-[0_0_16px_rgba(56,189,248,0.35)]"
                        >
                          {item}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </motion.div>

              {/* right side: grouped skills with staggered scroll reveal */}
              <div className="grid gap-4 md:grid-cols-2">
                {[
                  {
                    title: "Frontend",
                    items: ["React", "TypeScript", "Vite", "Next.js", "React Query"],
                  },
                  {
                    title: "Styling & UI",
                    items: [
                      "Tailwind CSS",
                      "Framer Motion",
                      "Responsive Design",
                      "Design Systems",
                    ],
                  },
                  {
                    title: "Backend & APIs",
                    items: [
                      "Node.js",
                      "Express",
                      "REST APIs",
                      "PostgreSQL (basics)",
                    ],
                  },
                  {
                    title: "Tools & Workflow",
                    items: ["Git / GitHub", "Figma", "VS Code", "Jira"],
                  },
                ].map((group, idx) => (
                  <motion.div
                    key={group.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.12 * idx,
                      ease: "easeOut",
                    }}
                    className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-semibold text-slate-100">
                        {group.title}
                      </p>
                      <span className="h-1.5 w-1.5 rounded-full bg-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.9)]" />
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {group.items.map((skill) => (
<motion.span
  key={skill}
  whileHover={{ 
    scale: 1.12, 
    y: -2 
  }}
  className="
    rounded-full 
    border border-slate-700 
    bg-slate-900/80 
    px-2.5 py-1 
    text-[11px] 
    text-slate-200 
    transition-all 
    duration-300 
    hover:text-sky-300
    hover:border-sky-500/60
    hover:shadow-[0_0_10px_rgba(56,189,248,0.8),0_0_20px_rgba(56,189,248,0.5)]
  "
>
  {skill}
</motion.span>

                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </section>

        {/* PROJECTS */}
        <section
          id="projects"
          className="scroll-mt-20 py-12 md:py-16 border-t border-slate-800/60"
        >
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
            Projects
          </h2>
          <p className="mt-2 max-w-xl text-sm text-slate-300 md:text-base">
            Some recent work focused on dashboards, animations, and polished
            interfaces.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mt-8 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-6 md:p-8 shadow-[0_0_40px_rgba(56,189,248,0.18)]"
          >
            <div className="grid gap-6 md:grid-cols-2">
              {[
                {
                  title: "Interactive Analytics Dashboard",
                  desc: "Responsive dashboard with filters, charts, and smooth transitions.",
                  tech: ["React", "TypeScript", "Recharts"],
                },
                {
                  title: "3D Portfolio Experience",
                  desc: "Landing page with subtle 3D hero and scroll-based motion.",
                  tech: ["React", "Three.js", "Framer Motion"],
                },
                {
                  title: "UI Component Library",
                  desc: "Reusable components with consistent spacing and typography.",
                  tech: ["Storybook", "Tailwind"],
                },
                {
                  title: "Minimal Chat Interface",
                  desc: "Real-time chat with clean layout and mobile optimization.",
                  tech: ["React", "WebSockets"],
                },
              ].map((p, idx) => (
                <motion.article
                  key={p.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ delay: idx * 0.06, duration: 0.5 }}
                  className="group rounded-2xl border border-slate-800 bg-slate-950/70 p-4 transition hover:border-sky-500/60 hover:shadow-[0_0_20px_rgba(56,189,248,0.35)]"
                >
                  <h3 className="text-base font-semibold text-slate-50 md:text-lg">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-xs text-slate-300 md:text-sm">
                    {p.desc}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2 text-[11px]">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-slate-900 px-2 py-1 text-slate-200 border border-slate-700"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </div>
          </motion.div>
        </section>

        {/* BLOG (simple preview) */}
        <section
          id="blog"
          className="scroll-mt-20 py-12 md:py-16 border-t border-slate-800/60"
        >
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
            Writing
          </h2>
          <p className="mt-2 max-w-xl text-sm text-slate-300 md:text-base">
            I write short notes about frontend, animation, and career growth.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mt-8 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-6 md:p-8 shadow-[0_0_40px_rgba(56,189,248,0.18)]"
          >
            <div className="space-y-4">
              {[
                {
                  title: "Framer Motion tips for real projects",
                  date: "2025 · Oct",
                  excerpt:
                    "Using motion where it helps UX instead of adding random animations everywhere.",
                },
                {
                  title: "Making React apps truly responsive",
                  date: "2025 · Sep",
                  excerpt:
                    "Practical breakpoints, layout patterns, and how to think in flex + grid.",
                },
              ].map((post, idx) => (
                <motion.article
                  key={post.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: idx * 0.08, duration: 0.45 }}
                  className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-slate-50 md:text-base">
                      {post.title}
                    </h3>
                    <span className="text-[11px] text-slate-400">
                      {post.date}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-slate-300 md:text-sm">
                    {post.excerpt}
                  </p>
                </motion.article>
              ))}
            </div>
          </motion.div>
        </section>

        {/* CONTACT */}
        <section
          id="contact"
          className="scroll-mt-20 py-12 md:py-16 border-t border-slate-800/60"
        >
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
            Contact
          </h2>
          <p className="mt-2 text-sm text-slate-300 md:text-base">
            Have an opportunity, idea, or question? Feel free to reach out.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mt-8 max-w-xl rounded-3xl border border-slate-800/80 bg-slate-950/80 p-6 md:p-8 shadow-[0_0_40px_rgba(56,189,248,0.18)]"
          >
            <form className="space-y-4">
              <div>
                <label className="text-xs font-medium text-slate-300">
                  Name
                  <input
                    className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-900/70 px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-400"
                    placeholder="Your name"
                  />
                </label>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-300">
                  Email
                  <input
                    type="email"
                    className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-900/70 px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-400"
                    placeholder="you@example.com"
                  />
                </label>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-300">
                  Message
                  <textarea
                    className="mt-1 min-h-[120px] w-full rounded-xl border border-slate-700 bg-slate-900/70 px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-400"
                    placeholder="Tell me a bit about the project or question..."
                  />
                </label>
              </div>
              <button
                type="submit"
                className="inline-flex items-center rounded-xl bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/30 hover:bg-sky-400"
              >
                Send Message
              </button>
            </form>
          </motion.div>
        </section>

        <footer className="mt-10 border-t border-slate-800/70 pt-4 text-xs text-slate-500">
          © {new Date().getFullYear()} Anjali · Built with React & Tailwind.
        </footer>
      </main>
    </div>
  );
}
