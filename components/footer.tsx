"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Marquee } from "@/components/ui/marquee";

export function Footer() {
  const links = ["How it Works", "Use Cases", "Process", "FAQ", "Contact Us", "Waitlist"];
  const linkColumns = [
    links.slice(0, 2),
    links.slice(2, 4),
    links.slice(4, 6),
  ];

  return (
    <footer className="relative overflow-hidden py-14 bg-secondary border-t border-border">
      {/* BACKGROUND MARQUEE */}
      <div className="absolute inset-0 z-0 opacity-30 pointer-events-none h-full">
        <Marquee 
          text="VCAA"
          repeat={12}
          duration={40}
          fontSize="3xl"
          strokeWidth="2px"
          className="h-full"
        />
      </div>

      {/* FOOTER CONTENT */}
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-start"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
        >
          {/* Top Row Left: Logo + Description */}
          <div className="max-w-md">
            <Link href="/" className="inline-flex items-center">
              <motion.span
                className="inline-flex"
                whileHover={{ opacity: 0.9 }}
                transition={{ duration: 0.2 }}
              >
                <Image
                  src="/vcaa-logo.svg"
                  alt="VCAA"
                  width={220}
                  height={58}
                  className="h-10 w-auto"
                />
              </motion.span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              VCAA gives venture teams a structured intelligence layer for evaluating startups, standardizing decisions, and moving from raw applications to clear investment outcomes.
            </p>
          </div>

          {/* Top Row Right: Navigation */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 sm:gap-x-8 gap-y-4 md:justify-items-end">
            {linkColumns.map((column, columnIndex) => (
              <div key={`footer-col-${columnIndex}`} className="flex flex-col gap-3 min-w-0">
                {column.map((link, linkIndex) => (
                  <motion.div
                    key={link}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: 0.05 * (columnIndex * 2 + linkIndex) }}
                  >
                    <Link
                      href={
                        link === "Waitlist"
                          ? "/waitlist"
                          : link === "Contact Us"
                          ? "/contact"
                          : `/#${link.toLowerCase().replace(/ /g, "-")}`
                      }
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors relative group break-words"
                    >
                      {link}
                      <span className="absolute -bottom-1 left-0 w-0 h-px bg-foreground/50 group-hover:w-full transition-all duration-200" />
                    </Link>
                  </motion.div>
                ))}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Bottom Row */}
        <motion.div 
          className="mt-10 pt-6 border-t border-border flex items-center justify-start"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} VCAA. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
