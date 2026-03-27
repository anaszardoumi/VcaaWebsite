"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import TextCursorProximity from "@/components/ui/text-cursor-proximity";

export function Challenge() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const cards = [
    {
      title: "Application Overload",
      description:
        "500+ applications, 3 analysts, 2 hours per deep review. Top opportunities get lost in the noise. Fast decisions mean shallow reviews. Deep reviews mean slow responses and founders move on.",
    },
    {
      title: "Unclear Signals",
      description:
        "Key metrics are scattered: financials in slide 18, team bios in the appendix, traction hidden in footnotes. Extracting CAC payback, burn rate, and founder track records manually takes hours per application.",
    },
    {
      title: "Inconsistent Evaluation",
      description:
        "Partner A values team over tech. Analyst B prioritizes traction. Without a unified scoring rubric, investment decisions become subjective leading to missed opportunities and portfolio inconsistency.",
    },
  ];

  return (
    <section id="challenge" className="py-20 sm:py-24 bg-white" ref={containerRef}>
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
            The Challenge
          </span>
        </motion.div>

        {/* Heading with TextCursorProximity */}
        <motion.div 
          className="max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl text-balance">
            <TextCursorProximity
              label="Venture analysts spend hours reviewing startups manually"
              containerRef={containerRef}
              radius={100}
              falloff="gaussian"
              styles={{
                transform: {
                  from: "scale(1)",
                  to: "scale(1.05)"
                },
                color: {
                  from: "#111827",
                  to: "#374151"
                }
              }}
              className="font-semibold"
            />
          </h2>
        </motion.div>

        {/* Paragraph */}
        <motion.p 
          className="mt-4 text-muted-foreground max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Venture capital teams receive hundreds of startup applications. Reviewing and evaluating them consistently is still largely a manual process.
        </motion.p>

        {/* Cards */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              className="relative flex flex-col rounded-xl bg-card p-6 sm:p-8 overflow-hidden group cursor-default"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              whileHover={{ 
                scale: 1.02,
                transition: { duration: 0.2 }
              }}
            >
              {/* Animated accent line */}
              <motion.div 
                className="absolute top-0 left-0 h-1 bg-gradient-to-r from-white/20 to-transparent"
                initial={{ width: 0 }}
                whileHover={{ width: "100%" }}
                transition={{ duration: 0.3 }}
              />

              {/* Minimal geometric accent */}
              <div className="absolute top-6 right-6">
                <motion.div 
                  className="w-8 h-8 border border-white/10 rounded-sm"
                  whileHover={{ rotate: 45, borderColor: "rgba(255,255,255,0.2)" }}
                  transition={{ duration: 0.3 }}
                />
              </div>

              <h3 className="text-lg font-medium text-card-foreground mb-4">
                {card.title}
              </h3>
              <p className="text-sm text-card-foreground/70 leading-relaxed">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
