"use client";

import { motion } from "framer-motion";

export function UseCases() {
  const useCases = [
    {
      title: "High-Volume Screening",
      description:
        "Accelerators and funds receiving hundreds of applications per cohort can instantly surface the most promising startups. VCAA scores and ranks every application, letting your team focus review time on top candidates rather than initial screening.",
    },
    {
      title: "AI-Assisted Deep Dives",
      description:
        "For startups that pass initial screening, VCAA provides comprehensive analysis reports. Market sizing, competitive positioning, team assessment, and financial projections are all synthesized into a single document for partner review.",
    },
    {
      title: "Consistent Evaluation Framework",
      description:
        "Define your fund's investment thesis once, and VCAA applies it uniformly across all applications. Every startup is evaluated against the same criteria, eliminating subjective bias and ensuring portfolio consistency.",
    },
  ];

  return (
    <section id="use-cases" className="py-20 sm:py-24 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Label */}
        <motion.div 
          className="mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Use Cases
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h2 
          className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl max-w-2xl text-balance"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          How Venture Teams Use VCAA
        </motion.h2>

        {/* Use case blocks */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 gap-8 sm:gap-10 md:gap-12 md:grid-cols-3">
          {useCases.map((useCase, index) => (
            <motion.div 
              key={index} 
              className="flex flex-col relative group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
            >
              {/* Subtle hover underline */}
              <motion.div 
                className="absolute -bottom-2 left-0 h-px bg-foreground/20"
                initial={{ width: 0 }}
                whileHover={{ width: "100%" }}
                transition={{ duration: 0.3 }}
              />
              
              <h3 className="text-lg font-medium text-foreground mb-3 group-hover:text-foreground/80 transition-colors duration-200">
                {useCase.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {useCase.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
