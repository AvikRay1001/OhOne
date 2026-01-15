"use client";

import { motion } from "framer-motion";

const features = [
  {
    title: "AUTOMATED PREP TRACKING",
    description:
      "Your problem-solving sessions are tracked automatically. No manual logging required.",
  },
  {
    title: "SMART REVISION SCHEDULING",
    description:
      "Build consistent revision habits with intelligent scheduling based on your activity patterns.",
  },
  {
    title: "PATTERN-BASED INSIGHTS",
    description:
      "Understand which patterns you excel at and which need more practice. Data-driven clarity.",
  },
];

export default function FeatureBlocks() {
  return (
    <section className="py-0">
      {features.map((feature, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          className={`relative px-4 sm:px-6 lg:px-8 py-32 sm:py-44 lg:py-56 ${
            index % 2 === 0 
              ? "bg-paper dark:bg-black" 
              : "bg-black dark:bg-white"
          } ${index > 0 ? "border-t border-black/8 dark:border-white/15" : ""}`}
        >
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.4, 0, 0.2, 1] }}
              className={`text-center ${
                index % 2 === 0 
                  ? "text-black dark:text-white" 
                  : "text-white dark:text-black"
              }`}
            >
              <h3 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold mb-16 tracking-[0.02em] leading-[0.9] uppercase">
                {feature.title}
              </h3>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
                className="max-w-2xl mx-auto"
              >
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
                  className={`h-px w-24 mx-auto mb-16 origin-center ${
                    index % 2 === 0 
                      ? "bg-black/20 dark:bg-white/20" 
                      : "bg-white/20 dark:bg-black/20"
                  }`}
                />
                <p
                  className={`text-xl sm:text-2xl md:text-3xl leading-relaxed font-light ${
                    index % 2 === 0 
                      ? "text-black/70 dark:text-white/70" 
                      : "text-white/80 dark:text-black/70"
                  }`}
                >
                  {feature.description}
                </p>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      ))}
    </section>
  );
}

