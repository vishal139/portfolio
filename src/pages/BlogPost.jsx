import { useParams, Link } from "react-router-dom";
import { blogPosts } from "../data/blogPosts";
import { motion } from "framer-motion";

export default function BlogPost() {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="pt-24 pb-16">
        <p className="text-sm text-slate-300">Post not found.</p>
        <Link
          to="/blog"
          className="mt-3 inline-flex text-xs text-sky-400 hover:text-sky-300"
        >
          ← Back to blog
        </Link>
      </div>
    );
  }

  return (
    <motion.article
      className="pt-24 pb-16 max-w-3xl"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <Link
        to="/blog"
        className="mb-4 inline-flex text-xs text-sky-400 hover:text-sky-300"
      >
        ← Back to blog
      </Link>
      <h1 className="text-3xl font-semibold tracking-tight">{post.title}</h1>
      <p className="mt-1 text-xs text-slate-400">
        {new Date(post.date).toLocaleDateString()}
      </p>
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
      <div className="mt-6 whitespace-pre-line text-sm leading-relaxed text-slate-200">
        {post.content}
      </div>
    </motion.article>
  );
}
