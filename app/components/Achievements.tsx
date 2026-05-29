"use client";

import SectionWrapper from "./SectionWrapper";
import { motion } from "framer-motion";
import { Trophy, Calendar, Users, Award, MapPin, Sparkles, UserCog } from "lucide-react";
import Image from "next/image";

export default function Achievements() {
  return (
    <SectionWrapper id="achievements" className="bg-gradient-to-b from-dark-bg to-card-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Key <span className="gold-text">Achievements</span>
          </h2>
          <div className="w-20 h-1 gold-gradient mx-auto rounded-full" />
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Recognition that highlights my commitment to innovation and excellence
          </p>
        </motion.div>

        {/* Main Feature Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-card overflow-hidden mb-12 hover:glow-gold transition-all"
        >
          <div className="grid md:grid-cols-2 gap-0">
            {/* Image Gallery with animations */}
            <div className="grid grid-cols-2 gap-1 p-1">
              {/* Left large image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="relative h-48 md:h-full min-h-[200px] rounded-l-xl overflow-hidden"
              >
                <Image
                  src="/images/ogaal1.png"
                  alt="Winner leaderboard – Ogaal 1st place, $5,000 prize"
                  fill
                  className="object-cover object-center"
                />
              </motion.div>

              {/* Right column with two stacked images */}
              <div className="flex flex-col gap-1">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  whileHover={{ scale: 1.03 }}
                  className="relative h-32 md:h-1/2 overflow-hidden"
                >
                  <Image
                    src="/images/ogaal2.jpeg"
                    alt="Team working on the AI app"
                    fill
                    className="object-cover"
                  />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  whileHover={{ scale: 1.03 }}
                  className="relative h-32 md:h-1/2 overflow-hidden rounded-r-xl"
                >
                  <Image
                    src="/images/ogaal3.jpeg"
                    alt="Innovation hackathon presentation"
                    fill
                    className="object-cover"
                  />
                </motion.div>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 md:p-8 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 bg-gold/10 px-3 py-1 rounded-full w-fit mb-4">
                <Trophy size={16} className="text-gold" />
                <span className="text-gold text-xs font-semibold tracking-wider">1ST PLACE WINNER</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold mb-2 gold-text">
                Ogaal @ Xalkadoon 2025
              </h3>
              <p className="text-gray-300 mb-4 leading-relaxed">
                As <span className="text-gold font-semibold">Team Leader</span>, I led our team to victory at the Xalkadoon Innovation Program, 
                a platform by <span className="text-gold">Telesom Group</span> and <span className="text-gold">Telesom Academy</span> that empowers young innovators 
                to solve community challenges. Our team built an AI-powered mobile app in Somali to help farmers 
                combat drought and water scarcity.
              </p>
              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <Award size={16} className="text-gold" />
                  <span>$5,000 Prize</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <Calendar size={16} className="text-gold" />
                  <span>December 2025</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <Users size={16} className="text-gold" />
                  <span>Team Ogaal</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <UserCog size={16} className="text-gold" />
                  <span>Team Leader</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-400 col-span-2">
                  <MapPin size={16} className="text-gold" />
                  <span>Telesom Group</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-white/5 rounded-full text-xs text-gray-300">AI in Somali</span>
                <span className="px-3 py-1 bg-white/5 rounded-full text-xs text-gray-300">Mobile App</span>
                <span className="px-3 py-1 bg-white/5 rounded-full text-xs text-gray-300">Climate Tech</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Achievement Highlights (Badges) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          <div className="glass-card p-4 text-center hover:scale-105 transition-transform">
            <Trophy size={28} className="text-gold mx-auto mb-2" />
            <p className="text-xl font-bold gold-text">1st Place</p>
            <p className="text-gray-400 text-sm">Hackathon Winner</p>
          </div>
          <div className="glass-card p-4 text-center hover:scale-105 transition-transform">
            <Sparkles size={28} className="text-gold mx-auto mb-2" />
            <p className="text-xl font-bold gold-text">$5,000</p>
            <p className="text-gray-400 text-sm">Prize Money</p>
          </div>
          <div className="glass-card p-4 text-center hover:scale-105 transition-transform">
            <Users size={28} className="text-gold mx-auto mb-2" />
            <p className="text-xl font-bold gold-text">Telesom</p>
            <p className="text-gray-400 text-sm">Organizer</p>
          </div>
          <div className="glass-card p-4 text-center hover:scale-105 transition-transform">
            <Award size={28} className="text-gold mx-auto mb-2" />
            <p className="text-xl font-bold gold-text">AI in Somali</p>
            <p className="text-gray-400 text-sm">Localized Solution</p>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}