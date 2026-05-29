// app/cv/page.tsx
"use client";

import { motion } from "framer-motion";
import { Download, Mail, MapPin, Phone, Calendar, Award, Code, Server, Database, Globe, ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function CVPage() {
  return (
    <div className="min-h-screen bg-dark-bg text-white">
      {/* Header with download button */}
      <div className="sticky top-0 z-50 bg-dark-bg/95 backdrop-blur-md border-b border-gold/20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
          <Link href="/" className="text-xl font-bold gold-text">baashe.dev</Link>
          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 px-4 py-2 gold-gradient text-black font-semibold rounded-lg hover:scale-105 transition"
          >
            <Download size={18} /> Download PDF
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          {/* Header Section */}
          <div className="flex flex-col md:flex-row gap-8 items-start md:items-center justify-between border-b border-gold/20 pb-8">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2">
                Eng. Salmaan <span className="gold-text">Baashe</span>
              </h1>
              <p className="text-xl text-gray-300">Software Engineer & Innovator</p>
            </div>
            <div className="flex flex-wrap gap-4 text-sm text-gray-400">
              <div className="flex items-center gap-2"><Mail size={16} className="text-gold" /> salmaan@baashe.dev</div>
              <div className="flex items-center gap-2"><MapPin size={16} className="text-gold" /> San Francisco, CA</div>
              <div className="flex items-center gap-2"><Phone size={16} className="text-gold" /> +252 63 6819294</div>
            </div>
          </div>

          {/* Professional Summary */}
          <div className="glass-card p-6">
            <h2 className="text-2xl font-semibold gold-text mb-3">Professional Summary</h2>
            <p className="text-gray-300 leading-relaxed">
              Results-driven Software Engineer with 8+ years of experience in full-stack development, 
              cloud architecture, and team leadership. Passionate about building scalable, user-centric 
              applications that solve real-world problems. Proven track record of delivering high-impact 
              solutions for startups and enterprises.
            </p>
          </div>

          {/* Key Achievements - Xalkadoon Win */}
          <div className="glass-card p-6 border-l-4 border-gold">
            <div className="flex items-center gap-3 mb-4">
              <Award size={28} className="text-gold" />
              <h2 className="text-2xl font-semibold gold-text">Key Achievement</h2>
            </div>
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <p className="font-bold text-lg">1st Place Winner - Xalkadoon 2025</p>
                <p className="text-gray-400 text-sm">Telesom Group & Telesom Academy | December 2025</p>
              </div>
              <div className="flex-1">
                <p className="text-gray-300">
                  Led team <span className="text-gold">Ogaal</span> to build an AI-powered mobile app in Somali 
                  helping farmers combat drought. Awarded $5,000 prize.
                </p>
              </div>
            </div>
          </div>

          {/* Skills Grid */}
          <div>
            <h2 className="text-2xl font-semibold gold-text mb-4">Technical Skills</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="glass-card p-4">
                <div className="flex items-center gap-2 mb-3"><Code size={20} className="text-gold" /> <h3 className="font-semibold">Frontend</h3></div>
                <ul className="space-y-1 text-gray-300 text-sm">
                  <li>React.js / Next.js</li>
                  <li>TypeScript / JavaScript</li>
                  <li>Tailwind CSS / HTML5/CSS3</li>
                </ul>
              </div>
              <div className="glass-card p-4">
                <div className="flex items-center gap-2 mb-3"><Server size={20} className="text-gold" /> <h3 className="font-semibold">Backend</h3></div>
                <ul className="space-y-1 text-gray-300 text-sm">
                  <li>Node.js / Express</li>
                  <li>Laravel / PHP</li>
                  <li>Spring Boot (Java)</li>
                  <li>ASP.NET MVC (C#)</li>
                </ul>
              </div>
              <div className="glass-card p-4">
                <div className="flex items-center gap-2 mb-3"><Database size={20} className="text-gold" /> <h3 className="font-semibold">DevOps & Tools</h3></div>
                <ul className="space-y-1 text-gray-300 text-sm">
                  <li>Docker / Git</li>
                  <li>PostgreSQL / MongoDB</li>
                  <li>AWS (EC2, S3)</li>
                  <li>CI/CD pipelines</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Work Experience */}
          <div>
            <h2 className="text-2xl font-semibold gold-text mb-4">Work Experience</h2>
            <div className="space-y-6">
              <div className="glass-card p-5">
                <div className="flex flex-wrap justify-between items-start mb-2">
                  <h3 className="text-xl font-semibold">Senior Software Engineer</h3>
                  <span className="text-gold text-sm">2022 - Present</span>
                </div>
                <p className="text-gray-400 mb-2">TechCorp Inc. | San Francisco, CA</p>
                <ul className="list-disc list-inside text-gray-300 space-y-1 text-sm ml-2">
                  <li>Lead frontend team of 5 engineers, delivering high-performance React/Next.js applications.</li>
                  <li>Architected scalable backend services using Node.js and PostgreSQL, handling 10k+ daily requests.</li>
                  <li>Implemented CI/CD pipelines reducing deployment time by 40%.</li>
                </ul>
              </div>
              <div className="glass-card p-5">
                <div className="flex flex-wrap justify-between items-start mb-2">
                  <h3 className="text-xl font-semibold">Full Stack Developer</h3>
                  <span className="text-gold text-sm">2019 - 2022</span>
                </div>
                <p className="text-gray-400 mb-2">InnovateX | Remote</p>
                <ul className="list-disc list-inside text-gray-300 space-y-1 text-sm ml-2">
                  <li>Built e-commerce platform with React, Node.js, and MongoDB, increasing sales by 25%.</li>
                  <li>Developed RESTful APIs and integrated third-party payment gateways.</li>
                  <li>Mentored junior developers and conducted code reviews.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-2xl font-semibold gold-text mb-4">Education</h2>
            <div className="glass-card p-5">
              <div className="flex flex-wrap justify-between items-start mb-2">
                <h3 className="text-xl font-semibold">M.Sc. in Software Engineering</h3>
                <span className="text-gold text-sm">2017 - 2019</span>
              </div>
              <p className="text-gray-400">University of Technology | GPA: 3.8/4.0</p>
            </div>
          </div>

          {/* Certifications & Awards */}
          <div>
            <h2 className="text-2xl font-semibold gold-text mb-4">Certifications & Awards</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="glass-card p-4 flex items-start gap-3">
                <Award size={20} className="text-gold shrink-0 mt-1" />
                <div>
                  <p className="font-semibold">AWS Certified Developer – Associate</p>
                  <p className="text-gray-400 text-sm">2023</p>
                </div>
              </div>
              <div className="glass-card p-4 flex items-start gap-3">
                <Globe size={20} className="text-gold shrink-0 mt-1" />
                <div>
                  <p className="font-semibold">Xalkadoon Innovation Winner 2025</p>
                  <p className="text-gray-400 text-sm">Telesom Group – 1st Place, $5,000</p>
                </div>
              </div>
            </div>
          </div>

          {/* Languages */}
          <div className="glass-card p-5">
            <h2 className="text-2xl font-semibold gold-text mb-3">Languages</h2>
            <div className="flex flex-wrap gap-4">
              <div><span className="font-semibold">English</span> <span className="text-gray-400">(Fluent)</span></div>
              <div><span className="font-semibold">Somali</span> <span className="text-gray-400">(Native)</span></div>
              <div><span className="font-semibold">Arabic</span> <span className="text-gray-400">(Professional)</span></div>
            </div>
          </div>

          {/* Footer note */}
          <p className="text-center text-gray-500 text-sm pt-8 border-t border-white/10">
            © {new Date().getFullYear()} Salmaan Baashe – Online CV. Download or print as PDF.
          </p>
        </motion.div>
      </div>
    </div>
  );
}