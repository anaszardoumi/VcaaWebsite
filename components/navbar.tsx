"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <motion.header 
      className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-sm border-b border-border"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 md:py-5">
        {/* Logo */}
        <Link href="/" className="inline-flex items-center">
          <motion.span
            className="inline-flex"
            whileHover={{ opacity: 0.9 }}
            transition={{ duration: 0.2 }}
          >
            <Image
              src="/vcaa-logo.svg"
              alt="VCAA"
              width={240}
              height={64}
              className="h-8 w-auto sm:h-10 md:h-12"
              priority
            />
          </motion.span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {["How it Works", "Use Cases", "Process", "FAQ", "Contact Us", "Waitlist"].map((item, index) => (
            <Link 
              key={item}
              href={
                item === "Waitlist" 
                  ? "/waitlist" 
                  : item === "Contact Us"
                  ? "/contact"
                  : `/#${item.toLowerCase().replace(/ /g, "-")}`
              }
              className="relative text-sm text-muted-foreground hover:text-foreground transition-colors group"
            >
              {item}
              <motion.span 
                className="absolute -bottom-1 left-0 w-0 h-px bg-foreground group-hover:w-full transition-all duration-200"
              />
            </Link>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden md:block">
          <Link href="/waitlist">
            <motion.span
              className="inline-flex items-center justify-center rounded-lg bg-foreground px-4 py-2 text-sm font-medium text-background cursor-pointer"
              whileHover={{ scale: 1.02, opacity: 0.9 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              Request Access
            </motion.span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <motion.button
          className="md:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
          whileTap={{ scale: 0.95 }}
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5 text-foreground" />
          ) : (
            <Menu className="h-5 w-5 text-foreground" />
          )}
        </motion.button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            className="md:hidden bg-white border-b border-border overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {["How it Works", "Use Cases", "Process", "FAQ", "Contact Us", "Waitlist"].map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.05 * index }}
                >
                  <Link 
                    href={
                      item === "Waitlist" 
                        ? "/waitlist" 
                        : item === "Contact Us"
                        ? "/contact"
                        : `/#${item.toLowerCase().replace(/ /g, "-")}`
                    }
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors block"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.35 }}
              >
                <Link
                  href="/waitlist"
                  className="inline-flex items-center justify-center rounded-lg bg-foreground px-4 py-2 text-sm font-medium text-background hover:bg-foreground/90 transition-colors w-full"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Request Access
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
