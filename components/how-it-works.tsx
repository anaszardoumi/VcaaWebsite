"use client";

import { motion } from "framer-motion";
import { CpuArchitecture } from "@/components/ui/cpu-architecture";

export function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Application Ingestion",
      description:
        "Founders submit their pitch decks, data rooms, and application forms. VCAA automatically extracts key information including financials, team backgrounds, market data, and traction metrics into a structured format.",
    },
    {
      number: "02",
      title: "Multi-Agent Analysis",
      description:
        "Five specialized AI agents analyze each startup: Market Agent assesses TAM and market dynamics. Technology Agent evaluates technical differentiation. Competition Agent maps the competitive landscape. Team Agent reviews founder backgrounds. Traction Agent validates growth metrics.",
    },
    {
      number: "03",
      title: "Scoring & Evaluation",
      description:
        "Each startup receives a composite score from 0-100 based on your fund's custom criteria. Detailed breakdowns show exactly why a company scored high or low across each dimension, enabling faster and more consistent decisions.",
    },
  ];

  return (
    <section id="how-it-works" className="py-20 sm:py-24 bg-secondary overflow-hidden">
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
            How It Works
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
          AI-Powered Startup Evaluation
        </motion.h2>

        {/* Two column layout */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-16">
          {/* Left: AI System Visual */}
          <motion.div 
            className="flex items-center justify-center"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-full aspect-square max-w-md rounded-xl border border-gray-200 bg-white p-5 sm:p-8 flex items-center justify-center shadow-sm">
              <CpuArchitecture 
                className="w-[85%] h-[85%] opacity-80"
                text="VCAA"
              />
            </div>
          </motion.div>

          {/* Right: Steps */}
          <div className="flex flex-col gap-8 sm:gap-10">
            {steps.map((step, index) => (
              <motion.div 
                key={index} 
                className="flex gap-6"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
              >
                <div className="flex-shrink-0">
                  <motion.span 
                    className="text-sm font-mono text-muted-foreground"
                    whileHover={{ color: "var(--foreground)" }}
                    transition={{ duration: 0.2 }}
                  >
                    {step.number}
                  </motion.span>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
