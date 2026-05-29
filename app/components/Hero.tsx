"use client";

import { motion } from "framer-motion";
import { ChevronDown, Github, Linkedin, Mail, Link2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Typewriter from "./Typewriter";

export default function Hero() {
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const helloVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        type: "spring",
        stiffness: 200,
        damping: 12,
      },
    }),
  };

  const helloLetters = "HELLO!".split("");

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gold/20 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gold/10 rounded-full blur-[120px] animate-pulse delay-1000" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, type: "spring" }}
              className="inline-block mb-6 lg:mx-0"
            >
              <div className="w-24 h-24 rounded-full gold-gradient flex items-center justify-center shadow-lg glow-gold">
                <div className="flex gap-0.5 font-bold text-black text-xl">
                  {helloLetters.map((letter, idx) => (
                    <motion.span
                      key={idx}
                      custom={idx}
                      variants={helloVariants}
                      initial="hidden"
                      animate="visible"
                      className="inline-block"
                    >
                      {letter}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4"
            >
              Eng. Salmaan <span className="gold-text">Baashe</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-xl sm:text-2xl md:text-3xl text-gray-300 mb-6"
            >
              <Typewriter />
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-gray-400 max-w-2xl mx-auto lg:mx-0 mb-8 text-lg"
            >
              Building robust, scalable, and elegant digital solutions with
              modern engineering practices. Specialized in creating exceptional
              user experiences and high-performance applications.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12"
            >
              <button
                onClick={scrollToProjects}
                className="px-8 py-3 gold-gradient text-black font-semibold rounded-full hover:shadow-lg transition-all hover:scale-105"
              >
                Explore My Work
              </button>
              <Link
                href="/cv"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 border border-gold/50 text-gold rounded-full hover:bg-gold/10 transition-all hover:scale-105 inline-block text-center"
              >
                View CV
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="flex gap-6 justify-center lg:justify-start"
            >
              <a
                href="#"
                className="text-gray-400 hover:text-gold transition-colors"
              >
                <Github size={24} />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-gold transition-colors"
              >
                <Linkedin size={24} />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-gold transition-colors"
              >
                <Mail size={24} />
              </a>
            </motion.div>
          </motion.div>

          {/* Right Column - Custom Image (baashe1.png) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative group">
              <div className="absolute -inset-1 gold-gradient rounded-2xl blur-xl opacity-40 group-hover:opacity-70 transition duration-700" />
              <div className="relative rounded-2xl overflow-hidden border-2 border-gold/40 shadow-2xl w-80 h-80 md:w-96 md:h-96">
                <Image
                  src="/images/baashe1.png"
                  alt="Eng. Salmaan Baashe"
                  width={400}
                  height={400}
                  className="w-full h-full object-cover transform transition duration-700 group-hover:scale-105"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent opacity-30" />
                <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-gold/60 rounded-tl-xl" />
                <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-gold/60 rounded-br-xl" />

                {/* Online Status */}
                <div className="absolute top-4 right-4 z-10">
                  <div className="relative">
                    <div
                      className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-75"
                      style={{ width: 12, height: 12, top: -2, left: -2 }}
                    />
                    <div className="w-3 h-3 rounded-full bg-green-500 ring-2 ring-white/50 relative z-10" />
                  </div>
                </div>

                {/* Orbiting icon */}
                <div className="absolute inset-0 pointer-events-none">
                  <motion.div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 12,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  >
                    <div className="absolute -top-[180px] left-1/2 -translate-x-1/2 md:-top-[220px]">
                      <div className="relative">
                        <div className="absolute inset-0 bg-gold/30 rounded-full blur-md animate-pulse" />
                        <Link2
                          size={24}
                          className="text-gold relative drop-shadow-lg"
                        />
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Down Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer"
          onClick={scrollToProjects}
        >
          <ChevronDown size={32} className="text-gold" />
        </motion.div>
      </div>
    </section>
  );
}