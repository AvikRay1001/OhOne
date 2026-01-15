"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="px-4 sm:px-6 lg:px-8 py-32 sm:py-40 lg:py-56 bg-[#f6eee3] dark:bg-black">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center px-5 py-2 rounded-full border border-black/15 dark:border-white/15 bg-black/5 dark:bg-white/10 mb-16"
          >
            <span className="text-xs sm:text-sm font-bold text-black/80 dark:text-white/80 tracking-[0.08em] uppercase">
              Built for serious interview prep
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-[10rem] font-bold tracking-tighter leading-[0.88] mb-12 text-balance text-black dark:text-white"
          >
            Be the O(1).
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="text-xl sm:text-2xl md:text-3xl text-black/70 dark:text-white/70 max-w-2xl mx-auto mb-24 leading-relaxed text-balance font-light"
          >
            Track your DSA preparation, understand patterns, and build fast
            recall for interviews.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center"
          >
            <motion.button
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.99 }}
              transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
              className="w-full sm:w-auto px-12 py-6 bg-black dark:bg-white text-white dark:text-black font-bold text-base sm:text-lg rounded-lg hover:bg-black/90 dark:hover:bg-white/90 transition-colors duration-200 shadow-lg"
            >
              Get Started
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.99 }}
              transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
              className="w-full sm:w-auto px-12 py-6 border-2 border-black dark:border-white text-black dark:text-white font-bold text-base sm:text-lg rounded-lg hover:bg-black/5 dark:hover:bg-white/10 transition-colors duration-200"
            >
              See How It Works
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

