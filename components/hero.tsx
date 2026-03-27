"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BackgroundPathsOnly } from "@/components/ui/background-paths";
import { GetStartedButton } from "@/components/ui/get-started-button";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 sm:pt-20 overflow-hidden bg-background">
      {/* Background Animation Layer - Black Animated Paths */}
      <div className="absolute inset-0 z-0">
        <BackgroundPathsOnly />
      </div>

      {/* Readability overlay */}
      <div className="absolute inset-0 z-5 bg-gradient-to-b from-background via-background/90 to-background pointer-events-none" />

      {/* Content Layer */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 py-20 sm:py-24 text-center">
        {/* Label */}
        <motion.div 
          className="mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <span className="inline-block rounded-full border border-border bg-white px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Built for Venture Capital Teams
          </span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1 
          className="text-3xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
        >
          The Intelligence Layer for Venture Capital
        </motion.h1>

        {/* Subheading */}
        <motion.p 
          className="mt-5 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto text-balance"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
        >
          VCAA helps venture funds source, analyze, and track startups automatically using AI-powered deal flow intelligence.
        </motion.p>

        {/* Buttons */}
        <motion.div 
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
        >
          <Link href="/waitlist">
            <GetStartedButton text="Request Early Access" variant="dark" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
