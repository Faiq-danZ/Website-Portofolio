import React from "react";
import { motion } from "framer-motion";

const CyberneticHalo = () => {
  return (
    <div className="relative w-full h-96 md:h-[500px] flex items-center justify-center">
      {/* Layer 1: Background Texture - Circuit Board Pattern */}
      <div className="absolute inset-0 rounded-3xl overflow-hidden opacity-30">
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 400 400"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <pattern
              id="hexMesh"
              patternUnits="userSpaceOnUse"
              width="50"
              height="50"
            >
              <path
                d="M25 0 L50 14.43 L50 43.3 L25 57.73 L0 43.3 L0 14.43 Z"
                fill="none"
                stroke="rgba(6, 182, 212, 0.2)"
                strokeWidth="0.5"
              />
            </pattern>
          </defs>
          <rect width="400" height="400" fill="url(#hexMesh)" />
        </svg>

        {/* Radial gradient glow */}
        <div className="absolute inset-0 bg-radial-gradient from-cyan-500/20 via-transparent to-transparent"></div>
      </div>

      {/* Layer 2: Rotating HUD Rings */}
      <div className="absolute inset-0 flex items-center justify-center">
        {/* Ring 1 - Outer Dashed Ring (Rotating Clockwise Slow) */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute w-80 md:w-96 h-80 md:h-96 rounded-full border-2 border-dashed border-cyan-500/40 shadow-lg shadow-cyan-500/20"
        />

        {/* Ring 2 - Middle Pulsing Ring */}
        <motion.div
          animate={{ opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute w-64 md:w-72 h-64 md:h-72 rounded-full border border-blue-500/60 shadow-lg shadow-blue-500/30"
        />

        {/* Ring 3 - Inner Data Ring (Rotating Counter-Clockwise) */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute w-48 md:w-56 h-48 md:h-56 rounded-full"
          style={{
            background: `
              conic-gradient(
                from 0deg,
                rgba(6, 182, 212, 0.5) 0deg 45deg,
                transparent 45deg 90deg,
                rgba(6, 182, 212, 0.5) 90deg 135deg,
                transparent 135deg 180deg,
                rgba(6, 182, 212, 0.5) 180deg 225deg,
                transparent 225deg 270deg,
                rgba(6, 182, 212, 0.5) 270deg 315deg,
                transparent 315deg 360deg
              )
            `,
            boxShadow:
              "0 0 30px rgba(6, 182, 212, 0.4), inset 0 0 30px rgba(6, 182, 212, 0.2)",
          }}
        />

        {/* Ring 4 - Extra accent ring (subtle glow ring) */}
        <motion.div
          animate={{
            scale: [1, 1.05, 1],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute w-72 md:w-80 h-72 md:h-80 rounded-full border border-cyan-400/30"
        />
      </div>

      {/* Layer 3: Robot Image Container */}
      <div className="relative z-10 h-full w-full flex items-center justify-center group">
        {/* Glow effect behind image */}
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-500/10 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

        {/* Robot Image */}
        <motion.img
          src="/robot.png"
          alt="Cybernetic Robot"
          className="relative z-20 max-h-full max-w-full object-contain drop-shadow-[0_0_30px_rgba(6,182,212,0.5)] group-hover:drop-shadow-[0_0_50px_rgba(6,182,212,0.8)] transition-all duration-300"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          whileHover={{ scale: 1.05 }}
        />

        {/* Corner Accent Lines (appear on hover) */}
        <svg
          className="absolute inset-0 w-full h-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          viewBox="0 0 500 500"
          preserveAspectRatio="none"
        >
          {/* Top-left corner */}
          <line
            x1="20"
            y1="20"
            x2="80"
            y2="20"
            stroke="rgba(6, 182, 212, 0.5)"
            strokeWidth="2"
          />
          <line
            x1="20"
            y1="20"
            x2="20"
            y2="80"
            stroke="rgba(6, 182, 212, 0.5)"
            strokeWidth="2"
          />

          {/* Top-right corner */}
          <line
            x1="480"
            y1="20"
            x2="420"
            y2="20"
            stroke="rgba(6, 182, 212, 0.5)"
            strokeWidth="2"
          />
          <line
            x1="480"
            y1="20"
            x2="480"
            y2="80"
            stroke="rgba(6, 182, 212, 0.5)"
            strokeWidth="2"
          />

          {/* Bottom-left corner */}
          <line
            x1="20"
            y1="480"
            x2="80"
            y2="480"
            stroke="rgba(6, 182, 212, 0.5)"
            strokeWidth="2"
          />
          <line
            x1="20"
            y1="480"
            x2="20"
            y2="420"
            stroke="rgba(6, 182, 212, 0.5)"
            strokeWidth="2"
          />

          {/* Bottom-right corner */}
          <line
            x1="480"
            y1="480"
            x2="420"
            y2="480"
            stroke="rgba(6, 182, 212, 0.5)"
            strokeWidth="2"
          />
          <line
            x1="480"
            y1="480"
            x2="480"
            y2="420"
            stroke="rgba(6, 182, 212, 0.5)"
            strokeWidth="2"
          />
        </svg>
      </div>

      {/* Decorative floating particles (optional enhancement) */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -20, 0],
            x: [0, Math.cos(i * 2) * 20, 0],
          }}
          transition={{
            duration: 4 + i,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.3,
          }}
          className={`absolute w-1 h-1 rounded-full ${
            i === 0 ? "bg-cyan-400" : i === 1 ? "bg-blue-400" : "bg-cyan-300"
          } opacity-60 z-5`}
          style={{
            top: `${30 + i * 15}%`,
            left: `${45 + i * 5}%`,
            boxShadow: `0 0 ${10 + i * 3}px ${
              i === 0
                ? "rgba(6, 182, 212, 0.8)"
                : i === 1
                  ? "rgba(59, 130, 246, 0.8)"
                  : "rgba(34, 211, 238, 0.8)"
            }`,
          }}
        />
      ))}
    </div>
  );
};

export default CyberneticHalo;
