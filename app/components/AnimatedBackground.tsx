"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function AnimatedBackground() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState<Array<{ id: number; initialX: number; initialY: number }>>([]);

  // Track mouse movement (safe, runs only on client)
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Generate particles only after component mounts (client-side)
  useEffect(() => {
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      initialX: Math.random() * 100, // percentage of viewport width
      initialY: Math.random() * 100, // percentage of viewport height
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 -z-20 overflow-hidden pointer-events-none">
      {/* Base dark gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-dark-bg via-dark-bg to-black" />

      {/* Animated gold orbs */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full bg-gold/5 blur-[120px]"
        animate={{
          x: [0, 100, -50, 0],
          y: [0, -80, 50, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{ left: "10%", top: "20%" }}
      />

      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full bg-gold/8 blur-[140px]"
        animate={{
          x: [0, -120, 80, 0],
          y: [0, 60, -40, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
        style={{ right: "15%", bottom: "15%" }}
      />

      <motion.div
        className="absolute w-[400px] h-[400px] rounded-full bg-gold/6 blur-[100px]"
        animate={{
          x: [0, 80, -100, 0],
          y: [0, -50, 70, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 4,
        }}
        style={{ left: "20%", bottom: "10%" }}
      />

      {/* Mouse-following glow */}
      <motion.div
        className="absolute w-[300px] h-[300px] rounded-full bg-gold/10 blur-[100px]"
        animate={{
          x: mousePosition.x - 150,
          y: mousePosition.y - 150,
        }}
        transition={{ type: "spring", damping: 30, stiffness: 200 }}
      />

      {/* Particles - only rendered client-side */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute w-1 h-1 bg-gold/40 rounded-full"
          initial={{
            left: `${particle.initialX}%`,
            top: `${particle.initialY}%`,
          }}
          animate={{
            y: [0, -20, 20, -10, 0],
            x: [0, 15, -15, 10, 0],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            duration: 8 + (particle.id % 5),
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}