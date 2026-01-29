import React from "react";
import { motion } from "framer-motion";

// Dust motes / particles floating in the light beam
const dustParticles = Array.from({ length: 40 }, (_, i) => ({
  id: i,
  x: 25 + Math.random() * 30,
  y: 15 + Math.random() * 70,
  size: 1 + Math.random() * 2.5,
  delay: Math.random() * 8,
  duration: 5 + Math.random() * 5,
  driftX: (Math.random() - 0.5) * 15,
}));

const GrandRoboticPresence = ({ imageSrc = "/robot-animasi.png" }) => {
  return (
    <div className="relative w-full h-full flex items-end justify-center lg:justify-end bg-transparent overflow-visible">
      {/* ========== MAIN SPOTLIGHT BEAM FROM TOP ========== */}

      {/* Core bright beam - the main visible light cone */}
      <motion.div
        animate={{
          opacity: [0.6, 0.85, 0.6],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute pointer-events-none"
        style={{
          top: "-30%",
          right: "15%",
          width: "350px",
          height: "140%",
          background:
            "linear-gradient(180deg, rgba(56,189,248,0.95) 0%, rgba(34,211,238,0.7) 15%, rgba(34,211,238,0.4) 40%, rgba(34,211,238,0.15) 70%, transparent 100%)",
          clipPath: "polygon(40% 0%, 60% 0%, 95% 100%, 5% 100%)",
          filter: "blur(6px)",
          zIndex: 5,
        }}
      />

      {/* Brighter inner core of the beam */}
      <motion.div
        animate={{
          opacity: [0.5, 0.75, 0.5],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5,
        }}
        className="absolute pointer-events-none"
        style={{
          top: "-30%",
          right: "18%",
          width: "280px",
          height: "140%",
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.9) 0%, rgba(165,243,252,0.6) 10%, rgba(34,211,238,0.45) 35%, rgba(34,211,238,0.2) 60%, transparent 100%)",
          clipPath: "polygon(42% 0%, 58% 0%, 88% 100%, 12% 100%)",
          filter: "blur(4px)",
          zIndex: 6,
        }}
      />

      {/* Outer soft glow of beam */}
      <motion.div
        animate={{
          opacity: [0.25, 0.45, 0.25],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        className="absolute pointer-events-none"
        style={{
          top: "-35%",
          right: "10%",
          width: "450px",
          height: "150%",
          background:
            "linear-gradient(180deg, rgba(59,130,246,0.6) 0%, rgba(34,211,238,0.35) 25%, rgba(34,211,238,0.15) 55%, transparent 100%)",
          clipPath: "polygon(32% 0%, 68% 0%, 100% 100%, 0% 100%)",
          filter: "blur(25px)",
          zIndex: 4,
        }}
      />

      {/* Top spotlight source glow */}
      <motion.div
        animate={{
          opacity: [0.7, 1, 0.7],
          scale: [0.95, 1.05, 0.95],
        }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute pointer-events-none"
        style={{
          top: "-20%",
          right: "22%",
          width: "250px",
          height: "200px",
          background:
            "radial-gradient(ellipse 100% 80% at 50% 100%, rgba(255,255,255,0.9) 0%, rgba(165,243,252,0.7) 20%, rgba(34,211,238,0.5) 50%, transparent 80%)",
          filter: "blur(20px)",
          zIndex: 7,
        }}
      />

      {/* Additional ambient light spread */}
      <motion.div
        animate={{
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute pointer-events-none"
        style={{
          top: "0%",
          right: "0%",
          width: "600px",
          height: "100%",
          background:
            "radial-gradient(ellipse 80% 100% at 60% 20%, rgba(34,211,238,0.25) 0%, rgba(59,130,246,0.15) 40%, transparent 70%)",
          filter: "blur(40px)",
          zIndex: 3,
        }}
      />

      {/* ========== FLOATING DUST PARTICLES IN LIGHT BEAM ========== */}
      {dustParticles.map((particle) => (
        <motion.div
          key={`dust-${particle.id}`}
          animate={{
            y: [0, -100 - Math.random() * 80, 0],
            x: [0, particle.driftX, 0],
            opacity: [0, 0.9, 0.9, 0],
            scale: [0.5, 1.3, 1, 0.5],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: particle.delay,
          }}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: particle.size,
            height: particle.size,
            right: `${particle.x}%`,
            bottom: `${particle.y}%`,
            background:
              particle.id % 3 === 0
                ? "rgba(255,255,255,1)"
                : particle.id % 3 === 1
                  ? "rgba(165,243,252,0.95)"
                  : "rgba(34,211,238,0.9)",
            boxShadow: `0 0 ${particle.size * 4}px rgba(165,243,252,0.8)`,
            zIndex: 15,
          }}
        />
      ))}

      {/* ========== GLOWING FLOOR PLATFORM ========== */}

      {/* Main circular glowing platform - brightest */}
      <motion.div
        animate={{
          opacity: [0.7, 1, 0.7],
          scaleX: [0.95, 1, 0.95],
        }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute pointer-events-none"
        style={{
          bottom: "-25px",
          right: "12%",
          width: "350px",
          height: "100px",
          background:
            "radial-gradient(ellipse 100% 100% at 50% 50%, rgba(34,211,238,1) 0%, rgba(56,189,248,0.8) 25%, rgba(34,211,238,0.5) 50%, rgba(59,130,246,0.3) 70%, transparent 100%)",
          borderRadius: "50%",
          filter: "blur(18px)",
          zIndex: 8,
        }}
      />

      {/* Inner bright core of platform */}
      <motion.div
        animate={{
          opacity: [0.85, 1, 0.85],
          scale: [0.98, 1.02, 0.98],
        }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute pointer-events-none"
        style={{
          bottom: "-12px",
          right: "16%",
          width: "280px",
          height: "70px",
          background:
            "radial-gradient(ellipse 100% 100% at 50% 50%, rgba(255,255,255,1) 0%, rgba(165,243,252,0.9) 30%, rgba(34,211,238,0.6) 60%, transparent 100%)",
          borderRadius: "50%",
          filter: "blur(10px)",
          zIndex: 9,
        }}
      />

      {/* Outer platform glow ring */}
      <motion.div
        animate={{
          opacity: [0.4, 0.7, 0.4],
          scaleX: [0.98, 1.02, 0.98],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5,
        }}
        className="absolute pointer-events-none"
        style={{
          bottom: "-35px",
          right: "8%",
          width: "420px",
          height: "130px",
          background:
            "radial-gradient(ellipse 100% 100% at 50% 50%, transparent 30%, rgba(34,211,238,0.4) 50%, rgba(59,130,246,0.3) 70%, transparent 100%)",
          borderRadius: "50%",
          filter: "blur(22px)",
          zIndex: 7,
        }}
      />

      {/* Platform edge glow - ellipse ring effect */}
      <motion.div
        animate={{
          opacity: [0.5, 0.85, 0.5],
        }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute pointer-events-none"
        style={{
          bottom: "-8px",
          right: "14%",
          width: "320px",
          height: "55px",
          border: "2px solid rgba(34,211,238,0.7)",
          borderRadius: "50%",
          boxShadow:
            "0 0 25px rgba(34,211,238,0.5), 0 0 50px rgba(34,211,238,0.35), inset 0 0 25px rgba(34,211,238,0.25)",
          zIndex: 10,
        }}
      />

      {/* Secondary ring */}
      <motion.div
        animate={{
          opacity: [0.35, 0.6, 0.35],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.3,
        }}
        className="absolute pointer-events-none"
        style={{
          bottom: "2px",
          right: "18%",
          width: "250px",
          height: "45px",
          border: "2px solid rgba(165,243,252,0.5)",
          borderRadius: "50%",
          boxShadow:
            "0 0 18px rgba(165,243,252,0.4), inset 0 0 12px rgba(165,243,252,0.2)",
          zIndex: 10,
        }}
      />

      {/* ========== ROBOT AMBIENT BACK GLOW ========== */}
      <motion.div
        animate={{
          opacity: [0.35, 0.55, 0.35],
          scale: [1, 1.05, 1],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute pointer-events-none"
        style={{
          bottom: "10%",
          right: "12%",
          width: "380px",
          height: "450px",
          background:
            "radial-gradient(ellipse 70% 80% at 50% 70%, rgba(34,211,238,0.35) 0%, rgba(59,130,246,0.2) 40%, transparent 70%)",
          filter: "blur(45px)",
          zIndex: 2,
        }}
      />

      {/* ========== THE ROBOT ========== */}
      <motion.div
        className="absolute bottom-0 right-[10%] h-[52vh] md:h-[62vh] lg:h-[72vh] max-h-[78%] w-auto z-20 flex items-end justify-center"
        initial={{ opacity: 0, y: 60, scale: 0.85 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        whileHover={{ scale: 1.02, y: -5 }}
      >
        {/* Glow directly behind robot */}
        <motion.div
          animate={{
            opacity: [0.45, 0.75, 0.45],
            scale: [0.95, 1.05, 0.95],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute pointer-events-none"
          style={{
            bottom: "5%",
            left: "50%",
            transform: "translateX(-50%)",
            width: "280px",
            height: "380px",
            background:
              "radial-gradient(ellipse 100% 100% at 50% 70%, rgba(34,211,238,0.45) 0%, rgba(59,130,246,0.25) 40%, transparent 70%)",
            filter: "blur(35px)",
            zIndex: -1,
          }}
        />
        <img
          src={imageSrc}
          alt="Cute AI Robot"
          className="h-full w-auto object-contain object-bottom"
          style={{
            filter:
              "drop-shadow(0 0 25px rgba(34,211,238,0.85)) drop-shadow(0 8px 35px rgba(59,130,246,0.65)) drop-shadow(0 0 70px rgba(34,211,238,0.45)) drop-shadow(0 15px 50px rgba(165,243,252,0.35))",
          }}
        />
      </motion.div>

      {/* ========== LIGHT REFLECTION ON FLOOR (grid pattern glow) ========== */}
      <motion.div
        animate={{
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute pointer-events-none"
        style={{
          bottom: "0",
          right: "0",
          width: "100%",
          height: "150px",
          background:
            "linear-gradient(to top, rgba(34,211,238,0.15) 0%, transparent 100%)",
          zIndex: 1,
        }}
      />
    </div>
  );
};

export default GrandRoboticPresence;
