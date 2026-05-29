"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Back to Top Button - now on bottom-left */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="fixed bottom-6 left-6 z-40 p-3 gold-gradient rounded-full shadow-lg hover:scale-110 transition-all"
            aria-label="Scroll to top"
          >
            <ArrowUp size={20} className="text-black" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Fixed WhatsApp Button - stays on bottom-right */}
      <a
        href="https://wa.me/252636819294"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 p-3 bg-green-500 rounded-full shadow-lg hover:scale-110 transition-all hover:bg-green-600"
        aria-label="Contact on WhatsApp"
      >
        <FaWhatsapp size={24} className="text-white" />
      </a>

      {/* Footer Content */}
      <footer className="border-t border-white/10 py-8 bg-dark-bg/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <p className="text-gray-400 text-sm">
              © {currentYear} <span className="gold-text">baashe.dev</span>. All rights reserved.
            </p>
            <p className="text-gray-500 text-xs mt-2">
              Built with Next.js, Tailwind CSS, and Framer Motion
            </p>
          </motion.div>
        </div>
      </footer>
    </>
  );
}