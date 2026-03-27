"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { GetStartedButton } from "@/components/ui/get-started-button";

export function CTA() {
  return (
    <section id="contact" className="py-20 sm:py-24 bg-foreground relative overflow-hidden">
      {/* Subtle animated background pattern */}
      <motion.div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
        animate={{
          backgroundPosition: ["0px 0px", "32px 32px"],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center relative z-10">
        <motion.h2 
          className="text-2xl sm:text-3xl font-semibold tracking-tight text-background md:text-4xl text-balance"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          Ready to modernize your venture evaluation process?
        </motion.h2>

        <motion.p 
          className="mt-4 text-background/70 max-w-xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Join leading venture funds using AI to make faster, more consistent investment decisions.
        </motion.p>

        <motion.div 
          className="mt-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Link href="/waitlist">
            <GetStartedButton />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
