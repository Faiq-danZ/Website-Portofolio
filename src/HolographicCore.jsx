import React from "react";
import { motion } from "framer-motion";

const HolographicCore = ({
  imageSrc = "/cyborg-head.png",
  fallbackSrc = "/profile.png",
}) => {
  const [imageError, setImageError] = React.useState(false);
  const displaySrc = imageError ? fallbackSrc : imageSrc;

  return (
    <div className="relative w-[500px] h-[500px] mx-auto flex items-center justify-center">
      {/* Layer 1: Background Tech Texture - Hexagonal Grid with Radial Gradient */}
      <div className="absolute inset-0 rounded-full overflow-hidden opacity-40">
        {/* Hexagonal Grid Pattern */}
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 500 500"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <pattern
              id="hexGrid"
              patternUnits="userSpaceOnUse"
              width="60"
              height="60"
            >
              <path
                d="M30 0 L60 17.32 L60 51.96 L30 69.28 L0 51.96 L0 17.32 Z"
                fill="none"
                stroke="rgba(6, 182, 212, 0.3)"
                strokeWidth="0.8"
              />
            </pattern>
            <radialGradient id="coreTechGradient" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(6, 182, 212, 0.3)" />
              <stop offset="70%" stopColor="rgba(59, 130, 246, 0.1)" />
              <stop offset="100%" stopColor="rgba(6, 182, 212, 0)" />
            </radialGradient>
          </defs>
          <rect width="500" height="500" fill="url(#hexGrid)" />
          <circle cx="250" cy="250" r="250" fill="url(#coreTechGradient)" />
        </svg>

        {/* Dark gradient overlay for depth */}
        <div className="absolute inset-0 bg-radial-gradient from-slate-900/80 via-transparent to-transparent"></div>
      </div>

      {/* Layer 2: Rotating Data Rings */}
      <div className="absolute inset-0 flex items-center justify-center">
        {/* Outer Ring - Dashed, Rotating Clockwise */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute w-[480px] h-[480px] rounded-full border-2 border-dashed border-cyan-500/40 shadow-lg shadow-cyan-500/20"
        />

        {/* Middle Ring - Thicker, Pulsing with Gradient Border */}
        <motion.div
          animate={{
            opacity: [0.4, 0.8, 0.4],
            scale: [1, 1.02, 1],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute w-[380px] h-[380px] rounded-full"
          style={{
            border: "2px solid",
            borderImage:
              "linear-gradient(135deg, rgba(6, 182, 212, 0.8), rgba(59, 130, 246, 0.6), rgba(6, 182, 212, 0.4)) 1",
            boxShadow:
              "0 0 30px rgba(6, 182, 212, 0.5), inset 0 0 30px rgba(6, 182, 212, 0.2)",
          }}
        />

        {/* Inner Data Ring - Segmented, Counter-Clockwise Rotation */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="absolute w-[280px] h-[280px] rounded-full"
          style={{
            background: `
              conic-gradient(
                from 0deg,
                rgba(6, 182, 212, 0.6) 0deg 40deg,
                transparent 40deg 80deg,
                rgba(6, 182, 212, 0.4) 80deg 120deg,
                transparent 120deg 160deg,
                rgba(6, 182, 212, 0.6) 160deg 200deg,
                transparent 200deg 240deg,
                rgba(6, 182, 212, 0.4) 240deg 280deg,
                transparent 280deg 320deg,
                rgba(6, 182, 212, 0.6) 320deg 360deg
              )
            `,
            boxShadow:
              "0 0 25px rgba(6, 182, 212, 0.5), inset 0 0 25px rgba(6, 182, 212, 0.25)",
          }}
        />

        {/* Accent Ring - Subtle Scale Animation */}
        <motion.div
          animate={{
            scale: [1, 1.06, 1],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute w-[320px] h-[320px] rounded-full border border-cyan-400/30 shadow-lg shadow-cyan-400/20"
        />
      </div>

      {/* Layer 3: Cyborg Glow Background */}
      <motion.div
        animate={{
          opacity: [0.3, 0.6, 0.3],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-[200px] h-[200px] rounded-full bg-gradient-to-br from-cyan-500/30 to-blue-500/20 blur-3xl z-5"
      />

      {/* Additional Glow for Cyborg Head Area */}
      <motion.div
        animate={{
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 w-[150px] h-[200px] rounded-full bg-gradient-to-b from-orange-500/20 to-transparent blur-2xl"
      />

      {/* Layer 4: Cyborg Head Image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="absolute z-20 flex items-center justify-center h-full w-full group"
      >
        {/* Outer glow on hover */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"></div>

        {/* Image Container */}
        <motion.img
          src={displaySrc}
          alt="Holographic Cyborg Core"
          onError={() => setImageError(true)}
          className="relative z-10 w-[90%] h-[90%] object-contain drop-shadow-[0_0_30px_rgba(6,182,212,0.6)] group-hover:drop-shadow-[0_0_50px_rgba(6,182,212,0.9)] transition-all duration-300"
          whileHover={{ scale: 1.05 }}
          style={{ filter: "brightness(1.1)" }}
        />

        {/* Scan Lines Effect on Hover */}
        <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none overflow-hidden">
          <motion.div
            animate={{ y: ["0%", "100%"] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="w-full h-1 bg-gradient-to-b from-cyan-500/40 to-transparent"
          />
        </div>

        {/* Corner HUD Brackets */}
        <svg
          className="absolute inset-0 w-full h-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          viewBox="0 0 500 500"
          preserveAspectRatio="none"
        >
          {/* Top-left corner */}
          <line
            x1="30"
            y1="30"
            x2="100"
            y2="30"
            stroke="rgba(6, 182, 212, 0.6)"
            strokeWidth="2.5"
          />
          <line
            x1="30"
            y1="30"
            x2="30"
            y2="100"
            stroke="rgba(6, 182, 212, 0.6)"
            strokeWidth="2.5"
          />

          {/* Top-right corner */}
          <line
            x1="470"
            y1="30"
            x2="400"
            y2="30"
            stroke="rgba(6, 182, 212, 0.6)"
            strokeWidth="2.5"
          />
          <line
            x1="470"
            y1="30"
            x2="470"
            y2="100"
            stroke="rgba(6, 182, 212, 0.6)"
            strokeWidth="2.5"
          />

          {/* Bottom-left corner */}
          <line
            x1="30"
            y1="470"
            x2="100"
            y2="470"
            stroke="rgba(6, 182, 212, 0.6)"
            strokeWidth="2.5"
          />
          <line
            x1="30"
            y1="470"
            x2="30"
            y2="400"
            stroke="rgba(6, 182, 212, 0.6)"
            strokeWidth="2.5"
          />

          {/* Bottom-right corner */}
          <line
            x1="470"
            y1="470"
            x2="400"
            y2="470"
            stroke="rgba(6, 182, 212, 0.6)"
            strokeWidth="2.5"
          />
          <line
            x1="470"
            y1="470"
            x2="470"
            y2="400"
            stroke="rgba(6, 182, 212, 0.6)"
            strokeWidth="2.5"
          />
        </svg>
      </motion.div>

      {/* Floating Data Points */}
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -30, 0],
            x: [0, Math.sin((i * Math.PI) / 2) * 30, 0],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: 5 + i * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.25,
          }}
          className="absolute w-2 h-2 rounded-full"
          style={{
            top: `${25 + i * 12}%`,
            left: `${50 + Math.cos((i * Math.PI) / 2) * 40}%`,
            backgroundColor:
              i % 2 === 0
                ? "rgba(6, 182, 212, 0.8)"
                : "rgba(59, 130, 246, 0.8)",
            boxShadow: `0 0 ${15 + i * 2}px ${
              i % 2 === 0 ? "rgba(6, 182, 212, 0.8)" : "rgba(59, 130, 246, 0.8)"
            }`,
          }}
        />
      ))}
    </div>
  );
};

export default HolographicCore;
