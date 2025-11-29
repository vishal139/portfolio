import { motion } from "framer-motion";

export default function Contact() {
  return (
    <motion.section
      className="pt-24 pb-16 max-w-xl"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h2 className="text-3xl font-semibold tracking-tight">Contact</h2>
      <p className="mt-2 text-sm text-slate-300">
        Want to collaborate, ask a question, or just say hi? Drop a message
        below—I usually reply within a day.
      </p>

      <form className="mt-6 space-y-4">
        <div>
          <label className="text-xs font-medium text-slate-300">
            Name
            <input
              type="text"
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
              placeholder="Tell me a bit about what you’re looking for..."
            />
          </label>
        </div>
        <motion.button
          type="submit"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          className="inline-flex items-center rounded-xl bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/30 hover:bg-sky-400"
        >
          Send Message
        </motion.button>
      </form>
    </motion.section>
  );
}
