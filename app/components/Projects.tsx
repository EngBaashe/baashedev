"use client";

import { useState, useEffect } from "react";
import SectionWrapper from "./SectionWrapper";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, X, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const categories = ["All", "Web", "App", "Automation", "AI"];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await fetch(`/api/projects?search=${searchQuery}&category=${activeCategory}&page=1&limit=4`);
        const data = await res.json();
        setProjects(data.projects);
      } catch (error) {
        console.error("Failed to fetch projects:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, [searchQuery, activeCategory]);

  return (
    <>
      <SectionWrapper id="projects">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Featured <span className="gold-text">Projects</span>
            </h2>
            <div className="w-20 h-1 gold-gradient mx-auto rounded-full" />
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
              Showcasing my best work and technical achievements
            </p>
          </motion.div>

          {/* Search & Filter Bar - Horizontal on desktop */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4"
          >
            <div className="flex flex-1 gap-4 items-center">
              {/* Search Input - grows on large screens */}
              <div className="relative flex-1 max-w-md lg:max-w-none">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Search projects..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:border-gold focus:outline-none transition-colors text-white placeholder:text-gray-500"
                />
              </div>
              {/* Category Filters */}
              <div className="flex flex-wrap gap-3">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      activeCategory === cat
                        ? "gold-gradient text-black shadow-md"
                        : "border border-white/20 text-gray-300 hover:border-gold/50 hover:text-gold"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
            {/* View All Projects Button */}
            <Link
              href="/projects"
              className="px-5 py-2 border border-gold/50 text-gold rounded-full hover:bg-gold/10 transition-all whitespace-nowrap text-center"
            >
              View All Projects →
            </Link>
          </motion.div>

          {/* Projects Grid */}
          {loading ? (
            <div className="text-center py-12 text-gray-400">Loading projects...</div>
          ) : projects.length === 0 ? (
            <motion.div className="text-center py-12">
              <p className="text-gray-400">No projects match your criteria.</p>
            </motion.div>
          ) : (
            <div className="grid md:grid-cols-2 gap-8">
              {projects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="glass-card overflow-hidden cursor-pointer group"
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent" />
                    <span className="absolute top-3 right-3 px-2 py-1 text-xs font-semibold bg-gold/20 text-gold rounded backdrop-blur-sm">
                      {project.category}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-gold transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-400 mb-4 line-clamp-2">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.slice(0, 3).map((tech: string) => (
                        <span key={tech} className="px-2 py-1 text-xs bg-gold/10 text-gold rounded">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-4">
                      <a
                        href={project.github}
                        className="text-gray-400 hover:text-gold transition-colors"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Github size={20} />
                      </a>
                      <a
                        href={project.live}
                        className="text-gray-400 hover:text-gold transition-colors"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <ExternalLink size={20} />
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </SectionWrapper>

      {/* Modal remains the same (omitted for brevity, re-add from original) */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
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
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  className="object-cover"
                />
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 p-2 bg-black/50 rounded-full hover:bg-black/70 transition"
                >
                  <X size={20} />
                </button>
                <span className="absolute top-4 left-4 px-2 py-1 text-xs font-semibold bg-gold/20 text-gold rounded backdrop-blur-sm">
                  {selectedProject.category}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3">{selectedProject.title}</h3>
                <p className="text-gray-300 mb-4">{selectedProject.description}</p>
                <div className="mb-4">
                  <h4 className="text-gold font-semibold mb-2">Technologies</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((tech: string) => (
                      <span key={tech} className="px-3 py-1 bg-gold/10 text-gold rounded-full text-sm">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex gap-4 pt-4 border-t border-white/10">
                  <a href={selectedProject.github} className="flex items-center gap-2 text-gray-300 hover:text-gold transition">
                    <Github size={20} /> View Code
                  </a>
                  <a href={selectedProject.live} className="flex items-center gap-2 text-gray-300 hover:text-gold transition">
                    <ExternalLink size={20} /> Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}