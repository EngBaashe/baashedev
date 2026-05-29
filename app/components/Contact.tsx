// components/Contact.tsx
"use client";

import { useState } from "react";
import SectionWrapper from "./SectionWrapper";
import { motion } from "framer-motion";
import { Send, Github, Linkedin, Twitter, Mail, MapPin, Phone } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <SectionWrapper id="contact" className="bg-gradient-to-t from-dark-bg to-card-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Get In <span className="gold-text">Touch</span>
          </h2>
          <div className="w-20 h-1 gold-gradient mx-auto rounded-full" />
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Have a project in mind? Let's collaborate and build something amazing together.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-12">
          {/* Left Column - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-2xl font-semibold mb-4">Let's Connect</h3>
              <p className="text-gray-300 leading-relaxed">
                I'm always interested in hearing about new opportunities, collaborations,
                or just having a chat about technology and innovation.
              </p>
            </div>

            {/* Contact details with icons - improved styling */}
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-gray-300 group">
                <div className="w-10 h-10 rounded-full gold-gradient flex items-center justify-center shrink-0">
                  <Mail size={18} className="text-black" />
                </div>
                <div>
                  <p className="text-xs text-gold/70 uppercase tracking-wider">Email</p>
                  <a href="mailto:salmaan@baashe.dev" className="hover:text-gold transition">
                    salmaan@baashe.dev
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4 text-gray-300 group">
                <div className="w-10 h-10 rounded-full gold-gradient flex items-center justify-center shrink-0">
                  <MapPin size={18} className="text-black" />
                </div>
                <div>
                  <p className="text-xs text-gold/70 uppercase tracking-wider">Location</p>
                  <p>Hargeisa, Somaliland</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap gap-3 pt-4">
              <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-gold/20 hover:text-gold transition-all hover:scale-110">
                <Github size={20} />
              </a>
              <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-gold/20 hover:text-gold transition-all hover:scale-110">
                <Linkedin size={20} />
              </a>
              <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-gold/20 hover:text-gold transition-all hover:scale-110">
                <Twitter size={20} />
              </a>
            </div>
          </motion.div>

          {/* Right Column - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input
                  type="text"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-gold focus:outline-none transition-all text-white placeholder:text-gray-500"
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-gold focus:outline-none transition-all text-white placeholder:text-gray-500"
                />
              </div>
              <div>
                <textarea
                  rows={5}
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-gold focus:outline-none transition-all text-white placeholder:text-gray-500 resize-none"
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 gold-gradient text-black font-semibold rounded-lg hover:shadow-lg transition-all hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
                <Send size={18} />
              </button>
              {submitted && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-green-500 text-center mt-2"
                >
                  ✓ Message sent successfully!
                </motion.p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}