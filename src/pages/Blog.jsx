import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { blogPosts } from "../data/blogPosts";

export default function Blog() {
  return (
    <section className="pt-24 pb-16">
      <h2 className="text-3xl font-semibold tracking-tight">Blog</h2>
      <p className="mt-2 text-sm text-slate-300 max-w-xl">
        I like writing short, practical posts about frontend engineering,
        animation, and career tips.
      </p>

      <div className="mt-8 space-y-4">
        {blogPosts.map((post, i) => (
          <motion.article
            key={post.slug}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-lg font-semibold text-slate-50">
                <Link
                  to={`/blog/${post.slug}`}
                  className="hover:text-sky-400"
                >
                  {post.title}
                </Link>
              </h3>
              <span className="text-[11px] text-slate-400">
                {new Date(post.date).toLocaleDateString()}
              </span>
            </div>
            <p className="mt-2 text-sm text-slate-300">{post.excerpt}</p>
            <div className="mt-3 flex flex-wrap gap-2 text-[11px]">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-slate-800 px-2 py-1 text-slate-200"
                >
                  #{tag}
                </span>
              ))}
            </div>
            <Link
              to={`/blog/${post.slug}`}
              className="mt-3 inline-flex text-xs font-medium text-sky-400 hover:text-sky-300"
            >
              Read more →
            </Link>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
