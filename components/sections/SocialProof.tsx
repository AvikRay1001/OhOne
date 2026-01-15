"use client";

import { motion } from "framer-motion";

const patterns = [
  "Sliding Window",
  "Binary Search",
  "Dynamic Programming",
  "Two Pointers",
  "Graph Traversal",
  "Backtracking",
  "Greedy",
  "Divide & Conquer",
];

export default function SocialProof() {
  return (
    <section className="px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-32 bg-[#f6eee3] dark:bg-black">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="flex flex-wrap gap-4 sm:gap-5 justify-center"
        >
          {patterns.map((pattern, index) => (
            <motion.div
              key={pattern}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.04,
                ease: [0.4, 0, 0.2, 1],
              }}
              whileHover={{ y: -2 }}
              className="px-6 py-3 rounded-full border border-black/10 dark:border-white/15 bg-paper dark:bg-white/5 text-sm font-medium text-black/80 dark:text-white/80 hover:border-black/20 dark:hover:border-white/25 transition-colors"
            >
              {pattern}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

