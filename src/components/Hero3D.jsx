// src/components/Hero3D.jsx
import { motion } from "framer-motion";

const photos = [
  {
    src: "/hero-1.jpg",
    alt: "Anjali portrait 1",
    className: "z-20",
  },
  {
    src: "/hero-2.jpg",
    alt: "Anjali portrait 2",
    className: "z-10 md:-translate-y-6",
  },
  {
    src: "/hero-3.jpg",
    alt: "Anjali portrait 3",
    className: "hidden md:block z-0 md:translate-y-4",
  },
];

export default function Hero3D() {
  return (
    <div className="relative h-64 w-full rounded-3xl overflow-hidden border border-slate-800/70 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 shadow-[0_0_40px_rgba(56,189,248,0.25)]">
      {/* soft glow accents */}
      <div className="pointer-events-none absolute -left-10 -top-10 h-32 w-32 rounded-full bg-sky-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-10 bottom-0 h-32 w-32 rounded-full bg-cyan-400/20 blur-3xl" />

      {/* subtle animated background grid */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.25 }}
        className="absolute inset-0"
      >
        <div className="h-full w-full bg-[radial-gradient(circle_at_1px_1px,#1e293b_1px,transparent_0)] bg-[size:18px_18px] opacity-60" />
      </motion.div>

      {/* photos row */}
      <div className="relative flex h-full items-center justify-center gap-3 md:gap-5 px-4">
        {photos.map((photo, index) => (
          <motion.div
            key={photo.src}
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: index * 0.12, ease: "easeOut" }}
            whileHover={{ y: -6, scale: 1.03 }}
            className={`relative aspect-[3/4] h-40 md:h-48 lg:h-52 rounded-2xl overflow-hidden border border-slate-700/80 bg-slate-900/80 shadow-[0_0_25px_rgba(15,23,42,0.9)] ${photo.className}`}
          >
            {/* image */}
            <div
              className="h-full w-full bg-cover bg-center"
              style={{
                backgroundImage: `url('${photo.src}')`,
              }}
            />

            {/* gradient overlay bottom */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

            {/* small label */}
            {index === 0 && (
              <div className="absolute bottom-2 left-2 rounded-full border border-sky-500/40 bg-slate-950/80 px-2.5 py-1 text-[10px] font-medium text-sky-100 shadow-[0_0_10px_rgba(56,189,248,0.5)]">
                {/* Frontend Engineer */}
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
