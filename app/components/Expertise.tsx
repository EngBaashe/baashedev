"use client";

import SectionWrapper from "./SectionWrapper";
import { motion } from "framer-motion";
import { Cloud, Server } from "lucide-react";
import { 
  SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, 
  SiNodedotjs, SiPostgresql, SiDocker,
  SiGit, SiLaravel, SiSpringboot, SiDotnet
} from "react-icons/si";

const skills = [
  { 
    category: "Frontend", 
    icon: <SiReact size={24} />,
    items: [
      { name: "React.js", level: 95, icon: SiReact },
      { name: "Next.js", level: 92, icon: SiNextdotjs },
      { name: "TypeScript", level: 90, icon: SiTypescript },
      { name: "Tailwind CSS", level: 88, icon: SiTailwindcss },
    ]
  },
  { 
    category: "Backend & Frameworks", 
    icon: <Server size={24} />,
    items: [
      { name: "Node.js", level: 90, icon: SiNodedotjs },
      { name: "Laravel", level: 84, icon: SiLaravel },
      { name: "Spring Boot", level: 82, icon: SiSpringboot },
      { name: "ASP.NET MVC", level: 80, icon: SiDotnet },
    ]
  },
  { 
    category: "DevOps & Tools", 
    icon: <Cloud size={24} />,
    items: [
      { name: "Git", level: 92, icon: SiGit },
      { name: "Docker", level: 85, icon: SiDocker },
      { name: "PostgreSQL", level: 87, icon: SiPostgresql },
      { name: "AWS", level: 80, icon: Cloud },
    ]
  },
];

export default function Expertise() {
  return (
    <SectionWrapper id="expertise">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Technical <span className="gold-text">Expertise</span>
          </h2>
          <div className="w-20 h-1 gold-gradient mx-auto rounded-full" />
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Specialized skills and technologies I work with daily
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {skills.map((category, idx) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card p-6 hover:glow-gold transition-all hover:scale-[1.02]"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="text-gold">{category.icon}</div>
                <h3 className="text-xl font-semibold gold-text">{category.category}</h3>
              </div>
              <div className="space-y-6">
                {category.items.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex items-center gap-3 mb-2">
                      <skill.icon size={20} className="text-gold" />
                      <span className="text-gray-200">{skill.name}</span>
                      <span className="ml-auto text-gold text-sm font-mono">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="h-full gold-gradient rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}