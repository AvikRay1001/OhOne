"use client";

import { motion } from "framer-motion";

export default function FinalCTA() {
  return (
    <section className="px-4 sm:px-6 lg:px-8 py-32 sm:py-44 lg:py-56 bg-black dark:bg-white">
      <div className="max-w-6xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
        >
          <h2 className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-[10rem] font-bold text-white dark:text-black mb-24 sm:mb-28 lg:mb-32 text-balance leading-[0.88] tracking-tighter">
            Prepare with intent.
            <br />
            Be the O(1).
          </h2>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.4, 0, 0.2, 1] }}
          >
            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.99 }}
              transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
              className="px-14 sm:px-16 py-7 sm:py-8 bg-white dark:bg-black text-black dark:text-white font-bold rounded-lg hover:bg-white/90 dark:hover:bg-black/90 transition-colors text-lg sm:text-xl md:text-2xl shadow-2xl"
            >
              Get Started
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

