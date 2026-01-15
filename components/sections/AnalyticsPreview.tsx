"use client";

import { motion } from "framer-motion";

export default function AnalyticsPreview() {
  return (
    <section className="px-4 sm:px-6 lg:px-8 py-28 sm:py-36 lg:py-48 bg-[#f6eee3] dark:bg-black">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          className="text-center mb-24"
        >
          <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold mb-10 text-balance leading-[0.95] tracking-tight max-w-5xl mx-auto text-black dark:text-white">
            Measure progress with clarity, not guesswork.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3].map((item, index) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: [0.4, 0, 0.2, 1],
              }}
              whileHover={{ y: -4 }}
              className="rounded-xl border-2 border-black/10 dark:border-white/15 bg-black/5 dark:bg-white/10 p-8 aspect-[4/3] flex flex-col items-center justify-center"
            >
              <div className="w-full h-32 rounded-lg bg-black/10 dark:bg-white/10 mb-4" />
              <div className="w-3/4 h-4 rounded bg-black/10 dark:bg-white/10 mb-2" />
              <div className="w-1/2 h-4 rounded bg-black/10 dark:bg-white/10" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

