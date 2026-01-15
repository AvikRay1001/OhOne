"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const faqs = [
  {
    question: "What data does O(1) track?",
    answer:
      "O(1) tracks your problem-solving activity across supported platforms, including problems solved, time spent, patterns encountered, and revision history. All data is processed to provide insights into your preparation progress.",
  },
  {
    question: "Which platforms are supported?",
    answer:
      "O(1) currently supports integration with major coding platforms. Additional platform support is being added based on user feedback and demand.",
  },
  {
    question: "Who is O(1) for?",
    answer:
      "O(1) is designed for developers preparing for technical interviews who want a structured, data-driven approach to DSA preparation. It's built for those who take interview prep seriously and want clarity on their progress.",
  },
  {
    question: "Is O(1) free?",
    answer:
      "O(1) offers a free tier with core tracking features. Premium features and advanced analytics are available with a subscription plan.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="px-4 sm:px-6 lg:px-8 py-28 sm:py-36 lg:py-48 bg-[#f6eee3] dark:bg-black">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          className="text-center mb-24"
        >
          <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold mb-10 leading-[0.95] tracking-tight text-black dark:text-white">
            Frequently Asked Questions
          </h2>
        </motion.div>

        <div className="space-y-0">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: [0.4, 0, 0.2, 1],
              }}
              className="border-b border-black/8 dark:border-white/15 last:border-b-0"
            >
              <motion.button
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
                className="w-full py-6 sm:py-8 text-left flex items-start sm:items-center justify-between gap-4 sm:gap-6 hover:text-black/90 dark:hover:text-white/90 transition-colors min-h-[3.5rem] sm:min-h-[4rem]"
              >
                <span className="font-bold text-lg sm:text-xl md:text-2xl leading-snug sm:leading-tight pr-4 flex-1 text-black dark:text-white">
                  {faq.question}
                </span>
                <motion.div
                  animate={{
                    rotate: openIndex === index ? 45 : 0,
                    scale: openIndex === index ? 1.1 : 1,
                  }}
                  transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                  className="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-full border border-black/10 dark:border-white/15 bg-black/5 dark:bg-white/10 mt-1 sm:mt-0"
                >
                  <span className="text-xl sm:text-2xl font-light text-black/70 dark:text-white/70">
                    +
                  </span>
                </motion.div>
              </motion.button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{
                      duration: 0.4,
                      ease: [0.4, 0, 0.2, 1],
                    }}
                    className="overflow-hidden"
                  >
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{
                        duration: 0.3,
                        delay: 0.1,
                        ease: [0.4, 0, 0.2, 1],
                      }}
                      className="pb-6 sm:pb-8 pr-4"
                    >
                      <p className="text-base sm:text-lg md:text-xl text-black/70 dark:text-white/70 leading-relaxed font-light">
                        {faq.answer}
                      </p>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

