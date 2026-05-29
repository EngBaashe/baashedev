"use client";

import { useState } from "react";
import SectionWrapper from "./SectionWrapper";
import { motion, AnimatePresence } from "framer-motion";
import { Award, Calendar, ExternalLink, X, Download } from "lucide-react";
import Image from "next/image";

const certifications = [
  {
    id: 1,
    title: "AWS Certified Developer – Associate",
    issuer: "Amazon Web Services",
    date: "2023",
    credentialId: "AWS-DEV-12345",
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&h=300&fit=crop",
    description: "Validates expertise in developing and maintaining AWS-based applications.",
    link: "#",
  },
  {
    id: 2,
    title: "Xalkadoon Innovation Winner 2025",
    issuer: "Telesom Group & Telesom Academy",
    date: "December 2025",
    credentialId: "XK-2025-001",
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=400&h=300&fit=crop",
    description: "1st place award for AI-powered mobile app helping farmers combat drought.",
    link: "#",
  },
  {
    id: 3,
    title: "Next.js & React Certification",
    issuer: "Vercel / Frontend Masters",
    date: "2024",
    credentialId: "NEXT-REACT-789",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=300&fit=crop",
    description: "Advanced React patterns, server components, and full-stack Next.js.",
    link: "#",
  },
  {
    id: 4,
    title: "Professional Scrum Master I",
    issuer: "Scrum.org",
    date: "2022",
    credentialId: "PSM-98765",
    image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=400&h=300&fit=crop",
    description: "Certified in Agile project management and Scrum framework.",
    link: "#",
  },
];

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState<typeof certifications[0] | null>(null);

  return (
    <>
      <SectionWrapper id="certifications">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Certifications & <span className="gold-text">Awards</span>
            </h2>
            <div className="w-20 h-1 gold-gradient mx-auto rounded-full" />
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
              Professional credentials and recognitions that validate my expertise.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="glass-card overflow-hidden cursor-pointer group"
                onClick={() => setSelectedCert(cert)}
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={cert.image}
                    alt={cert.title}
                    fill
                    className="object-cover transition-transform group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent opacity-60" />
                  <div className="absolute top-3 right-3 px-2 py-1 text-xs font-semibold bg-gold/20 text-gold rounded backdrop-blur-sm">
                    {cert.date}
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <Award size={18} className="text-gold" />
                    <h3 className="text-lg font-semibold group-hover:text-gold transition-colors line-clamp-1">
                      {cert.title}
                    </h3>
                  </div>
                  <p className="text-gray-400 text-sm mb-2">{cert.issuer}</p>
                  <div className="flex items-center gap-1 text-gray-500 text-xs">
                    <Calendar size={12} />
                    <span>Issued: {cert.date}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass-card max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-64">
                <Image
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  fill
                  className="object-cover"
                />
                <button
                  onClick={() => setSelectedCert(null)}
                  className="absolute top-4 right-4 p-2 bg-black/50 rounded-full hover:bg-black/70 transition"
                >
                  <X size={20} />
                </button>
                <div className="absolute bottom-4 left-4 px-3 py-1 bg-gold/20 text-gold rounded-full text-sm backdrop-blur-sm">
                  {selectedCert.date}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2">{selectedCert.title}</h3>
                <p className="text-gold text-sm mb-4">{selectedCert.issuer}</p>
                <p className="text-gray-300 mb-4">{selectedCert.description}</p>
                <div className="mb-4">
                  <h4 className="text-gold font-semibold mb-1">Credential ID</h4>
                  <p className="text-gray-400 text-sm font-mono">{selectedCert.credentialId}</p>
                </div>
                <div className="flex gap-4 pt-4 border-t border-white/10">
                  <a
                    href={selectedCert.link}
                    className="flex items-center gap-2 text-gray-300 hover:text-gold transition"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink size={18} /> Verify Certificate
                  </a>
                  <button className="flex items-center gap-2 text-gray-300 hover:text-gold transition">
                    <Download size={18} /> Download PDF
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}