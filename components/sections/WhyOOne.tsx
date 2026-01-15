"use client";

import { motion } from "framer-motion";

const features = [
  "Tracks problem-solving activity automatically",
  "Helps identify weak and strong patterns",
  "Builds structured revision habits",
  "Designed with user control in mind",
];

export default function WhyOOne() {
  return (
    <section className="px-4 sm:px-6 lg:px-8 py-28 sm:py-36 lg:py-48 bg-[#f6eee3] dark:bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-24 items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
            className="lg:sticky lg:top-24"
          >
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold mb-10 text-balance leading-[0.95] tracking-tight text-black dark:text-white">
              Why O(1)?
            </h2>
            <p className="text-xl sm:text-2xl text-black/70 dark:text-white/70 mb-14 text-balance leading-relaxed font-light max-w-xl">
              A focused tool for developers who take interview preparation
              seriously. No fluff, just clarity.
            </p>
            <ul className="space-y-6">
              {features.map((feature, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                    ease: [0.4, 0, 0.2, 1],
                  }}
                  className="flex items-start gap-5"
                >
                  <span className="mt-2.5 w-2 h-2 rounded-full bg-black dark:bg-white flex-shrink-0" />
                  <span className="text-lg sm:text-xl text-black/80 dark:text-white/80 leading-relaxed">
                    {feature}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
            className="relative lg:pl-8"
          >
            <div className="aspect-[4/3] rounded-2xl border-2 border-black/10 dark:border-white/15 bg-black/5 dark:bg-white/10 p-10 flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 rounded-lg bg-black/10 dark:bg-white/10 mx-auto mb-5" />
                <p className="text-sm font-medium text-black/60 dark:text-white/60">
                  Dashboard Preview
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

