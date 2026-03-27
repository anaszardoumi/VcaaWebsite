"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    question: "How accurate is the AI analysis?",
    answer:
      "VCAA's multi-agent system achieves 90%+ accuracy on structured data extraction and scoring consistency. Each agent specializes in a specific domain (market, tech, competition, team, traction) and cross-validates findings. All AI outputs include confidence scores and source citations for human verification.",
  },
  {
    question: "Can I customize the evaluation criteria?",
    answer:
      "Yes. VCAA is designed around your fund's specific investment thesis. You define the scoring weights for each dimension, set minimum thresholds, and configure deal-breakers. The system adapts to sector-specific criteria whether you're evaluating SaaS, biotech, or hardware startups.",
  },
  {
    question: "Which AI providers do you use?",
    answer:
      "VCAA uses a combination of leading AI models including GPT-4, Claude, and specialized fine-tuned models for financial analysis. Our multi-model approach ensures reliability and allows us to select the best model for each specific analysis task.",
  },
  {
    question: "How is our data handled?",
    answer:
      "Data security is paramount. All data is encrypted at rest and in transit. We never train AI models on your proprietary deal flow data. VCAA is SOC 2 Type II compliant, and we offer dedicated infrastructure for enterprise clients with strict data residency requirements.",
  },
  {
    question: "Does VCAA integrate with our existing CRM?",
    answer:
      "VCAA integrates with major VC CRM platforms including Affinity, Attio, and Salesforce. Startup scores and analysis reports sync automatically, and you can trigger VCAA analysis directly from your existing workflow.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 sm:py-24 bg-white">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        {/* Label */}
        <motion.div 
          className="mb-4 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            FAQ
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h2 
          className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground md:text-4xl text-center text-balance"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Frequently Asked Questions
        </motion.h2>

        {/* FAQ Items */}
        <div className="mt-12 divide-y divide-border">
          {faqs.map((faq, index) => (
            <motion.div 
              key={index} 
              className="py-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: 0.05 * index }}
            >
              <motion.button
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                className="flex w-full items-center justify-between text-left group"
                whileHover={{ x: 4 }}
                transition={{ duration: 0.2 }}
              >
                <span className="text-base font-medium text-foreground pr-4 group-hover:text-foreground/80 transition-colors">
                  {faq.question}
                </span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown className="h-5 w-5 flex-shrink-0 text-muted-foreground" />
                </motion.div>
              </motion.button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </p>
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
