// components/About.tsx
"use client";

import Image from "next/image";
import SectionWrapper from "./SectionWrapper";
import { motion } from "framer-motion";
import { MapPin, Mail, GraduationCap, Languages, Sparkles } from "lucide-react";

export default function About() {
  // Animation variants for staggered children
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <SectionWrapper id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with animated underline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            About <span className="gold-text">Me</span>
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "5rem" }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-1 gold-gradient mx-auto rounded-full"
          />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Animated Face Image with Premium Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, type: "spring", stiffness: 100 }}
            className="relative group"
          >
            {/* Glowing orb behind */}
            <div className="absolute -inset-1 gold-gradient rounded-2xl blur-xl opacity-40 group-hover:opacity-70 transition duration-700" />
            
            {/* Main container with gold border and small face image */}
            <div className="relative rounded-2xl overflow-hidden border-2 border-gold/40 shadow-2xl bg-black/20 backdrop-blur-sm p-8 flex items-center justify-center">
              <motion.div
                animate={{ 
                  y: [0, -10, 0],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="relative w-32 h-32 md:w-40 md:h-40"
              >
                <Image
                  src="/images/baasheperson.png"
                  alt="Salmaan Baashe"
                  fill
                  className="object-cover rounded-full"
                />
              </motion.div>
              
              {/* Gradient overlay for depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent opacity-40 pointer-events-none" />
              
              {/* Gold corner accents */}
              <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-gold/60 rounded-tl-xl" />
              <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-gold/60 rounded-br-xl" />
            </div>
          </motion.div>

          {/* Text Content – unchanged */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-5"
          >
            <motion.h3 variants={itemVariants} className="text-2xl md:text-3xl font-semibold">
              Software Engineer & <span className="gold-text">Innovator</span>
            </motion.h3>
            
            <motion.p variants={itemVariants} className="text-gray-300 leading-relaxed">
              With over 8 years of experience in software engineering, I've had the privilege
              of working with startups and enterprise-level companies, delivering high-impact
              solutions that drive business growth and user engagement.
            </motion.p>
            
            <motion.p variants={itemVariants} className="text-gray-300 leading-relaxed">
              My approach combines technical excellence with creative problem-solving,
              ensuring that every project I work on is not only functional but also
              delightful to use. I specialize in modern web technologies and cloud
              architecture.
            </motion.p>

            {/* Info Grid with Icons */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2"
            >
              <div className="flex items-center gap-3 bg-white/5 rounded-lg p-3 backdrop-blur-sm border border-white/10 hover:border-gold/40 transition-all">
                <MapPin size={20} className="text-gold shrink-0" />
                <div>
                  <p className="text-xs text-gold/80 font-semibold uppercase tracking-wider">Location</p>
                  <p className="text-gray-200 text-sm">Hargeisa, Somaliland</p>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-white/5 rounded-lg p-3 backdrop-blur-sm border border-white/10 hover:border-gold/40 transition-all">
                <Mail size={20} className="text-gold shrink-0" />
                <div>
                  <p className="text-xs text-gold/80 font-semibold uppercase tracking-wider">Email</p>
                  <p className="text-gray-200 text-sm">salmaan@baashe.dev</p>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-white/5 rounded-lg p-3 backdrop-blur-sm border border-white/10 hover:border-gold/40 transition-all">
                <GraduationCap size={20} className="text-gold shrink-0" />
                <div>
                  <p className="text-xs text-gold/80 font-semibold uppercase tracking-wider">Education</p>
                  <p className="text-gray-200 text-sm">D.R of Software Engineering</p>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-white/5 rounded-lg p-3 backdrop-blur-sm border border-white/10 hover:border-gold/40 transition-all">
                <Languages size={20} className="text-gold shrink-0" />
                <div>
                  <p className="text-xs text-gold/80 font-semibold uppercase tracking-wider">Languages</p>
                  <p className="text-gray-200 text-sm">English, Somali, Arabic</p>
                </div>
              </div>
            </motion.div>

            {/* Subtle badge */}
            <motion.div variants={itemVariants} className="flex items-center gap-2 text-xs text-gold/70">
              <Sparkles size={14} />
              <span>Open for collaborations & freelance</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}