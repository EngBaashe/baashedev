"use client";

import { useRef, useEffect } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import {
  SiReact, SiNextdotjs, SiNodedotjs, SiExpress, SiLaravel, SiSpringboot,
  SiDotnet, SiGooglecloud, SiPostgresql, SiXampp, SiTailwindcss,
  SiCss, SiJavascript, SiTypescript, SiDocker, SiLinux
} from "react-icons/si";
import { Cloud } from "lucide-react";

// Combine all technologies into one array (no categories)
const technologies = [
  { name: "React.js", icon: SiReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "Express", icon: SiExpress },
  { name: "Laravel", icon: SiLaravel },
  { name: "Spring Boot", icon: SiSpringboot },
  { name: "ASP.NET MVC", icon: SiDotnet },
  { name: "AWS", icon: Cloud },
  { name: "Google Cloud", icon: SiGooglecloud },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "XAMPP", icon: SiXampp },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "CSS", icon: SiCss },
  { name: "JavaScript", icon: SiJavascript },
  { name: "TypeScript", icon: SiTypescript },
  { name: "Docker", icon: SiDocker },
  { name: "Linux", icon: SiLinux },
];

// Duplicate the array for seamless looping
const duplicatedTechs = [...technologies, ...technologies];

export default function Technologies() {
  const controls = useAnimation();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: false, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      controls.start({
        x: "-50%",
        transition: {
          duration: 30,
          ease: "linear",
          repeat: Infinity,
          repeatType: "loop",
        },
      });
    } else {
      controls.stop();
    }
  }, [isInView, controls]);

  const handleHoverStart = () => {
    controls.stop();
  };

  const handleHoverEnd = () => {
    controls.start({
      x: "-50%",
      transition: {
        duration: 30,
        ease: "linear",
        repeat: Infinity,
        repeatType: "loop",
      },
    });
  };

  return (
    <SectionWrapper id="technologies">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Technologies <span className="gold-text">I Work With</span>
          </h2>
          <div className="w-20 h-1 gold-gradient mx-auto rounded-full" />
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            A constantly evolving toolkit for modern development
          </p>
        </motion.div>

        {/* Marquee Container */}
        <div
          ref={containerRef}
          className="relative w-full overflow-hidden py-8"
          onMouseEnter={handleHoverStart}
          onMouseLeave={handleHoverEnd}
        >
          <motion.div
            className="flex gap-8 w-max"
            animate={controls}
            initial={{ x: 0 }}
          >
            {duplicatedTechs.map((tech, index) => (
              <div
                key={`${tech.name}-${index}`}
                className="flex flex-col items-center gap-2 min-w-[100px] px-4 py-3 glass-card rounded-xl hover:glow-gold transition-all duration-300 hover:scale-110"
              >
                <tech.icon size={40} className="text-gold" />
                <span className="text-sm font-medium text-gray-200">{tech.name}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Optional second row scrolling opposite direction for extra flair */}
        <div className="relative w-full overflow-hidden py-4 opacity-70">
          <motion.div
            className="flex gap-8 w-max"
            animate={{ x: ["-50%", "0%"] }}
            transition={{
              duration: 40,
              ease: "linear",
              repeat: Infinity,
              repeatType: "loop",
            }}
            onMouseEnter={(e) => e.currentTarget.style.animationPlayState = "paused"}
            onMouseLeave={(e) => e.currentTarget.style.animationPlayState = "running"}
            style={{ animationPlayState: "running" }}
          >
            {duplicatedTechs.slice().reverse().map((tech, index) => (
              <div
                key={`reverse-${tech.name}-${index}`}
                className="flex flex-col items-center gap-2 min-w-[100px] px-4 py-3 glass-card rounded-xl transition-all duration-300 hover:scale-110"
              >
                <tech.icon size={36} className="text-gold/70" />
                <span className="text-xs text-gray-400">{tech.name}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}